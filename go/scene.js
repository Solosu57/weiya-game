"use strict";
const A = 18, RR = 13, PER = 4 * A + 2 * Math.PI * RR, LANE = 1.75, HALF = 3.9, FIN = 26;
const LANES = { jh: -1.5, mr: -0.5, cj: 0.5, az: 1.5 };
function track(d, off = 0) {
  let s = ((d + FIN) % PER + PER) % PER, r = RR + off, c = Math.PI * RR;
  if (s < 2 * A) return { p: [-A + s, 0, r], f: [1, 0, 0] };
  s -= 2 * A;
  if (s < c) {
    const a2 = s / RR;
    return { p: [A + Math.sin(a2) * r, 0, Math.cos(a2) * r], f: [Math.cos(a2), 0, -Math.sin(a2)] };
  }
  s -= c;
  if (s < 2 * A) return { p: [A - s, 0, -r], f: [-1, 0, 0] };
  s -= 2 * A;
  const a = s / RR;
  return { p: [-A - Math.sin(a) * r, 0, -Math.cos(a) * r], f: [-Math.cos(a), 0, Math.sin(a)] };
}
const C = { red: "#C5281C", teal: "#0F6B66", cream: "#F4E7CB", pale: "#FBF3DF", ink: "#2A1A12", mus: "#E5A823", grass: "#8FAE5D", grass2: "#7E9F50", brick: "#B5533A", tile: "#7A3B2C", wood: "#8A5A33", grey: "#B8AC98", leaf: "#4F7F45", leaf2: "#5F9450" };
const REG = {};
const AT = 2048, SLOT = { w: 256, h: 76 };
function makeAtlas(cv) {
  cv.width = cv.height = AT;
  for (let i = 0; i < 96; i++) REG["p" + i] = [(i % 8 * 256 + 1) / AT, (1024 + Math.floor(i / 8) * 78 + 1) / AT, 254 / AT, 74 / AT];
  const x = cv.getContext("2d");
  x.clearRect(0, 0, AT, AT);
  const serif = '"Noto Serif TC","Songti TC",serif', arch = 'Archivo,"Arial Black",sans-serif';
  const r = (n, X, Y, w, h, f) => {
    REG[n] = [(X + 1) / AT, (Y + 1) / AT, (w - 2) / AT, (h - 2) / AT];
    x.save();
    x.beginPath();
    x.rect(X, Y, w, h);
    x.clip();
    x.translate(X, Y);
    f(w, h);
    x.restore();
  };
  const sign2 = (bg, fg, t, size, font = serif, bd = C.ink) => (w, h) => {
    x.fillStyle = bg;
    x.fillRect(0, 0, w, h);
    if (bd) {
      x.strokeStyle = bd;
      x.lineWidth = 12;
      x.strokeRect(0, 0, w, h);
    }
    x.fillStyle = fg;
    x.font = `900 ${size}px ${font}`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(t, w / 2, h / 2 + size * 0.04, w - 26);
  };
  r("gate", 0, 0, 768, 128, sign2(C.red, C.cream, "終點・福利社前集合", 76));
  r("shop", 0, 128, 384, 128, sign2(C.mus, C.ink, "福利社", 92));
  r("nidb", 384, 128, 384, 128, sign2(C.ink, "#FFDC00", "NID RUN CLUB", 52, arch));
  r("wei", 0, 256, 384, 128, sign2(C.teal, C.cream, "高雄尾牙", 84));
  r("duel", 384, 256, 384, 128, sign2(C.cream, C.red, "教練對決", 84));
  r("nidk", 768, 0, 192, 96, (w, h) => {
    x.fillStyle = "#2A1A12";
    x.font = `900 84px ${arch}`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("NID", w / 2, h / 2 + 6, w - 6);
  });
  r("nidy", 768, 96, 192, 96, (w, h) => {
    x.fillStyle = "#FFDC00";
    x.font = `900 84px ${arch}`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("NID", w / 2, h / 2 + 6, w - 6);
  });
  r("vee", 768, 192, 192, 192, (w, h) => {
    x.strokeStyle = "#232B55";
    x.lineWidth = 15;
    x.lineJoin = "round";
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
      x.beginPath();
      x.moveTo(8 + a * 48, 16 + b * 48);
      x.lineTo(24 + a * 48, 38 + b * 48);
      x.lineTo(40 + a * 48, 16 + b * 48);
      x.stroke();
    }
  });
  r("win", 0, 384, 128, 128, (w, h) => {
    x.fillStyle = "#F7D27A";
    x.fillRect(0, 0, w, h);
    x.strokeStyle = C.teal;
    x.lineWidth = 10;
    x.strokeRect(0, 0, w, h);
    x.lineWidth = 7;
    x.beginPath();
    x.arc(64, 64, 30, 0, 7);
    x.moveTo(64, 0);
    x.lineTo(64, 128);
    x.moveTo(0, 64);
    x.lineTo(128, 64);
    x.moveTo(0, 0);
    x.lineTo(42, 42);
    x.moveTo(128, 0);
    x.lineTo(86, 42);
    x.moveTo(0, 128);
    x.lineTo(42, 86);
    x.moveTo(128, 128);
    x.lineTo(86, 86);
    x.stroke();
  });
  r("door", 128, 384, 96, 128, (w, h) => {
    x.fillStyle = "#3F6E8C";
    x.fillRect(0, 0, w, h);
    x.strokeStyle = C.ink;
    x.lineWidth = 9;
    x.strokeRect(0, 0, w, h);
    x.fillStyle = C.mus;
    x.beginPath();
    x.arc(76, 70, 7, 0, 7);
    x.fill();
  });
  r("spring", 224, 384, 64, 128, (w, h) => {
    x.fillStyle = C.red;
    x.fillRect(4, 4, w - 8, h - 8);
    x.fillStyle = "#FFDC00";
    x.font = `900 40px ${serif}`;
    x.textAlign = "center";
    x.fillText("跑", 32, 54);
    x.fillText("起", 32, 104);
  });
  r("slotT", 1024, 0, 640, 200, (w, h) => {
    x.fillStyle = "#C5281C";
    x.font = `900 120px ${serif}`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("福利社拉霸", w / 2, h / 2 + 6, w - 20);
  });
  ["1", "2", "3", "4"].forEach((n, i) => r("n" + n, 288 + i * 96, 384, 96, 128, (w, h) => {
    x.fillStyle = C.cream;
    x.font = `900 108px ${serif}`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(n, w / 2, h / 2 + 4);
  }));
  r("plan", 0, 512, 256, 320, (w, h) => {
    x.fillStyle = "#FFFDF4";
    x.fillRect(0, 0, w, h);
    x.strokeStyle = C.ink;
    x.lineWidth = 10;
    x.strokeRect(0, 0, w, h);
    x.fillStyle = C.red;
    x.fillRect(5, 5, w - 10, 74);
    x.fillStyle = C.cream;
    x.font = `900 46px ${serif}`;
    x.textAlign = "center";
    x.fillText("間歇課表", w / 2, 58);
    x.fillStyle = C.ink;
    x.font = `900 50px ${arch}`;
    ["400m x 12", "800m x 6", "1K x 5"].forEach((t, i) => x.fillText(t, w / 2, 140 + i * 66, w - 30));
  });
  r("gel", 256, 512, 192, 320, (w, h) => {
    x.fillStyle = "#FFDC00";
    x.fillRect(0, 0, w, h);
    x.fillStyle = C.red;
    x.fillRect(0, 0, w, 70);
    x.fillStyle = C.ink;
    x.font = `900 62px ${serif}`;
    x.textAlign = "center";
    ["能", "量", "膠"].forEach((t, i) => x.fillText(t, w / 2, 142 + i * 70));
  });
  r("tat", 480, 512, 256, 256, (w, h) => {
    x.strokeStyle = x.fillStyle = "#27323C";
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
  });
  r("chk", 672, 384, 96, 128, (w, h) => {
    for (let a = 0; a < 6; a++) for (let b = 0; b < 8; b++) {
      x.fillStyle = (a + b) % 2 ? "#fff" : "#241812";
      x.fillRect(a * 16, b * 16, 16, 16);
    }
  });
}
const gateB = new Batch(), GATED = [];
const stat = new Batch(), flatB = new Batch(), DECALS = [];
const I = M.id();
function sign(name, p, yaw, w, h, tilt = 0) {
  DECALS.push([M.mul(M.mul(M.t(...p), M.mul(M.ry(yaw), M.rx(tilt))), M.s(w, h, 1)), name]);
}
function buildScene() {
  const g = (p, s, c, k = "box", o = 0, flat = 0) => (o ? stat : flatB).put(k, sc(p, s), c, o, flat);
  g([0, -0.2, 0], [260, 0.3, 260], "#CDB37E");
  const disk = (r, c, y) => {
    for (const s of [-1, 1]) g([s * A, y, 0], [r, 0.02, r], c, "disk");
    g([0, y, 0], [2 * A, 0.02, 2 * r], c);
  };
  disk(RR + HALF + 0.5, C.pale, -0.028);
  disk(RR + HALF, C.red, -0.014);
  for (let i = 1; i < 4; i++) {
    const r = RR + HALF - i * HALF / 2;
    disk(r + 0.06, C.cream, -6e-3 + i * 0.012);
    disk(r - 0.06, C.red, i * 0.012);
  }
  disk(RR - HALF + 0.18, C.cream, 0.044);
  disk(RR - HALF, C.grass, 0.056);
  for (let i = -3; i <= 3; i++) g([i * 6, 0.062, 0], [3, 0.02, 2 * (RR - HALF) - 0.1], C.grass2);
  const fx = -A + FIN;
  sign("chk", [fx, 0.075, RR], 0, 1.5, HALF * 2, -Math.PI / 2);
  {
    const q = (p, s, c, k = "box", f = 0) => gateB.put(k, sc(p, s), c, 0.05, f);
    for (const z of [RR - HALF - 0.4, RR + HALF + 0.4]) {
      q([fx, 2.6, z], [0.42, 5.2, 0.42], C.teal);
      q([fx, 0.25, z], [0.9, 0.5, 0.9], C.mus);
    }
    q([fx, 5.6, RR], [0.4, 1.5, HALF * 2 + 1.6], C.red);
    const n = DECALS.length;
    sign("gate", [fx + 0.22, 5.6, RR], Math.PI / 2, HALF * 2 + 1.3, 1.35);
    sign("gate", [fx - 0.22, 5.6, RR], -Math.PI / 2, HALF * 2 + 1.3, 1.35);
    GATED.push(...DECALS.splice(n));
    for (let i = 0; i < 9; i++) q([fx, 6.55, RR - HALF - 0.5 + i * 1.1], 0.2, i % 2 ? C.mus : C.cream, "ball", 1);
  }
  for (let r = 0; r < 5; r++) {
    g([0, 0.35 + r * 0.675, 20 + r * 1.75], [38, 0.7 + r * 1.35, 1.75], r % 2 ? C.pale : "#E9D6AE", "box", 0.05);
  }
  g([0, 1.1, 28.9], [39, 2.2, 0.4], C.teal, "box", 0.05);
  for (const x of [-19, -9.5, 0, 9.5, 19]) g([x, 5.3, 28.4], [0.35, 10.6, 0.35], C.teal, "box", 0.05);
  for (let i = 0; i < 16; i++) stat.put("box", M.mul(M.t(-18.75 + i * 2.5, 10.4, 24.4), M.mul(M.rx(-0.16), M.s(2.5, 0.18, 10))), i % 2 ? C.red : C.cream, 0.04);
  const ads = ["nidb", "wei", "duel", "nidb", "wei", "duel"];
  ads.forEach((n, i) => {
    const x = -15 + i * 6;
    g([x, 0.62, 18.6], [5.6, 1.24, 0.22], C.ink, "box", 0.03);
    sign(n, [x, 0.62, 18.47], Math.PI, 5.4, 1.1);
  });
  const wall = [C.pale, "#EBC9A0", "#D9E3D0", "#F0D9B8", "#E3B99B"], roof = [C.tile, C.brick, "#5B4A44", C.tile];
  const house = (x, z, w, h, d, yaw, k) => {
    const F = M.mul(M.t(x, 0, z), M.ry(yaw)), o = (geo, p, s2, c, ol = 0.06) => stat.put(geo, M.mul(F, sc(p, s2)), c, ol);
    o("box", [0, h / 2, 0], [w, h, d], wall[k % 5]);
    o("box", [0, 0.35, 0], [w + 0.1, 0.7, d + 0.1], C.brick, 0.04);
    o("roof", [0, h, 0], [w + 1, 1.7, d + 1.4], roof[k % 4]);
    if (k % 3 === 0) o("box", [w * 0.25, h + 1.2, -0.4], [0.6, 1.7, 0.6], C.brick);
    const s = (n, p, a, b) => DECALS.push([M.mul(F, M.mul(M.t(...p), M.s(a, b, 1))), n]);
    s("door", [-w * 0.25, 0.95, d / 2 + 0.06], 1.15, 1.8);
    s("win", [w * 0.22, 1.65, d / 2 + 0.06], 1.3, 1.3);
    s("spring", [-w * 0.25 - 0.95, 1.5, d / 2 + 0.06], 0.42, 0.95);
  };
  for (let i = 0; i < 9; i++) house(-34 + i * 8.6, -26 - i % 2 * 2.2, 6.6, 3 + i % 3 * 0.5, 5.4, 0, i);
  for (let i = 0; i < 8; i++) house(-32 + i * 9, -36 - i % 3, 7.2, 4.4 + i % 2, 5.6, 0, i + 2);
  for (let i = 0; i < 4; i++) {
    house(40 + i % 2 * 2, -15 + i * 9, 6.4, 3.2 + i % 2 * 0.6, 5.4, -Math.PI / 2, i + 1);
    house(-40 - i % 2 * 2, -15 + i * 9, 6.4, 3.2 + i % 2 * 0.6, 5.4, Math.PI / 2, i + 3);
  }
  [[-60, -90, 26, 16], [-25, -98, 36, 22], [25, -100, 42, 18], [70, -92, 34, 24]].forEach(([x, z, w, h], i) => g([x, -1, z], [w, h, 12], i % 2 ? "#5E8F80" : "#4C7F76", "dome"));
  for (let i = 0; i < 14; i++) {
    const h = 9 + i * 7 % 5 * 3;
    g([-66 + i * 10, h / 2, -68], [6, h, 6], i % 2 ? "#C98F6C" : "#D9A67C");
  }
  g([14, 15, -72], [7, 30, 7], "#C27F62");
  g([14, 34, -72], [4, 9, 4], "#C27F62");
  g([14, 41, -72], [0.7, 7, 0.7], "#C27F62");
  {
    const F = M.mul(M.t(27, 0, 19.5), M.ry(-2.35)), o = (k, p, s, c, ol = 0.05) => stat.put(k, M.mul(F, sc(p, s)), c, ol);
    o("box", [0, 1.9, 0], [8, 3.8, 5], C.pale);
    o("box", [0, 4.4, 2.3], [7.4, 1.3, 0.3], C.mus);
    o("box", [0, 0.8, 2.8], [6.4, 1.6, 0.9], C.wood);
    o("box", [0, 4, 0], [8.6, 0.4, 5.8], C.brick);
    for (let i = 0; i < 8; i++) stat.put("box", M.mul(M.mul(F, M.t(-3.5 + i, 3.1, 3.5)), M.mul(M.rx(0.42), M.s(1, 0.12, 2.2))), i % 2 ? C.cream : C.red, 0.03);
    for (let i = 0; i < 7; i++) {
      o("cyl", [-2.7 + i * 0.9, 1.95, 2.8], [0.2, 0.7, 0.2], [C.red, C.mus, C.teal, "#D77FA1"][i % 4], 0.03);
    }
    DECALS.push([M.mul(F, M.mul(M.t(0, 4.4, 2.47), M.s(7, 1.15, 1))), "shop"]);
  }
  const tree = (x, z, s) => {
    g([x, 1.3 * s, z], [0.42 * s, 2.6 * s, 0.42 * s], C.wood, "cyl", 0.05);
    [[0, 3.6, 0, 1.9], [1.2, 3.1, 0.4, 1.3], [-1.2, 3.2, -0.3, 1.35], [0.2, 3, 1.2, 1.2]].forEach(([a, b, c, r], i) => g([x + a * s, b * s, z + c * s], [r * s, r * 0.85 * s, r * s], i % 2 ? C.leaf2 : C.leaf, "ball", 0.06));
  };
  tree(-9, -2.5, 1.35);
  tree(8, -3, 1);
  [[-30, 14], [-32, 24], [-26, 30], [36, 30], [44, 20], [-22, -21], [22, -21], [0, -21.5]].forEach(([x, z], i) => tree(x, z, 1 + i % 3 * 0.25));
  g([1, 0.45, -3], [1.5, 0.12, 1.5], C.wood, "cyl", 0.04);
  g([1, 0.22, -3], [0.25, 0.45, 0.25], C.wood, "cyl", 0.03);
  for (let i = 0; i < 4; i++) {
    const a = i * 1.57 + 0.6;
    g([1 + Math.cos(a) * 2.3, 0.25, -3 + Math.sin(a) * 2.3], [0.38, 0.5, 0.38], [C.red, C.teal][i % 2], "cyl", 0.04);
  }
  const posts = [];
  for (let i = 0; i < 14; i++) {
    const a = track(i * PER / 14, HALF + 1.5).p;
    if (a[2] > 14 && Math.abs(a[0]) < 21) continue;
    posts.push(a);
    g([a[0], 2.6, a[2]], [0.12, 5.2, 0.12], C.ink, "cyl");
  }
  for (let i = 0; i < posts.length; i++) {
    const a = posts[i], b = posts[(i + 1) % posts.length];
    if (V.len(V.sub(a, b)) > 22) continue;
    for (let k = 1; k < 9; k++) {
      const t = k / 9, p = V.mix(a, b, t);
      g([p[0], 5.1 - Math.sin(t * Math.PI) * 0.9, p[2]], 0.17, [C.mus, "#F7D27A", C.red][k % 3], "ball", 0, 1);
    }
  }
}
const SEATS = [];
for (let r = 0; r < 5; r++) for (let c = 0; c < 16; c++) SEATS.push([-15.9 + c * 2.12 + (r % 2 ? 0.3 : -0.3), 0.7 + r * 1.35, 19.9 + r * 1.75]);
const LOOK = { jh: { sk: "#B9773F", top: "#F2B705", ar: 0.15, shoe: "#FFFFFF" }, mr: { sk: "#F0C49B", top: "#F7C61C", ar: 0.1, shoe: "#FFFFFF", sl: 1 }, cj: { sk: "#DDA372", top: "#F05FA8", ar: 0.12, shoe: "#58B7E8" }, az: { sk: "#E6B486", top: "#3A3532", ar: 0.11, shoe: "#FFFFFF", sl: 1 } };
const BLK = "#1D1613";
var drawCoach = function(B, dec, id, F, po) {
  const L = LOOK[id], ph = po.ph || 0, am = po.amp || 0, bob = Math.abs(Math.sin(ph)) * 0.13 * am + (po.hop || 0);
  F = M.mul(F, M.t(0, bob, 0));
  const U = M.mul(F, M.mul(M.t(0, 0.85, 0), M.mul(M.rx(po.lean || 0), M.t(0, -0.85, 0))));
  for (const s of [-1, 1]) {
    const q = ph + (s > 0 ? Math.PI : 0), a = Math.sin(q) * 1.05 * am + (po.soft ? Math.sin(po.t * 17 + s) * 0.25 : 0), bend = (0.25 + 1.35 * Math.max(0, Math.cos(q))) * am + (po.soft ? 0.75 : 0), b2 = a - bend, h = [s * 0.19, 0.82, 0], k = [h[0], h[1] - Math.cos(a) * 0.38, Math.sin(a) * 0.38], f = [k[0], k[1] - Math.cos(b2) * 0.36, k[2] + Math.sin(b2) * 0.36];
    B.cap(F, h, k, 0.125, L.sk);
    B.cap(F, k, f, 0.105, L.sk);
    const S = M.mul(F, M.mul(M.t(...f), M.rx(-b2 * 0.7)));
    B.ball(S, [0, -0.02, 0.09], [0.14, 0.115, 0.25], L.shoe);
    let sh = [s * (0.34 + L.ar * 0.3), 1.36, 0], el, ha;
    const w = po.wave || 0;
    if (po.arms === "up") {
      el = [s * 0.62, 1.62 + Math.sin(w + s) * 0.05, 0.05];
      ha = [s * 0.66 + Math.sin(w * 1.3) * 0.08, 2.02, 0.1];
    } else if (po.arms === "flex") {
      el = [s * 0.74, 1.42, 0.02];
      ha = [s * 0.62, 1.84 + Math.sin(w) * 0.04, 0.12];
    } else if (po.arms === "cross") {
      el = [s * 0.5, 1.1, 0.22];
      ha = [-s * 0.16, 1.2 + s * 0.05, 0.42];
    } else if (po.arms === "hip") {
      el = [s * 0.68, 1.1, -0.08];
      ha = [s * 0.36, 0.92, 0.12];
    } else {
      const c = -Math.sin(q) * 0.95 * am, u = 0.3;
      el = [sh[0] + s * 0.08, sh[1] - Math.cos(c) * u, Math.sin(c) * u];
      ha = [el[0] - s * 0.08 * am, el[1] + (am ? 0.1 + Math.max(0, c) * 0.22 : -0.26), el[2] + (am ? 0.26 : 0.06)];
    }
    B.cap(U, sh, el, L.ar, L.sk);
    B.cap(U, el, ha, L.ar * 0.88, L.sk);
    B.ball(U, ha, L.ar * 1.15, L.sk);
    if (L.sl) B.cap(U, sh, V.mix(sh, el, 0.62), L.ar + 0.045, L.top);
    if ((id === "mr" || id === "cj") && s > 0) B.cap(U, V.mix(el, ha, 0.55), V.mix(el, ha, 0.72), L.ar + 0.03, "#111111", 0);
  }
  B.ball(F, [0, 0.86, 0], [0.35, 0.24, 0.28], "#26211F");
  const wd = id === "jh" ? 0.42 : 0.35;
  B.ball(U, [0, 1.2, 0], [wd, 0.38, 0.28], L.top);
  const D = (n, p, w, h, rx = 0, ry = 0) => dec(M.mul(M.mul(U, M.t(...p)), M.mul(M.ry(ry), M.mul(M.rx(rx), M.s(w, h, 1)))), n);
  if (id === "cj") {
    D("vee", [0, 1.2, 0.292], 0.5, 0.5);
    D("vee", [0, 1.2, -0.292], 0.5, 0.5, 0, Math.PI);
  } else {
    const n = id === "az" ? "nidy" : "nidk";
    D(n, [0, 1.2, 0.293], 0.44, 0.22);
    D(n, [0, 1.2, -0.293], 0.44, 0.22, 0, Math.PI);
  }
  if (id === "jh") for (let i = -3; i <= 3; i++) B.ball(U, [i * 0.075, 1.42 - (0.09 - i * i * 8e-3), 0.235 + (0.03 - Math.abs(i) * 0.012)], 0.038, "#FFE27A", 0.012);
  const H = M.mul(U, M.mul(M.t(0, 2.02, 0.02), M.mul(M.ry(po.look || 0), M.rx(po.nod || 0)))), b = (p, s, c, o, f) => B.ball(H, p, s, c, o, f);
  b([0, 0, 0], [0.6, 0.57, 0.56], L.sk);
  for (const s of [-1, 1]) b([s * 0.6, -0.02, 0], [0.09, 0.13, 0.1], L.sk);
  if (id === "jh") {
    for (const s of [-1, 1]) B.box(H, [s * 0.21, 0.02, 0.53], [0.33, 0.19, 0.12], "#121212", 0.02);
    B.box(H, [0, 0.06, 0.56], [0.16, 0.05, 0.08], "#121212", 0.01);
    for (const s of [-1, 1]) B.box(H, [s * 0.24, 0.06, 0.6], [0.12, 0.03, 0.02], "#8FA3AE", 0, 1);
    for (const s of [-1, 1]) B.box(H, [s * 0.47, 0.06, 0.33], [0.04, 0.06, 0.42], "#121212", 0.01);
    b([0, -0.4, 0.44], [0.13, 0.12, 0.1], "#2B1A12", 0.015);
    b([0, -0.27, 0.52], [0.13, 0.045, 0.05], "#2B1A12", 8e-3);
    b([0, -0.31, 0.54], [0.09, 0.028, 0.04], "#F4E7CB", 0);
    H;
    B.put("dome", M.mul(H, sc([0, 0.12, 0], [0.65, 0.55, 0.62])), "#211C1A", 0.035);
    B.put("cyl", M.mul(H, sc([0, 0.2, 0], [0.655, 0.075, 0.625])), "#F2B705", 0);
    b([0, 0.13, 0.62], [0.44, 0.05, 0.34], "#211C1A", 0.03);
    const sw = Math.sin(ph) * 0.14 * am + (po.wave ? Math.sin(po.wave) * 0.05 : 0);
    for (let i = 0; i < 6; i++) {
      const x = -0.36 + i * 0.144, z = -0.46 + Math.abs(i - 2.5) * 0.05;
      B.cap(H, [x, 0.02, z], [x * 1.2 + sw, -0.5, z - 0.16 - 0.12 * am], 0.075, "#4A2C1A", 0.02);
      B.cap(H, [x * 1.2 + sw, -0.5, z - 0.16 - 0.12 * am], [x * 1.25 + sw * 1.8, -0.86 - i % 2 * 0.1, z - 0.2 - 0.26 * am], 0.06, "#5A3722", 0.02);
    }
  } else {
    const bl = (po.t || 0) % 3.4 < 0.12 ? 0.15 : 1;
    for (const s of [-1, 1]) {
      b([s * 0.21, -0.02, 0.52], [0.062, 0.095 * bl, 0.05], BLK, 0, 1);
      if (bl === 1) b([s * 0.21 + 0.02, 0.02, 0.565], [0.02, 0.026, 0.016], "#FFFFFF", 0, 1);
      b([s * 0.36, -0.16, 0.44], [0.09, 0.05, 0.05], "#E88C6C", 0, 1);
    }
    if (id === "cj") {
      b([0, -0.24, 0.5], [0.17, 0.1, 0.06], "#3A1712", 0.012);
      b([0, -0.215, 0.52], [0.145, 0.055, 0.05], "#FFFFFF", 0);
    } else {
      b([0, -0.22, 0.53], [0.1, 0.032, 0.03], "#6A2A1E", 0, 1);
      if (po.arms === "up") b([0, -0.24, 0.52], [0.1, 0.075, 0.04], "#6A2A1E", 0, 1);
    }
    if (id === "mr") {
      B.put("dome", M.mul(H, sc([0, 0.09, -0.01], [0.7, 0.62, 0.68])), BLK, 0.035);
      b([0, -0.02, -0.2], [0.62, 0.42, 0.46], BLK, 0.03);
      b([-0.24, 0.52, 0.32], [0.16, 0.05, 0.08], "#6B5A50", 0, 1);
    }
    if (id === "cj") {
      B.put("dome", M.mul(H, sc([0, 0.12, 0], [0.65, 0.58, 0.62])), "#211C1A", 0.035);
      b([0, 0.13, 0.62], [0.42, 0.05, 0.32], "#211C1A", 0.03);
      dec(M.mul(H, M.mul(M.t(0, 0.4, 0.565), M.mul(M.rx(-0.5), M.s(0.52, 0.26, 1)))), "nidy");
      b([0, -0.06, -0.2], [0.57, 0.4, 0.42], BLK, 0.02);
    }
    if (id === "az") {
      B.put("cyl", M.mul(H, sc([0, 0.3, -0.02], [0.63, 0.36, 0.6])), "#4B5A3A", 0.035);
      B.put("dome", M.mul(H, sc([0, 0.47, -0.02], [0.62, 0.14, 0.59])), "#4B5A3A", 0.03);
      B.box(H, [0, 0.31, 0.5], [0.62, 0.38, 0.2], C.cream, 0.02);
      B.box(H, [0, 0.33, 0.61], [0.26, 0.15, 0.03], C.mus, 0.015);
      B.box(H, [0, 0.13, 0.72], [0.8, 0.05, 0.5], "#4B5A3A", 0.03);
      b([0, -0.06, -0.2], [0.56, 0.4, 0.42], BLK, 0.02);
    }
  }
  if (po.stars) for (let i = 0; i < 4; i++) {
    const a = (po.t || 0) * 5 + i * 1.57;
    b([Math.cos(a) * 0.75, 0.75, Math.sin(a) * 0.75], 0.09, "#FFDC00", 0.02, 1);
  }
};
const SKIN = ["#F0C49B", "#DDA372", "#E6B486", "#C98A5A"], HAIRC = ["#1D1613", "#3A2519", "#1D1613", "#6B3A1F"];
function drawFan(B, dec, p, t) {
  const s = p.seat, e = p.cheer || 0, h = Math.abs(Math.sin(t * (4 + p.k * 2) + p.k * 9)) * (0.03 + e * 0.34) + (p.pop || 0), F = M.mul(M.t(s[0], s[1] + h, s[2]), M.mul(M.ry(Math.PI), M.s(0.86, 0.86, 0.86))), c = p.color;
  B.ball(F, [0, 0.5, 0], [0.4, 0.52, 0.3], c, 0.03);
  B.ball(F, [0, 1.5, 0], [0.46, 0.43, 0.43], SKIN[Math.floor(p.k * 97) % 4], 0.03);
  B.ball(F, [0, 1.64, -0.07], [0.47, 0.37, 0.43], HAIRC[Math.floor(p.k * 53) % 4], 0.02);
  for (const q of [-1, 1]) {
    B.ball(F, [q * 0.16, 1.46, 0.4], [0.05, 0.07, 0.03], BLK, 0, 1);
    const up = e > 0.25 && q > 0;
    B.cap(F, [q * 0.36, 0.85, 0], up ? [q * (0.6 + 0.06 * Math.sin(t * 9 + p.k * 7)), 1.75, 0.1] : [q * 0.95, 0.72, 0.36], 0.09, SKIN[Math.floor(p.k * 97) % 4], 0.02);
  }
  B.box(F, [0, 0.62, 0.42], [2.42, 0.74, 0.05], p.me ? "#FFDC00" : C.ink, 0.02);
  dec(M.mul(F, M.mul(M.t(0, 0.62, 0.455), M.s(2.3, 0.66, 1))), "p" + p.slot);
  if (p.me) B.put("cone", M.mul(F, M.mul(M.t(0, 2.6 + Math.sin(t * 5) * 0.12, 0), M.mul(M.rx(Math.PI), M.s(0.28, 0.5, 0.28)))), "#FFDC00", 0.03, 1);
}
var drawSolo = function(B, dec, F, t, k, po) {
  po = po || {};
  const ph = po.ph || 0, am = po.amp || 0, pu = po.push || 0;
  const sk = "#DDAA80", hair = "#17120F", hat = "#1C1C21", hat2 = "#34343C", top = "#17171B", U = M.mul(F, M.mul(M.t(0, Math.abs(Math.sin(t * 7)) * 0.06, 0), M.rx((po.lean === void 0 ? 0.12 : po.lean) + k * 0.2 + pu * 0.25)));
  for (const s of [-1, 1]) {
    const a = Math.sin(ph + (s > 0 ? Math.PI : 0)) * 0.75 * am, lf = Math.max(0, Math.cos(ph + (s > 0 ? Math.PI : 0))) * 0.16 * am, kn = [s * 0.22, 0.44, 0.04 + Math.sin(a) * 0.3], ft = [s * 0.22, 0.12 + lf, Math.sin(a) * 0.62];
    B.cap(F, [s * 0.2, 0.82, 0], kn, 0.14, "#26262C");
    B.cap(F, kn, ft, 0.105, sk);
    B.ball(F, [ft[0], ft[1] - 0.04, ft[2] + 0.08], [0.14, 0.11, 0.25], "#F4F0E6");
  }
  B.ball(U, [0, 1.24, 0], [0.47, 0.36, 0.31], top);
  B.ball(U, [0, 0.95, 0], [0.36, 0.28, 0.27], top);
  B.ball(U, [0, 0.82, 0], [0.36, 0.2, 0.28], "#26262C");
  B.ball(U, [0, 1.47, 0.08], [0.21, 0.13, 0.21], sk, 0.01);
  for (const s of [-1, 1]) B.ball(U, [s * 0.5, 1.4, 0], [0.2, 0.19, 0.2], sk);
  const sg = Math.sin(ph) * 0.3 * am, L = [0.54, 1.38, 0.04], R = [-0.54, 1.38, 0];
  let E = [1.16, 1.28, 0.2], H0 = [0.92, 1.8, 0.46], RE = [-0.76, 1.02, 0.16], RH = [-0.4, 1.14, 0.52];
  if (po.walk) {
    E = V.mix([1.02, 1.12, 0.05 + sg], [0.78, 1.4, 0.5], pu);
    H0 = V.mix([1.14, 0.84, 0.3 + sg], [0.42, 1.5, 1.05], pu);
    RE = V.mix([-1.02, 1.12, 0.05 - sg], [-0.78, 1.4, 0.5], pu);
    RH = V.mix([-1.14, 0.84, 0.3 - sg], [-0.42, 1.5, 1.05], pu);
  }
  if (po.up) {
    E = [0.98, 1.72, 0.05];
    H0 = [1.02, 2.25, 0.12];
    RE = [-0.98, 1.72, 0.05];
    RH = [-1.02, 2.25, 0.12];
  }
  B.cap(U, L, E, 0.18, sk);
  B.cap(U, E, H0, 0.145, sk);
  B.ball(U, H0, 0.17, sk);
  B.cap(U, R, RE, 0.18, sk);
  B.cap(U, RE, RH, 0.145, sk);
  B.ball(U, RH, 0.17, sk);
  for (const q of [0, Math.PI]) dec(M.mul(M.mul(U, M.mul(M.t(...V.mix(L, E, 0.6)), M.ry(q))), M.mul(M.t(0, 0, 0.195), M.s(0.6, 0.42, 1))), "tat");
  const H = M.mul(U, M.mul(M.t(0, 2, 0.04), M.rx(0.04))), b = (p, z, col, o, f) => B.ball(H, p, z, col, o, f);
  b([0, 0.02, 0], [0.56, 0.54, 0.52], sk);
  b([0, -0.24, 0.1], [0.43, 0.3, 0.4], sk, 0.02);
  for (const s of [-1, 1]) {
    b([s * 0.56, -0.06, 0.02], [0.09, 0.13, 0.1], sk);
    b([s * 0.6, -0.22, 0.05], [0.045, 0.055, 0.045], "#E8B73A", 0.012);
  }
  for (const s of [-1, 1]) for (const [x, y, z, w] of [[0.46, -0.16, -0.2, 0.2], [0.5, -0.38, -0.2, 0.19], [0.44, -0.58, -0.16, 0.18], [0.52, -0.74, -0.1, 0.14], [0.2, -0.3, -0.42, 0.24], [0.22, -0.58, -0.36, 0.22], [0.14, -0.8, -0.3, 0.18], [0.6, -0.42, 0, 0.15], [0.64, -0.6, 0.06, 0.15], [0.6, -0.78, 0.1, 0.14]]) b([s * x + Math.sin(t * 6 + y * 5) * 0.015, y, z], [w, w * 0.95, w], hair, 0.025);
  for (const s of [-1, 1]) {
    B.cap(H, [s * 0.33, 0.1, 0.46], [s * 0.12, 0.125, 0.54], 0.04, hair, 0);
    if (k > 0.3) B.cap(H, [s * 0.29, -0.03, 0.47], [s * 0.13, -0.05, 0.52], 0.02, BLK, 0);
    else b([s * 0.2, -0.04, 0.5], [0.075, 0.05, 0.04], BLK, 0, 1);
  }
  b([0, -0.13, 0.55], [0.06, 0.05, 0.06], "#CC976C", 0, 1);
  b([0, -0.29, 0.5], [0.085 - k * 0.01, 0.022 + k * 0.04, 0.04 + k * 0.1], k > 0.3 ? "#C46A62" : "#A8664F", 6e-3);
  B.put("dome", M.mul(H, sc([0, 0.2, -0.02], [0.71, 0.36, 0.7])), hat2, 0.035);
  B.put("cyl", M.mul(H, sc([0, 0.43, -0.02], [0.6, 0.26, 0.59])), hat, 0.035);
  B.put("dome", M.mul(H, sc([0, 0.55, -0.02], [0.6, 0.36, 0.59])), hat, 0.035);
};
function drawOfficer(B, F, t, look) {
  const g = "#5B6B45", sk = "#D9A77F", ph = t * 5;
  F = M.mul(F, M.t(0, look ? 0 : Math.abs(Math.sin(ph)) * 0.06, 0));
  for (const s of [-1, 1]) {
    const a = look ? 0 : Math.sin(ph + (s > 0 ? Math.PI : 0)) * 0.6;
    B.cap(F, [s * 0.2, 0.85, 0], [s * 0.2, 0.15, Math.sin(a) * 0.5], 0.15, "#4A5838");
    B.ball(F, [s * 0.2, 0.09, Math.sin(a) * 0.5 + 0.08], [0.15, 0.12, 0.27], "#1D1613");
    if (look) {
      B.cap(F, [s * 0.44, 1.42, 0], [s * 0.78, 1.5, 0.25], 0.14, g);
      B.cap(F, [s * 0.78, 1.5, 0.25], [s * 0.95, 1.62, 0.72], 0.12, g);
      B.ball(F, [s * 0.96, 1.64, 0.8], 0.14, sk);
    } else {
      B.cap(F, [s * 0.44, 1.42, 0], [s * 0.52, 1.05, -0.2], 0.14, g);
      B.cap(F, [s * 0.52, 1.05, -0.2], [s * 0.12, 0.98, -0.38], 0.12, g);
    }
  }
  B.ball(F, [0, 1.2, 0], [0.44, 0.46, 0.34], g);
  B.box(F, [0, 0.88, 0], [0.8, 0.12, 0.62], "#2A1A12", 0.02);
  B.box(F, [0, 0.88, 0.32], [0.2, 0.15, 0.04], C.mus, 0.015);
  for (const s of [-1, 1]) B.box(F, [s * 0.2, 1.36, 0.31], [0.2, 0.13, 0.05], [C.mus, C.red][s > 0 ? 1 : 0], 0.012);
  const H = M.mul(F, M.t(0, 2.02, 0.03));
  B.ball(H, [0, 0, 0], [0.58, 0.55, 0.54], sk);
  B.ball(H, [0, -0.03, -0.12], [0.59, 0.44, 0.48], "#4A3A30", 0.02);
  for (const s of [-1, 1]) {
    B.ball(H, [s * 0.2, 0, 0.5], look ? [0.1, 0.1, 0.05] : [0.05, 0.08, 0.04], look ? "#FF2A1A" : BLK, look ? 0.015 : 0, 1);
    B.cap(H, [s * 0.34, 0.2, 0.44], [s * 0.1, look ? 0.1 : 0.18, 0.52], 0.035, BLK, 0);
  }
  B.ball(H, [0, -0.16, 0.52], [0.2, 0.055, 0.05], BLK, 0, 1);
  if (look) B.ball(H, [0, -0.31, 0.5], [0.13, 0.09, 0.05], "#4A1410", 0.01, 1);
  else B.cap(H, [-0.1, -0.3, 0.5], [0.1, -0.3, 0.5], 0.02, BLK, 0);
  B.put("cyl", M.mul(H, sc([0, 0.36, 0], [0.6, 0.22, 0.58])), "#4A5838", 0.035);
  B.put("cyl", M.mul(H, sc([0, 0.52, -0.02], [0.82, 0.12, 0.8])), g, 0.035);
  B.ball(H, [0, 0.24, 0.5], [0.44, 0.05, 0.26], "#1D1613", 0.02);
  B.ball(H, [0, 0.42, 0.58], [0.11, 0.11, 0.05], C.mus, 0.012);
}
function drawHurdle(B, F, fall) {
  F = fall ? M.mul(F, M.rx(fall * 1.4)) : F;
  for (const s of [-1, 1]) {
    B.box(F, [s * 0.62, 0.45, 0], [0.08, 0.9, 0.08], "#F4F0E6", 0.03);
    B.box(F, [s * 0.62, 0.05, -0.22], [0.1, 0.1, 0.62], "#2A1A12", 0.03);
  }
  for (let i = 0; i < 5; i++) B.box(F, [-0.6 + i * 0.3, 0.92, 0], [0.3, 0.24, 0.09], i % 2 ? "#FFFFFF" : C.red, 0.03);
}
function drawElder(B, k, F, t) {
  const ph = t * 3.2 + k * 9, sk = "#D9A77F", sw = Math.sin(ph) * 0.35, sh = ["#FFFFFF", "#A9C6D8", "#E8B9A0"][Math.floor(k * 3) % 3];
  F = M.mul(F, M.mul(M.t(0, Math.abs(Math.sin(ph)) * 0.04, 0), M.rx(0.1)));
  for (const s of [-1, 1]) {
    const a = sw * s, f = [s * 0.17, 0.1, Math.sin(a) * 0.5];
    B.cap(F, [s * 0.17, 0.75, 0], f, 0.11, sk);
    B.ball(F, [f[0], 0.07, f[2] + 0.08], [0.13, 0.09, 0.22], "#2F6FC1");
    B.cap(F, [s * 0.38, 1.3, 0], [s * 0.44, 1, -0.26], 0.1, sh);
    B.cap(F, [s * 0.44, 1, -0.26], [s * 0.08, 0.92, -0.38], 0.085, sk);
  }
  B.ball(F, [0, 0.8, 0], [0.36, 0.26, 0.3], "#5B6B57");
  B.ball(F, [0, 1.12, 0], [0.38, 0.4, 0.33], sh);
  const H = M.mul(F, M.t(0, 1.86, 0.06));
  B.ball(H, [0, 0, 0], [0.5, 0.48, 0.47], sk);
  B.ball(H, [0, -0.02, -0.12], [0.52, 0.36, 0.42], "#EDEAE2", 0.02);
  B.put("cyl", M.mul(H, sc([0, 0.2, 0], [0.74, 0.06, 0.72])), "#D8C08A", 0.03);
  B.put("dome", M.mul(H, sc([0, 0.2, 0], [0.5, 0.36, 0.48])), "#D8C08A", 0.03);
  B.put("cyl", M.mul(H, sc([0, 0.27, 0], [0.51, 0.09, 0.49])), C.red, 0);
  for (const s of [-1, 1]) {
    B.ball(H, [s * 0.17, 0.02, 0.43], [0.045, 0.05, 0.03], BLK, 0, 1);
    B.ball(H, [s * 0.17, 0.12, 0.42], [0.09, 0.025, 0.03], "#EDEAE2", 0, 1);
  }
  B.ball(H, [0, -0.17, 0.44], [0.1, 0.025, 0.03], "#6A2A1E", 0, 1);
}
function heart(B, F, z, c) {
  for (const s of [-1, 1]) B.ball(F, [s * 0.17 * z, 0.1 * z, 0], [0.23 * z, 0.23 * z, 0.12 * z], c, 0.03);
  B.put("cone", M.mul(F, M.mul(M.t(0, -0.14 * z, 0), M.mul(M.rx(Math.PI), M.s(0.36 * z, 0.52 * z, 0.12 * z)))), c, 0.03);
}
function drawItem(B, dec, k, F) {
  if (k === "gel") {
    B.box(F, [0, 0, 0], [0.5, 0.84, 0.14], "#FFDC00", 0.035);
    B.box(F, [0, 0.48, 0], [0.2, 0.14, 0.1], C.red, 0.03);
    for (const s of [0, 1]) dec(M.mul(F, M.mul(M.ry(s * Math.PI), M.mul(M.t(0, 0, 0.075), M.s(0.5, 0.84, 1)))), "gel");
  }
  if (k === "kiss") heart(B, F, 1.25, "#E8456B");
  if (k === "hurdle") drawHurdle(B, M.mul(F, M.mul(M.s(0.7, 0.7, 0.7), M.t(0, -0.5, 0))));
  if (k === "elder") {
    B.put("cyl", M.mul(F, sc([0, 0, 0], [0.5, 0.05, 0.5])), "#D8C08A", 0.03);
    B.put("dome", M.mul(F, sc([0, 0, 0], [0.33, 0.3, 0.33])), "#D8C08A", 0.03);
    B.put("cyl", M.mul(F, sc([0, 0.06, 0], [0.34, 0.08, 0.34])), C.red, 0);
  }
}
