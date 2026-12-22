// KULAS POKER: game server. Every move goes through here, so cards stay secret and rules are enforced.
import { createClient } from 'npm:@supabase/supabase-js@2.45.4';
import { handleAction, cleanName, nameKey, historyCodeOk, ADMIN_ACTIONS } from '../_shared/core.mjs';

// 'main' is the real table; 'selftest' is a hidden table the publishing robot plays on to check the server
const TABLES = new Set(['main', 'selftest']);
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify({ ...(body as object), now: Date.now() }), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

const URL_ = Deno.env.get('SUPABASE_URL')!;
const ANON = Deno.env.get('SUPABASE_ANON_KEY')!;
const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const ADMIN_PIN = (Deno.env.get('ADMIN_PIN') || '').trim();
const TABLE_CODE = (Deno.env.get('TABLE_CODE') || '').trim().toUpperCase();
const db = createClient(URL_, SERVICE, { auth: { persistSession: false } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const userClient = createClient(URL_, ANON, {
      global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
      auth: { persistSession: false },
    });
    const { data: { user } } = await userClient.auth.getUser();
    if (!user) return json({ ok: false, error: 'Zaloguj się ponownie (odśwież stronę).' }, 401);
    const uid = user.id;

    const body = await req.json().catch(() => ({}));
    const action = String(body.action || '');
    const args = body.args || {};
    const TABLE = TABLES.has(body.table) ? String(body.table) : 'main';
    const isAdmin = !!ADMIN_PIN && String(body.pin || '').trim() === ADMIN_PIN;

    // the server's clock, so every phone counts the turn time the same way
    if (action === 'time') return json({ ok: true });

    // guessing the PIN or the table code: after 10 wrong tries in 15 minutes this address has to wait
    const guess = ['adminCheck', 'clearHistory', 'join', 'enter'].includes(action) || ADMIN_ACTIONS.has(action);
    const ip = (req.headers.get('cf-connecting-ip') || (req.headers.get('x-forwarded-for') || '').split(',')[0] || uid).trim();
    const wrong = () => db.from('login_fails').insert({ who: ip }).then(() => {}, () => {});
    if (guess) {
      const since = new Date(Date.now() - 15 * 60000).toISOString();
      const { count } = await db.from('login_fails').select('id', { count: 'exact', head: true }).eq('who', ip).gte('at', since);
      if ((count ?? 0) >= 10) return json({ ok: false, error: 'Za dużo błędnych prób. Spróbuj ponownie za 15 minut.' });
      if (body.pin && !isAdmin) await wrong();
    }

    // the owner gets the table code back, so they can always look it up in the app
    if (action === 'adminCheck') return json(isAdmin ? { ok: true, tableCode: TABLE_CODE } : { ok: false, error: 'Zły PIN.' });

    // owner only: delete every finished game of this table from the history (needs the PIN and the extra code)
    if (action === 'clearHistory') {
      if (!isAdmin) return json({ ok: false, error: 'Tylko właściciel stołu może to zrobić.' });
      if (!(await historyCodeOk(args.code))) { await wrong(); return json({ ok: false, error: 'Zły kod. Historia nie została usunięta.' }); }
      const { count, error } = await db.from('game_history').delete({ count: 'exact' }).eq('table_id', TABLE);
      if (error) return json({ ok: false, error: 'Błąd serwera: ' + error.message }, 500);
      return json({ ok: true, deleted: count ?? 0 });
    }

    // the owner's app says "I am here" once a minute; when it has been silent for 10 minutes the table closes by itself:
    // the game is saved, the ranking is up to date and everyone is taken off the table (unless the owner switched this off)
    if (action === 'ownerHere') {
      if (!isAdmin) return json({ ok: false });
      await db.from('owner_seen').upsert({ table_id: TABLE, at: new Date().toISOString() });
      return json({ ok: true });
    }
    let closing = false;
    if (action === 'ownerGone') {
      const { data: seen } = await db.from('owner_seen').select('at').eq('table_id', TABLE).maybeSingle();
      if (!seen || Date.now() - Date.parse(seen.at) < 10 * 60000) return json({ ok: true, unchanged: true });
      const { data: g } = await db.from('games').select('state').eq('id', TABLE).maybeSingle();
      if (!g?.state?.players?.length || g.state.keepOpen) return json({ ok: true, unchanged: true });
      closing = true;
    }

    let viaPin = false;
    let account: string | null = null; // the player's account (one per full name); moves are made as this account
    let name = '';
    if (action === 'join' || action === 'enter') {
      // the table code lets someone in (to watch); 'join' also gives them a seat.
      // The owner may type their PIN instead of the code: that also switches on owner mode.
      const typed = String(args.code || '').trim();
      viaPin = !!ADMIN_PIN && typed === ADMIN_PIN;
      if (!viaPin && (!TABLE_CODE || typed.toUpperCase() !== TABLE_CODE)) {
        await wrong();
        return json({ ok: false, error: 'Zły kod stołu. Zapytaj właściciela o kod.' });
      }
      name = cleanName(args.name);
      if (action === 'join' && !name) return json({ ok: false, error: 'Wpisz imię i nazwisko.' });
      if (action === 'join') {
        // same name = same account (from any phone); a new name = a new account
        const key = nameKey(name);
        await db.from('accounts').upsert({ name_key: key, name }, { onConflict: 'name_key', ignoreDuplicates: true });
        const { data: acc, error: aErr } = await db.from('accounts').select('id, name').eq('name_key', key).maybeSingle();
        if (aErr || !acc) return json({ ok: false, error: 'Błąd serwera: ' + (aErr?.message || 'brak konta') }, 500);
        account = acc.id; name = acc.name;
        const { error: mErr } = await db.from('members').upsert({ uid, name, account });
        if (mErr) return json({ ok: false, error: 'Błąd serwera: ' + mErr.message }, 500);
      } else {
        // only watching: keep the account this phone already has
        await db.from('members').upsert({ uid, name: 'Gość' }, { onConflict: 'uid', ignoreDuplicates: true });
        const { data: m } = await db.from('members').select('account').eq('uid', uid).maybeSingle();
        return json({ ok: true, admin: viaPin || undefined, account: m?.account || uid });
      }
    } else {
      const { data: m } = await db.from('members').select('uid, account').eq('uid', uid).maybeSingle();
      if (!m) return json({ ok: false, error: 'Najpierw wpisz kod stołu.' });
      account = m.account;
    }
    const player = account || uid;

    // optimistic locking: re-read and retry if someone else moved at the same moment
    for (let attempt = 0; attempt < 8; attempt++) {
      const { data: g } = await db.from('games').select('state, version').eq('id', TABLE).maybeSingle();
      const { data: sec } = await db.from('game_secrets').select('secret').eq('id', TABLE).maybeSingle();
      const res = handleAction({
        publicState: g?.state ?? null, secret: sec?.secret ?? null,
        uid: player, action: closing ? 'closeTable' : action, args: action === 'join' ? { ...args, name } : args, isAdmin: isAdmin || closing, now: Date.now(),
      });
      if (!res.ok) return json(res);
      if (res.unchanged) return json({ ok: true, unchanged: true, admin: viaPin || undefined, account: player });
      const { data: v, error } = await db.rpc('save_game', {
        p_id: TABLE, p_expected: g ? g.version : -1, p_state: res.state,
        p_secret: res.secret, p_holes: res.holes ?? null, p_archive: res.archive ?? null,
      });
      if (error) return json({ ok: false, error: 'Błąd serwera: ' + error.message }, 500);
      if (v !== null && (closing || action === 'closeTable')) await db.from('owner_seen').delete().eq('table_id', TABLE);
      if (v !== null) return json({ ok: true, admin: viaPin || undefined, account: player });
      await new Promise((r) => setTimeout(r, 40 + Math.random() * 120));
    }
    return json({ ok: false, error: 'Stół jest zajęty, spróbuj jeszcze raz.' });
  } catch (e) {
    return json({ ok: false, error: 'Błąd serwera: ' + (e as Error).message }, 500);
  }
});
