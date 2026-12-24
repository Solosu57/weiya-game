/* 福利社拉霸機（抽衣服）＋最後亮著的手機（抽手錶）＋得獎名單 */
'use strict';
/* ========== 抽獎設定：要改規則，改這裡 ========== */
const PRIZE = {shirt:'10 週年衣服', shoes:'adidas 跑鞋', watch:'Garmin 手錶'};
const ONE_EACH = true;            // 一人最多中一個獎。要取消就改成 false
const WHO = {s:'學員', f:'親友', v:'合作廠商'};
const SHIRT_WHO = 'sfv', WATCH_WHO = 's';   // 哪些身分可以抽
/* 機會：完成賓果 1 次、完成任務再 1 次 */
const flagOf = p => (room.fl||{})[p.fake ? p.id : p.id.slice(1)]||{};
const chance = p => (flagOf(p).b ? 1 : 0)+(flagOf(p).t ? 1 : 0);
const hasWon = p => !!(room.won||{})[p.id], goneOf = k => (room.out||{})[k]||[];
const eligible = k => list().filter(p => chance(p) > 0 && (k === 'shirt' ? SHIRT_WHO : WATCH_WHO).includes(p.g||'f') && !(ONE_EACH && hasWon(p)) && !goneOf(k).includes(p.id));
/* 沒有人符合時的備案：全場抽，機會一樣 */
const poolFor = k => { const e = eligible(k); if(e.length) return e.map(p => [p,chance(p)]); return list().filter(p => !(ONE_EACH && hasWon(p)) && !goneOf(k).includes(p.id)).map(p => [p,1]); };
/* 依機會加權排序：排第一的人，中獎機率剛好等於「自己的機會 ÷ 全部機會」 */
const rand01 = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return (a[0]+.5)/4294967296; };
const weighted = ps => { const r = weighted0(ps), i = window.RIG ? r.findIndex(p => p.id[0] === 'r') : -1; if(i >= 0){ r.unshift(r.splice(i,1)[0]); window.RIG = false; } return r; };
const weighted0 = ps => ps.map(([p,w]) => [Math.pow(rand01(), 1/w), p]).sort((a,b) => b[0]-a[0]).map(x => x[1]);
const award = (p, k) => { (room.won = room.won||{})[p.id] = k; save(); }, unaward = (id, k) => { delete room.won[id]; ((room.out = room.out||{})[k] = goneOf(k)).push(id); };
const uids = ids => ids.map(i => String(i).slice(1,9));
const btn2 = {};   // 會洗掉名單的按鈕要按兩次
function twice(b, f, txt){ if(btn2.b === b){ clearTimeout(btn2.t); btn2.b = null; b.textContent = btn2.o; f(); return; } if(btn2.b){ clearTimeout(btn2.t); btn2.b.textContent = btn2.o; } btn2.b = b; btn2.o = b.textContent; b.textContent = txt; btn2.t = setTimeout(() => { if(btn2.b === b){ b.textContent = btn2.o; btn2.b = null; } }, 3500); }

/* ========== 觀眾小人（可以站、舉牌、倒下） ========== */
function fanAt(B, dec, p, F, o={}){ const t = time, dim = o.dim, C2 = c => { c = col(c); return dim ? [c[0]*.42+.05,c[1]*.42+.05,c[2]*.42+.06] : c; }, sk = SKIN[Math.floor(p.k*97)%4], up = o.up, g = .06*Math.sin(t*7+p.k*9); if(o.legs) return fanNear(B, dec, p, F, o, C2, sk, g);
  B.ball(F,[0,.5,0],[.4,.52,.3],C2(p.color),.03); B.ball(F,[0,1.5,0],[.46,.43,.43],C2(sk),.03); B.ball(F,[0,1.64,-.07],[.47,.37,.43],C2(HAIRC[Math.floor(p.k*53)%4]),.02);
  for(const q of [-1,1]){ B.ball(F,[q*.16,1.46,.4],[.05,o.sad ? .02 : .07,.03],BLK,0,1); if(o.legs) B.cap(F,[q*.18,.2,0],[q*.2,-.22,o.run ? Math.sin(t*16)*.3*q : 0],.11,C2('#26262C'),.02); B.cap(F,[q*.36,.85,0],up ? [q*.72,1.95+g,.2] : o.arm ? [q*.62,1.75+g*3,.1] : [q*.95,.72,.36],.09,C2(sk),.02); }
  if(o.sign === 0) return; const y = up ? 2.3+g : .62, z = up ? .2 : .42; B.box(F,[0,y,z],[2.42,.74,.05],dim ? '#3A302A' : o.hot ? '#FFDC00' : C.ink,.02); if(!dim) dec(M.mul(F,M.mul(M.t(0,y,z+.035),M.s(2.3,.66,1))),'p'+p.slot); }

