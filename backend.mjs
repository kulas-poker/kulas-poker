// Connection to the game server (Supabase). The page talks only to this object.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';

const TABLE = 'main';

export function createBackend(cfg) {
  const sb = createClient(cfg.url, cfg.anonKey, { auth: { persistSession: true, autoRefreshToken: true } });
  let uid = null;
  let account = null; // the player's account (one per full name); the same on every phone
  let pin = null;
  let tableCode = null;
  let skew = 0, bestTrip = Infinity; // server clock minus this phone's clock (from the quickest answer so far)
  const setSkew = (now, t0) => { const t1 = Date.now(), trip = t1 - t0; if (now && trip < bestTrip + 40) { bestTrip = Math.min(bestTrip, trip); skew = Math.round(now - (t0 + t1) / 2); if (Math.abs(skew) < 400) skew = 0; } };
  try { pin = localStorage.getItem('kp-admin-pin'); } catch (_) {}

  const toMsg = r => ({ uid: r.uid, name: r.name, kind: r.kind, text: r.text, sticker: r.sticker, gif: r.gif, at: Date.parse(r.at) });

  async function call(action, args = {}, withPin = pin) {
    const t0 = Date.now();
    const { data, error } = await sb.functions.invoke('game', { body: { action, args, pin: withPin || undefined } });
    if (error) {
      let body = null;
      try { body = await error.context.json(); } catch (_) {}
      if (body && body.error) return { ok: false, error: body.error };
      throw error;
    }
    if (data && data.now) setSkew(data.now, t0);
    if (data && data.account) account = data.account;
    return data || { ok: false };
  }

  return {
    async init() {
      const { data: { session } } = await sb.auth.getSession();
      if (session?.user) { uid = session.user.id; return uid; }
      const { data, error } = await sb.auth.signInAnonymously();
      if (error) throw error;
      uid = data.user.id; return uid;
    },
    async isMember() {
      const { data } = await sb.from('members').select('uid, account').eq('uid', uid).maybeSingle();
      if (data) account = data.account || uid;
      return !!data;
    },
    send: (action, args) => call(action, args),
    account: () => account || uid,
    skew: () => skew,
    async restoreAdmin() {
      if (!pin) return false;
      const r = await call('adminCheck', {}, pin).catch(() => ({ ok: false }));
      if (!r.ok) { pin = null; try { localStorage.removeItem('kp-admin-pin'); } catch (_) {} }
      else tableCode = r.tableCode || null;
      return !!r.ok;
    },
    async adminLogin(p) {
      const r = await call('adminCheck', {}, p).catch(() => ({ ok: false }));
      if (r.ok) { pin = p; tableCode = r.tableCode || null; try { localStorage.setItem('kp-admin-pin', p); } catch (_) {} }
      return !!r.ok;
    },
    adminLogout() { pin = null; tableCode = null; try { localStorage.removeItem('kp-admin-pin'); } catch (_) {} },
    tableCode: () => tableCode,
    async myCards() {
      const { data } = await sb.from('hole_cards').select('hand_no, cards').eq('table_id', TABLE).eq('player_id', account || uid).maybeSingle();
      return data || null;
    },
    async sendChat(m) {
      const { error } = await sb.from('chat').insert({ uid: account || uid, name: m.name, kind: m.kind, text: m.text ?? null, sticker: m.sticker ?? null, gif: m.gif ?? null });
      if (error) throw error;
    },
    async savePhoto(dataUrl) {
      const { error } = await sb.from('profiles').upsert({ uid: account || uid, photo: dataUrl, updated_at: new Date().toISOString() });
      if (error) throw error;
    },
    async uploadGif(file) {
      const ext = (file.name.split('.').pop() || 'gif').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'gif';
      const path = `${uid}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await sb.storage.from('gifs').upload(path, file, { contentType: file.type || undefined });
      if (error) throw error;
      await sb.from('gif_library').insert({ path, added_by: uid });
      return path;
    },
    gifUrl(path) { return sb.storage.from('gifs').getPublicUrl(path).data.publicUrl; },
    async history() {
      const { data, error } = await sb.from('game_history').select('*').eq('table_id', TABLE).order('ended_at', { ascending: false }).limit(60);
      if (error) throw error;
      return (data || []).map(r => ({ startedAt: Date.parse(r.started_at), endedAt: Date.parse(r.ended_at), hands: r.hands, players: r.players || [] }));
    },

    subscribe({ onState, onChat, onPhotos, onGifs, onStatus, onPresence }) {
      let chat = [], photos = {}, gifs = [];
      let version = -1, joined = false, ch = null, retry = 0;
      const gotState = (state, v) => { if (v !== undefined && v !== null) { if (v <= version) return; version = v; } onState(state); }; // an older answer must not undo a newer move
      const loadState = async () => {
        const { data, error } = await sb.from('games').select('state, version').eq('id', TABLE).maybeSingle();
        if (error) return; // a hiccup in the connection is not an empty table
        gotState(data ? data.state : null, data ? data.version : undefined);
      };
      const loadChat = async () => {
        const { data } = await sb.from('chat').select('*').order('id', { ascending: false }).limit(120);
        chat = (data || []).reverse().map(toMsg); onChat(chat);
      };
      const loadPhotos = async () => {
        const { data } = await sb.from('profiles').select('uid, photo');
        photos = {}; (data || []).forEach(r => { if (r.photo) photos[r.uid] = r.photo; }); onPhotos(photos);
      };
      const loadGifs = async () => {
        const { data } = await sb.from('gif_library').select('path').order('at', { ascending: true }).limit(200);
        gifs = (data || []).map(r => r.path); onGifs(gifs);
      };
      const all = () => Promise.all([loadState(), loadChat(), loadPhotos(), loadGifs()]).catch(() => {});

      // presence: who has the app open right now (a closed browser drops out after a few seconds)
      const connect = () => {
      if (ch) { const old = ch; ch = null; sb.removeChannel(old).catch(() => {}); }
      const me = ch = sb.channel('kulas', { config: { presence: { key: account || uid } } });
      me.on('presence', { event: 'sync' }, () => { if (me === ch && onPresence) onPresence(Object.keys(me.presenceState())); })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'games', filter: `id=eq.${TABLE}` },
          p => { if (p.new && p.new.state) gotState(p.new.state, p.new.version); })
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat' },
          p => { chat = chat.concat(toMsg(p.new)).slice(-120); onChat(chat); })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' },
          p => { if (p.new && p.new.uid) { photos = { ...photos, [p.new.uid]: p.new.photo }; onPhotos(photos); } })
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'gif_library' },
          p => { gifs = gifs.concat(p.new.path); onGifs(gifs); })
        .subscribe(status => {
          if (me !== ch) return;
          if (status === 'SUBSCRIBED') { joined = true; retry = 0; all(); onStatus && onStatus(true); me.track({ at: Date.now() }).catch(() => {}); }
          else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
            const was = joined; joined = false; if (was || !retry) onStatus && onStatus(false);
            setTimeout(() => { if (me === ch && !joined) connect(); }, Math.min(15000, 1500 * 2 ** retry++));
          }
        });
      };
      connect();
      all();
      call('time').catch(() => {});
      // safety net: phones put apps to sleep, so re-read when the app comes back; every 20 s, or every 3 s while the live line is down
      const wake = () => { if (document.hidden) return; all(); if (!joined) connect(); };
      document.addEventListener('visibilitychange', wake);
      window.addEventListener('online', wake);
      let ticks = 0;
      setInterval(() => { ticks++; if (!document.hidden && (!joined || ticks % 7 === 0)) loadState().catch(() => {}); }, 3000);
    },
  };
}
