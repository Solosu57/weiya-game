/* 場景：眷村操場、看台、福利社，以及四位教練的 3D 角色 */
'use strict';
const A = 18, RR = 13, PER = 4*A + 2*Math.PI*RR, LANE = 1.75, HALF = 3.9, FIN = 26;   // 終點線在主直道
const LANES = {jh:-1.5, mr:-.5, cj:.5, az:1.5};
function track(d, off=0){   // 跑了 d 公尺後的位置與方向（逆時針，主直道朝 +x）
  let s = ((d+FIN)%PER+PER)%PER, r = RR+off, c = Math.PI*RR;
  if(s < 2*A) return {p:[-A+s,0,r], f:[1,0,0]};
  s -= 2*A; if(s < c){ const a = s/RR; return {p:[A+Math.sin(a)*r,0,Math.cos(a)*r], f:[Math.cos(a),0,-Math.sin(a)]}; }
  s -= c; if(s < 2*A) return {p:[A-s,0,-r], f:[-1,0,0]};
  s -= 2*A; const a = s/RR; return {p:[-A-Math.sin(a)*r,0,-Math.cos(a)*r], f:[-Math.cos(a),0,Math.sin(a)]};
}
const C = {red:'#C5281C',teal:'#0F6B66',cream:'#F4E7CB',pale:'#FBF3DF',ink:'#2A1A12',mus:'#E5A823',grass:'#8FAE5D',grass2:'#7E9F50',brick:'#B5533A',tile:'#7A3B2C',wood:'#8A5A33',grey:'#B8AC98',leaf:'#4F7F45',leaf2:'#5F9450'};

/* ---- 招牌貼圖 ---- */
const REG = {}; const AT = 2048, SLOT = {w:256,h:76};   // 上半是招牌，下半是觀眾名牌
function makeAtlas(cv){
  cv.width = cv.height = AT; for(let i=0;i<96;i++) REG['p'+i] = [((i%8)*256+1)/AT,(1024+Math.floor(i/8)*78+1)/AT,254/AT,74/AT]; const x = cv.getContext('2d'); x.clearRect(0,0,AT,AT);
  const serif = '"Noto Serif TC","Songti TC",serif', arch = 'Archivo,"Arial Black",sans-serif';
  const r = (n,X,Y,w,h,f) => { REG[n] = [(X+1)/AT,(Y+1)/AT,(w-2)/AT,(h-2)/AT]; x.save(); x.beginPath(); x.rect(X,Y,w,h); x.clip(); x.translate(X,Y); f(w,h); x.restore(); };
  const sign = (bg,fg,t,size,font=serif,bd=C.ink) => (w,h) => { x.fillStyle = bg; x.fillRect(0,0,w,h); if(bd){ x.strokeStyle = bd; x.lineWidth = 12; x.strokeRect(0,0,w,h); } x.fillStyle = fg; x.font = `900 ${size}px ${font}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t,w/2,h/2+size*.04,w-26); };
  r('gate',0,0,768,128,sign(C.red,C.cream,'終點・福利社前集合',76)); r('shop',0,128,384,128,sign(C.mus,C.ink,'福利社',92)); r('nidb',384,128,384,128,sign(C.ink,'#FFDC00','NID RUN CLUB',52,arch)); r('wei',0,256,384,128,sign(C.teal,C.cream,'高雄尾牙',84)); r('duel',384,256,384,128,sign(C.cream,C.red,'教練對決',84));
  r('nidk',768,0,192,96,(w,h)=>{ x.fillStyle = '#2A1A12'; x.font = `900 84px ${arch}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NID',w/2,h/2+6,w-6); });
  r('nidy',768,96,192,96,(w,h)=>{ x.fillStyle = '#FFDC00'; x.font = `900 84px ${arch}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NID',w/2,h/2+6,w-6); });
  r('vee',768,192,192,192,(w,h)=>{ x.strokeStyle = '#232B55'; x.lineWidth = 15; x.lineJoin = 'round'; for(let a=0;a<4;a++)for(let b=0;b<4;b++){ x.beginPath(); x.moveTo(8+a*48,16+b*48); x.lineTo(24+a*48,38+b*48); x.lineTo(40+a*48,16+b*48); x.stroke(); } });
  r('win',0,384,128,128,(w,h)=>{ x.fillStyle = '#F7D27A'; x.fillRect(0,0,w,h); x.strokeStyle = C.teal; x.lineWidth = 10; x.strokeRect(0,0,w,h); x.lineWidth = 7; x.beginPath(); x.arc(64,64,30,0,7); x.moveTo(64,0); x.lineTo(64,128); x.moveTo(0,64); x.lineTo(128,64); x.moveTo(0,0); x.lineTo(42,42); x.moveTo(128,0); x.lineTo(86,42); x.moveTo(0,128); x.lineTo(42,86); x.moveTo(128,128); x.lineTo(86,86); x.stroke(); });
  r('door',128,384,96,128,(w,h)=>{ x.fillStyle = '#3F6E8C'; x.fillRect(0,0,w,h); x.strokeStyle = C.ink; x.lineWidth = 9; x.strokeRect(0,0,w,h); x.fillStyle = C.mus; x.beginPath(); x.arc(76,70,7,0,7); x.fill(); });
  r('spring',224,384,64,128,(w,h)=>{ x.fillStyle = C.red; x.fillRect(4,4,w-8,h-8); x.fillStyle = '#FFDC00'; x.font = `900 40px ${serif}`; x.textAlign = 'center'; x.fillText('跑',32,54); x.fillText('起',32,104); });
  r('slotT',1024,0,640,200,(w,h)=>{ x.fillStyle='#C5281C'; x.font=`900 120px ${serif}`; x.textAlign='center'; x.textBaseline='middle'; x.fillText('福利社拉霸',w/2,h/2+6,w-20); });
  ['1','2','3','4'].forEach((n,i)=>r('n'+n,288+i*96,384,96,128,(w,h)=>{ x.fillStyle = C.cream; x.font = `900 108px ${serif}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n,w/2,h/2+4); }));
  r('plan',0,512,256,320,(w,h)=>{ x.fillStyle = '#FFFDF4'; x.fillRect(0,0,w,h); x.strokeStyle = C.ink; x.lineWidth = 10; x.strokeRect(0,0,w,h); x.fillStyle = C.red; x.fillRect(5,5,w-10,74); x.fillStyle = C.cream; x.font = `900 46px ${serif}`; x.textAlign = 'center'; x.fillText('間歇課表',w/2,58); x.fillStyle = C.ink; x.font = `900 50px ${arch}`; ['400m x 12','800m x 6','1K x 5'].forEach((t,i)=>x.fillText(t,w/2,140+i*66,w-30)); });
  r('gel',256,512,192,320,(w,h)=>{ x.fillStyle = '#FFDC00'; x.fillRect(0,0,w,h); x.fillStyle = C.red; x.fillRect(0,0,w,70); x.fillStyle = C.ink; x.font = `900 62px ${serif}`; x.textAlign = 'center'; ['能','量','膠'].forEach((t,i)=>x.fillText(t,w/2,142+i*70)); });
  r('tat',480,512,256,256,(w,h)=>{ x.strokeStyle = x.fillStyle = '#27323C'; x.lineCap = x.lineJoin = 'round'; x.lineWidth = 16; const P = d => x.stroke(new Path2D(d));
    P('M88 118Q30 112 22 48Q60 84 104 80M168 118Q226 112 234 48Q196 84 152 80'); P('M88 80Q128 58 168 80L176 128Q160 150 154 196Q128 226 102 196Q96 150 80 128Z'); x.beginPath(); x.ellipse(104,126,12,16,.4,0,7); x.ellipse(152,126,12,16,-.4,0,7); x.fill(); x.lineWidth = 7; P('M120 176L128 158L136 176M112 204L112 220M128 208L128 226M144 204L144 220');
    P('M40 236Q34 184 66 150M66 150Q74 194 40 236M216 236Q222 184 190 150M190 150Q182 194 216 236M128 52L128 14M112 38L128 14L144 38'); });
  r('chk',672,384,96,128,(w,h)=>{ for(let a=0;a<6;a++)for(let b=0;b<8;b++){ x.fillStyle = (a+b)%2 ? '#fff' : '#241812'; x.fillRect(a*16,b*16,16,16); } });
}