/* 走到台前的觀眾：拉近看，所以做細一點 */
function fanNear(B, dec, p, F, o, C2, sk, g){ const up = o.up, dim = o.dim, hair = HAIRC[Math.floor(p.k*53)%4], SKC = C2(sk), T2 = C2(p.color), W = C2('#F4F0E6');
  for(const q of [-1,1]){ B.cap(F,[q*.17,.22,0],[q*.18,-.12,0],.105,SKC,.02); B.ball(F,[q*.17,.24,0],[.17,.16,.17],C2('#26262C'),.02); B.cap(F,[q*.18,-.1,0],[q*.18,-.16,0],.1,W,.02); B.ball(F,[q*.19,-.2,.07],[.13,.09,.2],W,.02); const sh = [q*.3,.88,0], el = up ? [q*.6,1.35,.06] : [q*.62,.72,.12], ha = up ? [q*.72,1.98+g,.2] : [q*.7,.42,.3]; B.cap(F,sh,V.mix(sh,el,.55),.135,T2,.02); B.cap(F,sh,el,.09,SKC,.02); B.cap(F,el,ha,.08,SKC,.02); B.ball(F,ha,[.11,.11,.11],SKC,.02); }
  B.cap(F,[0,.42,0],[0,.8,0],.27,T2,.03); B.ball(F,[0,.82,0],[.33,.2,.25],T2,.03); B.ball(F,[0,.3,0],[.29,.17,.26],C2('#26262C'),.02); B.cap(F,[0,.95,0],[0,1.1,0],.12,SKC,.01); if(!dim){ dec(M.mul(F,M.mul(M.t(0,.7,.285),M.s(.34,.17,1))),'nidy'); }
  B.ball(F,[0,1.5,0],[.46,.44,.43],SKC,.03); for(const q of [-1,1]) B.ball(F,[q*.46,1.46,0],[.07,.1,.08],SKC,.01); B.put('dome',M.mul(F,sc([0,1.58,-.02],[.5,.42,.48])),C2(hair),.02); B.ball(F,[0,1.5,-.12],[.48,.36,.4],C2(hair),.02); for(let i=-2;i<=2;i++) B.ball(F,[i*.16,1.68-Math.abs(i)*.03,.36-Math.abs(i)*.05],[.12,.08,.08],C2(hair),.01);
  for(const q of [-1,1]){ if(o.sad) B.cap(F,[q*.22,1.47,.4],[q*.1,1.43,.42],.018,BLK,0); else { B.ball(F,[q*.16,1.45,.4],[.055,.08,.035],BLK,0,1); B.ball(F,[q*.16+.018,1.49,.432],[.018,.022,.01],'#FFFFFF',0,1); } B.ball(F,[q*.27,1.33,.35],[.075,.04,.04],C2('#E88C6C'),0); } B.ball(F,[0,1.38,.43],[.035,.03,.04],SKC,0); B.ball(F,[0,1.27,.39],up ? [.09,.06,.04] : [.06,.02,.03],'#6A2A1E',0);
  if(o.sign === 0 || dim) return; const y = 2.34+g, z = .2; if(up){ B.box(F,[0,y,z],[2.1,.66,.06],o.hot ? '#FFDC00' : C.ink,.02); dec(M.mul(F,M.mul(M.t(0,y,z+.04),M.s(1.98,.58,1))),'p'+p.slot); } }

/* ========== ① 福利社拉霸機 ========== */
const SX = 1.72, SP = [0,.1,11.7], SF = () => M.mul(M.t(...SP),M.mul(M.ry(Math.PI),M.s(SX,SX,SX))), DR = .5, ND = 14, REEL = [-.69,0,.69], STOP = [3,5.2,7.8];
const slot = () => room.sl;
function slotStart(){ clearAll(); conf = []; room.sl = {m:'ready', t:time, g:0, a:0, w:[], rv:[0,0,0], only:-1, ft:-9, st:[]}; reelFill(); only('slt'); go('slot'); snd.play('stage', .9); snd.play('cheer', .6); slotUI(); }
function reelFill(){ const L = list(); room.sl.st = REEL.map((_,i) => Array.from({length:ND}, (_,k) => L.length ? L[(k*5+i*7)%L.length].id : null)); }
function slotGo(){ const s = slot(); if(s.m !== 'ready') return; s.m = 'pump'; s.t = time; s.g = 0; link.push(); ui(); slotUI(); phone(); snd.play('whistle', .8); snd.music('race'); const k = {}; every(() => { if(room.sl?.m !== 'pump') return; list().forEach(p => { if(p.fake) p.e = clamp((k[p.id] = k[p.id]||.3+Math.random()*.5)*Math.min(1,(time-room.sl.t-1.5)/5)+(Math.random()-.5)*.2,0,1); }); }, 300); }
function slotForce(){ const s = slot(); if(s?.m === 'pump') s.g = 1; }
function slotPick(){ const s = slot(), ws = weighted(poolFor('shirt')); s.w = [0,1,2].map(i => ws[i] ? ws[i].id : null); s.rv = [0,0,0]; s.only = -1; }
function slotTick(dt){ const s = slot(); if(!s) return; const u = time-s.t;
  if(s.m === 'pump'){ const on = list().filter(p => !p.off), avg = on.length ? on.reduce((a,p) => a+p.e, 0)/on.length : 0; s.a += (Math.min(1,avg*1.5)-s.a)*Math.min(1,dt*3); s.g = Math.min(1, s.g+dt*(s.a*.115+(u > 20 ? .07 : 0)+.004)); if(s.a < .3 && u > 3 && time-s.ft > 4.6 && s.g < .92){ s.ft = time; snd.play('squeak', .7); snd.play('boing', .5); later(() => snd.play('thud', .7), 550); } if(s.g >= 1){ s.m = 'pull'; s.t = time; s.hit = 0; slotPick(); slotUI(); snd.play('boing', .9, 1.2); snd.music(null); link.push(); ui(); phone(); } }
  else if(s.m === 'pull'){ if(u > .62 && !s.hit){ s.hit = 1; room.shake = time; snd.play('crash', .8); snd.play('thud', 1); } if(u > 1.05){ s.m = 'spin'; s.t = time; s.tk = 0; s.st = REEL.map((_,i) => { const L = list(), a = Array.from({length:ND}, () => rnd(L)?.id); a[0] = s.w[i]; return a; }); link.push(); ui(); slotUI(); phone(); } }
  else if(s.m === 'spin'){ const D = i => s.only < 0 ? STOP[i] : 3.4; if(time-s.tk > .05+.1*clamp(u/8,0,1)){ s.tk = time; snd.play('roll', .55, .9+Math.random()*.2, .04); }
    REEL.forEach((_,i) => { if(s.rv[i] || (s.only >= 0 && s.only !== i) || u < D(i)) return; s.rv[i] = 1; const p = room.players[s.w[i]]; room.shake = time-.18; snd.play('thud', 1); if(p){ p.pop = 1.2; p.cheer = 1; award(p,'shirt'); snd.play('cheer', .9); snd.play('win', .5, 1.15); } link.push(); slotUI(); phone(); });
    if(u > (s.only < 0 ? STOP[2] : 3.4)+1.1){ s.m = 'show'; s.t = time; s.only = -1; snd.play('win', 1); snd.play('cheer_big', .9); party(); snd.music('lobby'); link.push(); ui(); slotUI(); phone(); save(); } }
  else if(s.m === 'show') s.w.forEach(i => { const p = room.players[i]; if(p) p.cheer = 1; });
  if(s.m === 'pump' && $('slG')){ $('slG').style.width = s.g*100+'%'; const n = Math.round(s.g*100)+'%'; if($('slN').textContent !== n) $('slN').textContent = n; const q = time-s.ft < 2.6 ? 'Solo 拉不動，跌倒了！再用力點！' : s.a > .6 ? '太猛了，Solo 快拉動了！' : s.a > .3 ? '有在動，繼續點！' : '拿起手機，狂點「幫 Solo 拉」！'; if($('slQ').textContent !== q) $('slQ').textContent = q; } }
