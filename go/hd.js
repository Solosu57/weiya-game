"use strict";
const HDM = {}, HDQ = [];
const HDID = { jh: 0, mr: 1, cj: 2, az: 3, solo: 4, slot: 5 };
const HLIT = `
const vec3 SUNC=vec3(2.75,2.42,1.98),RIMC=vec3(1.15,.82,.6);
vec3 lin(vec3 c){return c*c*(c*.305306011+.682171111)+c*.012522878;}
uniform vec3 eye,L,RL;uniform highp sampler2DShadow sm;uniform mat4 svp;uniform float sr;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float shad(vec3 w,vec3 n){vec4 q=svp*vec4(w+n*.03,1.);vec3 s=q.xyz*.5+.5;if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.)return 1.;float a=hash(gl_FragCoord.xy)*6.283,r=0.;for(int i=0;i<10;i++){float f=float(i)*2.4+a,k=sqrt((float(i)+.5)/10.)*sr;r+=texture(sm,vec3(s.xy+vec2(cos(f),sin(f))*k,s.z-.0007));}return r/10.;}
vec3 envd(vec3 n){return mix(mix(vec3(.62,.36,.27),vec3(.80,.66,.52),smoothstep(-.9,.1,n.y)),vec3(.62,.80,.86),smoothstep(.0,1.,n.y))*.62;}
vec3 envs(vec3 r,float g){float w=.05+g*.5;vec3 c=mix(vec3(.42,.2,.14),vec3(1.05,.78,.55),smoothstep(-.12-w,.05+w,r.y));c=mix(c,vec3(.30,.58,.64),smoothstep(.1,.55+w,r.y));float k=dot(r,normalize(L+vec3(0.,.25,0.)));c+=vec3(1.,.97,.9)*2.6*smoothstep(.93-w*.9,.965+w*.2,k)*(1.-g*.75);return c;}
vec3 lit(vec3 a,vec3 n,vec3 v,vec3 w,float ro,float f0,float ao,float sss,float met){
  float sh=shad(w,n),nl=dot(n,L),nv=clamp(dot(n,v),0.,1.);float wr=.28*sss;vec3 d=vec3(max((nl+wr)/((1.+wr)*(1.+wr)),0.));if(sss>0.)d=mix(d,max(vec3(nl)+vec3(.3,.18,.13)*sss,0.)/(1.+vec3(.3,.18,.13)*sss),.7);
  float s2=mix(1.,sh,smoothstep(-.02,.12,nl+.05));vec3 dl=d*SUNC*s2*mix(1.,ao,.35);float rn=max(dot(n,RL)+.1,0.)/1.1;dl+=RIMC*rn*rn*ao;
  ao=clamp(ao,.02,1.);vec3 am=envd(n)*mix(vec3(pow(ao,1.25)),vec3(1.),a*ao*.35);vec3 c=met>.5?vec3(0.):a*(dl+am)*.8;
  vec3 h=normalize(L+v);float nh=clamp(dot(n,h),0.,1.),al=max(ro*ro,.012);al*=al;float dn=nh*nh*(al-1.)+1.,D=al/(3.14159*dn*dn);float fr=f0+(1.-f0)*pow(1.-nv,5.)*(1.-ro*.85);vec3 sc=met>.5?a:vec3(1.);
  c+=sc*SUNC*min(D*(met>.5?.9:f0+.02)*.25/max(nv+.3,.3),5.)*max(nl,0.)*sh;vec3 rf=reflect(-v,n);float bd=met>1.5?mix(.32,1.25,smoothstep(-.12,.10,rf.y+.06*sin(rf.x*5.)))*(1.+.5*smoothstep(.45,.6,rf.y)):1.;c+=bd*sc*envs(rf,ro)*(met>.5?1.:fr)*mix(ao,1.,.25)*(1.-ro*.45);return clamp(c,0.,20.);}
`;
const HPAL = `
uniform int id;uniform sampler2D tx;vec3 H3(int c){return lin(vec3(float((c>>16)&255),float((c>>8)&255),float(c&255))/255.);}
float txt(vec2 u){if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;return texture(tx,vec2(u.x,u.y*.5)).r;}
float aa(float d){float w=fwidth(d)*.7+1e-5;return smoothstep(-w,w,d);}
struct Mt{vec3 a;float r,f,s,m;vec3 e;};
Mt shade(int m,vec3 q,vec3 n){Mt o=Mt(vec3(.5),.5,.04,0.,0.,vec3(0.));
 int SK[5]=int[5](0x9C5F31,0xF1BE98,0xD69A6C,0xE2AD7E,0xE3B188),TP[5]=int[5](0xF4B400,0xF9C518,0xF2539F,0x2F2D2E,0x1B1B20),TR[5]=int[5](0x15A79D,0xE23A2B,0x4C86E8,0xE08A2C,0x3A3A42);vec3 sk=H3(SK[min(id,4)]),H=q-vec3(0.,2.17,.03);
 if(m==1){o.a=sk;o.r=id==0?.36:.46;o.f=id==0?.045:.035;o.s=1.;if(id==4&&q.x>.5){vec2 k=q.xy-vec2(.486,1.5);float t=dot(k,vec2(.8,-.6)),p=dot(k,vec2(.6,.8));vec2 u=vec2((t-.03)/.27,.5-p/.27);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)o.a=mix(o.a,H3(0x27323C),texture(tx,vec2(u.x*.5,.5+u.y*.5)).r*.9);}}
 else if(m==2){o.a=sk;o.r=.44;o.f=.035;o.s=1.;if(H.z>.1){float ax=abs(H.x);if(id!=0&&id!=4)o.a=mix(o.a,H3(0xE8705A),.5*exp(-((ax-.31)*(ax-.31)/.006+(H.y+.165)*(H.y+.165)/.0035)));
  float mw=id==2?.15:id==0?.1:.095;if(mo<-.5){float k=length(vec2(H.x/.042,(H.y+.25)/.036));o.a=mix(o.a,H3(0xC4555A),aa(1.-k));o.a=mix(o.a,H3(0x5A1512),aa(.35-k));return o;}float my=id==0?-.275:-.245,x=H.x/mw;if(abs(x)<1.05){float tp=my+.028*x*x,dep=id==2?.095:id==0?.05:id==1?.03:.0;dep=max(dep,.075*mo);float bt=my-dep*(1.-x*x)+.028*x*x;if(dep>0.){float k=aa(tp-H.y)*aa(H.y-bt)*step(abs(x),1.);vec3 c=H3(0x5A1512);c=mix(c,H3(0xFBF6EC),id==1?0.:aa(H.y-(tp-.03)));if(id==2)c=mix(c,H3(0xD9605A),aa(bt+.03-H.y));o.a=mix(o.a,c,k);}else o.a=mix(o.a,sk*.28,aa(.0085-abs(H.y-tp))*step(abs(x),1.));}}}
 else if(m==3){o.a=H3(TP[min(id,4)]);o.r=.78;o.f=.03;float w=.2,hh=.1,cy=id==0?1.29:id==3?1.5:1.4;if(id==2){vec2 u=q.xy*9.2;float uu=fract(u.x)-.5,vv=fract(u.y-abs(uu)*.95);cy=1.43;w=.19;hh=.095;float bx=step(0.,q.z)*step(abs(q.x),.2)*step(abs(q.y-cy),.085);o.a=mix(o.a,H3(0x1F2756),aa(.3-vv)*aa(.42-abs(uu))*(1.-bx));}
  if(q.z>0.&&id!=4)o.a=mix(o.a,H3(id==3?0xFFDC00:0x17130F),txt(vec2((q.x+w)/(2.*w),(cy+hh-q.y)/(2.*hh))));o.a*=mix(1.,.8,aa(.975-q.y));float wv=sin(q.x*420.)*sin(q.y*420.);o.a*=1.+.035*wv*exp(-dot(fwidth(q.xy),vec2(1.))*300.);}
 else if(m==4){o.a=H3(0x1E1C20);o.r=.6;o.f=.04;o.a=mix(o.a,H3(TR[min(id,4)]),aa(.022-abs(q.z))*step(.28,abs(q.x)));}
 else if(m==5){o.a=H3(0xF5F1E8);o.r=.9;int T[5]=int[5](0x0F8B84,0xC5281C,0x2B57A8,0xB8621B,0x1B1B20);o.a=mix(o.a,H3(T[min(id,4)]),aa(q.y-.235)*aa(.265-q.y));}
 else if(m==6){int S[5]=int[5](0xF7F4EE,0xF2F2F0,0x3FA9EA,0xF3EFE6,0xF4F0E6),T[5]=int[5](0x15A79D,0xE23A2B,0xFFFFFF,0xE08A2C,0x1B1B20);o.a=H3(S[min(id,4)]);o.r=.42;float f=(q.z+q.y*.9-.03)/.07,ff=fract(f);o.a=mix(o.a,H3(T[min(id,4)]),step(0.,f)*step(f,3.)*aa(.45-ff)*aa(ff-.02)*step(q.y,.17)*step(abs(n.y),.75));}
 else if(m==7){int T[5]=int[5](0xF2B705,0xFF5A3C,0xF4F7FA,0x4B5A3A,0xF7F4EE);o.a=mix(H3(0x2A2624),H3(T[min(id,4)]),aa(q.y-.018));}
 else if(m==8){o.a=H3(0x1A1210);o.r=.3;o.f=.06;}
 else if(m==9){o.r=.72;o.a=H3(id==3?0x55683F:id==4?0x212126:0x19171A);if(id==0)o.a=mix(o.a,H3(0xF4B400),aa(.2-H.y));if(id==3)o.a=mix(o.a,H3(0xF6EAD0),aa(.27-abs(H.x))*step(.05,H.z));if(id==2&&H.z>0.)o.a=mix(o.a,H3(0xFFDC00),txt(vec2((H.x+.24)/.48,(.455-H.y)/.24)));}
 else if(m==10){o.r=.65;o.a=H3(id==3?0x46573A:id==4?0x2C2C33:0x19171A);float e=id==4?0.:length(vec2(H.x/.41,(H.z-.42)/.37));o.a*=1.+.8*aa(e-.45)*aa(.12-fract(e*9.));}
 else if(m==11){float sx=H.x<0.?-1.:1.;vec2 p=vec2(H.x-sx*.19,H.y+.02);o.a=mix(H3(0x5A2F18),H3(0x0C0706),smoothstep(-.075,-.01,p.y));o.r=.22;o.f=.05;o.e=vec3(1.5)*aa((id==4?.013:.021)-length(vec2(p.x-.022,(p.y-.04)*.84)))+vec3(id==4?0.:.7)*aa(.0105-length(vec2(p.x+.022,p.y+.045)));}
 else if(m==12){o.a=H3(0x1D1310);o.r=.6;}else if(m==13){o.a=H3(0x08080A);o.r=.1;o.f=.09;}else if(m==14){o.a=H3(0xFFC24A);o.r=.22;o.m=1.;}else if(m==15){o.a=H3(0x1C100B);o.r=.7;}else if(m==16){o.a=H3(0x151515);o.r=.8;}else if(m==17){o.a=H3(0xE9A91F);o.r=.6;}else if(m==18){o.a=H3(0x43261A);o.r=.6;}
 else if(m==19||m==23){o.a=vec3(.93,.94,.96);o.r=.1;o.m=2.;}else if(m==20){o.a=H3(0xC5281C);o.r=.22;o.f=.07;}else if(m==21){o.a=H3(0xF8EEDA);o.r=.4;}else if(m==22){o.a=H3(0x1A1512);o.r=.5;}else if(m==24){o.a=H3(0xD8261A);o.r=.1;o.f=.08;}
 return o;}
`;
class HDGL extends GL {
  constructor(cv) {
    var _a;
    super(cv);
    const g = this.g;
    this.hdr = !!g.getExtension("EXT_color_buffer_float");
    g.getExtension("OES_texture_float_linear");
    this.ql = 2;
    const mk = (vs, fs) => {
      const p = g.createProgram();
      [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]].forEach(([t, s]) => {
        const h = g.createShader(t);
        g.shaderSource(h, "#version 300 es\nprecision highp float;precision highp int;\n" + s);
        g.compileShader(h);
        if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h));
        g.attachShader(p, h);
      });
      g.linkProgram(p);
      if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p));
      const u = {};
      for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) {
        const n = g.getActiveUniform(p, i).name;
        u[n] = g.getUniformLocation(p, n);
      }
      return { p, u };
    };
    const FOG = `uniform vec3 fogc;vec3 fog(vec3 c,vec3 w){return mix(c,fogc,smoothstep(38.,150.,distance(w,eye))*.8);}`;
    const INST = `layout(location=0)in vec4 p;layout(location=1)in vec3 n;layout(location=3)in mat4 m;layout(location=7)in vec4 cl;layout(location=8)in vec3 fx;`;
    this.pm = mk(
      INST + `uniform mat4 vp;out vec3 N,W,C;out vec2 F;void main(){vec3 s2=vec3(dot(m[0].xyz,m[0].xyz),dot(m[1].xyz,m[1].xyz),dot(m[2].xyz,m[2].xyz));vec4 w=m*vec4(p.xyz+vec3(0,p.w*cl.w,0),1);N=mat3(m)*(n/s2);W=w.xyz;C=cl.rgb;F=vec2(fx.x,fx.y);gl_Position=vp*w;}`,
      HLIT + FOG + `in vec3 N,W,C;in vec2 F;out vec4 o;void main(){vec3 n=normalize(N),v=normalize(eye-W),a=lin(C);if(F.x>.5){float b=max(a.r,max(a.g,a.b));vec3 c=lit(a,n,v,W,.3,.04,1.,0.,0.);o=vec4(fog(b>.35?a*1.5:c,W),1);return;}
      float r=.55;if(W.y<.16&&n.y>.8){r=.9;float d=distance(W,eye);a*=1.+(hash(floor(W.xz*42.))-.5)*.34*exp(-d*.07);a*=.94;if(a.r>.3&&a.g<.1)a=mix(a,vec3(.40,.085,.055),.65);}float gao=mix(.72,1.,smoothstep(0.,.5,W.y));if(n.y>.8&&W.y<.16)gao=1.;float skin=step(.35,C.r)*step(C.b,C.g)*step(C.g,C.r*.9)*step(C.r*.45,C.b);o=vec4(fog(lit(a,n,v,W,r,.04,gao,skin*.8*step(.001,F.y),0.),W),1);}`
    );
    this.ps = mk(INST + `uniform mat4 vp;void main(){gl_Position=vp*(m*vec4(p.xyz+vec3(0,p.w*cl.w,0),1));if(fx.x>.5)gl_Position=vec4(2,2,2,1);}`, `void main(){}`);
    const SKV = `layout(location=0)in vec3 p;layout(location=1)in uvec2 ma;layout(location=2)in vec3 n;layout(location=3)in uvec4 j;layout(location=4)in vec4 w;uniform mat4 B[15];uniform mat4 vp;uniform vec4 fx;
      vec3 rest(){vec3 q=p*3.;if(ma.x==11u){float c=2.15;q.y=c+(q.y-c)*fx.x;}if(ma.x==18u){float t=clamp((2.2-q.y)/.95,0.,1.);t*=t;q.x+=fx.y*t;q.z-=fx.z*t;}return q;}`;
    this.cm = mk(
      SKV + `out vec3 N,W,Q,QN;out float A;flat out int M;void main(){vec3 q=rest();mat4 m=B[j.x]*w.x+B[j.y]*w.y+B[j.z]*w.z+B[j.w]*w.w;vec4 k=m*vec4(q,1);W=k.xyz;N=mat3(m)*n;Q=p*3.;QN=n;A=float(ma.y)/255.;M=int(ma.x);gl_Position=vp*k;}`,
      HLIT + FOG + `uniform float mo;` + HPAL + `in vec3 N,W,Q,QN;in float A;flat in int M;out vec4 o;void main(){vec3 n=normalize(N+vec3(1e-6)),v=normalize(eye-W);Mt m=shade(M,Q,normalize(QN+vec3(1e-6)));o=vec4(fog(lit(m.a,n,v,W,m.r,m.f,A,m.s,m.m)+m.e,W),1);}`
    );
    this.cs = mk(SKV + `void main(){vec3 q=rest();mat4 m=B[j.x]*w.x+B[j.y]*w.y+B[j.z]*w.z+B[j.w]*w.w;gl_Position=vp*(m*vec4(q,1));}`, `void main(){}`);
    this.hq = mk(
      `layout(location=0)in vec2 p;layout(location=1)in mat4 m;layout(location=5)in vec4 r;uniform mat4 vp;out vec2 u;out vec3 W,N;void main(){vec4 w=m*vec4(p,0,1);W=w.xyz;N=m[2].xyz;u=vec2(r.x+(p.x+.5)*r.z,r.y+(.5-p.y)*r.w);gl_Position=vp*w;}`,
      HLIT + FOG + `in vec2 u;in vec3 W,N;uniform sampler2D t;out vec4 o;void main(){vec4 c=texture(t,u);if(c.a<.5)discard;vec3 n=normalize(N),v=normalize(eye-W);if(dot(n,v)<0.)n=-n;vec3 a=lin(c.rgb);o=vec4(fog(mix(lit(a,n,v,W,.6,.03,1.,0.,0.),a*1.15,.55),W),1);}`
    );
    this.hsky = mk(
      `out vec2 u;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);u=p;gl_Position=vec4(p,.99999,1);}`,
      `in vec2 u;uniform vec3 R,U,D;uniform vec2 tn;uniform float T;out vec4 o;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
      void main(){vec3 d=normalize(D+R*u.x*tn.x+U*u.y*tn.y);float h=d.y;vec3 c=mix(vec3(1.05,.72,.42),vec3(.98,.50,.29),smoothstep(0.,.14,h));c=mix(c,vec3(.30,.50,.52),smoothstep(.08,.40,h));c=mix(c,vec3(.05,.22,.29),smoothstep(.35,.9,h));vec2 q=d.xz/(max(h,.0)+.16)*1.3+vec2(T*.006,0.);float n=ns(q)*.5+ns(q*2.1)*.27+ns(q*4.3)*.15+ns(q*9.)*.08;c=mix(c,vec3(1.25,.92,.70),smoothstep(.48,.78,n)*smoothstep(.03,.16,h)*.75);o=vec4(c,1);}`
    );
    const FS = `out vec2 u;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);u=p*.5+.5;gl_Position=vec4(p,0,1);}`;
    this.br = mk(FS, `in vec2 u;uniform sampler2D t;uniform vec2 px;out vec4 o;void main(){vec3 c=vec3(0);for(int x=-1;x<2;x+=2)for(int y=-1;y<2;y+=2)c+=min(texture(t,u+px*vec2(x,y)).rgb,vec3(6.));c*=.25;float l=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(1.35,2.4,l),1);}`);
    this.bl = mk(FS, `in vec2 u;uniform sampler2D t;uniform vec2 px;out vec4 o;void main(){vec3 c=texture(t,u).rgb*.2270;c+=(texture(t,u+px*1.3846).rgb+texture(t,u-px*1.3846).rgb)*.3162;c+=(texture(t,u+px*3.2308).rgb+texture(t,u-px*3.2308).rgb)*.0703;o=vec4(c,1);}`);
    this.co = mk(FS, `in vec2 u;uniform sampler2D t,b1,b2;uniform highp sampler2D z;uniform vec4 df;uniform vec2 px;out vec4 o;float dz(vec2 p){float d=texture(z,p).r*2.-1.;return 2.*.3*260./(260.3-d*259.7);}float coc(float d){float c=(d-df.x)/d*df.y;return clamp(sign(c)*max(abs(c)-1.6,0.),-df.z,df.z);}
      float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec3 c=texture(t,u).rgb;if(df.y>0.){float c0=coc(dz(u));float w=1.;float a=hs(gl_FragCoord.xy)*6.283;float R=df.z;for(int i=0;i<28;i++){float r=sqrt((float(i)+.5)/28.)*R,f=float(i)*2.39996+a;vec2 q=u+vec2(cos(f),sin(f))*r*px;float ci=coc(dz(q));float k=smoothstep(r-1.,r+1.,ci>c0?min(abs(ci),abs(c0)*2.+.0):abs(ci));vec3 s=texture(t,q).rgb;k*=1.+min(dot(s,vec3(.33)),3.)*.35;c+=s*k;w+=k;}c/=w;}
      c+=texture(b1,u).rgb*.5+texture(b2,u).rgb*.55;c*=.72;c=clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.33));c=clamp(mix(vec3(l),c,1.1),0.,1.);vec2 e=u-.5;c*=1.-dot(e,e)*.32;c=pow(c,vec3(1./2.2));o=vec4(c+(hs(gl_FragCoord.xy+.5)-.5)/255.,1);}`);
    this.L = V.norm([-0.5, 0.72, 0.62]);
    this.fogc = [0.98, 0.66, 0.42];
    this.SS = 3072;
    this.st = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, this.st);
    g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT32F, this.SS, this.SS);
    for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE], [g.TEXTURE_COMPARE_FUNC, g.LEQUAL], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b);
    this.sf = g.createFramebuffer();
    g.bindFramebuffer(g.FRAMEBUFFER, this.sf);
    g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, this.st, 0);
    g.drawBuffers([g.NONE]);
    g.readBuffer(g.NONE);
    g.bindFramebuffer(g.FRAMEBUFFER, null);
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 1024;
    const x = c.getContext("2d");
    this.nid = g.createTexture();
    const paint = () => {
      x.fillStyle = "#000";
      x.fillRect(0, 0, 1024, 1024);
      x.fillStyle = "#fff";
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.font = '900 400px Archivo,"Arial Black",Inter,sans-serif';
      x.fillText("NID", 512, 275, 900);
      x.save();
      x.translate(20, 532);
      x.scale(1.85, 1.85);
      tattoo(x, "#fff");
      x.restore();
      g.bindTexture(g.TEXTURE_2D, this.nid);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c);
      g.generateMipmap(g.TEXTURE_2D);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
    };
    paint();
    (_a = document.fonts) == null ? void 0 : _a.ready.then(paint);
    this.bm = new Float32Array(240);
  }
  target(w, h) {
    const g = this.g;
    if (this.tw === w && this.th === h) return;
    for (const o of this.tg || []) o instanceof WebGLTexture ? g.deleteTexture(o) : o instanceof WebGLRenderbuffer ? g.deleteRenderbuffer(o) : g.deleteFramebuffer(o);
    const O = this.tg = [];
    this.tw = w;
    this.th = h;
    const F = this.hdr ? g.RGBA16F : g.RGBA8;
    const tex = (f, W, H, l) => {
      const t = g.createTexture();
      O.push(t);
      g.bindTexture(g.TEXTURE_2D, t);
      g.texStorage2D(g.TEXTURE_2D, 1, f, W, H);
      for (const [a, b] of [[g.TEXTURE_MIN_FILTER, l], [g.TEXTURE_MAG_FILTER, l], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b);
      return t;
    }, fb = (t, z) => {
      const f = g.createFramebuffer();
      O.push(f);
      g.bindFramebuffer(g.FRAMEBUFFER, f);
      g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0);
      if (z) g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, z, 0);
      return f;
    };
    const S = Math.min(4, g.getParameter(g.MAX_SAMPLES)), rb = (f, at) => {
      const r = g.createRenderbuffer();
      O.push(r);
      g.bindRenderbuffer(g.RENDERBUFFER, r);
      g.renderbufferStorageMultisample(g.RENDERBUFFER, S, f, w, h);
      g.framebufferRenderbuffer(g.FRAMEBUFFER, at, g.RENDERBUFFER, r);
    };
    this.mf = g.createFramebuffer();
    O.push(this.mf);
    g.bindFramebuffer(g.FRAMEBUFFER, this.mf);
    rb(F, g.COLOR_ATTACHMENT0);
    rb(g.DEPTH_COMPONENT24, g.DEPTH_ATTACHMENT);
    this.ct = tex(F, w, h, g.LINEAR);
    this.dt = tex(g.DEPTH_COMPONENT24, w, h, g.NEAREST);
    this.cf = fb(this.ct, this.dt);
    this.lv = [4, 16].map((k) => {
      const W = Math.max(1, w / k | 0), H = Math.max(1, h / k | 0), a = tex(F, W, H, g.LINEAR), b = tex(F, W, H, g.LINEAR);
      return { W, H, a, b, fa: fb(a), fb: fb(b) };
    });
  }
  model(id, buf) {
    const g = this.g, h = new Int32Array(buf, 0, 2), nv = h[0], ni = h[1], va = g.createVertexArray(), v = g.createBuffer(), i = g.createBuffer();
    g.bindVertexArray(va);
    g.bindBuffer(g.ARRAY_BUFFER, v);
    g.bufferData(g.ARRAY_BUFFER, new Uint8Array(buf, 8, nv * 24), g.STATIC_DRAW);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, i);
    g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint32Array(buf, 8 + nv * 24, ni), g.STATIC_DRAW);
    for (let k = 0; k < 5; k++) g.enableVertexAttribArray(k);
    g.vertexAttribPointer(0, 3, g.SHORT, true, 24, 0);
    g.vertexAttribIPointer(1, 2, g.UNSIGNED_BYTE, 24, 6);
    g.vertexAttribPointer(2, 3, g.SHORT, true, 24, 8);
    g.vertexAttribIPointer(3, 4, g.UNSIGNED_BYTE, 24, 16);
    g.vertexAttribPointer(4, 4, g.UNSIGNED_BYTE, true, 24, 20);
    g.bindVertexArray(null);
    HDM[id] = { va, n: ni };
  }
  draw(cam, sets, time2) {
    {
      const n = performance.now(), d = n - (this.lp || n);
      this.lp = n;
      if (d > 0 && d < 500) {
        this.fr = (this.fr || 0) + 1;
        this.fs = (this.fs || 0) + d;
        if (this.fs > 1e3) {
          this.fps = Math.round(this.fr * 1e3 / this.fs);
          this.fr = this.fs = 0;
          this.slow = this.fps < 42 ? (this.slow || 0) + 1 : 0;
          if (this.slow > 3 && this.ql > 0) {
            this.ql--;
            this.slow = 0;
          }
          const e = document.getElementById("fps");
          if (e) e.textContent = "每秒 " + this.fps + " 格" + (this.ql < 2 ? "（已省電）" : "");
        }
      }
    }
    const g = this.g, cw = this.cv.width, ch = this.cv.height, asp = cw / ch;
    let w = cw, h = ch;
    if (this.ql < 1 && h > 720) {
      w = Math.round(720 * asp);
      h = 720;
    }
    if (h > 1200) {
      w = Math.round(1200 * asp);
      h = 1200;
    }
    this.target(w, h);
    const V0 = M.look(cam.eye, cam.at, V.norm([Math.sin(cam.roll || 0), Math.cos(cam.roll || 0), 0])), P = M.persp(cam.fov, asp, 0.3, 260), vp = this.vp = M.mul(P, V0), f = V.norm(V.sub(cam.at, cam.eye)), r = V.norm(V.cross(f, [0, 1, 0])), u = V.cross(r, f), t = Math.tan(cam.fov / 2);
    let L = V.norm(V.add(V.add(V.mul([f[0], 0, f[2]], -0.62), V.mul(r, -0.52)), [0, 0.8, 0]));
    this.Ls = this.Ls && time2 - this.lt < 0.5 ? V.norm(V.mix(this.Ls, L, 0.03)) : L;
    this.lt = time2;
    L = this.Ls;
    const RL = V.norm(V.add(V.add(V.mul([f[0], 0, f[2]], 0.75), V.mul(r, 0.6)), [0, 0.45, 0]));
    const dist = V.len(V.sub(cam.at, cam.eye)), rad = clampHD(dist * Math.tan(cam.fov / 2) * asp * 1.15 + 3, 5, 30), c0 = V.add(cam.eye, V.mul(f, Math.min(dist * 1.05, rad + 6))), SV = M.look(V.add(c0, V.mul(L, 60)), c0, [0, 1, 0]);
    const px = 2 * rad / this.SS;
    const o = M.pt(SV, [0, 0, 0]);
    SV[12] -= o[0] % px;
    SV[13] -= o[1] % px;
    const OP = new Float32Array([1 / rad, 0, 0, 0, 0, 1 / rad, 0, 0, 0, 0, -1 / 60, 0, 0, 0, -1, 1]), svp = M.mul(OP, SV);
    const inst = (pr, sh) => {
      for (const s of sets) {
        if (sh && s.b === flatB) continue;
        for (const k in s.b.b) if (s.b.b[k].n) {
          const n = this.bind(s.b, k);
          g.drawElementsInstanced(g.TRIANGLES, this.geoBuf[k].n, g.UNSIGNED_SHORT, 0, n);
        }
      }
    }, chars = (pr) => {
      for (const q of HDQ) {
        const m = HDM[q.id];
        g.uniformMatrix4fv(pr.u["B[0]"], false, q.B);
        g.uniform4fv(pr.u.fx, q.fx);
        if (pr.u.id) {
          g.uniform1i(pr.u.id, HDID[q.id]);
          g.uniform1f(pr.u.mo, q.mo);
        }
        g.bindVertexArray(m.va);
        g.drawElements(g.TRIANGLES, m.n, g.UNSIGNED_INT, 0);
      }
    };
    g.disable(g.BLEND);
    g.enable(g.DEPTH_TEST);
    g.depthFunc(g.LESS);
    g.depthMask(true);
    g.enable(g.CULL_FACE);
    g.cullFace(g.BACK);
    g.bindFramebuffer(g.FRAMEBUFFER, this.sf);
    g.viewport(0, 0, this.SS, this.SS);
    g.clear(g.DEPTH_BUFFER_BIT);
    g.enable(g.POLYGON_OFFSET_FILL);
    g.polygonOffset(1.5, 3);
    g.useProgram(this.ps.p);
    g.uniformMatrix4fv(this.ps.u.vp, false, svp);
    inst(this.ps, 1);
    g.useProgram(this.cs.p);
    g.uniformMatrix4fv(this.cs.u.vp, false, svp);
    chars(this.cs);
    g.disable(g.POLYGON_OFFSET_FILL);
    if (this.mip) {
      this.mip = 0;
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(g.TEXTURE_2D, this.tex);
      g.generateMipmap(g.TEXTURE_2D);
    }
    g.bindFramebuffer(g.FRAMEBUFFER, this.mf);
    g.viewport(0, 0, w, h);
    g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    g.activeTexture(g.TEXTURE1);
    g.bindTexture(g.TEXTURE_2D, this.st);
    g.activeTexture(g.TEXTURE0);
    const set = (p2) => {
      g.useProgram(p2.p);
      g.uniformMatrix4fv(p2.u.vp, false, vp);
      g.uniformMatrix4fv(p2.u.svp, false, svp);
      g.uniform3fv(p2.u.L, L);
      g.uniform3fv(p2.u.RL, RL);
      g.uniform3fv(p2.u.eye, cam.eye);
      g.uniform3fv(p2.u.fogc, this.fogc);
      g.uniform1i(p2.u.sm, 1);
      g.uniform1f(p2.u.sr, 0.055 / rad);
    };
    set(this.pm);
    inst(this.pm);
    g.bindTexture(g.TEXTURE_2D, this.nid);
    set(this.cm);
    g.uniform1i(this.cm.u.tx, 0);
    chars(this.cm);
    if (this.q.n) {
      set(this.hq);
      g.disable(g.CULL_FACE);
      g.bindTexture(g.TEXTURE_2D, this.tex);
      g.uniform1i(this.hq.u.t, 0);
      g.bindVertexArray(this.q.vao);
      g.bindBuffer(g.ARRAY_BUFFER, this.q.buf);
      g.bufferData(g.ARRAY_BUFFER, this.q.d.subarray(0, this.q.n * 20), g.DYNAMIC_DRAW);
      g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, this.q.n);
      g.enable(g.CULL_FACE);
    }
    g.depthFunc(g.LEQUAL);
    g.disable(g.CULL_FACE);
    {
      const s = this.hsky;
      g.useProgram(s.p);
      g.uniform3fv(s.u.R, r);
      g.uniform3fv(s.u.U, u);
      g.uniform3fv(s.u.D, f);
      g.uniform2f(s.u.tn, t * asp, t);
      g.uniform1f(s.u.T, time2);
    }
    g.bindVertexArray(this.empty);
    g.drawArrays(g.TRIANGLES, 0, 3);
    g.depthFunc(g.LESS);
    g.bindFramebuffer(g.READ_FRAMEBUFFER, this.mf);
    g.bindFramebuffer(g.DRAW_FRAMEBUFFER, this.cf);
    g.blitFramebuffer(0, 0, w, h, 0, 0, w, h, g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT, g.NEAREST);
    g.disable(g.DEPTH_TEST);
    g.depthMask(false);
    const pass = (p2, fb, W, H, tx, x, y) => {
      g.bindFramebuffer(g.FRAMEBUFFER, fb);
      g.viewport(0, 0, W, H);
      g.useProgram(p2.p);
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(g.TEXTURE_2D, tx);
      g.uniform1i(p2.u.t, 0);
      g.uniform2f(p2.u.px, x, y);
      g.drawArrays(g.TRIANGLES, 0, 3);
    };
    let src = this.ct;
    const [a, b] = this.lv;
    pass(this.br, a.fa, a.W, a.H, src, 1 / w, 1 / h);
    for (let i = 0; i < 2; i++) {
      pass(this.bl, a.fb, a.W, a.H, a.a, 1 / a.W, 0);
      pass(this.bl, a.fa, a.W, a.H, a.b, 0, 1 / a.H);
    }
    pass(this.bl, b.fa, b.W, b.H, a.a, 1 / a.W, 0);
    for (let i = 0; i < 2; i++) {
      pass(this.bl, b.fb, b.W, b.H, b.a, 1 / b.W, 0);
      pass(this.bl, b.fa, b.W, b.H, b.b, 0, 1 / b.H);
    }
    const p = this.co;
    g.useProgram(p.p);
    [[1, a.a, "b1"], [2, b.a, "b2"], [3, this.dt, "z"]].forEach(([n, x, k]) => {
      g.activeTexture(g.TEXTURE0 + n);
      g.bindTexture(g.TEXTURE_2D, x);
      g.uniform1i(p.u[k], n);
    });
    const dof = this.ql > 1 ? cam.dof || 0 : 0;
    g.uniform4f(p.u.df, cam.foc || dist, dof * h * 0.045, h * 85e-4, 0);
    pass(p, null, cw, ch, src, 1 / w, 1 / h);
    g.bindVertexArray(null);
    g.depthMask(true);
    g.enable(g.DEPTH_TEST);
    g.activeTexture(g.TEXTURE0);
  }
}
const clampHD = (x, a, b) => Math.max(a, Math.min(b, x));
const HREST = {};
function basis(d, f) {
  const x = V.norm(V.cross(d, f)), z = V.cross(x, d);
  return [x, d, z];
}
function seg(A0, d0, f0, A, d, f, k) {
  const a = basis(d0, f0), b = basis(d, f), m = new Float32Array(16);
  for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) m[c * 4 + r] = a[0][c] * b[0][r] + a[1][c] * b[1][r] * k + a[2][c] * b[2][r];
  for (let r = 0; r < 3; r++) m[12 + r] = A[r] - (m[r] * A0[0] + m[4 + r] * A0[1] + m[8 + r] * A0[2]);
  m[15] = 1;
  return m;
}
function drawHD(id, F, po) {
  const bw = id === "jh" ? 1.14 : id === "solo" ? 1.2 : 1, ph = po.ph || 0, am = po.amp || 0, w = po.wave || 0, bob = Math.abs(Math.sin(ph)) * 0.13 * am + (po.hop || 0);
  F = M.mul(F, M.t(0, bob, 0));
  const br = am ? 0 : Math.sin((po.t || 0) * 2.2) * 8e-3;
  const U = M.mul(F, M.mul(M.t(0, 0.92 + br, 0), M.mul(M.rx(po.lean || 0), M.mul(M.ry(Math.sin(ph) * 0.16 * am), M.t(0, -0.92, 0))))), BN = [];
  BN[0] = F;
  BN[1] = U;
  BN[2] = M.mul(U, M.mul(M.t(0, 1.76, 0), M.mul(M.ry((po.look || 0) - Math.sin(ph) * 0.12 * am), M.mul(M.rx((po.nod || 0) - (po.lean || 0) * 0.55), M.t(0, -1.76, 0)))));
  for (const [i, s] of [[0, 1], [1, -1]]) {
    const q = ph + (s > 0 ? Math.PI : 0), a = Math.sin(q) * 1.05 * am + (po.soft ? Math.sin(po.t * 17 + s) * 0.25 : 0), bend = (0.25 + 1.35 * Math.max(0, Math.cos(q))) * am + (po.soft ? 0.75 : 0), b = a - bend;
    const H = [s * 0.19, 0.93, 0], K = [s * 0.215, 0.52, 0.03], An = [s * 0.225, 0.15, -0.01], T = M.mul(F, M.mul(M.t(...H), M.mul(M.rx(-a), M.t(-H[0], -H[1], -H[2]))));
    BN[7 + i] = T;
    const S = M.mul(T, M.mul(M.t(...K), M.mul(M.rx(bend), M.t(-K[0], -K[1], -K[2]))));
    BN[9 + i] = S;
    BN[11 + i] = M.mul(S, M.mul(M.t(...An), M.mul(M.rx(am ? -b * 0.35 - 0.1 * am : 0), M.t(-An[0], -An[1], -An[2]))));
    const SH = [s * 0.405 * bw, 1.5, 0], d0 = [s * 0.8, -0.6, 0], E0 = V.add(SH, V.mul(d0, 0.33)), e0 = V.norm([s * 0.8, -0.6, 0.12]), W0 = V.add(E0, V.mul(e0, 0.3));
    let el, ha;
    if (po.arms === "up") {
      el = [s * (0.72 * bw), 1.74 + Math.sin(w + s) * 0.04, 0.05];
      ha = [s * (0.8 + Math.sin(w * 1.3) * 0.05), 2.04 + Math.sin(w + s) * 0.03, 0.12];
    } else if (po.arms === "flex") {
      el = [s * 0.8 * bw, 1.57 + Math.sin(w) * 0.02, 0.05];
      ha = [s * (0.76 * bw), 1.9 + Math.sin(w) * 0.03, 0.17];
    } else if (po.arms === "cross") {
      el = [s * 0.62 * bw, 1.24, 0.2];
      ha = s > 0 ? [-0.03, 1.24, 0.36] : [0.05, 1.36, 0.4];
    } else if (po.arms === "hip") {
      el = [s * 0.77 * bw, 1.23, -0.08];
      ha = [s * 0.47 * bw, 1.05, 0.13];
    } else {
      const c = -Math.sin(q) * 0.95 * am;
      el = [SH[0] + s * 0.1, 1.5 - Math.cos(c) * 0.32, Math.sin(c) * 0.32];
      ha = [el[0] - s * (0.02 + 0.1 * am), el[1] + (am ? 0.08 + Math.max(0, c) * 0.2 : -0.29), el[2] + (am ? 0.28 : 0.05)];
    }
    if (po.push) {
      el = V.mix(el, [s * 0.74, 1.4, 0.28], po.push);
      ha = V.mix(ha, [s * 0.42, 1.52, 0.56], po.push);
    }
    const du = V.sub(el, SH), df = V.sub(ha, el), lu = V.len(du), lf = V.len(df), u = V.mul(du, 1 / lu), v = V.mul(df, 1 / lf);
    let ax = V.cross(u, v);
    ax = V.len(ax) < 0.05 ? V.cross(u, [0, 0, 1]) : ax;
    ax = V.norm(ax);
    const z0 = [0, 0, 1];
    BN[3 + i] = M.mul(U, seg(SH, d0, z0, SH, u, V.cross(ax, u), lu / 0.33));
    BN[5 + i] = M.mul(U, seg(E0, e0, z0, el, v, V.cross(ax, v), lf / 0.3));
    BN[13 + i] = M.mul(U, seg(W0, e0, z0, ha, v, V.cross(ax, v), 1));
  }
  const B = new Float32Array(240);
  BN.forEach((m, k) => B.set(m, k * 16));
  HDQ.push({ id, B, mo: po.kiss ? -1 : po.arms === "up" ? 1 : 0, fx: [(po.t || 0) % 3.4 < 0.12 && !po.stars ? 0.12 : 1, Math.sin(ph) * 0.14 * am + (w ? Math.sin(w) * 0.03 : 0), 0.3 * am, 0] });
  return BN;
}
const drawCoachOld = drawCoach;
drawCoach = function(B, dec, id, F, po) {
  if (!HDM[id]) return drawCoachOld(B, dec, id, F, po);
  const BN = drawHD(id, F, po);
  if (po.stars) {
    const H = M.mul(BN[2], M.t(0, 2.17, 0.03));
    for (let i = 0; i < 4; i++) {
      const a = (po.t || 0) * 5 + i * 1.57;
      B.ball(H, [Math.cos(a) * 0.75, 0.75, Math.sin(a) * 0.75], 0.09, "#FFDC00", 0.02, 1);
    }
  }
};
const drawSoloOld = drawSolo;
drawSolo = function(B, dec, F, t, k, po) {
  if (!HDM.solo) return drawSoloOld(B, dec, F, t, k, po);
  po = po || {};
  const pu = po.push || 0;
  drawHD("solo", M.mul(F, M.t(0, Math.abs(Math.sin(t * 7)) * 0.05, 0)), { ph: po.ph || 0, amp: po.amp || 0, t: time, lean: (po.lean === void 0 ? 0.06 : po.lean) + k * 0.16 + pu * 0.2, push: Math.max(pu, k * 0.9), arms: po.up ? "up" : null, wave: po.up ? time * 9 : 0, kiss: k > 0.25 });
};
function tattoo(x, c) {
  x.strokeStyle = x.fillStyle = c;
  x.lineCap = x.lineJoin = "round";
  x.lineWidth = 16;
  const P = (d) => x.stroke(new Path2D(d));
  P("M88 118Q30 112 22 48Q60 84 104 80M168 118Q226 112 234 48Q196 84 152 80");
  P("M88 80Q128 58 168 80L176 128Q160 150 154 196Q128 226 102 196Q96 150 80 128Z");
  x.beginPath();
  x.ellipse(104, 126, 12, 16, 0.4, 0, 7);
  x.ellipse(152, 126, 12, 16, -0.4, 0, 7);
  x.fill();
  x.lineWidth = 7;
  P("M120 176L128 158L136 176M112 204L112 220M128 208L128 226M144 204L144 220");
  P("M40 236Q34 184 66 150M66 150Q74 194 40 236M216 236Q222 184 190 150M190 150Q182 194 216 236M128 52L128 14M112 38L128 14L144 38");
}
async function loadHD(G) {
  await Promise.all((window.HDSET || ["jh", "mr", "cj", "az", "solo", "slot"]).map(async (id) => {
    const r = await fetch("hd/" + id + ".bin.gz?v=634667e");
    if (!r.ok) throw new Error(id);
    const b = await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    G.model(id, b);
  }));
}