/* ---- 不會動的場景 ---- */
const gateB = new Batch(), GATED = [];   // 拱門分開放，進場畫面不畫，才不會擋到名牌
const stat = new Batch(), flatB = new Batch(), DECALS = [];
const I = M.id();
function sign(name, p, yaw, w, h, tilt=0){ DECALS.push([M.mul(M.mul(M.t(...p),M.mul(M.ry(yaw),M.rx(tilt))),M.s(w,h,1)), name]); }
function buildScene(){
  const g = (p,s,c,k='box',o=0,flat=0) => (o ? stat : flatB).put(k,sc(p,s),c,o,flat);
  g([0,-.2,0],[260,.3,260],'#CDB37E');
  // 跑道：一層一層疊上去的橢圓
  const disk = (r,c,y) => { for(const s of [-1,1]) g([s*A,y,0],[r,.02,r],c,'disk'); g([0,y,0],[2*A,.02,2*r],c); };
  disk(RR+HALF+.5,C.pale,-.028); disk(RR+HALF,C.red,-.014); for(let i=1;i<4;i++){ const r=RR+HALF-i*HALF/2; disk(r+.06,C.cream,-.006+i*.012); disk(r-.06,C.red,i*.012); } disk(RR-HALF+.18,C.cream,.044); disk(RR-HALF,C.grass,.056);
  for(let i=-3;i<=3;i++) g([i*6,.062,0],[3,.02,2*(RR-HALF)-.1],C.grass2);
  const fx=-A+FIN; sign('chk',[fx,.075,RR],0,1.5,HALF*2,-Math.PI/2);
  // 終點拱門
  { const q=(p,s,c,k='box',f=0)=>gateB.put(k,sc(p,s),c,.05,f); for(const z of [RR-HALF-.4,RR+HALF+.4]){ q([fx,2.6,z],[.42,5.2,.42],C.teal); q([fx,.25,z],[.9,.5,.9],C.mus); }
    q([fx,5.6,RR],[.4,1.5,HALF*2+1.6],C.red); const n=DECALS.length; sign('gate',[fx+.22,5.6,RR],Math.PI/2,HALF*2+1.3,1.35); sign('gate',[fx-.22,5.6,RR],-Math.PI/2,HALF*2+1.3,1.35); GATED.push(...DECALS.splice(n));
    for(let i=0;i<9;i++) q([fx,6.55,RR-HALF-.5+i*1.1],.2,i%2?C.mus:C.cream,'ball',1); }
  // 看台
  for(let r=0;r<5;r++){ g([0,.35+r*.675,20+r*1.75],[38,.7+r*1.35,1.75],r%2?C.pale:'#E9D6AE','box',.05); }
  g([0,1.1,28.9],[39,2.2,.4],C.teal,'box',.05); for(const x of [-19,-9.5,0,9.5,19]) g([x,5.3,28.4],[.35,10.6,.35],C.teal,'box',.05);
  for(let i=0;i<16;i++) stat.put('box',M.mul(M.t(-18.75+i*2.5,10.4,24.4),M.mul(M.rx(-.16),M.s(2.5,.18,10))),i%2?C.red:C.cream,.04);
  const ads=['nidb','wei','duel','nidb','wei','duel']; ads.forEach((n,i)=>{ const x=-15+i*6; g([x,.62,18.6],[5.6,1.24,.22],C.ink,'box',.03); sign(n,[x,.62,18.47],Math.PI,5.4,1.1); });
  // 後直道外的眷村房子
  const wall=[C.pale,'#EBC9A0','#D9E3D0','#F0D9B8','#E3B99B'], roof=[C.tile,C.brick,'#5B4A44',C.tile];
  const house=(x,z,w,h,d,yaw,k)=>{ const F=M.mul(M.t(x,0,z),M.ry(yaw)),o=(geo,p,s,c,ol=.06)=>stat.put(geo,M.mul(F,sc(p,s)),c,ol); o('box',[0,h/2,0],[w,h,d],wall[k%5]); o('box',[0,.35,0],[w+.1,.7,d+.1],C.brick,.04); o('roof',[0,h,0],[w+1,1.7,d+1.4],roof[k%4]); if(k%3===0) o('box',[w*.25,h+1.2,-.4],[.6,1.7,.6],C.brick);
    const s=(n,p,a,b)=>DECALS.push([M.mul(F,M.mul(M.t(...p),M.s(a,b,1))),n]); s('door',[-w*.25,.95,d/2+.06],1.15,1.8); s('win',[w*.22,1.65,d/2+.06],1.3,1.3); s('spring',[-w*.25-.95,1.5,d/2+.06],.42,.95); };
  for(let i=0;i<9;i++) house(-34+i*8.6,-26-(i%2)*2.2,6.6,3+(i%3)*.5,5.4,0,i); for(let i=0;i<8;i++) house(-32+i*9,-36-(i%3),7.2,4.4+(i%2),5.6,0,i+2);
  for(let i=0;i<4;i++){ house(40+(i%2)*2,-15+i*9,6.4,3.2+(i%2)*.6,5.4,-Math.PI/2,i+1); house(-40-(i%2)*2,-15+i*9,6.4,3.2+(i%2)*.6,5.4,Math.PI/2,i+3); }
  // 遠方：山與樓
  [[-60,-90,26,16],[-25,-98,36,22],[25,-100,42,18],[70,-92,34,24]].forEach(([x,z,w,h],i)=>g([x,-1,z],[w,h,12],i%2?'#5E8F80':'#4C7F76','dome'));
  for(let i=0;i<14;i++){ const h=9+(i*7%5)*3; g([-66+i*10,h/2,-68],[6,h,6],i%2?'#C98F6C':'#D9A67C'); } g([14,15,-72],[7,30,7],'#C27F62'); g([14,34,-72],[4,9,4],'#C27F62'); g([14,41,-72],[.7,7,.7],'#C27F62');
  // 福利社
  { const F=M.mul(M.t(27,0,19.5),M.ry(-2.35)),o=(k,p,s,c,ol=.05)=>stat.put(k,M.mul(F,sc(p,s)),c,ol); o('box',[0,1.9,0],[8,3.8,5],C.pale); o('box',[0,4.4,2.3],[7.4,1.3,.3],C.mus); o('box',[0,.8,2.8],[6.4,1.6,.9],C.wood); o('box',[0,4,0],[8.6,.4,5.8],C.brick);
    for(let i=0;i<8;i++) stat.put('box',M.mul(M.mul(F,M.t(-3.5+i,3.1,3.5)),M.mul(M.rx(.42),M.s(1,.12,2.2))),i%2?C.cream:C.red,.03); for(let i=0;i<7;i++){ o('cyl',[-2.7+i*.9,1.95,2.8],[.2,.7,.2],[C.red,C.mus,C.teal,'#D77FA1'][i%4],.03); }
    DECALS.push([M.mul(F,M.mul(M.t(0,4.4,2.47),M.s(7,1.15,1))),'shop']); }
  // 大榕樹、路樹、燈串
  const tree=(x,z,s)=>{ g([x,1.3*s,z],[.42*s,2.6*s,.42*s],C.wood,'cyl',.05); [[0,3.6,0,1.9],[1.2,3.1,.4,1.3],[-1.2,3.2,-.3,1.35],[.2,3,1.2,1.2]].forEach(([a,b,c,r],i)=>g([x+a*s,b*s,z+c*s],[r*s,r*.85*s,r*s],i%2?C.leaf2:C.leaf,'ball',.06)); };
  tree(-9,-2.5,1.35); tree(8,-3,1); [[-30,14],[-32,24],[-26,30],[36,30],[44,20],[-22,-21],[22,-21],[0,-21.5]].forEach(([x,z],i)=>tree(x,z,1+(i%3)*.25));
  g([1,.45,-3],[1.5,.12,1.5],C.wood,'cyl',.04); g([1,.22,-3],[.25,.45,.25],C.wood,'cyl',.03); for(let i=0;i<4;i++){ const a=i*1.57+.6; g([1+Math.cos(a)*2.3,.25,-3+Math.sin(a)*2.3],[.38,.5,.38],[C.red,C.teal][i%2],'cyl',.04); }
  const posts=[]; for(let i=0;i<14;i++){ const a=track(i*PER/14,HALF+1.5).p; if(a[2]>14&&Math.abs(a[0])<21) continue; posts.push(a); g([a[0],2.6,a[2]],[.12,5.2,.12],C.ink,'cyl'); }
  for(let i=0;i<posts.length;i++){ const a=posts[i],b=posts[(i+1)%posts.length]; if(V.len(V.sub(a,b))>22) continue; for(let k=1;k<9;k++){ const t=k/9,p=V.mix(a,b,t); g([p[0],5.1-Math.sin(t*Math.PI)*.9,p[2]],.17,[C.mus,'#F7D27A',C.red][k%3],'ball',0,1); } }
}
const SEATS = []; for(let r=0;r<5;r++) for(let c=0;c<16;c++) SEATS.push([-15.9+c*2.12+(r%2 ? .3 : -.3),.7+r*1.35,19.9+r*1.75]);

