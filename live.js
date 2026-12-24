'use strict';
/* 現場版連線：Firebase 即時資料庫。對遊戲來說用法跟試玩版一樣（presence / onPeers）。
   apiKey 是公開的識別碼，不是密碼；誰能改什麼由資料庫規則管。主持人代碼不在這個檔案裡。 */
const LIVE = { cfg:{apiKey:'AIzaSyCnWyE0NgbdTtQBwu973D9lSGr3G7cBl38', authDomain:'nid-weiya.firebaseapp.com', databaseURL:'https://nid-weiya-default-rtdb.asia-southeast1.firebasedatabase.app', projectId:'nid-weiya', appId:'1:651860075816:web:5e002f848c2d9aa47c1c1d'}, code:'' };
(() => { let k = ''; try{ k = localStorage.getItem('nid_host')||''; }catch(e){} const m = location.hash.match(/^#host-([a-z0-9]{8,20})$/); if(m){ k = m[1]; try{ localStorage.setItem('nid_host', k); }catch(e){} history.replaceState(null, '', location.pathname+'#screen'); } LIVE.code = location.hash === '#screen' ? k : ''; })();
const liveSleep = ms => new Promise(r => setTimeout(r, ms)), liveLimit = (p, ms) => Promise.race([p, liveSleep(ms).then(() => { throw Error('timeout'); })]);
function liveScript(src){ return new Promise((y,n) => { const s = document.createElement('script'); s.src = src; s.onload = y; s.onerror = () => { s.remove(); n(Error('load')); }; document.head.append(s); }); }
async function liveRoom(){
  /* Safari 偶爾會卡在開本機資料庫；卡住就改用另一種儲存方式，不要一直等 */
  if(!window.firebase?.app){ const idb = await Promise.race([new Promise(y => { try{ const r = indexedDB.open('nid_probe'); r.onsuccess = () => { r.result.close(); y(true); }; r.onerror = r.onblocked = () => y(false); }catch(e){ y(false); } }), liveSleep(2500).then(() => false)]); if(!idb) try{ Object.defineProperty(window, 'indexedDB', {value:undefined, configurable:true}); }catch(e){} }
  /* 連線元件有兩個來源，一個被擋就換另一個 */
  const S = ['https://www.gstatic.com/firebasejs/10.12.2/firebase-', 'https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-'], get = async (n, ok) => { let er; for(const b of S){ if(ok()) return; try{ await liveLimit(liveScript(b+n+'-compat.js'), 9000); if(ok()) return; }catch(e){ er = e; } } if(!ok()) throw er||Error('load'); };
  await get('app', () => window.firebase?.app); await get('auth', () => firebase.auth); await get('database', () => firebase.database);
  if(!firebase.apps.length) firebase.initializeApp(LIVE.cfg);
  const user = firebase.auth().currentUser || await liveLimit(new Promise((y,n) => { const off = firebase.auth().onAuthStateChanged(u => { if(u){ off(); y(u); } else firebase.auth().signInAnonymously().catch(n); }); }), 12000);
  const uid = user.uid, db = firebase.database(), host = !!LIVE.code, clean = o => JSON.parse(JSON.stringify(o)); LIVE.uid = uid; let err = () => {}, online = null;
  if(host){ await liveLimit(db.ref('hosts/'+uid).set(LIVE.code), 12000); let hv = null, lastO = {}; const known = new Set();
    db.ref('.info/connected').on('value', s => { const on = !!s.val(); if(online && !on) err(); if(on && online === false && hv) db.ref('room/h').set(hv).catch(() => {}); online = on; });
    return { uid, async presence(o){ const {out, ...h} = clean(o), by = {}; (out||[]).forEach(x => (by[x[1].slice(1)] = by[x[1].slice(1)]||[]).push(x)); for(const u in by){ const v = by[u].slice(-3), k = JSON.stringify(v); if(lastO[u] !== k && known.has(u)){ lastO[u] = k; db.ref('room/o/'+u).set(v).catch(() => {}); } } const k = JSON.stringify(h); if(k !== JSON.stringify(hv)){ hv = h; return db.ref('room/h').set(h); } },
      onPeers(f, e){ err = e||err; let was = {}, t = 0, snap = {}; db.ref('room/p').on('value', s => { snap = s.val()||{}; if(!t) t = setTimeout(() => { t = 0; const now = {}, left = []; for(const u in snap){ known.add(u); if(snap[u].on) now[u] = {peer:u, sameTab:false, presence:{...snap[u], r:'p'}}; } for(const u in was) if(!now[u]) left.push(was[u]); was = now; f({peers:Object.values(now), left, joined:[], updated:[]}); }, 40); }, () => err()); } }; }
  const me = db.ref('room/p/'+uid); let all = {}, pend = {}, tm = 0; const flush = () => { clearTimeout(tm); tm = 0; const p = pend; pend = {}; if(Object.keys(p).length) return me.update(p); };
  db.ref('.info/connected').on('value', async s => { online = !!s.val(); if(!online){ LIVE.onNet?.(false); return; } try{ await me.onDisconnect().update({on:false}); await me.update({...all, on:true}); LIVE.onNet?.(true); }catch(e){} });
  return { uid, async presence(o){ const {r, u, ...p} = clean(o); Object.assign(all, p); Object.assign(pend, p); if(Object.keys(p).some(k => k !== 'e')) return flush(); if(!tm) tm = setTimeout(() => flush()?.catch(() => {}), 110); },
    onPeers(f, e){ err = e||err; let h = null, o = []; const go = () => f({peers:[{peer:uid, sameTab:true, presence:{r:'p'}}, ...(h ? [{peer:'host', sameTab:false, presence:{...h, r:'h', out:o}}] : [])], left:[], joined:[], updated:[]}); db.ref('room/h').on('value', s => { h = s.val(); go(); }, () => err()); db.ref('room/o/'+uid).on('value', s => { o = Object.values(s.val()||{}); go(); }, () => {}); } };
}