function slotRedraw(i){ const s = slot(); if(s?.m !== 'show' || !s.w[i]) return; unaward(s.w[i],'shirt'); const n = weighted(poolFor('shirt'))[0]; s.w[i] = n ? n.id : null; s.rv[i] = 0; s.only = i; s.m = 'spin'; s.t = time; s.tk = 0; s.st[i] = Array.from({length:ND}, () => rnd(list())?.id); s.st[i][0] = s.w[i]; conf = []; link.push(); ui(); slotUI(); phone(); }
function slotUI(){ const s = slot(); if(!s) return; const n = eligible('shirt').length, e = $('slt'); let h = '';
  if(s.m === 'ready') h = `<div class="b sk"><h2>福利社拉霸機</h2><p>抽 3 件 ${PRIZE.shirt}<br>大家一起狂點，幫 Solo 把拉桿拉下來！</p><small>${n ? `完成賓果或任務的 ${n} 人都在裡面，兩個都完成機會加倍` : '還沒有人打勾，會改成全場一起抽'}</small></div>`;
  else if(s.m === 'pump' || s.m === 'pull') h = `<div class="b sg"><b id="slN">${Math.round(s.g*100)}%</b><div><i id="slG" style="width:${s.g*100}%"></i></div><p id="slQ">${s.m === 'pull' ? '拉下去啦！' : '拿起手機，狂點「幫 Solo 拉」！'}</p></div>`;
  else h = `<div class="sw">${s.w.map((id,i) => { const p = s.rv[i] && room.players[id]; return `<div class="b ${s.rv[i] ? 'on' : ''}"><small>第 ${i+1} 件</small><b>${s.rv[i] ? (p ? esc(p.name) : '從缺') : '？'}</b>${s.m === 'show' && p ? `<button data-r="${i}">不在場，重抽</button>` : ''}</div>`; }).join('')}</div>${s.m === 'show' ? `<div class="a st">恭喜！上台領 ${PRIZE.shirt}</div>` : ''}`;
  e.innerHTML = h; }