/* ---- 教練角色。F：人物座標（腳底為原點，面向 +z）。po：姿勢 ---- */
const LOOK = {jh:{sk:'#B9773F',top:'#F2B705',ar:.15,shoe:'#FFFFFF'},mr:{sk:'#F0C49B',top:'#F7C61C',ar:.1,shoe:'#FFFFFF',sl:1},cj:{sk:'#DDA372',top:'#F05FA8',ar:.12,shoe:'#58B7E8'},az:{sk:'#E6B486',top:'#3A3532',ar:.11,shoe:'#FFFFFF',sl:1}};
const BLK='#1D1613';
var drawCoach = function(B, dec, id, F, po){
  const L=LOOK[id], ph=po.ph||0, am=po.amp||0, bob=Math.abs(Math.sin(ph))*.13*am+(po.hop||0); F=M.mul(F,M.t(0,bob,0));
  const U=M.mul(F,M.mul(M.t(0,.85,0),M.mul(M.rx((po.lean||0)),M.t(0,-.85,0))));   // 上半身可前傾
  for(const s of [-1,1]){ const q=ph+(s>0?Math.PI:0), a=Math.sin(q)*1.05*am+(po.soft?Math.sin(po.t*17+s)*.25:0), bend=(.25+1.35*Math.max(0,Math.cos(q)))*am+(po.soft?.75:0), b=a-bend, h=[s*.19,.82,0], k=[h[0],h[1]-Math.cos(a)*.38,Math.sin(a)*.38], f=[k[0],k[1]-Math.cos(b)*.36,k[2]+Math.sin(b)*.36];
    B.cap(F,h,k,.125,L.sk); B.cap(F,k,f,.105,L.sk); const S=M.mul(F,M.mul(M.t(...f),M.rx(-b*.7))); B.ball(S,[0,-.02,.09],[.14,.115,.25],L.shoe);
    // 手臂
    let sh=[s*(.34+L.ar*.3),1.36,0], el, ha; const w=po.wave||0;
    if(po.arms==='up'){ el=[s*.62,1.62+Math.sin(w+s)*.05,.05]; ha=[s*.66+Math.sin(w*1.3)*.08,2.02,.1]; }
    else if(po.arms==='flex'){ el=[s*.74,1.42,.02]; ha=[s*.62,1.84+Math.sin(w)*.04,.12]; }
    else if(po.arms==='cross'){ el=[s*.5,1.1,.22]; ha=[-s*.16,1.2+s*.05,.42]; }
    else if(po.arms==='hip'){ el=[s*.68,1.1,-.08]; ha=[s*.36,.92,.12]; }
    else { const c=-Math.sin(q)*.95*am, u=.3; el=[sh[0]+s*.08,sh[1]-Math.cos(c)*u,Math.sin(c)*u]; ha=[el[0]-s*.08*am,el[1]+(am?.1+Math.max(0,c)*.22:-.26),el[2]+(am?.26:.06)]; }
    B.cap(U,sh,el,L.ar,L.sk); B.cap(U,el,ha,L.ar*.88,L.sk); B.ball(U,ha,L.ar*1.15,L.sk); if(L.sl) B.cap(U,sh,V.mix(sh,el,.62),L.ar+.045,L.top); if((id==='mr'||id==='cj')&&s>0) B.cap(U,V.mix(el,ha,.55),V.mix(el,ha,.72),L.ar+.03,'#111111',0); }
  B.ball(F,[0,.86,0],[.35,.24,.28],'#26211F'); const wd=id==='jh'?.42:.35; B.ball(U,[0,1.2,0],[wd,.38,.28],L.top); 
  const D=(n,p,w,h,rx=0,ry=0)=>dec(M.mul(M.mul(U,M.t(...p)),M.mul(M.ry(ry),M.mul(M.rx(rx),M.s(w,h,1)))),n);
  if(id==='cj'){ D('vee',[0,1.2,.292],.5,.5); D('vee',[0,1.2,-.292],.5,.5,0,Math.PI); } else { const n=id==='az'?'nidy':'nidk'; D(n,[0,1.2,.293],.44,.22); D(n,[0,1.2,-.293],.44,.22,0,Math.PI); }
  if(id==='jh') for(let i=-3;i<=3;i++) B.ball(U,[i*.075,1.42-(.09-i*i*.008),.235+(.03-Math.abs(i)*.012)],.038,'#FFE27A',.012);
  // 頭
  const H=M.mul(U,M.mul(M.t(0,2.02,.02),M.mul(M.ry(po.look||0),M.rx(po.nod||0)))), b=(p,s,c,o,f)=>B.ball(H,p,s,c,o,f);
  b([0,0,0],[.6,.57,.56],L.sk); for(const s of [-1,1]) b([s*.6,-.02,0],[.09,.13,.1],L.sk);
  if(id==='jh'){
    for(const s of [-1,1]) B.box(H,[s*.21,.02,.53],[.33,.19,.12],'#121212',.02); B.box(H,[0,.06,.56],[.16,.05,.08],'#121212',.01); for(const s of [-1,1]) B.box(H,[s*.24,.06,.6],[.12,.03,.02],'#8FA3AE',0,1); for(const s of [-1,1]) B.box(H,[s*.47,.06,.33],[.04,.06,.42],'#121212',.01);
    b([0,-.4,.44],[.13,.12,.1],'#2B1A12',.015); b([0,-.27,.52],[.13,.045,.05],'#2B1A12',.008); b([0,-.31,.54],[.09,.028,.04],'#F4E7CB',0);
    H; B.put('dome',M.mul(H,sc([0,.12,0],[.65,.55,.62])),'#211C1A',.035); B.put('cyl',M.mul(H,sc([0,.2,0],[.655,.075,.625])),'#F2B705',0); b([0,.13,.62],[.44,.05,.34],'#211C1A',.03);
    const sw=Math.sin(ph)*.14*am+(po.wave?Math.sin(po.wave)*.05:0); for(let i=0;i<6;i++){ const x=-.36+i*.144,z=-.46+Math.abs(i-2.5)*.05; B.cap(H,[x,.02,z],[x*1.2+sw,-.5,z-.16-.12*am],.075,'#4A2C1A',.02); B.cap(H,[x*1.2+sw,-.5,z-.16-.12*am],[x*1.25+sw*1.8,-.86-(i%2)*.1,z-.2-.26*am],.06,'#5A3722',.02); }
  } else {
    const bl=(po.t||0)%3.4<.12?.15:1; for(const s of [-1,1]){ b([s*.21,-.02,.52],[.062,.095*bl,.05],BLK,0,1); if(bl===1) b([s*.21+.02,.02,.565],[.02,.026,.016],'#FFFFFF',0,1); b([s*.36,-.16,.44],[.09,.05,.05],'#E88C6C',0,1); }
    if(id==='cj'){ b([0,-.24,.5],[.17,.1,.06],'#3A1712',.012); b([0,-.215,.52],[.145,.055,.05],'#FFFFFF',0); } else { b([0,-.22,.53],[.1,.032,.03],'#6A2A1E',0,1); if(po.arms==='up') b([0,-.24,.52],[.1,.075,.04],'#6A2A1E',0,1); }
    if(id==='mr'){ B.put('dome',M.mul(H,sc([0,.09,-.01],[.7,.62,.68])),BLK,.035); b([0,-.02,-.2],[.62,.42,.46],BLK,.03); b([-.24,.52,.32],[.16,.05,.08],'#6B5A50',0,1); }
    if(id==='cj'){ B.put('dome',M.mul(H,sc([0,.12,0],[.65,.58,.62])),'#211C1A',.035); b([0,.13,.62],[.42,.05,.32],'#211C1A',.03); dec(M.mul(H,M.mul(M.t(0,.4,.565),M.mul(M.rx(-.5),M.s(.52,.26,1)))),'nidy'); b([0,-.06,-.2],[.57,.4,.42],BLK,.02); }
    if(id==='az'){ B.put('cyl',M.mul(H,sc([0,.3,-.02],[.63,.36,.6])),'#4B5A3A',.035); B.put('dome',M.mul(H,sc([0,.47,-.02],[.62,.14,.59])),'#4B5A3A',.03); B.box(H,[0,.31,.5],[.62,.38,.2],C.cream,.02); B.box(H,[0,.33,.61],[.26,.15,.03],C.mus,.015); B.box(H,[0,.13,.72],[.8,.05,.5],'#4B5A3A',.03); b([0,-.06,-.2],[.56,.4,.42],BLK,.02); }
  }
  if(po.stars) for(let i=0;i<4;i++){ const a=(po.t||0)*5+i*1.57; b([Math.cos(a)*.75,.75,Math.sin(a)*.75],.09,'#FFDC00',.02,1); }
};
/* 看台上的觀眾：每一位就是一個玩家 */
const SKIN=['#F0C49B','#DDA372','#E6B486','#C98A5A'], HAIRC=['#1D1613','#3A2519','#1D1613','#6B3A1F'];
function drawFan(B, dec, p, t){ const s=p.seat, e=p.cheer||0, h=Math.abs(Math.sin(t*(4+p.k*2)+p.k*9))*(.03+e*.34)+(p.pop||0), F=M.mul(M.t(s[0],s[1]+h,s[2]),M.mul(M.ry(Math.PI),M.s(.86,.86,.86))), c=p.color;
  B.ball(F,[0,.5,0],[.4,.52,.3],c,.03); B.ball(F,[0,1.5,0],[.46,.43,.43],SKIN[Math.floor(p.k*97)%4],.03); B.ball(F,[0,1.64,-.07],[.47,.37,.43],HAIRC[Math.floor(p.k*53)%4],.02);
  for(const q of [-1,1]){ B.ball(F,[q*.16,1.46,.4],[.05,.07,.03],BLK,0,1); const up=e>.25&&q>0; B.cap(F,[q*.36,.85,0],up?[q*(.6+.06*Math.sin(t*9+p.k*7)),1.75,.1]:[q*.95,.72,.36],.09,SKIN[Math.floor(p.k*97)%4],.02); }
  B.box(F,[0,.62,.42],[2.42,.74,.05],p.me?'#FFDC00':C.ink,.02); dec(M.mul(F,M.mul(M.t(0,.62,.455),M.s(2.3,.66,1))),'p'+p.slot);   // 應援名牌
  if(p.me) B.put('cone',M.mul(F,M.mul(M.t(0,2.6+Math.sin(t*5)*.12,0),M.mul(M.rx(Math.PI),M.s(.28,.5,.28)))),'#FFDC00',.03,1); }
