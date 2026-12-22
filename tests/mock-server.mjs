// Local stand-in for Supabase, for automated tests only. Runs the real game core (core.mjs).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { handleAction, cleanName, nameKey, historyCodeOk } from '../supabase/functions/_shared/core.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const TABLE_CODE = 'TEST', ADMIN_PIN = '1234';
// tests use their own history code (9999), so the real one is not written anywhere in this public repo
const TEST_HISTORY_HASH = '8e5d69138eab210283b4c7b527b5cdb5ced974df988f21ca68a1e4ca46cc7d66';
const db = { accounts: new Map(), acc: new Map(), history: [], pub: null, secret: null, holes: null, members: new Set(), chat: [], photos: {}, gifs: [] };
const clients = new Set();
const onlineUids = new Map(); // uid -> open pages (like Supabase presence)
const push = (type) => { for (const res of clients) res.write(`data: ${type}\n\n`); };
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.mp4': 'video/mp4' };

async function api(route, body, q) {
  if (route === 'send') {
    const { uid, action, pin } = body; let args = body.args || {};
    const isAdmin = String(pin || '') === ADMIN_PIN;
    if (action === 'ownerHere' || action === 'ownerGone') return { ok: true, unchanged: true };
    if (action === 'time') return { ok: true, now: Date.now() };
    if (action === 'clearHistory') {
      if (!isAdmin) return { ok: false, error: 'Tylko właściciel stołu może to zrobić.' };
      if (!(await historyCodeOk(args.code, TEST_HISTORY_HASH))) return { ok: false, error: 'Zły kod. Historia nie została usunięta.' };
      const n = db.history.length; db.history = []; return { ok: true, deleted: n };
    }
    if (action === 'adminCheck') return isAdmin ? { ok: true, tableCode: TABLE_CODE } : { ok: false };
    if (action === 'enter' || action === 'join') {
      const typed = String(args.code || '').trim(); var viaPin = typed === ADMIN_PIN;
      if (!viaPin && typed.toUpperCase() !== TABLE_CODE) return { ok: false, error: 'Zły kod stołu. Zapytaj właściciela o kod.' };
      db.members.add(uid);
      if (action === 'enter') return { ok: true, admin: viaPin || undefined, account: db.acc.get(uid) || uid };
      // same name = same account, like the real server
      const name = cleanName(args.name); if (!name) return { ok: false, error: 'Wpisz imię i nazwisko.' };
      const key = nameKey(name);
      if (!db.accounts.has(key)) db.accounts.set(key, { id: 'a-' + Math.random().toString(36).slice(2, 10), name });
      db.acc.set(uid, db.accounts.get(key).id); args = { ...args, name: db.accounts.get(key).name };
    } else if (!db.members.has(uid)) return { ok: false, error: 'Najpierw wpisz kod stołu.' };
    const player = db.acc.get(uid) || uid;
    const r = handleAction({ publicState: db.pub, secret: db.secret, uid: player, action, args, isAdmin, now: Date.now() });
    if (r.ok && !r.unchanged) { db.pub = r.state; db.secret = r.secret; if (r.holes) db.holes = r.holes; if (r.archive) db.history.unshift(r.archive); push('state'); }
    return { ok: r.ok, error: r.error, account: r.ok ? player : undefined, admin: (r.ok && typeof viaPin !== 'undefined' && viaPin) || undefined };
  }
  const uid = q.get('uid');
  if (!db.members.has(uid)) return { error: 'not member' };
  const me = db.acc.get(uid) || uid;
  if (route === 'state') return { state: db.pub };
  if (route === 'cards') return db.holes && db.holes.cards[me] ? { hand_no: db.holes.handNo, cards: db.holes.cards[me] } : null;
  if (route === 'chat') { if (body) { db.chat.push({ ...body, uid: me, at: Date.now() }); push('chat'); return { ok: true }; } return db.chat.slice(-120); }
  if (route === 'photos') { if (body) { db.photos[me] = body.photo; push('photos'); return { ok: true }; } return db.photos; }
  if (route === 'member') return { member: true };
  if (route === 'presence') return { online: [...onlineUids.keys()] };
  if (route === 'history') return db.history.slice(0, 60);
  return { error: 'unknown' };
}

export function start(port = 0) {
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x');
    if (u.pathname === '/api/events') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
      const pu = u.searchParams.get('uid');
      if (pu) onlineUids.set(pu, (onlineUids.get(pu) || 0) + 1);
      clients.add(res); push('presence');
      req.on('close', () => { clients.delete(res); if (pu) { const n = (onlineUids.get(pu) || 1) - 1; if (n > 0) onlineUids.set(pu, n); else onlineUids.delete(pu); } push('presence'); }); return;
    }
    if (u.pathname.startsWith('/api/')) {
      let data = '';
      req.on('data', c => data += c);
      req.on('end', async () => {
        const route = u.pathname.slice(5);
        if (route === 'member') { const uid = u.searchParams.get('uid'); res.end(JSON.stringify({ member: db.members.has(uid), account: db.acc.get(uid) || uid })); return; }
        const out = await api(route, data ? JSON.parse(data) : null, u.searchParams);
        res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(out));
      });
      return;
    }
    let f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (u.pathname === '/') f = path.join(ROOT, 'index.html');
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => server.listen(port, () => r(server)));
}