function slotDraw(dec){ const s = slot(), u = time-s.t, F = SF(), BI = M.id(); let lv = 0, sx = -(1.3*SX+.15), po = null, SB = [sx-.35,.1,SP[2]-.25], face = Math.PI/2+.5;
  if(s.m === 'pump') lv = .1+s.g*.42+Math.sin(time*(6+s.a*22))*.05*(.4+s.a); if(s.m === 'pull') lv = u < .5 ? .5*(1-u/.5) : u < .68 ? (u-.5)/.18*1.5 : 1.5; if(s.m === 'spin' && s.only < 0) lv = 1.5*Math.max(0,1-u/.5);
  const lm = M.mul(M.t(1.3,1.12,0),M.mul(M.rx(lv),M.t(-1.3,-1.12,0))), B = new Float32Array(240); for(let k=0;k<15;k++) B.set(M.mul(F, k === 1 ? lm : BI), k*16); if(HDM.slot) HDQ.push({id:'slot', B, mo:0, fx:[1,0,0,0]});
  // 三個滾輪
  REEL.forEach((x,i) => { const D = s.only < 0 ? STOP[i] : 3.4, act = s.m === 'spin' && (s.only < 0 || s.only === i), k = act ? clamp(u/D,0,1) : 1, tot = Math.PI*2*(s.only < 0 ? 4+i*3 : 5); let a = act ? -tot*(1-(1-Math.pow(1-k,2.6))) : 0; if(act && k >= 1) a = Math.sin((u-D)*26)*Math.exp(-(u-D)*7)*.12; if(s.m === 'ready' || s.m === 'pump') a = time*.5+i;
    dyn.put('cyl',M.mul(F,M.mul(M.t(x,1.3,-.03),M.mul(M.rz(Math.PI/2),M.s(DR-.012,.64,DR-.012)))),'#F4E7CB',0); for(let j=0;j<ND;j++){ const g = a+j*Math.PI*2/ND, p = room.players[s.st[i]?.[j]]; if(Math.cos(g) < .3 || !p) continue; dec(M.mul(F,M.mul(M.t(x,1.3,-.03),M.mul(M.rx(-g),M.mul(M.t(0,0,DR),M.s(.62,.205,1))))),'p'+p.slot); } });
  for(const q of [-1,1]) dyn.put('cone',M.mul(F,M.mul(M.t(q*1.08,1.3,.6),M.mul(M.rz(q*Math.PI/2),M.s(.07,.13,.07)))),'#FFDC00',0,1);
  dec(M.mul(F,M.mul(M.t(0,2.18,.252),M.s(1.35,.42,1))),'slotT');
  const fast = s.m === 'spin' || s.m === 'show' || s.m === 'pull'; for(let i=0;i<13;i++){ const g = i/12*Math.PI, on = fast ? (i+Math.floor(time*12))%3 === 0 : (i+Math.floor(time*3))%2; dyn.put('ball',M.mul(F,sc([Math.cos(g)*1.04,1.9+Math.sin(g)*.73,.33],.052)),on ? '#FFE9A0' : '#8A3A1E',0,on ? 1 : 0); }
  // Solo
  let p = SB, G = null; const y0 = .1;
  if(s.m === 'pump' && time-s.ft < 2.7){ const q = knocked(SB, face, time-s.ft, {dx:2.1,dz:-2.3,h:1.6,sp:1}); p = q.p; G = q.F; po = {up:1}; if(time-s.ft < 1.4) bub.push([[p[0],p[1]+2.6,p[2]],'哎唷！']); }
  else if(s.m === 'pump'){ const e = s.a; p = [SB[0],y0+Math.abs(Math.sin(time*(7+e*8)))*.1*(1+e),SB[2]]; po = {push:1, walk:1, ph:time*(5+e*16), amp:.25+e*.55, lean:-.18-.12*Math.sin(time*8)}; if(Math.floor(time/3)%2) bub.push([[p[0],p[1]+3.75,p[2]],e > .6 ? '快動了快動了！' : '好緊啊…幫我！']); }
  else if(s.m === 'pull'){ const k = clamp(u/.6,0,1); p = [SB[0]+.25*k,y0+(u < .6 ? Math.sin(k*Math.PI*.62)*2.2 : Math.max(0,1.9-(u-.6)*9)),SB[2]]; po = u < .6 ? {up:1} : {push:1,walk:1,lean:.35}; }
  else if(s.m === 'spin'){ p = [SB[0]-.7,y0+Math.abs(Math.sin(time*7))*.12,SB[2]-.6]; face = Math.PI*.78; po = {walk:1,ph:time*6,amp:.15}; }
  else { p = [SB[0]-.7,y0+(s.m === 'show' ? Math.abs(Math.sin(time*7))*.45 : 0),SB[2]-.8]; face = s.m === 'show' ? Math.PI : Math.PI*.85; po = s.m === 'show' ? {up:1} : {walk:1,amp:0}; }
  const k = 1.15; drawSolo(dyn, dec, G || M.mul(M.t(...p),M.mul(M.ry(face),M.s(k,k,k))), time, 0, po); podT.push(['solo',[p[0],p[1]+3.45,p[2]]]);
  // 旁邊的教練看熱鬧
  [['mr',3.6],['jh',5.2]].forEach(([id,x],i) => { const h = s.m === 'show' ? Math.abs(Math.sin(time*6+i))*.35 : s.m === 'pump' ? Math.abs(Math.sin(time*5+i))*.15*s.a : 0; drawCoach(dyn, dec, id, M.mul(M.t(x,.1,12.4+i*.4),M.ry(Math.PI+.35)), {arms:s.m === 'show' || (s.m === 'pump' && s.a > .5) ? 'up' : i ? 'flex' : 'hip', wave:time*6+i, t:time, hop:h}); }); }
function showCam(ph){ const t = time; if(ph === 'slot'){ const s = slot(), u = t-s.t, near = s.m === 'spin' && s.only < 0 ? clamp(u/2,0,1) : 0; if(s.m === 'show') return [[.6+Math.sin(t*.3)*.5,4.1,-1.2],[.2,2.7,14],.7]; const w = s.m === 'ready' ? 0 : 1; const e = [-.3+Math.sin(t*.4)*.25+near*.2,2.7-near*.1,3.2+w*.5+near*.9], a = [-.35+near*.35,2.15+near*.1,11.7]; return [shk(e),a,.62]; }
  const L = room.la; if(!L) return [[0,5,-4],[0,4,20],.62]; if(ph === 'end') return [[0,4.6,-3],[0,3.8,18],.62];
  if(['ready','run'].includes(L.m)){ const S = L.ps.slice(0,L.n).map(i => room.players[i]).filter(Boolean).map(p => p.seat); if(!S.length) S.push([0,2,22]); const x0 = Math.min(...S.map(s => s[0]))-2, x1 = Math.max(...S.map(s => s[0]))+2, y0 = Math.min(...S.map(s => s[1])), y1 = Math.max(...S.map(s => s[1]))+2.4, cx = (x0+x1)/2, cy = (y0+y1)/2; const W = Math.max(x1-x0,(y1-y0+2.5)*1.78,10); return [[cx*.8+Math.sin(t*.3)*.6,cy+2.4,-4],[cx,cy+(L.m === 'ready' ? 1.6 : .5),21.5],2*Math.atan(W/2/25.4/1.78)*1.06]; }
  if(L.m === 'gar'){ const x = L.fx[L.ps[0]]?.[0]||0; const u = clamp((t-L.t)/2,0,1); return [[x-1.1+Math.sin(t*.4)*.3,2.3-u*.2,4.6-u*.2],[x-1.55,1.95,12],.6]; }
  return [shk([Math.sin(t*.3)*.4,2.7,3.6]),[0,1.75,12],.62]; }