/* Solo：漁夫帽、長髮、左上臂刺青，負責親一下 */
var drawSolo = function(B, dec, F, t, k, po){ po = po||{}; const ph=po.ph||0, am=po.amp||0, pu=po.push||0; const sk='#DDAA80', hair='#17120F', hat='#1C1C21', hat2='#34343C', top='#17171B', U=M.mul(F,M.mul(M.t(0,Math.abs(Math.sin(t*7))*.06,0),M.rx((po.lean===undefined?.12:po.lean)+k*.2+pu*.25)));
  for(const s of [-1,1]){ const a=Math.sin(ph+(s>0?Math.PI:0))*.75*am, lf=Math.max(0,Math.cos(ph+(s>0?Math.PI:0)))*.16*am, kn=[s*.22,.44,.04+Math.sin(a)*.3], ft=[s*.22,.12+lf,Math.sin(a)*.62]; B.cap(F,[s*.2,.82,0],kn,.14,'#26262C'); B.cap(F,kn,ft,.105,sk); B.ball(F,[ft[0],ft[1]-.04,ft[2]+.08],[.14,.11,.25],'#F4F0E6'); }
  // 黑背心、寬肩膀
  B.ball(U,[0,1.24,0],[.47,.36,.31],top); B.ball(U,[0,.95,0],[.36,.28,.27],top); B.ball(U,[0,.82,0],[.36,.2,.28],'#26262C'); B.ball(U,[0,1.47,.08],[.21,.13,.21],sk,.01);
  for(const s of [-1,1]) B.ball(U,[s*.5,1.4,0],[.2,.19,.2],sk);
  const sg=Math.sin(ph)*.3*am, L=[.54,1.38,.04], R=[-.54,1.38,0]; let E=[1.16,1.28,.2], H0=[.92,1.8,.46], RE=[-.76,1.02,.16], RH=[-.4,1.14,.52]; if(po.walk){ E=V.mix([1.02,1.12,.05+sg],[.78,1.4,.5],pu); H0=V.mix([1.14,.84,.3+sg],[.42,1.5,1.05],pu); RE=V.mix([-1.02,1.12,.05-sg],[-.78,1.4,.5],pu); RH=V.mix([-1.14,.84,.3-sg],[-.42,1.5,1.05],pu); } if(po.up){ E=[.98,1.72,.05]; H0=[1.02,2.25,.12]; RE=[-.98,1.72,.05]; RH=[-1.02,2.25,.12]; }
  B.cap(U,L,E,.18,sk); B.cap(U,E,H0,.145,sk); B.ball(U,H0,.17,sk); B.cap(U,R,RE,.18,sk); B.cap(U,RE,RH,.145,sk); B.ball(U,RH,.17,sk);
  for(const q of [0,Math.PI]) dec(M.mul(M.mul(U,M.mul(M.t(...V.mix(L,E,.6)),M.ry(q))),M.mul(M.t(0,0,.195),M.s(.6,.42,1))),'tat');
  const H=M.mul(U,M.mul(M.t(0,2.0,.04),M.rx(.04))), b=(p,z,col,o,f)=>B.ball(H,p,z,col,o,f);
  b([0,.02,0],[.56,.54,.52],sk); b([0,-.24,.1],[.43,.3,.4],sk,.02); for(const s of [-1,1]){ b([s*.56,-.06,.02],[.09,.13,.1],sk); b([s*.6,-.22,.05],[.045,.055,.045],'#E8B73A',.012); }
  // 捲髮：從帽子後面垂到肩膀
  for(const s of [-1,1]) for(const [x,y,z,w] of [[.46,-.16,-.2,.2],[.5,-.38,-.2,.19],[.44,-.58,-.16,.18],[.52,-.74,-.1,.14],[.2,-.3,-.42,.24],[.22,-.58,-.36,.22],[.14,-.8,-.3,.18],[.6,-.42,.0,.15],[.64,-.6,.06,.15],[.6,-.78,.1,.14]]) b([s*x+Math.sin(t*6+y*5)*.015,y,z],[w,w*.95,w],hair,.025);
  // 濃眉、單眼皮眼神
  for(const s of [-1,1]){ B.cap(H,[s*.33,.1,.46],[s*.12,.125,.54],.04,hair,0); if(k>.3) B.cap(H,[s*.29,-.03,.47],[s*.13,-.05,.52],.02,BLK,0); else b([s*.2,-.04,.5],[.075,.05,.04],BLK,0,1); }
  b([0,-.13,.55],[.06,.05,.06],'#CC976C',0,1); b([0,-.29,.5],[.085-k*.01,.022+k*.04,.04+k*.1],k>.3?'#C46A62':'#A8664F',.006);
  // 黑色漁夫帽：高帽身、帽簷往下
B.put('dome',M.mul(H,sc([0,.2,-.02],[.71,.36,.7])),hat2,.035); B.put('cyl',M.mul(H,sc([0,.43,-.02],[.6,.26,.59])),hat,.035); B.put('dome',M.mul(H,sc([0,.55,-.02],[.6,.36,.59])),hat,.035); };
/* 教官：第一關喊木頭人的人 */
function drawOfficer(B, F, t, look){ const g='#5B6B45', sk='#D9A77F', ph=t*5; F=M.mul(F,M.t(0,look?0:Math.abs(Math.sin(ph))*.06,0));
  for(const s of [-1,1]){ const a=look?0:Math.sin(ph+(s>0?Math.PI:0))*.6; B.cap(F,[s*.2,.85,0],[s*.2,.15,Math.sin(a)*.5],.15,'#4A5838'); B.ball(F,[s*.2,.09,Math.sin(a)*.5+.08],[.15,.12,.27],'#1D1613');
    if(look){ B.cap(F,[s*.44,1.42,0],[s*.78,1.5,.25],.14,g); B.cap(F,[s*.78,1.5,.25],[s*.95,1.62,.72],.12,g); B.ball(F,[s*.96,1.64,.8],.14,sk); } else { B.cap(F,[s*.44,1.42,0],[s*.52,1.05,-.2],.14,g); B.cap(F,[s*.52,1.05,-.2],[s*.12,.98,-.38],.12,g); } }
  B.ball(F,[0,1.2,0],[.44,.46,.34],g); B.box(F,[0,.88,0],[.8,.12,.62],'#2A1A12',.02); B.box(F,[0,.88,.32],[.2,.15,.04],C.mus,.015); for(const s of [-1,1]) B.box(F,[s*.2,1.36,.31],[.2,.13,.05],[C.mus,C.red][s>0?1:0],.012);
  const H=M.mul(F,M.t(0,2.02,.03)); B.ball(H,[0,0,0],[.58,.55,.54],sk); B.ball(H,[0,-.03,-.12],[.59,.44,.48],'#4A3A30',.02);
  for(const s of [-1,1]){ B.ball(H,[s*.2,0,.5],look?[.1,.1,.05]:[.05,.08,.04],look?'#FF2A1A':BLK,look?.015:0,1); B.cap(H,[s*.34,.2,.44],[s*.1,look?.1:.18,.52],.035,BLK,0); } B.ball(H,[0,-.16,.52],[.2,.055,.05],BLK,0,1); if(look) B.ball(H,[0,-.31,.5],[.13,.09,.05],'#4A1410',.01,1); else B.cap(H,[-.1,-.3,.5],[.1,-.3,.5],.02,BLK,0);
  B.put('cyl',M.mul(H,sc([0,.36,0],[.6,.22,.58])),'#4A5838',.035); B.put('cyl',M.mul(H,sc([0,.52,-.02],[.82,.12,.8])),g,.035); B.ball(H,[0,.24,.5],[.44,.05,.26],'#1D1613',.02); B.ball(H,[0,.42,.58],[.11,.11,.05],C.mus,.012); }
