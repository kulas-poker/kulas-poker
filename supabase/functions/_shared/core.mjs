// KULAS POKER: server-side action handler (no I/O, so it can be tested anywhere).
// The table state is split in two:
//   publicState: what every player may see (no hole cards except revealed ones)
//   secret:      the hole cards of the current hand (only the server reads it)
import * as G from './logic.mjs';

// a player's account is their full name: case, extra spaces and Polish letters do not matter
// (must match the SQL in migrations/20261117000200_accounts_by_name.sql)
const PL = { 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z' };
export function cleanName(name) { return String(name || '').trim().replace(/\s+/g, ' ').slice(0, 40); }
export function nameKey(name) { return cleanName(name).toLowerCase().replace(/[ąćęłńóśźż]/g, c => PL[c]); }

export function mergeState(publicState, secret) {
  const s = publicState ? structuredClone(publicState) : G.newState();
  G.migrate(s);
  if (s.hand) {
    s.hand.hole = (secret && secret.handNo === s.hand.no && secret.hole) ? structuredClone(secret.hole) : {};
    delete s.hand.revealed;
  }
  return s;
}

export function splitState(full) {
  const pub = structuredClone(full);
  let secret = null;
  if (pub.hand) {
    const h = pub.hand;
    secret = { handNo: h.no, hole: h.hole || {} };
    const revealed = {};
    if (h.result) {
      if (h.result.showdown) h.order.forEach(id => { if (!h.st[id].folded) revealed[id] = h.hole[id]; });
      Object.keys(h.shown || {}).forEach(id => { if (h.hole[id]) revealed[id] = h.hole[id]; });
    }
    h.revealed = revealed;
    delete h.hole;
    delete h.deck;
  }
  return { pub, secret };
}

// Clearing the whole game history needs the owner's PIN AND a separate code. Only its hash is kept here (the repo is public).
export const HISTORY_CODE_HASH = 'eda0ff6b981302e7856e7facfe74b1777f0a5d762b8099c8b9d37b756b915228';
export async function historyCodeOk(code, hashWanted = HISTORY_CODE_HASH) {
  const bytes = new TextEncoder().encode('kulas-poker:' + String(code ?? '').trim());
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('') === hashWanted;
}

export const ADMIN_ACTIONS = new Set(['blinds', 'reset', 'resetRanking', 'kick', 'addBot', 'removeBots', 'closeTable', 'keepOpen']);

// Returns {ok, error?, state?, secret?, holes?} where holes = {handNo, cards:{id:[c,c]}} when a new hand was dealt.
export function handleAction({ publicState, secret, uid, action, args = {}, isAdmin = false, now = Date.now() }) {
  if (!uid) return { ok: false, error: 'Brak zalogowania.' };
  if (ADMIN_ACTIONS.has(action) && !isAdmin) return { ok: false, error: 'Tylko właściciel stołu może to zrobić.' };
  const s = mergeState(publicState, secret);
  const prevNo = s.hand ? s.hand.no : null;
  const seated = !!G.P(s, uid);
  const needSeat = !['join', 'timeout', 'botMove', 'blinds', 'reset', 'resetRanking', 'kick', 'addBot', 'removeBots', 'closeTable', 'keepOpen'].includes(action);
  if (needSeat && !seated) return { ok: false, error: 'Najpierw usiądź przy stole.' };

  let done = false;
  let archive = null;
  switch (action) {
    case 'join': done = G.joinPlayer(s, uid, args.name); if (!done) return { ok: false, error: s.players.length >= G.MAXP ? 'Stół jest pełny.' : 'Wpisz imię i nazwisko.' }; break;
    case 'leave': done = G.leavePlayer(s, uid, now); break;
    case 'deal': G.readyBots(s); done = G.dealHand(s, now); break;
    case 'act': {
      const type = String(args.type || '');
      if (!['fold', 'check', 'call', 'raise', 'allin'].includes(type)) return { ok: false, error: 'Nieznany ruch.' };
      done = G.act(s, uid, type, Number(args.amount) || 0, now);
      if (!done) return { ok: false, error: 'Ten ruch nie jest teraz możliwy.' };
      break;
    }
    case 'rebuy': done = G.rebuy(s, uid); break;
    case 'away': done = G.sitOut(s, uid, now); break;
    case 'back': done = G.sitIn(s, uid); break;
    case 'autofold': done = G.setAutoFold(s, uid, !!args.on, now); break;
    case 'show': done = G.showCards(s, uid); break;
    case 'timeout': done = G.timeoutFold(s, now); break;
    case 'blinds': done = G.setBlinds(s, Number(args.sb), Number(args.bb)); break;
    case 'reset': archive = G.endGame(s, now); done = true; break;
    case 'closeTable': if (!s.players.length && !s.gameStart) break; archive = G.closeTable(s, now); done = true; break;
    case 'keepOpen': done = !!s.keepOpen !== !!args.on; s.keepOpen = !!args.on; break; // owner: do not close the table when I am gone
    case 'resetRanking': done = G.resetRanking(s, !!args.all); break;
    case 'addBot': done = G.addBot(s); if (!done) return { ok: false, error: 'Stół jest pełny.' }; break;
    case 'removeBots': done = G.removeBots(s, now); break;
    case 'botMove': done = G.botMove(s, now); break;   // anyone at the table may nudge a bot; the server decides its move
    case 'kick': done = G.leavePlayer(s, String(args.id || ''), now, true); break; // owner removes a player who is gone
    default: return { ok: false, error: 'Nieznana akcja.' };
  }
  if (!done) return { ok: true, unchanged: true };

  const { pub, secret: newSecret } = splitState(s);
  const out = { ok: true, state: pub, secret: newSecret };
  if (archive) out.archive = archive;
  if (s.hand && s.hand.no !== prevNo) out.holes = { handNo: s.hand.no, cards: structuredClone(s.hand.hole) };
  return out;
}