const shk = e => { const q = time-(room.shake||-9); if(q < 0 || q > .35) return e; const m = (1-q/.35)*.16; return [e[0]+Math.sin(q*90)*m,e[1]+Math.cos(q*80)*m,e[2]]; };

/* ========== ② 最後亮著的手機 ========== */
const nextN = n => n > 3 ? Math.max(3, Math.ceil(n/2)) : n-1;
function lastStart(){ clearAll(); conf = []; smash = []; const ps = weighted(poolFor('watch')).map(p => p.id); room.la = {m:'ready', t:time, ps, n:ps.length, n0:ps.length, r:0, out:{}, fx:{}, all:!eligible('watch').length}; room.prize = null; only('las'); go('last'); snd.play('stage', .9); snd.play('cheer', .7); lastUI(); }
function lastGo(){ const L = room.la; if(L.m !== 'ready' || !L.n) return; L.t = time; snd.music('sprint'); L.dt = time; L.m = L.n <= 3 ? 'down' : 'run'; if(L.m === 'down') spread(); link.push(); ui(); lastUI(); phone(); }
function spread(){ const L = room.la, k = Math.min(3,L.n), X = k === 3 ? [-2.9,0,2.9] : k === 2 ? [-1.9,1.9] : [0]; const o = L.ps.slice(0,k).sort(() => rand01()-.5); o.forEach((id,i) => L.fx[id] = [X[i],.1,12]); }
function cutTo(n, big){ const L = room.la, out = L.ps.slice(n,L.n); out.forEach((id,i) => { L.out[id] = time+(big ? 0 : (i/out.length)*.55); }); L.n = n; L.r++; for(let i=0;i<Math.min(6,out.length);i++) later(() => snd.play('thud', .8, .85+Math.random()*.4), i*95); snd.play('oops', .8); snd.play('cheer', .5); room.shake = time; link.push(); lastUI(); phone(); }
const DUO = {in:2.2, look:3.4, turn:5.6, kick:6.9, end:9.2};
function lastTick(){ const L = room.la; if(!L) return; const u = time-L.t;
  if(L.m === 'run'){ if(L.n <= 3){ if(u > 2.6){ L.m = 'down'; L.t = L.dt = time; spread(); link.push(); phone(); lastUI(); snd.play('boing', .8); } return; } const D = 3.9; const b = Math.floor(u*(u > 2.4 ? 8 : 4)); if(b !== L.b){ L.b = b; snd.play('tap', .6, 1+u*.12); } if(u > D){ cutTo(nextN(L.n)); L.t = time; } }
  else if(L.m === 'down'){ if(L.n === 1){ if(u > 1.8) lastWin(); } else if(L.n === 2){ if(u > 2.4){ L.m = 'duo'; L.t = time; L.ck = 0; link.push(); lastUI(); } } else { const b = Math.floor(u*(u > 4 ? 6 : 2.5)); if(u > 1.4 && b !== L.b){ L.b = b; snd.play('tap', .8, .9+u*.1); } if(u > 6){ cutTo(2,true); L.t = time; } } }
  else if(L.m === 'duo'){ const ev = [[DUO.in,() => { banner(`${coach(champ()).name}教練 來了！`, '他要踢走其中一個'); snd.play('stop', .7); }],[DUO.kick,() => { room.la.flew = room.la.ps[1]; cutTo(1,true); snd.play('boing', 1); snd.play('thud', 1); }],[DUO.kick+FLY,() => { room.shake = time; snd.play('splat', 1); snd.play('crash', .8); }],[DUO.end,lastWin]]; while(room.la.m === 'duo' && ev[L.ck] && u >= ev[L.ck][0]) ev[L.ck++][1](); } }
const champ = () => room.winner || room.rank?.[0]?.id || 'mr';
function lastWin(){ const L = room.la, p = room.players[L.ps[0]]; if(!p) return; L.m = 'gar'; L.t = time; if(!L.fx[p.id]) { L.fx[p.id] = [0,.1,12]; L.dt = time; } award(p,'watch'); only('las'); go('gar'); lastUI(); snd.music(null); fanfare(); snd.play('cheer_big', 1); later(() => snd.play('win', .9, 1.12), 1300); party(); later(party, 2600); later(() => snd.music('lobby'), 6500); }
function lastRedraw(){ const L = room.la; unaward(L.ps[0],'watch'); lastStart(); }
function lastUI(){ const L = room.la, e = $('las'); if(!L) return; const w = room.players[L.ps[0]];
  e.innerHTML = L.m === 'ready' ? `<div class="b sk"><h2>最後亮著的手機</h2><p>${L.n ? `${L.n} 支手機亮著，每一輪暗掉一半<br>最後一支拿走 ${PRIZE.watch}` : '目前沒有人可以抽'}</p><small>${L.all ? '沒有人符合資格，改成全場一起抽' : '完成賓果或任務的學員，兩個都完成機會加倍'}</small></div>` : L.m === 'gar' ? `<div class="gw"><span>最後亮著的手機</span><b>${esc(w.name)}</b><span>帶走 ${PRIZE.watch}！</span></div>` : L.m === 'duo' && L.n === 1 ? '' : `<div class="b ln ${L.m === 'run' ? '' : 'lo'}"><small>還亮著</small><b>${L.n}</b><small>支</small></div>`; }