/* 跨欄 */
function drawHurdle(B, F, fall){ F=fall?M.mul(F,M.rx(fall*1.4)):F; for(const s of [-1,1]){ B.box(F,[s*.62,.45,0],[.08,.9,.08],'#F4F0E6',.03); B.box(F,[s*.62,.05,-.22],[.1,.1,.62],'#2A1A12',.03); } for(let i=0;i<5;i++) B.box(F,[-.6+i*.3,.92,0],[.3,.24,.09],i%2?'#FFFFFF':C.red,.03); }
/* 在操場散步的長輩：手背在後面，慢慢走 */
function drawElder(B, k, F, t){ const ph=t*3.2+k*9, sk='#D9A77F', sw=Math.sin(ph)*.35, sh=['#FFFFFF','#A9C6D8','#E8B9A0'][Math.floor(k*3)%3]; F=M.mul(F,M.mul(M.t(0,Math.abs(Math.sin(ph))*.04,0),M.rx(.1)));
  for(const s of [-1,1]){ const a=sw*s,f=[s*.17,.1,Math.sin(a)*.5]; B.cap(F,[s*.17,.75,0],f,.11,sk); B.ball(F,[f[0],.07,f[2]+.08],[.13,.09,.22],'#2F6FC1'); B.cap(F,[s*.38,1.3,0],[s*.44,1.0,-.26],.1,sh); B.cap(F,[s*.44,1.0,-.26],[s*.08,.92,-.38],.085,sk); }
  B.ball(F,[0,.8,0],[.36,.26,.3],'#5B6B57'); B.ball(F,[0,1.12,0],[.38,.4,.33],sh); const H=M.mul(F,M.t(0,1.86,.06)); B.ball(H,[0,0,0],[.5,.48,.47],sk); B.ball(H,[0,-.02,-.12],[.52,.36,.42],'#EDEAE2',.02);
  B.put('cyl',M.mul(H,sc([0,.2,0],[.74,.06,.72])),'#D8C08A',.03); B.put('dome',M.mul(H,sc([0,.2,0],[.5,.36,.48])),'#D8C08A',.03); B.put('cyl',M.mul(H,sc([0,.27,0],[.51,.09,.49])),C.red,0);
  for(const s of [-1,1]){ B.ball(H,[s*.17,.02,.43],[.045,.05,.03],BLK,0,1); B.ball(H,[s*.17,.12,.42],[.09,.025,.03],'#EDEAE2',0,1); } B.ball(H,[0,-.17,.44],[.1,.025,.03],'#6A2A1E',0,1); }
