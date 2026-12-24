(()=>{ // RTDB 模擬：各分頁共用一棵樹
 const _g=Storage.prototype.getItem,_set=Storage.prototype.setItem,_r=Storage.prototype.removeItem,ns=(t,k)=>t===localStorage&&k.startsWith('nid')?'demo_'+id+k:k; Storage.prototype.getItem=function(k){return _g.call(this,ns(this,k))};Storage.prototype.setItem=function(k,v){return _set.call(this,ns(this,k),v)};Storage.prototype.removeItem=function(k){return _r.call(this,ns(this,k))};
 const id='Demo'+(window.name||'x')+'0123456789'; const bc=new BroadcastChannel('demo_wy'); let T=JSON.parse(localStorage.demo_t||'{}'); const L=[]; const conn=[];
 let st=0; const sv=()=>{if(!st)st=setTimeout(()=>{st=0;_set.call(localStorage,'demo_t',JSON.stringify(T))},150)};
 const get=p=>p.split('/').filter(Boolean).reduce((o,k)=>o==null?null:o[k],T)??null;
 const chk=v=>{ if(v===undefined) throw Error('undefined value'); if(v&&typeof v==='object') Object.values(v).forEach(chk); };
 const put=(p,v)=>{const a=p.split('/').filter(Boolean);let o=T;a.slice(0,-1).forEach(k=>o=o[k]??(o[k]={}));if(v===null)delete o[a.at(-1)];else o[a.at(-1)]=JSON.parse(JSON.stringify(v));};
 const hit=p=>L.forEach(l=>{if((p+'/').startsWith(l.p+'/')||(l.p+'/').startsWith(p+'/')){if(!l.t)l.t=setTimeout(()=>{l.t=0;l.f({val:()=>JSON.parse(JSON.stringify(get(l.p)))})},5)}});
 const wr=(p,v)=>{put(p,v);hit(p);bc.postMessage([p,v]);sv()};
 let msgs=0; bc.onmessage=e=>{msgs++;put(...e.data);hit(e.data[0])}; window.__msgs=()=>msgs; let up=true,od=null;
 const ref=p=>({set:async v=>{chk(v);wr(p,v)},update:async v=>{chk(v);for(const k in v)wr(p+'/'+k,v[k])},onDisconnect:()=>({update:async v=>{od=[p,v]}}),on(_,f){if(p==='.info/connected'){conn.push(f);setTimeout(()=>f({val:()=>up}),20);return}const l={p,f};L.push(l);setTimeout(()=>f({val:()=>get(p)}),30)}});
 window.__net=x=>{if(!x&&od)for(const k in od[1])wr(od[0]+'/'+k,od[1][k]);up=x;conn.forEach(f=>f({val:()=>x}))}; addEventListener('pagehide',()=>{if(od)for(const k in od[1])wr(od[0]+'/'+k,od[1][k])});
 const au={currentUser:null,onAuthStateChanged(f){au._f=f;setTimeout(()=>f(au.currentUser),10);return()=>{}},async signInAnonymously(){au.currentUser={uid:id};au._f?.(au.currentUser)}};
 window.firebase={apps:[],app(){},initializeApp(){this.apps.push(1)},auth:()=>au,database:()=>({ref})}; window.__wr=wr; window.__get=get;
})();