function lastFan(dec, p){ const L = room.la, i = L.ps.indexOf(p.id), s = p.seat, base = M.mul(M.t(s[0],s[1],s[2]),M.mul(M.ry(Math.PI),M.s(.86,.86,.86))); if(room.phase === 'end'){ const w = hasWon(p), h = Math.abs(Math.sin(time*5+p.k*9))*(w ? .7 : .12); fanAt(fansB,dec,p,M.mul(M.t(0,h,0),base),{up:w,hot:w}); return; }
  if(i < 0){ fanAt(fansB,dec,p,M.mul(M.t(0,-.42,0),base),{sign:0,dim:1}); return; }
  const o = L.out[p.id], f = L.fx[p.id], d = o === undefined ? -1 : time-o;
  if(f && ['down','duo','gar'].includes(L.m)){ const S = 1.22, win = L.m === 'gar', u = clamp((time-L.dt)/1.1-.1,0,1); let q = V.mix([s[0],s[1],s[2]],f,u); q[1] += Math.sin(u*Math.PI)*3+.3; const yaw = Math.PI;
    if(d >= 0 && L.flew !== p.id){ const k = Math.min(1,d/.5), b = Math.sin(Math.min(1,d/.8)*Math.PI)*.5; fanAt(dyn,dec,p,M.mul(M.t(f[0],.28+b*(1-k),f[2]),M.mul(M.ry(yaw),M.mul(M.rx(-1.45*k),M.s(S,S,S)))),{dim:d > .3,sad:1,legs:1}); return; }
    if(d >= 0){ if(d < FLY+STICK+SLIDE) flyFan(dec,p,f,d); return; }
    const jump = win ? Math.abs(Math.sin(time*6))*.55 : L.m === 'duo' ? Math.abs(Math.sin(time*13+p.k*9))*.05 : Math.abs(Math.sin(time*4+p.k*9))*.12; fanAt(dyn,dec,p,M.mul(M.t(q[0],q[1]+jump,q[2]),M.mul(M.ry(yaw),M.s(S,S,S))),{up:1,hot:win||Math.floor(time*6)%2 === 0,legs:1}); return; }
  if(d >= 0){ const k = Math.min(1,d/.42), b = d > .42 ? Math.sin(Math.min(1,(d-.42)/.3)*Math.PI)*.12 : 0; fanAt(fansB,dec,p,M.mul(M.t(s[0],s[1]+.12+b,s[2]),M.mul(M.ry(Math.PI),M.mul(M.rx(-1.5*k*k),M.s(.86,.86,.86)))),{dim:k > .6,sad:1}); return; }
  const u = L.m === 'run' ? time-L.t : 0, hop = Math.abs(Math.sin(time*(4+u*2)+p.k*9))*(.05+u*.03), hot = L.m === 'run' && L.n > 3 ? Math.sin(p.k*61+time*(5+u*3)) > .55 : L.m === 'run'; fanAt(fansB,dec,p,M.mul(M.t(0,hop,0),base),{up:1,hot}); }
function flyFan(dec, p, f, d){ const fw = V.norm(V.sub(cam.at,cam.eye)), rt = V.norm([-fw[2],0,fw[0]]), up = [rt[1]*fw[2]-rt[2]*fw[1], rt[2]*fw[0]-rt[0]*fw[2], rt[0]*fw[1]-rt[1]*fw[0]], fc = Math.atan2(-fw[0],-fw[2]), s1 = clamp((d-FLY-STICK)/SLIDE,0,1), g = V.add(V.add(V.add(cam.eye,V.mul(fw,4.6)),V.mul(rt,f[0] < 0 ? .9 : -.9)),V.mul(up,.15-s1*s1*4.4)); if(s1 >= 1) return;
  if(d < FLY){ const u = d/FLY, m = V.mix([f[0],1.6,f[2]],g,u*u); fanAt(fxB,dec,p,M.mul(M.t(...m),M.mul(M.ry(fc),M.mul(M.rx(-u*Math.PI*4),M.t(0,-1.1,0)))),{arm:1,sign:0,legs:1}); }
  else { const e = d-FLY, sq = Math.exp(-e*7)*Math.cos(e*26); if(!smash.length){ const c = G.project(g); if(c) smash.push({k:0,x:c[0],y:c[1],t:time}); } fanAt(fxB,dec,p,M.mul(M.t(...g),M.mul(M.ry(fc),M.mul(M.rz(.16+Math.sin(e*5)*.05),M.mul(M.s(1.1+sq*.25,1-sq*.2,.4),M.t(0,-1.1,0))))),{arm:1,sign:0,legs:1}); } }