/* 道具 */
function heart(B, F, z, c){ for(const s of [-1,1]) B.ball(F,[s*.17*z,.1*z,0],[.23*z,.23*z,.12*z],c,.03); B.put('cone',M.mul(F,M.mul(M.t(0,-.14*z,0),M.mul(M.rx(Math.PI),M.s(.36*z,.52*z,.12*z)))),c,.03); }
function drawItem(B, dec, k, F){
  if(k==='gel'){ B.box(F,[0,0,0],[.5,.84,.14],'#FFDC00',.035); B.box(F,[0,.48,0],[.2,.14,.1],C.red,.03); for(const s of [0,1]) dec(M.mul(F,M.mul(M.ry(s*Math.PI),M.mul(M.t(0,0,.075),M.s(.5,.84,1)))),'gel'); }
  if(k==='kiss') heart(B,F,1.25,'#E8456B');
  if(k==='hurdle') drawHurdle(B,M.mul(F,M.mul(M.s(.7,.7,.7),M.t(0,-.5,0))));
  if(k==='elder'){ B.put('cyl',M.mul(F,sc([0,0,0],[.5,.05,.5])),'#D8C08A',.03); B.put('dome',M.mul(F,sc([0,0,0],[.33,.3,.33])),'#D8C08A',.03); B.put('cyl',M.mul(F,sc([0,.06,0],[.34,.08,.34])),C.red,0); }
}
