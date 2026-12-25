"use strict";
const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => Math.hypot(a[0], a[1], a[2]),
  norm: (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  },
  mix: (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
};
const M = {
  // 欄優先 4x4
  mul(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  },
  id: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  t: (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]),
  s: (x, y, z) => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]),
  ry(a) {
    const c = Math.cos(a), s = Math.sin(a);
    return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
  },
  rx(a) {
    const c = Math.cos(a), s = Math.sin(a);
    return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]);
  },
  rz(a) {
    const c = Math.cos(a), s = Math.sin(a);
    return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  },
  persp(f, a, n, r) {
    const t = 1 / Math.tan(f / 2);
    return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0]);
  },
  look(e, c, u) {
    const z = V.norm(V.sub(e, c)), x = V.norm(V.cross(u, z)), y = V.cross(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V.dot(x, e), -V.dot(y, e), -V.dot(z, e), 1]);
  },
  pt: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]]
};
const hex = (h) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
const HEX = {};
const col = (h) => typeof h === "string" ? HEX[h] || (HEX[h] = hex(h)) : h;
const GEO = {};
function geo(name, v, i) {
  GEO[name] = { v: new Float32Array(v), i: new Uint16Array(i) };
}
(function() {
  const ball = (name, lat0, lat1, seg, rings, cap, lid) => {
    const v = [], ix = [];
    for (let r = 0; r <= rings; r++) {
      const a = lat0 + (lat1 - lat0) * r / rings, y = Math.sin(a), q = Math.cos(a);
      for (let s = 0; s <= seg; s++) {
        const b = s / seg * Math.PI * 2, x = q * Math.sin(b), z = q * Math.cos(b);
        v.push(x, y, z, cap ? y >= 0 ? 1 : -1 : 0, x, y, z, x, y, z);
      }
    }
    for (let r = 0; r < rings; r++) for (let s = 0; s < seg; s++) {
      const a = r * (seg + 1) + s, b = a + seg + 1;
      ix.push(a, a + 1, b, b, a + 1, b + 1);
    }
    if (lid) {
      const c = v.length / 10;
      v.push(0, Math.sin(lat0), 0, 0, 0, -1, 0, 0, -1, 0);
      for (let s = 0; s <= seg; s++) {
        const b = s / seg * Math.PI * 2, x = Math.sin(b), z = Math.cos(b);
        v.push(x * Math.cos(lat0), Math.sin(lat0), z * Math.cos(lat0), 0, 0, -1, 0, x, -1, z);
      }
      for (let s = 0; s < seg; s++) ix.push(c, c + 2 + s, c + 1 + s);
    }
    geo(name, v, ix);
  };
  ball("ball", -Math.PI / 2, Math.PI / 2, 30, 20);
  ball("dome", 0, Math.PI / 2, 36, 14, false, true);
  {
    const v = [], ix = [], seg = 20, R = 8, rows = [];
    for (let r = 0; r <= R; r++) rows.push([-Math.PI / 2 + Math.PI / 2 * r / R, -1]);
    for (let r = 0; r <= R; r++) rows.push([Math.PI / 2 * r / R, 1]);
    rows.forEach(([a, c]) => {
      for (let s = 0; s <= seg; s++) {
        const b = s / seg * Math.PI * 2, x = Math.cos(a) * Math.sin(b), y = Math.sin(a), z = Math.cos(a) * Math.cos(b);
        v.push(x, y, z, c, x, y, z, x, y, z);
      }
    });
    for (let r = 0; r < rows.length - 1; r++) for (let s = 0; s < seg; s++) {
      const a = r * (seg + 1) + s, b = a + seg + 1;
      ix.push(a, a + 1, b, b, a + 1, b + 1);
    }
    geo("cap", v, ix);
  }
  const drum = (name, top, seg) => {
    const v = [], ix = [];
    for (let s = 0; s <= seg; s++) {
      const b = s / seg * Math.PI * 2, x = Math.sin(b), z = Math.cos(b), ny = (1 - top) * 0.5;
      v.push(x, -0.5, z, 0, x, ny, z, x, -1, z, x * top, 0.5, z * top, 0, x, ny, z, top ? x : 0, 1, top ? z : 0);
    }
    for (let s = 0; s < seg; s++) {
      const a = s * 2;
      ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    for (const y of [-0.5, 0.5]) {
      const k = y < 0 ? 1 : top;
      if (!k) continue;
      const c = v.length / 10, n = y * 2;
      v.push(0, y, 0, 0, 0, n, 0, 0, n, 0);
      for (let s = 0; s <= seg; s++) {
        const b = s / seg * Math.PI * 2, x = Math.sin(b) * k, z = Math.cos(b) * k;
        v.push(x, y, z, 0, 0, n, 0, Math.sin(b), n, Math.cos(b));
      }
      for (let s = 0; s < seg; s++) n < 0 ? ix.push(c, c + 2 + s, c + 1 + s) : ix.push(c, c + 1 + s, c + 2 + s);
    }
    geo(name, v, ix);
  };
  drum("cyl", 1, 40);
  drum("disk", 1, 80);
  drum("cone", 0, 16);
  {
    const v = [], ix = [];
    [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach((n) => {
      const u = n[1] ? [1, 0, 0] : [0, 1, 0], w = V.cross(n, u), c = v.length / 10;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => {
        const p = [0, 1, 2].map((k) => (n[k] + u[k] * a + w[k] * b) * 0.5);
        v.push(...p, 0, ...n, ...p.map((q) => Math.sign(q)));
      });
      ix.push(c, c + 1, c + 2, c, c + 2, c + 3);
    });
    geo("box", v, ix);
  }
  {
    const P = [[-0.5, 0, -0.5], [-0.5, 0, 0.5], [-0.5, 1, 0], [0.5, 0, -0.5], [0.5, 0, 0.5], [0.5, 1, 0]], F = [[0, 1, 2], [3, 5, 4], [1, 4, 5, 2], [3, 0, 2, 5], [0, 3, 4, 1]], v = [], ix = [];
    F.forEach((f) => {
      const n = V.norm(V.cross(V.sub(P[f[1]], P[f[0]]), V.sub(P[f[2]], P[f[0]]))), c = v.length / 10;
      f.forEach((k) => {
        const p = P[k];
        v.push(...p, 0, ...n, Math.sign(p[0]), p[1] ? 1 : -1, Math.sign(p[2]));
      });
      ix.push(c, c + 1, c + 2);
      if (f.length > 3) ix.push(c, c + 2, c + 3);
    });
    geo("roof", v, ix);
  }
})();
const STR = 23;
class Batch {
  constructor() {
    this.b = {};
  }
  clear() {
    for (const k in this.b) this.b[k].n = 0;
  }
  put(g, m, c, o = 0.035, flat = 0, len = 0) {
    let b = this.b[g] || (this.b[g] = { d: new Float32Array(STR * 64), n: 0, dirty: 1 });
    if ((b.n + 1) * STR > b.d.length) {
      const d2 = new Float32Array(b.d.length * 2);
      d2.set(b.d);
      b.d = d2;
    }
    c = col(c);
    const i = b.n++ * STR, d = b.d;
    d.set(m, i);
    d[i + 16] = c[0];
    d[i + 17] = c[1];
    d[i + 18] = c[2];
    d[i + 19] = len;
    d[i + 20] = flat;
    d[i + 21] = o;
    d[i + 22] = 1;
    b.dirty = 1;
  }
  /* 捷徑：F 是人物座標系 */
  ball(F, p, s, c, o, flat) {
    this.put("ball", M.mul(F, sc(p, s)), c, o, flat);
  }
  box(F, p, s, c, o, flat) {
    this.put("box", M.mul(F, sc(p, s)), c, o, flat);
  }
  cap(F, p, q, r, c, o) {
    const d = V.sub(q, p), l = V.len(d) || 1e-4, y = V.mul(d, 1 / l), x = V.norm(V.cross(Math.abs(y[1]) > 0.98 ? [1, 0, 0] : [0, 1, 0], y)), z = V.cross(x, y), m = V.mix(p, q, 0.5);
    this.put("cap", M.mul(F, new Float32Array([x[0] * r, x[1] * r, x[2] * r, 0, y[0] * r, y[1] * r, y[2] * r, 0, z[0] * r, z[1] * r, z[2] * r, 0, m[0], m[1], m[2], 1])), c, o, 0, l / 2 / r);
  }
}
const sc = (p, s) => {
  const a = typeof s === "number" ? [s, s, s] : s;
  return new Float32Array([a[0], 0, 0, 0, 0, a[1], 0, 0, 0, 0, a[2], 0, p[0], p[1], p[2], 1]);
};
class GL {
  constructor(cv) {
    const g = this.g = cv.getContext("webgl2", { antialias: true, stencil: true, alpha: false, powerPreference: "high-performance" });
    if (!g) throw new Error("no webgl2");
    this.cv = cv;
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
    const FOG = `uniform vec3 eye;uniform vec3 fogc;vec3 fog(vec3 c,vec3 w){float d=distance(w,eye);return mix(c,fogc,smoothstep(45.,150.,d)*.75);}`;
    this.main = mk(
      `layout(location=0)in vec4 p;layout(location=1)in vec3 n;layout(location=2)in vec3 e;layout(location=3)in mat4 m;layout(location=7)in vec4 cl;layout(location=8)in vec3 fx;
      uniform mat4 vp;uniform int mode;uniform vec3 L;out vec3 N;out vec3 W;out vec3 C;out float F;
      void main(){vec3 s2=vec3(dot(m[0].xyz,m[0].xyz),dot(m[1].xyz,m[1].xyz),dot(m[2].xyz,m[2].xyz));vec3 q=p.xyz+vec3(0,p.w*cl.w,0);
      if(mode==1)q+=e*fx.y/sqrt(s2);vec4 w=m*vec4(q,1);N=mat3(m)*(n/s2);if(mode==2){w.xyz-=L*((w.y-.045)/L.y);}
      W=w.xyz;C=cl.rgb;F=fx.x;gl_Position=vp*w;if(mode==1&&fx.y<=0.)gl_Position=vec4(2,2,2,1);if(mode==2&&fx.x>.5)gl_Position=vec4(2,2,2,1);}`,
      FOG + `in vec3 N;in vec3 W;in vec3 C;in float F;uniform int mode;uniform vec3 L;out vec4 o;
      void main(){if(mode==1){o=vec4(fog(vec3(.14,.085,.06),W),1);return;}if(mode==2){o=vec4(.12,.05,.05,.30);return;}
      vec3 n=normalize(N);if(F>.5){o=vec4(fog(C,W),1);return;}float d=dot(n,L);float k=smoothstep(-.06,.02,d);vec3 v=normalize(eye-W);float rim=smoothstep(.62,.72,1.-max(dot(n,v),0.))*smoothstep(0.,.4,d+.3);
      vec3 sh=C*vec3(.62,.55,.68);vec3 c=mix(sh,C,k);c+=C*smoothstep(.86,.9,d)*.10+vec3(1.,.8,.5)*rim*.12;o=vec4(fog(c,W),1);}`
    );
    this.quad = mk(
      `layout(location=0)in vec2 p;layout(location=1)in mat4 m;layout(location=5)in vec4 r;uniform mat4 vp;out vec2 u;out vec3 W;void main(){vec4 w=m*vec4(p,0,1);W=w.xyz;u=vec2(r.x+(p.x+.5)*r.z,r.y+(.5-p.y)*r.w);gl_Position=vp*w;}`,
      FOG + `in vec2 u;in vec3 W;uniform sampler2D t;out vec4 o;void main(){vec4 c=texture(t,u);if(c.a<.5)discard;o=vec4(fog(c.rgb,W),1);}`
    );
    this.sky = mk(
      `out vec2 u;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);u=p;gl_Position=vec4(p,.9999,1);}`,
      `in vec2 u;uniform vec3 R,U,D,S;uniform vec2 tn;uniform float T;out vec4 o;void main(){vec3 d=normalize(D+R*u.x*tn.x+U*u.y*tn.y);float h=d.y;vec3 c=mix(vec3(.98,.80,.50),vec3(.95,.62,.42),smoothstep(0.,.12,h));c=mix(c,vec3(.24,.55,.56),smoothstep(.1,.42,h));c=mix(c,vec3(.06,.30,.34),smoothstep(.4,.9,h));
      float a=dot(d,S);c=mix(c,vec3(1.,.93,.74),smoothstep(.9800,.9808,a));c+=vec3(.5,.3,.12)*pow(max(a,0.),24.)*.5;
      float b=sin(d.x*9.+T*.02)*.5+sin(d.z*13.)*.35;float cl=smoothstep(.02,.0,abs(h-.2-b*.018)-.012-.012*b);c=mix(c,vec3(1.,.9,.76),cl*.7);o=vec4(c,1);}`
    );
    this.vaos = /* @__PURE__ */ new Map();
    this.geoBuf = {};
    for (const k in GEO) {
      const v = g.createBuffer(), i = g.createBuffer();
      g.bindVertexArray(null);
      g.bindBuffer(g.ARRAY_BUFFER, v);
      g.bufferData(g.ARRAY_BUFFER, GEO[k].v, g.STATIC_DRAW);
      g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, i);
      g.bufferData(g.ELEMENT_ARRAY_BUFFER, GEO[k].i, g.STATIC_DRAW);
      this.geoBuf[k] = { v, i, n: GEO[k].i.length };
    }
    this.empty = g.createVertexArray();
    this.L = V.norm([0.45, 0.8, -0.42]);
    this.fogc = [0.97, 0.76, 0.52];
    this.q = { d: new Float32Array(20 * 400), n: 0, buf: g.createBuffer(), vao: g.createVertexArray() };
    const qb = g.createBuffer();
    g.bindVertexArray(this.q.vao);
    g.bindBuffer(g.ARRAY_BUFFER, qb);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0);
    g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    g.bindBuffer(g.ARRAY_BUFFER, this.q.buf);
    for (let k = 0; k < 5; k++) {
      g.enableVertexAttribArray(1 + k);
      g.vertexAttribPointer(1 + k, 4, g.FLOAT, false, 80, k * 16);
      g.vertexAttribDivisor(1 + k, 1);
    }
    g.bindVertexArray(null);
    this.tex = g.createTexture();
  }
  atlas(c) {
    const g = this.g;
    g.bindTexture(g.TEXTURE_2D, this.tex);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c);
    g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
  }
  patch(c, x, y) {
    const g = this.g;
    g.bindTexture(g.TEXTURE_2D, this.tex);
    g.texSubImage2D(g.TEXTURE_2D, 0, x, y, g.RGBA, g.UNSIGNED_BYTE, c);
    this.mip = 1;
  }
  decal(m, r) {
    const q = this.q;
    if (q.n >= 400) return;
    q.d.set(m, q.n * 20);
    q.d.set(r, q.n * 20 + 16);
    q.n++;
  }
  bind(B, k) {
    const g = this.g, b = B.b[k];
    if (!b.vao) {
      b.vao = g.createVertexArray();
      b.buf = g.createBuffer();
      const G = this.geoBuf[k];
      g.bindVertexArray(b.vao);
      g.bindBuffer(g.ARRAY_BUFFER, G.v);
      [[0, 4, 0], [1, 3, 16], [2, 3, 28]].forEach(([l, n, o]) => {
        g.enableVertexAttribArray(l);
        g.vertexAttribPointer(l, n, g.FLOAT, false, 40, o);
      });
      g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, G.i);
      g.bindBuffer(g.ARRAY_BUFFER, b.buf);
      for (let c = 0; c < 4; c++) {
        g.enableVertexAttribArray(3 + c);
        g.vertexAttribPointer(3 + c, 4, g.FLOAT, false, STR * 4, c * 16);
        g.vertexAttribDivisor(3 + c, 1);
      }
      g.enableVertexAttribArray(7);
      g.vertexAttribPointer(7, 4, g.FLOAT, false, STR * 4, 64);
      g.vertexAttribDivisor(7, 1);
      g.enableVertexAttribArray(8);
      g.vertexAttribPointer(8, 3, g.FLOAT, false, STR * 4, 80);
      g.vertexAttribDivisor(8, 1);
    } else g.bindVertexArray(b.vao);
    if (b.dirty) {
      g.bindBuffer(g.ARRAY_BUFFER, b.buf);
      g.bufferData(g.ARRAY_BUFFER, b.d.subarray(0, b.n * STR), g.DYNAMIC_DRAW);
      b.dirty = 0;
    }
    return b.n;
  }
  draw(cam, sets, time) {
    const g = this.g, w = this.cv.width, h = this.cv.height, asp = w / h;
    g.viewport(0, 0, w, h);
    g.clearStencil(0);
    g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT | g.STENCIL_BUFFER_BIT);
    g.enable(g.DEPTH_TEST);
    g.disable(g.BLEND);
    const V0 = M.look(cam.eye, cam.at, V.norm([Math.sin(cam.roll || 0), Math.cos(cam.roll || 0), 0])), P = M.persp(cam.fov, asp, 0.3, 260), vp = this.vp = M.mul(P, V0);
    const f = V.norm(V.sub(cam.at, cam.eye)), r = V.norm(V.cross(f, [0, 1, 0])), u = V.cross(r, f), t = Math.tan(cam.fov / 2);
    const all = (mode, only) => {
      g.uniform1i(this.main.u.mode, mode);
      for (const s of sets) {
        if (only && !s.shadow) continue;
        for (const k in s.b.b) if (s.b.b[k].n) {
          const n = this.bind(s.b, k);
          g.drawElementsInstanced(g.TRIANGLES, this.geoBuf[k].n, g.UNSIGNED_SHORT, 0, n);
        }
      }
    };
    g.useProgram(this.main.p);
    g.uniformMatrix4fv(this.main.u.vp, false, vp);
    g.uniform3fv(this.main.u.L, this.L);
    g.uniform3fv(this.main.u.eye, cam.eye);
    g.uniform3fv(this.main.u.fogc, this.fogc);
    g.enable(g.CULL_FACE);
    g.cullFace(g.BACK);
    all(0);
    g.cullFace(g.FRONT);
    all(1);
    g.cullFace(g.BACK);
    g.enable(g.STENCIL_TEST);
    g.stencilFunc(g.EQUAL, 0, 255);
    g.stencilOp(g.KEEP, g.KEEP, g.INCR);
    g.enable(g.BLEND);
    g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA);
    g.depthMask(false);
    g.disable(g.CULL_FACE);
    all(2, true);
    g.depthMask(true);
    g.disable(g.BLEND);
    g.disable(g.STENCIL_TEST);
    if (this.mip) {
      this.mip = 0;
      g.bindTexture(g.TEXTURE_2D, this.tex);
      g.generateMipmap(g.TEXTURE_2D);
    }
    if (this.q.n) {
      g.useProgram(this.quad.p);
      g.uniformMatrix4fv(this.quad.u.vp, false, vp);
      g.uniform3fv(this.quad.u.eye, cam.eye);
      g.uniform3fv(this.quad.u.fogc, this.fogc);
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(g.TEXTURE_2D, this.tex);
      g.uniform1i(this.quad.u.t, 0);
      g.bindVertexArray(this.q.vao);
      g.bindBuffer(g.ARRAY_BUFFER, this.q.buf);
      g.bufferData(g.ARRAY_BUFFER, this.q.d.subarray(0, this.q.n * 20), g.DYNAMIC_DRAW);
      g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, 4, this.q.n);
    }
    g.depthFunc(g.LEQUAL);
    g.useProgram(this.sky.p);
    g.uniform3fv(this.sky.u.R, r);
    g.uniform3fv(this.sky.u.U, u);
    g.uniform3fv(this.sky.u.D, f);
    g.uniform3fv(this.sky.u.S, V.norm([-0.62, 0.16, -0.76]));
    g.uniform2f(this.sky.u.tn, t * asp, t);
    g.uniform1f(this.sky.u.T, time);
    g.bindVertexArray(this.empty);
    g.drawArrays(g.TRIANGLES, 0, 3);
    g.bindVertexArray(null);
    g.depthFunc(g.LESS);
  }
  project(p) {
    const v = this.vp;
    if (!v) return null;
    const w = v[3] * p[0] + v[7] * p[1] + v[11] * p[2] + v[15];
    if (w < 0.3) return null;
    return [((v[0] * p[0] + v[4] * p[1] + v[8] * p[2] + v[12]) / w * 0.5 + 0.5) * 1280, (0.5 - (v[1] * p[0] + v[5] * p[1] + v[9] * p[2] + v[13]) / w * 0.5) * 720, w];
  }
}