function lastDraw(dec){ const L = room.la; if(!L || room.phase === 'end'){ if(room.phase === 'end') COACH.forEach((c,i) => drawCoach(dyn,dec,c.id,M.mul(M.t(LX[c.id],.1,11.6),M.ry(Math.PI)),{arms:'up',wave:time*6+i,t:time,hop:Math.abs(Math.sin(time*5+i))*.3})); return; }
  if(L.m !== 'duo' && !(L.m === 'gar')) return; const id = champ(), W = L.fx[L.ps[0]], X = L.fx[L.ps[1]]; if(!X || !W) return; const u = L.m === 'gar' ? 99 : time-L.t;
  let x, z = 11.4, face, po = {t:time}; const side = X[0] < W[0] ? -1 : 1, wx = W[0]+side*1.35*1, lx = X[0]-side*1.35; const run = (a,b,k) => { x = a+(b-a)*k; face = b > a ? Math.PI/2 : -Math.PI/2; po = {ph:time*13,amp:1,lean:.14,t:time}; };
  // 先衝向其中一個、猶豫，再回頭把另一個踢飛
  if(u < DUO.in) return; if(u < DUO.look) run(-side*9,wx-side*2.7,Math.min(1,(u-DUO.in)/1.1)); else if(u < DUO.turn){ x = wx-side*2.7; face = Math.PI+Math.sin((u-DUO.look)*2.9)*.9; po = {arms:'cross',t:time}; bub.push([[x,3.7,z],u < DUO.look+1 ? '嗯…' : '踢誰好呢？']); }
  else if(u < DUO.kick){ const k = (u-DUO.turn)/(DUO.kick-DUO.turn); if(k < .45) run(wx-side*2.7,W[0]-side*.3,k/.45); else run(W[0]-side*.3,lx,(k-.45)/.55); z = 11.0; if(k < .45) bub.push([[x,3.7,z],'就是你！']); else bub.push([[x,3.7,z],'騙你的！']); }
  else if(u < DUO.kick+.45){ x = lx; z = 11.6; face = side*Math.PI/2; po = {ph:Math.PI/2,amp:1.25,lean:-.35,t:time,hop:.12}; } else { x = lx; z = 11.8; face = Math.PI; po = {arms:'up',wave:time*7,t:time,hop:Math.abs(Math.sin(time*6))*.3}; }
  drawCoach(dyn,dec,id,M.mul(M.t(x,.1,z),M.ry(face)),po); podT.push([id,[x,3.05,z]]); }

/* ========== 得獎名單 ========== */
function endShow(){ clearAll(); only('fin'); go('end'); endUI(); snd.play('cheer_big', .8); party(); snd.music('lobby'); }
function endUI(){ const by = k => list().filter(p => (room.won||{})[p.id] === k), row = (k,t) => { const w = by(k); return `<div><i>${t}</i><p>${w.map(p => `<b>${esc(p.name)}</b>`).join('') || '<em>還沒抽</em>'}</p></div>`; }; $('fin').innerHTML = `<div class="b fk"><h2>今晚得獎名單</h2>${row('watch',PRIZE.watch)}${row('shoes',PRIZE.shoes)}${row('shirt',PRIZE.shirt)}<small>記得找工作人員領獎</small></div>`; }

/* ========== 手機畫面 ========== */
const inSv = () => (room.sv||[]).includes(ME_ID()), ME_ID = () => String(LIVE.uid||'').slice(0,8);
function myBox(p){ const f = LIVE.flags||{}, n = (f.b ? 1 : 0)+(f.t ? 1 : 0); return `<div class="cb"><p>抽獎機會 <b>${n}</b> 次</p><div><span class="${f.b ? 'on' : ''}">賓果 ${f.b ? '✓' : '還沒'}</span><span class="${f.t ? 'on' : ''}">任務 ${f.t ? '✓' : '還沒'}</span></div><small>${room.lk ? '兌換已經截止，等一下看大螢幕抽獎。' : n ? '工作人員已經幫你登記好了。' : '完成賓果或任務後，到兌換處請工作人員打勾。'}</small></div>`; }
function tapBig(label, cls, f){ return `<div role="button" class="all ${cls}" id="all">${HP}<b>${label}</b><span id="aT"></span><small id="aS">${f||''}</small></div>`; }
function showPhone(ph, p){ const f = room.phase, m = room.sm; live = null; step = null;
  if(f === 'slot'){ const won = inSv(); if(!won && p.wn === 's' && m === 'show') setWn(p,null);
    if(won){ ph.innerHTML = `<div class="mid wn"><h3>${esc(LIVE.tag||p.name)}</h3><div class="huge">你中了！</div><p>上台領 ${PRIZE.shirt}</p></div>`; if(p.wn !== 's'){ setWn(p,'s'); buzz([120,60,120,60,260]); snd.play('win', 1); } return true; }
    if(m === 'pump'){ ph.innerHTML = tapBig('幫 Solo 拉！','go2 pull','整個畫面都能點，看大螢幕'); const b = $('all'); let ts = [], e = 0; step = () => { const n = performance.now(); if(ts.length && n-ts[ts.length-1] < 45) return; ts.push(n); snd.play(ts.length%2 ? 'hitl' : 'hitr', .55, .95+Math.min(.35,ts.length*.03)); buzz(18); kick(b); pop(b, '用力'); }; press(b, step);
      live = () => { const n = performance.now(); ts = ts.filter(t => n-t < 1000); const E = clamp(ts.length/8,0,1); if(Math.abs(E-e) > .04 || (!E && e)){ e = E; net.energy(ME,E); } const t = E > .6 ? '拉桿在動了！' : E > .2 ? '再快一點！' : '快點這裡，狂點！'; if($('aT').textContent !== t) $('aT').textContent = t; }; return true; }
    net.energy(ME,0); ph.innerHTML = `<div class="mid"><h3>${m === 'ready' ? '福利社拉霸機' : m === 'show' ? '恭喜得獎的人！' : '抬頭看大螢幕'}</h3><div class="huge">${m === 'ready' ? '準備' : m === 'show' ? '下一獎還有機會' : '拉霸轉動中'}</div><p>${m === 'ready' ? '等一下狂點手機，幫 Solo 拉拉桿！' : m === 'show' ? '接著是教練應援賽。' : '會是你嗎？'}</p></div>`; return true; }
  if(f === 'last' || f === 'gar'){ const on = inSv(); if(m === 'ready') p.was = on; if(on) p.was = true; if(f === 'gar' && !on && p.wn === 'w') setWn(p,null);
    if(f === 'gar'){ ph.innerHTML = on ? `<div class="mid wn"><h3>${esc(LIVE.tag||p.name)}</h3><div class="huge">你中了！</div><p>最後亮著的手機就是你。<br>上台領 ${PRIZE.watch}！</p></div>` : `<div class="mid dk"><div class="huge">下次再來</div><p>${PRIZE.watch} 被 ${esc(room.pn||'')} 帶走了。</p></div>`; if(on && p.wn !== 'w'){ setWn(p,'w'); buzz([200,80,200,80,400]); snd.play('win', 1); } return true; }
    if(on){ if(p.rn !== room.ln){ if(p.rn !== undefined && m !== 'ready') buzz([40,60,40]); p.rn = room.ln; } ph.innerHTML = `<div role="button" class="all pray" id="all">${HP}<b>你還在！</b><span id="aT">${m === 'ready' ? `${room.ln} 支手機亮著` : `還剩 ${room.ln} 支`}</span><em>祈禱</em><small>一直點，心誠則靈（純氣氛）</small></div>`; const b = $('all'); step = () => { buzz(18); kick(b); pop(b, rnd(['拜託','選我','🙏','亮著']), true); snd.play('tap', .5, .9+Math.random()*.4); }; press(b, step); return true; }
    if(p.was){ ph.innerHTML = '<div class="mid dk"><div class="huge">下次再來</div><p>你的手機暗掉了。<br>抬頭看誰撐到最後！</p></div>'; if(!p.ko){ p.ko = 1; buzz(300); snd.play('oops', .8); } return true; }
    if(p.wn === 's'){ ph.innerHTML = `<div class="mid"><h3>最後亮著的手機</h3><div class="huge">看大螢幕</div><p>你已經抽中衣服了，<br>這一獎幫朋友加油！</p></div>`; return true; }
    ph.innerHTML = `<div class="mid"><h3>最後亮著的手機</h3><div class="huge">看大螢幕</div><p>這一獎是完成賓果或任務的學員才能抽，<br>幫你朋友加油吧！</p></div>`; return true; }
  if(f === 'end'){ ph.innerHTML = `<div class="mid"><div class="huge">${p.wn ? '記得領獎！' : '謝謝你來！'}</div><p>NID 高雄尾牙，明年見。</p></div>`; return true; }
  return false; }

/* 只有試玩版才有：電腦觀眾的勾選、跳段 */
function demoFlag(id){ if(!window.__get('wy/b/'+id)) window.__wr('wy/b/'+id, {b:Math.random() < .55, t:Math.random() < .4}); }
function demoFill(){ let i = 0; while(list().filter(p => p.fake).length < 43 && i < 60){ const id = 'f'+i++; if(room.players[id]) continue; net.join(id, botName(i-1), rnd(COACH).id); demoFlag(id); Object.assign(room.players[id],{fake:true, g:Math.random() < .7 ? 's' : rnd(['f','v'])}); } labels = []; }
function demoJump(k){ clearAll(); slowmo = 0; demoFill(); const me = list().find(p => !p.fake); if(me && k !== 'slot' && !__get('wy/b/'+me.id.slice(1))) __wr('wy/b/'+me.id.slice(1), {b:true, t:false}); if(k === 'slot' && me && !__get('wy/b/'+me.id.slice(1))) __wr('wy/b/'+me.id.slice(1), {b:true, t:false});
  later(() => { const rk = () => { if(!room.rank){ initRace(); COACH.forEach((c,i) => R[c.id].d = 300-i*7); room.rank = leadList().map(r => ({...r})); list().forEach(p => { if(p.fake) p.st = {tap:200+Math.floor(Math.random()*250), miss:Math.floor(Math.random()*2), item:2+Math.floor(Math.random()*6), step:120+Math.floor(Math.random()*300)}; }); } };
    if(k === 'slot') slotStart(); if(k === 'race') intro(); if(k === 'duel'){ rk(); duel(); } if(k === 'shoes'){ rk(); room.gone = []; for(const i in room.won||{}) if(room.won[i] === 'shoes') delete room.won[i]; room.winner = room.winner||(me ? me.coach : 'mr'); win(); } if(k === 'last'){ rk(); room.winner = room.winner||'az'; for(const i in room.won||{}) if(room.won[i] === 'watch') delete room.won[i]; lastStart(); } if(k === 'end'){ rk(); endShow(); } }, 350); }
