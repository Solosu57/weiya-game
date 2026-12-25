"use strict";
const PRIZE = { shirt: "10 週年衣服", shoes: "adidas 跑鞋", watch: "Garmin 手錶" };
const ONE_EACH = true;
const WHO = { s: "學員", f: "親友", v: "合作廠商", c: "教練", i: "受邀親友" }, NODRAW = "ci";
const canDraw = (p) => !NODRAW.includes(p.g || "f");
const SHIRT_WHO = "sfv", SHOES_WHO = "s", WATCH_WHO = "s";
const keyOf = (p) => p.gi >= 0 ? "g" + p.gi : p.fake ? p.id : LIVE.key(p, p.id.slice(1));
const flagOf = (p) => p.fake && p.fl ? p.fl : (room.fl || {})[keyOf(p)] || {};
const guest = (i) => i >= 0 ? (LIVE.guests || [])[i] : null;
const realOf = (p) => {
  const g = guest(p.gi), h = guest(p.by);
  return g ? g.n : p.rn ? p.rn + (h ? `（${h.n}的親友）` : "") : "";
};
const realTag = (p) => {
  const t = realOf(p);
  return t && t !== p.name ? `本名 ${esc(t)}｜` : "";
}, realEm = (p) => {
  const t = realOf(p);
  return t && t !== p.name ? `<em>${esc(t)}</em>` : "";
};
function setWho(p, d) {
  const G2 = LIVE.guests || [], ok = (i) => Number.isInteger(+i) && +i >= 0 && (!G2.length || !!G2[+i]);
  p.gi = ok(d.gi) ? +d.gi : -1;
  p.by = p.gi < 0 && ok(d.by) ? +d.by : -1;
  p.rn = p.gi >= 0 ? "" : String(d.rn || "").trim().slice(0, 12);
  p.ts = +d.ts || 0;
  p.t0 = p.t0 || p.ts;
  p.dg = WHO[d.g] ? d.g : "f";
  whoOf(p);
}
function whoOf(p) {
  const g = guest(p.gi), o = flagOf(p).g;
  p.g = g ? g.g : p.gi < 0 && WHO[o] ? o : p.gi < 0 && (LIVE.guests || []).length ? p.by >= 0 && !overBy(p) ? "f" : "i" : p.dg || p.g || "f";
}
const overBy = (p) => {
  const h = guest(p.by), k = keyOf(p);
  return !!h && list().filter((x) => x !== p && x.gi < 0 && x.by === p.by && keyOf(x) !== k && !WHO[flagOf(x).g] && (x.t0 || 0) < (p.t0 || 0)).length >= (h.k || 0);
};
const tellOut = (i, t, k = "") => {
  const u = i.slice(1, 9);
  if ((room.ev || []).some((x) => x[0] === u && x[1] === t && (x[2] || "") === k)) return;
  room.ev = [...(room.ev || []).filter((x) => x[0] !== u), [u, t, k]].slice(-14);
  link.push();
};
function moveId(a, b) {
  const p = room.players[a], s = (o) => {
    if (o && a in o) {
      o[b] = o[a];
      delete o[a];
    }
  }, r = (L) => {
    if (L) L.forEach((x, i) => {
      if (x === a) L[i] = b;
    });
  };
  delete room.players[a];
  p.id = b;
  room.players[b] = p;
  s(room.won);
  for (const k in room.out || {}) r(room.out[k]);
  r(room.gone);
  if (room.prize === a) room.prize = b;
  if (room.sl) {
    r(room.sl.w);
    (room.sl.st || []).forEach(r);
  }
  if (room.la) {
    r(room.la.ps);
    s(room.la.out);
    s(room.la.fx);
    if (room.la.vi === a) room.la.vi = b;
  }
  smash.forEach((q) => {
    if (q.id === a) q.id = b;
  });
}
function claim(id, d) {
  var _a;
  if (d.j !== room.round) return true;
  const k = LIVE.key(d, ""), ts = +d.ts || 0;
  if (!k) return true;
  const p = room.players[id], q = list().find((x) => x.id !== id && !x.fake && keyOf(x) === k), open = room.phase === "lobby";
  if ((_a = (room.md || {})[k]) == null ? void 0 : _a.x) {
    tellOut(id, ts, "x");
    if (p && !(p.id in (room.won || {})) && MODOK()) delete room.players[id];
    return false;
  }
  if (p && keyOf(p) !== k && !open) return true;
  if (!q) return true;
  if (ts <= (q.ts || 0) && q.id[0] !== "m") {
    tellOut(id, ts);
    return false;
  }
  const rf = room.rf = room.rf || {};
  if (rf[id] === ts) {
    tellOut(id, ts, "b");
    return false;
  }
  if (!open && !q.off) {
    rf[id] = ts;
    tellOut(id, ts, "b");
    save();
    return false;
  }
  if (p) delete room.players[id];
  tellOut(q.id, q.ts || 0);
  const wasM = q.id[0] === "m";
  moveId(q.id, id);
  const n = room.players[id];
  n.ts = ts;
  n.off = false;
  n.au = false;
  n.nw = wasM;
  return true;
}
const MODOK = () => {
  var _a;
  return ["lobby", "intro", "duel"].includes(room.phase) || room.phase === "slot" && ((_a = room.sl) == null ? void 0 : _a.m) === "ready";
};
function uniq(id, raw) {
  let nm = raw, k = 2;
  while (list().some((q) => q.id !== id && q.name === nm)) nm = raw.slice(0, /[^\u0000-\u024f]/.test(raw) ? 5 : 8) + k++;
  return nm;
}
function autoIn() {
  var _a, _b;
  const fl = room.fl || {}, md = room.md || {}, have = new Set(list().filter((p) => !p.fake).map(keyOf));
  let n = 0;
  const add = (k, raw, o) => {
    const id = "m" + k, c = COACH.map((c2) => [team(c2.id).length, rand01(), c2.id]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0][2];
    net.join(id, uniq(id, raw), c);
    const p = room.players[id];
    if (!p) return;
    Object.assign(p, { raw, gi: -1, by: -1, rn: "", ts: 0, off: true, au: true }, o);
    whoOf(p);
    n++;
  };
  for (const k in fl) {
    if (have.has(k) || !(fl[k].b || fl[k].t) || ((_a = md[k]) == null ? void 0 : _a.x)) continue;
    if (/^g\d+$/.test(k)) {
      const i = +k.slice(1), g = guest(i);
      if (g) add(k, cutName(g.n), { gi: i });
    } else if (((_b = md[k]) == null ? void 0 : _b.a) && k[0] === "n") {
      const rn = LIVE.unkey(k), h = (k.match(/^n(\d+)_/) || [])[1];
      if (rn) add(k, cutName(rn), { rn, by: h === void 0 ? -1 : +h });
    }
  }
  if (n) {
    link.push();
    save();
    rosterPush();
  }
  return n;
}
function applyMod() {
  const md = room.md || {};
  let ch = false;
  list().forEach((p) => {
    if (p.fake) return;
    const m = md[keyOf(p)] || {};
    if (m.x && MODOK() && !hasWon(p)) {
      tellOut(p.id, p.ts || 0, "x");
      delete room.players[p.id];
      ch = true;
      return;
    }
    if (p.id[0] === "m" && !p.au && !m.in && MODOK() && !hasWon(p)) {
      delete room.players[p.id];
      ch = true;
      return;
    }
    const g = guest(p.gi), want = m.h ? cutName(g ? g.n : p.rn) : p.raw;
    if (want && (p.hd || "") !== (m.h ? want : "")) {
      p.hd = m.h ? want : "";
      p.name = uniq(p.id, want);
      nameTag(p);
      ch = true;
    }
  });
  if (MODOK()) (LIVE.guests || []).forEach((g, i) => {
    var _a;
    if (!((_a = md["g" + i]) == null ? void 0 : _a.in) || list().some((p2) => p2.gi === i)) return;
    const id = "mg" + i, c = COACH.map((c2) => [team(c2.id).length, rand01(), c2.id]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0][2], raw = cutName(g.n);
    net.join(id, uniq(id, raw), c);
    const p = room.players[id];
    p.raw = raw;
    p.gi = i;
    p.by = -1;
    p.rn = "";
    p.ts = 0;
    p.off = true;
    whoOf(p);
    ch = true;
  });
  if (ch) {
    if (room.phase === "lobby") lobbyUI();
    if (room.phase === "slot") slotUI();
    link.push();
    save();
  }
}
const chance = (p) => !canDraw(p) ? 0 : (flagOf(p).b ? 1 : 0) + (flagOf(p).t ? 1 : 0);
const hasWon = (p) => !!(room.won || {})[p.id], goneOf = (k) => (room.out || {})[k] || [];
const eligible = (k) => list().filter((p) => chance(p) > 0 && (k === "shirt" ? SHIRT_WHO : WATCH_WHO).includes(p.g || "f") && !(ONE_EACH && hasWon(p)) && !goneOf(k).includes(p.id));
const poolFor = (k) => {
  const e = eligible(k);
  if (e.length) return e.map((p) => [p, chance(p)]);
  return list().filter((p) => canDraw(p) && (k === "shirt" ? SHIRT_WHO : WATCH_WHO).includes(p.g || "f") && !(ONE_EACH && hasWon(p)) && !goneOf(k).includes(p.id)).map((p) => [p, 1]);
};
const rand01 = () => {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return (a[0] + 0.5) / 4294967296;
};
const weighted = (ps) => ps.map(([p, w]) => [Math.pow(rand01(), 1 / w), p]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
const award = (p, k) => {
  (room.won = room.won || {})[p.id] = k;
  save();
}, unaward = (id, k) => {
  delete room.won[id];
  ((room.out = room.out || {})[k] = goneOf(k)).push(id);
};
const uids = (ids) => ids.map((i) => String(i).slice(1, 9));
const btn2 = {};
function twice(b, f, txt) {
  if (btn2.b === b) {
    clearTimeout(btn2.t);
    btn2.b = null;
    b.textContent = btn2.o;
    f();
    return;
  }
  if (btn2.b) {
    clearTimeout(btn2.t);
    btn2.b.textContent = btn2.o;
  }
  btn2.b = b;
  btn2.o = b.textContent;
  b.textContent = txt;
  btn2.t = setTimeout(() => {
    if (btn2.b === b) {
      b.textContent = btn2.o;
      btn2.b = null;
    }
  }, 3500);
}
function fanAt(B, dec, p, F, o = {}) {
  const t = time, dim = o.dim, C2 = (c) => {
    c = col(c);
    return dim ? [c[0] * 0.42 + 0.05, c[1] * 0.42 + 0.05, c[2] * 0.42 + 0.06] : c;
  }, sk = SKIN[Math.floor(p.k * 97) % 4], up = o.up, g = 0.06 * Math.sin(t * 7 + p.k * 9);
  if (o.legs) return fanNear(B, dec, p, F, o, C2, sk, g);
  B.ball(F, [0, 0.5, 0], [0.4, 0.52, 0.3], C2(p.color), 0.03);
  B.ball(F, [0, 1.5, 0], [0.46, 0.43, 0.43], C2(sk), 0.03);
  B.ball(F, [0, 1.64, -0.07], [0.47, 0.37, 0.43], C2(HAIRC[Math.floor(p.k * 53) % 4]), 0.02);
  for (const q of [-1, 1]) {
    B.ball(F, [q * 0.16, 1.46, 0.4], [0.05, o.sad ? 0.02 : 0.07, 0.03], BLK, 0, 1);
    if (o.legs) B.cap(F, [q * 0.18, 0.2, 0], [q * 0.2, -0.22, o.run ? Math.sin(t * 16) * 0.3 * q : 0], 0.11, C2("#26262C"), 0.02);
    B.cap(F, [q * 0.36, 0.85, 0], up ? [q * 0.72, 1.95 + g, 0.2] : o.arm ? [q * 0.62, 1.75 + g * 3, 0.1] : [q * 0.95, 0.72, 0.36], 0.09, C2(sk), 0.02);
  }
  if (o.sign === 0) return;
  const y = up ? 2.3 + g : 0.62, z = up ? 0.2 : 0.42;
  B.box(F, [0, y, z], [2.42, 0.74, 0.05], dim ? "#3A302A" : o.hot ? "#FFDC00" : C.ink, 0.02);
  if (!dim) dec(M.mul(F, M.mul(M.t(0, y, z + 0.035), M.s(2.3, 0.66, 1))), "p" + p.slot);
}
function fanNear(B, dec, p, F, o, C2, sk, g) {
  const up = o.up, dim = o.dim, hair = HAIRC[Math.floor(p.k * 53) % 4], SKC = C2(sk), T2 = C2(p.color), W = C2("#F4F0E6");
  for (const q of [-1, 1]) {
    B.cap(F, [q * 0.17, 0.22, 0], [q * 0.18, -0.12, 0], 0.105, SKC, 0.02);
    B.ball(F, [q * 0.17, 0.24, 0], [0.17, 0.16, 0.17], C2("#26262C"), 0.02);
    B.cap(F, [q * 0.18, -0.1, 0], [q * 0.18, -0.16, 0], 0.1, W, 0.02);
    B.ball(F, [q * 0.19, -0.2, 0.07], [0.13, 0.09, 0.2], W, 0.02);
    const sh = [q * 0.3, 0.88, 0], el = up ? [q * 0.6, 1.35, 0.06] : [q * 0.62, 0.72, 0.12], ha = up ? [q * 0.72, 1.98 + g, 0.2] : [q * 0.7, 0.42, 0.3];
    B.cap(F, sh, V.mix(sh, el, 0.55), 0.135, T2, 0.02);
    B.cap(F, sh, el, 0.09, SKC, 0.02);
    B.cap(F, el, ha, 0.08, SKC, 0.02);
    B.ball(F, ha, [0.11, 0.11, 0.11], SKC, 0.02);
  }
  B.cap(F, [0, 0.42, 0], [0, 0.8, 0], 0.27, T2, 0.03);
  B.ball(F, [0, 0.82, 0], [0.33, 0.2, 0.25], T2, 0.03);
  B.ball(F, [0, 0.3, 0], [0.29, 0.17, 0.26], C2("#26262C"), 0.02);
  B.cap(F, [0, 0.95, 0], [0, 1.1, 0], 0.12, SKC, 0.01);
  if (!dim) {
    dec(M.mul(F, M.mul(M.t(0, 0.7, 0.285), M.s(0.34, 0.17, 1))), "nidy");
  }
  B.ball(F, [0, 1.5, 0], [0.46, 0.44, 0.43], SKC, 0.03);
  for (const q of [-1, 1]) B.ball(F, [q * 0.46, 1.46, 0], [0.07, 0.1, 0.08], SKC, 0.01);
  B.put("dome", M.mul(F, sc([0, 1.58, -0.02], [0.5, 0.42, 0.48])), C2(hair), 0.02);
  B.ball(F, [0, 1.5, -0.12], [0.48, 0.36, 0.4], C2(hair), 0.02);
  for (let i = -2; i <= 2; i++) B.ball(F, [i * 0.16, 1.68 - Math.abs(i) * 0.03, 0.36 - Math.abs(i) * 0.05], [0.12, 0.08, 0.08], C2(hair), 0.01);
  for (const q of [-1, 1]) {
    if (o.sad) B.cap(F, [q * 0.22, 1.47, 0.4], [q * 0.1, 1.43, 0.42], 0.018, BLK, 0);
    else {
      B.ball(F, [q * 0.16, 1.45, 0.4], [0.055, 0.08, 0.035], BLK, 0, 1);
      B.ball(F, [q * 0.16 + 0.018, 1.49, 0.432], [0.018, 0.022, 0.01], "#FFFFFF", 0, 1);
    }
    B.ball(F, [q * 0.27, 1.33, 0.35], [0.075, 0.04, 0.04], C2("#E88C6C"), 0);
  }
  B.ball(F, [0, 1.38, 0.43], [0.035, 0.03, 0.04], SKC, 0);
  B.ball(F, [0, 1.27, 0.39], up ? [0.09, 0.06, 0.04] : [0.06, 0.02, 0.03], "#6A2A1E", 0);
  if (o.sign === 0 || dim) return;
  const y = 2.34 + g, z = 0.2;
  if (up) {
    B.box(F, [0, y, z], [2.1, 0.66, 0.06], o.hot ? "#FFDC00" : C.ink, 0.02);
    dec(M.mul(F, M.mul(M.t(0, y, z + 0.04), M.s(1.98, 0.58, 1))), "p" + p.slot);
  }
}
const SX = 1.72, SP = [0, 0.1, 11.7], SF = () => M.mul(M.t(...SP), M.mul(M.ry(Math.PI), M.s(SX, SX, SX))), DR = 0.5, ND = 14, REEL = [-0.69, 0, 0.69], STOP = [3, 5.2, 7.8];
const slot = () => room.sl;
const shirtN = () => Object.values(room.won || {}).filter((x) => x === "shirt").length;
function slotStart() {
  if (shirtN() >= 3) return intro();
  clearAll();
  autoIn();
  conf = [];
  room.sl = { m: "ready", t: time, g: 0, a: 0, w: [], rv: [0, 0, 0], only: -1, ft: -9, st: [] };
  reelFill();
  only("slt");
  go("slot");
  snd.play("stage", 0.9);
  snd.play("cheer", 0.6);
  slotUI();
}
function reelFill() {
  const L = list();
  room.sl.st = REEL.map((_, i) => Array.from({ length: ND }, (_2, k) => L.length ? L[(k * 5 + i * 7) % L.length].id : null));
}
function slotGo() {
  const s = slot();
  if (s.m !== "ready") return;
  s.m = "pump";
  s.t = time;
  s.g = 0;
  link.push();
  ui();
  slotUI();
  phone();
  snd.play("whistle", 0.8);
  snd.music("race");
  const k = {};
  every(() => {
    var _a;
    if (((_a = room.sl) == null ? void 0 : _a.m) !== "pump") return;
    list().forEach((p) => {
      if (p.fake) p.e = clamp((k[p.id] = k[p.id] || 0.3 + Math.random() * 0.5) * Math.min(1, (time - room.sl.t - 1.5) / 5) + (Math.random() - 0.5) * 0.2, 0, 1);
    });
  }, 300);
}
function slotForce() {
  const s = slot();
  if ((s == null ? void 0 : s.m) === "pump") s.g = 1;
}
function slotPick() {
  const s = slot(), kept = list().filter((p) => (room.won || {})[p.id] === "shirt"), ws = [...kept, ...weighted(poolFor("shirt"))];
  s.w = [0, 1, 2].map((i) => ws[i] ? ws[i].id : null);
  s.rv = [0, 0, 0];
  s.only = -1;
}
function slotTick(dt) {
  const s = slot();
  if (!s) return;
  const u = time - s.t;
  if (s.m === "pump") {
    const on = list().filter((p) => !p.off), avg = on.length ? on.reduce((a, p) => a + p.e, 0) / on.length : 0;
    s.a += (Math.min(1, avg * 1.5) - s.a) * Math.min(1, dt * 3);
    s.g = Math.min(1, s.g + dt * (s.a * 0.115 + (u > 20 ? 0.07 : 0) + 4e-3));
    if (s.a < 0.3 && u > 3 && time - s.ft > 4.6 && s.g < 0.92) {
      s.ft = time;
      snd.play("squeak", 0.7);
      snd.play("boing", 0.5);
      later(() => snd.play("thud", 0.7), 550);
    }
    if (s.g >= 1) {
      s.m = "pull";
      s.t = time;
      s.hit = 0;
      slotPick();
      slotUI();
      snd.play("boing", 0.9, 1.2);
      snd.music(null);
      link.push();
      ui();
      phone();
    }
  } else if (s.m === "pull") {
    if (u > 0.62 && !s.hit) {
      s.hit = 1;
      room.shake = time;
      snd.play("crash", 0.8);
      snd.play("thud", 1);
    }
    if (u > 1.05) {
      s.m = "spin";
      s.t = time;
      s.tk = 0;
      s.st = REEL.map((_, i) => {
        const L = list(), a = Array.from({ length: ND }, () => {
          var _a;
          return (_a = rnd(L)) == null ? void 0 : _a.id;
        });
        a[0] = s.w[i];
        return a;
      });
      link.push();
      ui();
      slotUI();
      phone();
    }
  } else if (s.m === "spin") {
    const D = (i) => s.only < 0 ? STOP[i] : 3.4;
    if (time - s.tk > 0.05 + 0.1 * clamp(u / 8, 0, 1)) {
      s.tk = time;
      snd.play("roll", 0.55, 0.9 + Math.random() * 0.2, 0.04);
    }
    REEL.forEach((_, i) => {
      if (s.rv[i] || s.only >= 0 && s.only !== i || u < D(i)) return;
      s.rv[i] = 1;
      const p = room.players[s.w[i]];
      room.shake = time - 0.18;
      snd.play("thud", 1);
      if (p) {
        p.pop = 1.2;
        p.cheer = 1;
        award(p, "shirt");
        snd.play("cheer", 0.9);
        snd.play("win", 0.5, 1.15);
      }
      link.push();
      slotUI();
      phone();
    });
    if (u > (s.only < 0 ? STOP[2] : 3.4) + 1.1) {
      s.m = "show";
      s.t = time;
      s.only = -1;
      snd.play("win", 1);
      snd.play("cheer_big", 0.9);
      party();
      snd.music("lobby");
      link.push();
      ui();
      slotUI();
      phone();
      save();
    }
  } else if (s.m === "show") s.w.forEach((i) => {
    const p = room.players[i];
    if (p) p.cheer = 1;
  });
  if (s.m === "pump" && $("slG")) {
    $("slG").style.width = s.g * 100 + "%";
    const n = Math.round(s.g * 100) + "%";
    if ($("slN").textContent !== n) $("slN").textContent = n;
    const q = time - s.ft < 2.6 ? "Solo 拉不動，跌倒了！再用力點！" : s.a > 0.6 ? "太猛了，Solo 快拉動了！" : s.a > 0.3 ? "有在動，繼續點！" : "拿起手機，狂點「幫 Solo 拉」！";
    if ($("slQ").textContent !== q) $("slQ").textContent = q;
  }
}
function slotRedraw(i) {
  const s = slot();
  if ((s == null ? void 0 : s.m) !== "show" || !s.w[i]) return;
  unaward(s.w[i], "shirt");
  const n = weighted(poolFor("shirt"))[0];
  s.w[i] = n ? n.id : null;
  s.rv[i] = 0;
  s.only = i;
  s.m = "spin";
  s.t = time;
  s.tk = 0;
  s.st[i] = Array.from({ length: ND }, () => {
    var _a;
    return (_a = rnd(list())) == null ? void 0 : _a.id;
  });
  s.st[i][0] = s.w[i];
  conf = [];
  link.push();
  ui();
  slotUI();
  phone();
}
function slotUI() {
  const s = slot();
  if (!s) return;
  const n = eligible("shirt").length, e = $("slt");
  let h = "";
  if (s.m === "ready") h = `<div class="b sk"><h2>福利社拉霸機</h2><p>抽 3 件 ${PRIZE.shirt}<br>大家一起狂點，幫 Solo 把拉桿拉下來！</p><small>${n ? `籤筒裡有 ${n} 人。賓果、任務都完成的人有 2 張籤` : "還沒有人打勾，會改成全場一起抽"}</small></div>`;
  else if (s.m === "pump" || s.m === "pull") h = `<div class="b sg"><b id="slN">${Math.round(s.g * 100)}%</b><div><i id="slG" style="width:${s.g * 100}%"></i></div><p id="slQ">${s.m === "pull" ? "拉下去啦！" : "拿起手機，狂點「幫 Solo 拉」！"}</p></div>`;
  else h = `<div class="sw">${s.w.map((id, i) => {
    const p = s.rv[i] && room.players[id];
    return `<div class="b ${s.rv[i] ? "on" : ""}"><small>第 ${i + 1} 件</small><b>${s.rv[i] ? p ? esc(p.name) : "從缺" : "？"}</b>${p ? realEm(p) : ""}${s.m === "show" && p ? `<button data-r="${i}">不在場，重抽</button>` : ""}</div>`;
  }).join("")}</div>${s.m === "show" ? `<div class="a st">恭喜！上台領 ${PRIZE.shirt}</div>` : ""}`;
  e.innerHTML = h;
}
function slotDraw(dec) {
  const s = slot(), u = time - s.t, F = SF(), BI = M.id();
  let lv = 0, sx = -(1.3 * SX + 0.15), po = null, SB = [sx - 0.35, 0.1, SP[2] - 0.25], face = Math.PI / 2 + 0.5;
  if (s.m === "pump") lv = 0.1 + s.g * 0.42 + Math.sin(time * (6 + s.a * 22)) * 0.05 * (0.4 + s.a);
  if (s.m === "pull") lv = u < 0.5 ? 0.5 * (1 - u / 0.5) : u < 0.68 ? (u - 0.5) / 0.18 * 1.5 : 1.5;
  if (s.m === "spin" && s.only < 0) lv = 1.5 * Math.max(0, 1 - u / 0.5);
  const lm = M.mul(M.t(1.3, 1.12, 0), M.mul(M.rx(lv), M.t(-1.3, -1.12, 0))), B = new Float32Array(240);
  for (let k2 = 0; k2 < 15; k2++) B.set(M.mul(F, k2 === 1 ? lm : BI), k2 * 16);
  if (HDM.slot) HDQ.push({ id: "slot", B, mo: 0, fx: [1, 0, 0, 0] });
  REEL.forEach((x, i) => {
    var _a;
    const D = s.only < 0 ? STOP[i] : 3.4, act = s.m === "spin" && (s.only < 0 || s.only === i), k2 = act ? clamp(u / D, 0, 1) : 1, tot = Math.PI * 2 * (s.only < 0 ? 4 + i * 3 : 5);
    let a = act ? -tot * (1 - (1 - Math.pow(1 - k2, 2.6))) : 0;
    if (act && k2 >= 1) a = Math.sin((u - D) * 26) * Math.exp(-(u - D) * 7) * 0.12;
    if (s.m === "ready" || s.m === "pump") a = time * 0.5 + i;
    dyn.put("cyl", M.mul(F, M.mul(M.t(x, 1.3, -0.03), M.mul(M.rz(Math.PI / 2), M.s(DR - 0.012, 0.64, DR - 0.012)))), "#F4E7CB", 0);
    for (let j = 0; j < ND; j++) {
      const g = a + j * Math.PI * 2 / ND, p2 = room.players[(_a = s.st[i]) == null ? void 0 : _a[j]];
      if (Math.cos(g) < 0.3 || !p2) continue;
      dec(M.mul(F, M.mul(M.t(x, 1.3, -0.03), M.mul(M.rx(-g), M.mul(M.t(0, 0, DR), M.s(0.62, 0.205, 1))))), "p" + p2.slot);
    }
  });
  for (const q of [-1, 1]) dyn.put("cone", M.mul(F, M.mul(M.t(q * 1.08, 1.3, 0.6), M.mul(M.rz(q * Math.PI / 2), M.s(0.07, 0.13, 0.07)))), "#FFDC00", 0, 1);
  dec(M.mul(F, M.mul(M.t(0, 2.18, 0.252), M.s(1.35, 0.42, 1))), "slotT");
  const fast = s.m === "spin" || s.m === "show" || s.m === "pull";
  for (let i = 0; i < 13; i++) {
    const g = i / 12 * Math.PI, on = fast ? (i + Math.floor(time * 12)) % 3 === 0 : (i + Math.floor(time * 3)) % 2;
    dyn.put("ball", M.mul(F, sc([Math.cos(g) * 1.04, 1.9 + Math.sin(g) * 0.73, 0.33], 0.052)), on ? "#FFE9A0" : "#8A3A1E", 0, on ? 1 : 0);
  }
  let p = SB, G2 = null;
  const y0 = 0.1;
  if (s.m === "pump" && time - s.ft < 2.7) {
    const q = knocked(SB, face, time - s.ft, { dx: 2.1, dz: -2.3, h: 1.6, sp: 1 });
    p = q.p;
    G2 = q.F;
    po = { up: 1 };
    if (time - s.ft < 1.4) bub.push([[p[0], p[1] + 2.6, p[2]], "哎唷！"]);
  } else if (s.m === "pump") {
    const e = s.a;
    p = [SB[0], y0 + Math.abs(Math.sin(time * (7 + e * 8))) * 0.1 * (1 + e), SB[2]];
    po = { push: 1, walk: 1, ph: time * (5 + e * 16), amp: 0.25 + e * 0.55, lean: -0.18 - 0.12 * Math.sin(time * 8) };
    if (Math.floor(time / 3) % 2) bub.push([[p[0], p[1] + 3.75, p[2]], e > 0.6 ? "快動了快動了！" : "好緊啊…幫我！"]);
  } else if (s.m === "pull") {
    const k2 = clamp(u / 0.6, 0, 1);
    p = [SB[0] + 0.25 * k2, y0 + (u < 0.6 ? Math.sin(k2 * Math.PI * 0.62) * 2.2 : Math.max(0, 1.9 - (u - 0.6) * 9)), SB[2]];
    po = u < 0.6 ? { up: 1 } : { push: 1, walk: 1, lean: 0.35 };
  } else if (s.m === "spin") {
    p = [SB[0] - 0.7, y0 + Math.abs(Math.sin(time * 7)) * 0.12, SB[2] - 0.6];
    face = Math.PI * 0.78;
    po = { walk: 1, ph: time * 6, amp: 0.15 };
  } else {
    p = [SB[0] - 0.7, y0 + (s.m === "show" ? Math.abs(Math.sin(time * 7)) * 0.45 : 0), SB[2] - 0.8];
    face = s.m === "show" ? Math.PI : Math.PI * 0.85;
    po = s.m === "show" ? { up: 1 } : { walk: 1, amp: 0 };
  }
  const k = 1.15;
  drawSolo(dyn, dec, G2 || M.mul(M.t(...p), M.mul(M.ry(face), M.s(k, k, k))), time, 0, po);
  podT.push(["solo", [p[0], p[1] + 3.45, p[2]]]);
  [["mr", 3.6], ["jh", 5.2]].forEach(([id, x], i) => {
    const h = s.m === "show" ? Math.abs(Math.sin(time * 6 + i)) * 0.35 : s.m === "pump" ? Math.abs(Math.sin(time * 5 + i)) * 0.15 * s.a : 0;
    drawCoach(dyn, dec, id, M.mul(M.t(x, 0.1, 12.4 + i * 0.4), M.ry(Math.PI + 0.35)), { arms: s.m === "show" || s.m === "pump" && s.a > 0.5 ? "up" : i ? "flex" : "hip", wave: time * 6 + i, t: time, hop: h });
  });
}
function showCam(ph) {
  var _a;
  const t = time;
  if (ph === "slot") {
    const s = slot(), u = t - s.t, near = s.m === "spin" && s.only < 0 ? clamp(u / 2, 0, 1) : 0;
    if (s.m === "show") return [[0.6 + Math.sin(t * 0.3) * 0.5, 4.1, -1.2], [0.2, 2.7, 14], 0.7];
    const w = s.m === "ready" ? 0 : 1;
    const e = [-0.3 + Math.sin(t * 0.4) * 0.25 + near * 0.2, 2.7 - near * 0.1, 3.2 + w * 0.5 + near * 0.9], a = [-0.35 + near * 0.35, 2.15 + near * 0.1, 11.7];
    return [shk(e), a, 0.62];
  }
  const L = room.la;
  if (!L) return [[0, 5, -4], [0, 4, 20], 0.62];
  if (ph === "end") return [[0, 4.6, -3], [0, 3.8, 18], 0.62];
  if (["ready", "run"].includes(L.m)) {
    const S = L.ps.slice(0, L.n).map((i) => room.players[i]).filter(Boolean).map((p) => p.seat);
    if (!S.length) S.push([0, 2, 22]);
    const x0 = Math.min(...S.map((s) => s[0])) - 2, x1 = Math.max(...S.map((s) => s[0])) + 2, y0 = Math.min(...S.map((s) => s[1])), y1 = Math.max(...S.map((s) => s[1])) + 2.4, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const W = Math.max(x1 - x0, (y1 - y0 + 2.5) * 1.78, 10);
    return [[cx * 0.8 + Math.sin(t * 0.3) * 0.6, cy + 2.4, -4], [cx, cy + (L.m === "ready" ? 1.6 : 0.5), 21.5], 2 * Math.atan(W / 2 / 25.4 / 1.78) * 1.06];
  }
  if (L.m === "gar") {
    const x = ((_a = L.fx[L.ps[0]]) == null ? void 0 : _a[0]) || 0;
    const u = clamp((t - L.t) / 2, 0, 1);
    return [[x - 1.1 + Math.sin(t * 0.4) * 0.3, 2.3 - u * 0.2, 4.6 - u * 0.2], [x - 1.55, 1.95, 12], 0.6];
  }
  {
    const xs = L.ps.slice(0, Math.max(1, L.n + (L.m === "kick" && L.ck && t - L.t < KT[L.co] + 1.2 ? 1 : 0))).map((i) => (L.fx[i] || [0])[0]), a = Math.min(...xs), b = Math.max(...xs), c = (a + b) / 2, wd = Math.max(8.6, b - a + 4.6);
    return [shk([c * 0.8 + Math.sin(t * 0.3) * 0.3, 2.9, 3.2]), [c, 1.85, 12], 2 * Math.atan(wd / 2 / 8.8 / 1.78)];
  }
}
const shk = (e) => {
  const q = time - (room.shake || -9);
  if (q < 0 || q > 0.35) return e;
  const m = (1 - q / 0.35) * 0.16;
  return [e[0] + Math.sin(q * 90) * m, e[1] + Math.cos(q * 80) * m, e[2]];
};
const FINAL = 5, KICKERS = ["mr", "cj", "az", "jh"], KT = { mr: 4.7, cj: 4.9, az: 6.6, jh: 7.8 }, KEND = 2.5, BACK = { mr: 3.6, cj: 1.2, az: -1.2, jh: -3.6 };
const nextN = (n) => n > FINAL ? Math.max(FINAL, Math.ceil(n / 2)) : n - 1;
function lastStart() {
  clearAll();
  autoIn();
  conf = [];
  smash = [];
  room.thx = false;
  const ps = weighted(poolFor("watch")).map((p) => p.id);
  room.la = { m: "ready", t: time, ps, n: ps.length, n0: ps.length, r: 0, out: {}, fx: {}, done: [], kb: "", all: !eligible("watch").length };
  room.prize = null;
  only("las");
  go("last");
  snd.play("stage", 0.9);
  snd.play("cheer", 0.7);
  lastUI();
}
function lastGo() {
  const L = room.la;
  if (L.m !== "ready" || !L.n) return;
  L.t = time;
  snd.music("sprint");
  if (L.n <= FINAL) toStage();
  else L.m = "run";
  link.push();
  ui();
  lastUI();
  phone();
}
function toStage() {
  const L = room.la, k = Math.min(FINAL, L.n), sp = k > 3 ? 2.35 : 2.9;
  L.m = "down";
  L.t = L.dt = time;
  L.ps.slice(0, k).sort(() => rand01() - 0.5).forEach((id, i) => {
    L.fx[id] = [(i - (k - 1) / 2) * sp, 0.1, 12];
  });
}
function cutTo(n, big) {
  const L = room.la, out = L.ps.slice(n, L.n);
  out.forEach((id, i) => {
    L.out[id] = time + (big ? 0 : i / out.length * 0.55);
  });
  L.n = n;
  L.r++;
  if (!big) for (let i = 0; i < Math.min(6, out.length); i++) later(() => snd.play("thud", 0.8, 0.85 + Math.random() * 0.4), i * 95);
  snd.play("oops", 0.8);
  snd.play("cheer", 0.5);
  room.shake = time;
  link.push();
  lastUI();
  phone();
}
function nextKick() {
  const L = room.la;
  L.m = "kick";
  L.t = time;
  L.ck = 0;
  L.co = KICKERS[KICKERS.length - (L.n - 1)];
  L.vi = L.ps[L.n - 1];
  const xs = L.ps.slice(0, L.n).map((i) => L.fx[i][0]).sort((a, b) => a - b);
  L.xs = xs;
  L.vx = L.fx[L.vi][0];
  L.de = L.fx[L.ps[0]][0];
  L.d = L.co === "jh" ? L.vx < L.de ? -1 : 1 : L.vx > 0 ? 1 : -1;
  banner(`${coach(L.co).name}教練 出場！`, L.co === "jh" ? "最後一腳，剩下的人拿走手錶" : `要踢走一個，還剩 ${L.n} 位`);
  snd.play("stop", 0.6);
  link.push();
  lastUI();
}
function lastTick() {
  const L = room.la;
  if (!L) return;
  const u = time - L.t;
  if (L.m === "run") {
    if (L.n <= FINAL) {
      if (u > 2.4) {
        toStage();
        link.push();
        lastUI();
        phone();
        snd.play("boing", 0.8);
      }
      return;
    }
    const b = Math.floor(u * (u > 2.4 ? 8 : 4));
    if (b !== L.b) {
      L.b = b;
      snd.play("tap", 0.6, 1 + u * 0.12);
    }
    if (u > 3.9) {
      cutTo(nextN(L.n));
      L.t = time;
    }
  } else if (L.m === "down") {
    if (u > 2.3) {
      if (L.n === 1) lastWin();
      else nextKick();
    }
  } else if (L.m === "kick") {
    const K = KT[L.co];
    const b = Math.floor(u * (u > K - 1.6 ? 7 : 3));
    if (u < K && b !== L.b) {
      L.b = b;
      snd.play("tap", 0.55, 0.9 + u * 0.08);
    }
    if (!L.ck && u >= K) {
      L.ck = 1;
      L.kb = L.co;
      cutTo(L.n - 1, true);
      snd.play("boing", 1);
      snd.play("thud", 1);
    }
    if (L.ck === 1 && u >= K + FLY) {
      L.ck = 2;
      room.shake = time;
      snd.play("splat", 1, 0.9 + Math.random() * 0.2);
      snd.play("crash", 0.8);
      snd.play("cheer_big", 0.5);
    }
    if (u >= K + (L.n > 1 ? KEND : 3)) {
      L.done.push(L.co);
      if (L.n > 1) nextKick();
      else lastWin();
    }
  }
}
function lastWin() {
  const L = room.la, p = room.players[L.ps[0]];
  if (!p) return;
  L.m = "gar";
  L.t = time;
  if (!L.fx[p.id]) {
    L.fx[p.id] = [0, 0.1, 12];
    L.dt = time;
  }
  award(p, "watch");
  only("las");
  go("gar");
  lastUI();
  snd.music(null);
  fanfare();
  snd.play("cheer_big", 1);
  later(() => snd.play("win", 0.9, 1.12), 1300);
  party();
  later(party, 2600);
  later(() => snd.music("lobby"), 6500);
}
function lastRedraw() {
  const L = room.la;
  unaward(L.ps[0], "watch");
  lastStart();
}
function lastUI() {
  const L = room.la, e = $("las");
  if (!L) return;
  const w = room.players[L.ps[0]];
  e.innerHTML = L.m === "ready" ? `<div class="b sk"><h2>最後亮著的手機</h2><p>${L.n ? `${L.n} 支手機亮著，每一輪暗掉一半<br>剩 ${FINAL} 位上台，四位教練各踢走一位` : "目前沒有人可以抽"}</p><small>${L.all ? "沒有人符合資格，改成全場一起抽" : `最後留下的人拿走 ${PRIZE.watch}。2 張籤的人比較容易留下來`}</small></div>` : L.m === "gar" ? `<div class="gw"><span>最後亮著的手機</span><b>${esc(w.name)}</b>${realEm(w)}<span>帶走 ${PRIZE.watch}！</span></div>${room.thx ? '<div class="tq">謝謝大家來玩！</div>' : ""}` : L.m === "kick" && L.n === 1 ? "" : `<div class="b ln ${L.m === "run" ? "" : "lo"}"><small>還亮著</small><b>${L.n}</b><small>支</small></div>`;
}
function lastFan(dec, p) {
  const L = room.la, i = L.ps.indexOf(p.id), s = p.seat, base = M.mul(M.t(s[0], s[1], s[2]), M.mul(M.ry(Math.PI), M.s(0.86, 0.86, 0.86)));
  if (room.thx && i !== 0) {
    fanAt(fansB, dec, p, M.mul(M.t(0, Math.abs(Math.sin(time * 5 + p.k * 9)) * 0.3, 0), base), { up: 1 });
    return;
  }
  if (i < 0) {
    fanAt(fansB, dec, p, M.mul(M.t(0, -0.42, 0), base), { sign: 0, dim: 1 });
    return;
  }
  const o = L.out[p.id], f = L.fx[p.id], d = o === void 0 ? -1 : time - o;
  if (f) {
    if (d >= 0) {
      if (d < FLY + STICK + SLIDE) flyFan(dec, p, f, d);
      return;
    }
    const S = 1.22, win = L.m === "gar", u2 = clamp((time - L.dt) / 1.1 - 0.1, 0, 1), q = V.mix([s[0], s[1], s[2]], f, u2);
    q[1] += Math.sin(u2 * Math.PI) * 3 + 0.3;
    const hit = L.m === "kick" && L.vi === p.id && time - L.t > KT[L.co] - 1, jump = win ? Math.abs(Math.sin(time * 6)) * 0.55 : Math.abs(Math.sin(time * (L.m === "kick" ? 13 : 4) + p.k * 9)) * (L.m === "kick" ? 0.05 : 0.12);
    fanAt(dyn, dec, p, M.mul(M.t(q[0] + (hit ? Math.sin(time * 40) * 0.05 : 0), q[1] + jump, q[2]), M.mul(M.ry(Math.PI), M.s(S, S, S))), { up: 1, hot: win || Math.sin(time * 7 + p.k * 30) > 0.4, legs: 1 });
    return;
  }
  if (d >= 0) {
    const k = Math.min(1, d / 0.42), b = d > 0.42 ? Math.sin(Math.min(1, (d - 0.42) / 0.3) * Math.PI) * 0.12 : 0;
    fanAt(fansB, dec, p, M.mul(M.t(s[0], s[1] + 0.12 + b, s[2]), M.mul(M.ry(Math.PI), M.mul(M.rx(-1.5 * k * k), M.s(0.86, 0.86, 0.86)))), { dim: k > 0.6, sad: 1 });
    return;
  }
  const u = L.m === "run" ? time - L.t : 0, hop = Math.abs(Math.sin(time * (4 + u * 2) + p.k * 9)) * (0.05 + u * 0.03), hot = L.m === "run" && L.n > FINAL ? Math.sin(p.k * 61 + time * (5 + u * 3)) > 0.55 : L.m === "run";
  fanAt(fansB, dec, p, M.mul(M.t(0, hop, 0), base), { up: 1, hot });
}
function flyFan(dec, p, f, d) {
  const L = room.la, sd = L.ps.indexOf(p.id) % 2 ? -1 : 1, fw = V.norm(V.sub(cam.at, cam.eye)), rt = V.norm([-fw[2], 0, fw[0]]), up = [rt[1] * fw[2] - rt[2] * fw[1], rt[2] * fw[0] - rt[0] * fw[2], rt[0] * fw[1] - rt[1] * fw[0]], fc = Math.atan2(-fw[0], -fw[2]), s1 = clamp((d - FLY - STICK) / SLIDE, 0, 1), g = V.add(V.add(V.add(cam.eye, V.mul(fw, 4.6)), V.mul(rt, sd * 1.05)), V.mul(up, 0.15 - s1 * s1 * 4.8));
  if (s1 >= 1) return;
  if (d < FLY) {
    const u = d / FLY, m = V.mix([f[0], 1.6, f[2]], g, u * u);
    fanAt(fxB, dec, p, M.mul(M.t(...m), M.mul(M.ry(fc), M.mul(M.rx(-u * Math.PI * 4), M.t(0, -1.1, 0)))), { arm: 1, sign: 0, legs: 1 });
  } else {
    const e = d - FLY, sq = Math.exp(-e * 7) * Math.cos(e * 26);
    if (!smash.some((q) => q.id === p.id)) {
      const c = G.project(g);
      if (c) smash.push({ id: p.id, k: L.ps.indexOf(p.id), x: c[0], y: c[1], t: time });
    }
    fanAt(fxB, dec, p, M.mul(M.t(...g), M.mul(M.ry(fc), M.mul(M.rz(sd * 0.16 + Math.sin(e * 5) * 0.05), M.mul(M.s(1.1 + sq * 0.25, 1 - sq * 0.2, 0.4), M.t(0, -1.1, 0))))), { arm: 1, sign: 0, legs: 1 });
  }
}
function kickPath(L, u) {
  const K = KT[L.co], d = L.d, hx = L.vx - d * 1.35, y = Math.PI;
  let x, z = 10.7, face = y, po = { t: time }, say = "", hop = 0;
  const run = (a, b, k, fast = 1) => {
    x = a + (b - a) * clamp(k, 0, 1);
    face = b > a ? Math.PI / 2 : -Math.PI / 2;
    po = { ph: time * (12 * fast), amp: 1, lean: 0.12 * fast, t: time };
  };
  if (L.co === "mr") {
    const w = L.vx - d * 2.7;
    if (u < 1.5) run(-d * 10, w, u / 1.5);
    else if (u < 3.7) {
      x = w;
      face = y + Math.sin(u * 3) * 0.5;
      po = { arms: u < 2.6 ? "up" : "hip", wave: 0, t: time, nod: 0.25 };
      say = u < 2.6 ? "那個…不好意思…" : "我很害羞…";
    } else {
      run(w, hx, (u - 3.7) / (K - 3.7));
      say = "對不起啦！";
    }
  } else if (L.co === "cj") {
    z = 10.2;
    if (u < 1.7) {
      run(-d * 10, d * 10, u / 1.7, 1.6);
      say = "先熱身一圈";
    } else if (u < 3.2) run(d * 10, -d * 10, (u - 1.7) / 1.5, 1.6);
    else {
      const k = (u - 3.2) / (K - 3.2);
      run(-d * 10, hx, k, 1.8);
      z = 10.2 + 0.8 * k;
      hop = k > 0.8 ? Math.sin((k - 0.8) / 0.2 * Math.PI * 0.5) * 0.7 : 0;
      say = "閃開！";
    }
  } else if (L.co === "az") {
    const X = L.xs, a = X[0], b = X[X.length - 1];
    if (u < 1.1) run(-10, a, u / 1.1);
    else if (u < 4.4) {
      const k = (u - 1.1) / 3.3, n = Math.max(1, X.length - 1), s = Math.min(n - 1e-6, k * n), i = Math.floor(s), q = clamp((s - i) * 2 - 1, 0, 1);
      x = X[i] + (X[Math.min(i + 1, n)] - X[i]) * q;
      face = q > 0 && q < 1 ? Math.PI / 2 : 0;
      po = q > 0 && q < 1 ? { ph: time * 9, amp: 0.6, t: time } : { arms: "cross", t: time, nod: Math.sin(time * 5) * 0.12 };
      say = q > 0 && q < 1 ? "" : ["嗯…", "這個不錯", "腿有練", "再看看"][i % 4];
    } else if (u < 5.7) {
      run(b, L.vx - d * 2.4, (u - 4.4) / 0.7);
      if (u > 5.1) {
        x = L.vx - d * 2.4;
        face = d * Math.PI / 2;
        po = { arms: "hip", t: time };
        say = "你，回去再練！";
      }
    } else {
      run(L.vx - d * 2.4, hx, (u - 5.7) / (K - 5.7));
      say = "你，回去再練！";
    }
  } else {
    const c = (L.vx + L.de) / 2, w = L.de + d * 2.5;
    if (u < 1.3) run(-d * 10, c, u / 1.3);
    else if (u < 3) {
      x = c;
      z = 10.2;
      po = { arms: "flex", wave: time * 7, t: time, hop: Math.abs(Math.sin(time * 5)) * 0.12 };
      say = "壓軸，換我！";
    } else if (u < 4) {
      run(c, L.de + d * 1.5, u - 3);
      say = "就是你！";
    } else if (u < 5.9) {
      x = L.de + d * 1.5;
      face = -d * Math.PI / 2 + Math.sin((u - 4) * 3) * 0.25;
      po = { arms: "hip", t: time, nod: Math.sin(time * 6) * 0.15 };
      say = u < 5 ? "準備好了嗎？" : "…騙你的！";
    } else {
      run(L.de + d * 1.5, hx, (u - 5.9) / (K - 5.9), 1.4);
      say = "是你啦！";
    }
  }
  z = u > K - 0.5 ? z + (11.5 - z) * clamp((u - K + 0.5) / 0.5, 0, 1) : z;
  return { x, z, face, po, say, hop };
}
function lastDraw(dec) {
  var _a;
  const L = room.la;
  if (!L) return;
  const put = (id, x, z, face, po, y = 0.1) => {
    drawCoach(dyn, dec, id, M.mul(M.t(x, y, z), M.ry(face)), po);
    podT.push([id, [x, 3 + y, z]]);
  }, cheer = (i) => ({ arms: i % 2 ? "up" : "flex", wave: time * 7 + i, t: time, hop: Math.abs(Math.sin(time * 6 + i)) * 0.28 });
  if (L.m === "gar") {
    const x = ((_a = L.fx[L.ps[0]]) == null ? void 0 : _a[0]) || 0;
    put("jh", x + 2.05, 12.3, Math.PI, cheer(1));
    ["mr", "cj", "az"].forEach((id, i) => drawCoach(dyn, dec, id, M.mul(M.t(x + [-1.9, -4, -6.1][i], 0.1, 14.4), M.ry(Math.PI)), cheer(i)));
    return;
  }
  if (L.m !== "kick") return;
  L.done.forEach((id, i) => put(id, BACK[id], 14.9, Math.PI, cheer(i)));
  const u = time - L.t, K = KT[L.co];
  if (u < K) {
    const q = kickPath(L, u);
    if (Math.abs(q.x) < 9.8) {
      put(L.co, q.x, q.z, q.face, q.po, 0.1 + q.hop);
      if (q.say) bub.push([[q.x, 3.75 + q.hop, q.z], q.say]);
    }
    return;
  }
  const hx = L.vx - L.d * 1.35, e = u - K;
  if (e < 0.5) put(L.co, hx, 11.5, L.d * Math.PI / 2, { ph: Math.PI / 2, amp: 1.25, lean: -0.35, t: time, hop: 0.12 });
  else {
    const k = clamp((e - 0.5) / 1.3, 0, 1), tx = BACK[L.co];
    if (k < 1) {
      const x = hx + (tx - hx) * k;
      put(L.co, x, 11.5 + 3.4 * k, Math.atan2(tx - hx, 3.4), { ph: time * 12, amp: 0.9, lean: 0.1, t: time });
    } else put(L.co, tx, 14.9, Math.PI, cheer(KICKERS.indexOf(L.co)));
  }
}
function thanks() {
  if (room.phase !== "gar" || room.thx) return;
  room.thx = true;
  lastUI();
  ui();
  link.push();
  save();
  snd.play("cheer_big", 0.8);
  party();
}
const inSv = () => (room.sv || []).includes(ME_ID()), ME_ID = () => String(LIVE.uid || "").slice(0, 8);
const idOf = () => ({ g: form.g, gi: form.gi, rn: form.rn, by: form.by, ts: form.ts });
const whoText = () => {
  const g = guest(form.gi), h = guest(form.by);
  return g ? `${g.n}｜${WHO[g.g]}` : `${form.rn || ""}｜${h ? h.n + "的親友" : WHO[form.g] || "親友"}`;
};
function whoForm(ph) {
  const G0 = LIVE.guests || [], tk = new Set(String(room.tk || "").split(",").filter(Boolean).map(Number)), msg = form.msg ? `<p class="msg">${esc(form.msg)}</p>` : "";
  let ask = -1;
  if (LIVE.gl === void 0) {
    ph.innerHTML = '<div class="mid"><p style="font-weight:700">讀取名單中…</p></div>';
    return;
  }
  const done = (o) => {
    var _a;
    const old = whoText();
    Object.assign(form, { gi: -1, rn: "", by: -1 }, o, { ok: true, msg: "", q: "" });
    if (old !== whoText()) form.name = "";
    (_a = LIVE.watch) == null ? void 0 : _a.call(LIVE, form);
    snd.play("select", 0.9);
    buzz(35);
    if (form.re) return reJoin();
    phone();
  };
  if (LIVE.gl && !form.fr) {
    ph.innerHTML = `<div class="wf">${msg}<h3>找到你的名字</h3><input id="fq" placeholder="打本名裡連著的兩個字" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="12" aria-label="找名字"><div class="gl" id="gl2"></div><button class="go lk" id="fr">名單上沒有我（攜伴、受邀）</button></div>`;
    let L = null, no = 0, tm = 0;
    const p = (t) => {
      $("gl2").innerHTML = `<p>${t}</p>`;
    }, dr = () => {
      if (!L) return p("例如「王小明」，打「小明」就找得到。");
      if (!L.length) return p("找不到。確認是報名時填的名字，或到兌換處請工作人員幫忙。");
      $("gl2").innerHTML = L.map(([i, g]) => `<button data-i="${i}" class="${tk.has(i) ? "tk" : ""}">${esc(g.n)}<small>${ask === i ? "再點一次，換到這支手機" : tk.has(i) ? "已進場" : WHO[g.g]}</small></button>`).join("");
    };
    const look = async () => {
      const k = ++no, q = $("fq").value;
      form.q = q;
      ask = -1;
      try {
        const r = await LIVE.find(q);
        if (k !== no || !$("fq")) return;
        L = r;
        dr();
      } catch (e) {
        if (k === no && $("gl2")) p("網路比較慢，再打一次，或換成 4G／5G。");
      }
    };
    $("fq").value = form.q || "";
    dr();
    if (form.q) look();
    $("fq").oninput = () => {
      clearTimeout(tm);
      tm = setTimeout(look, 220);
    };
    $("gl2").onclick = (e) => {
      const b = e.target.closest("[data-i]");
      if (!b) return;
      const i = +b.dataset.i;
      if (tk.has(i) && ask !== i && i !== form.gi && !form.re) {
        ask = i;
        buzz(60);
        dr();
        return;
      }
      done({ gi: i, g: G0[i].g });
    };
    $("fr").onclick = () => {
      form.fr = true;
      snd.play("select", 0.7);
      phone();
    };
    return;
  }
  const H = G0.map((g, i) => [g, i]).filter(([g]) => g.k > 0);
  let by = form.rn ? form.by : null, wh = LIVE.gl ? "f" : form.g;
  ph.innerHTML = `<div class="wf">${msg}<h3>你的本名</h3><input id="rn" maxlength="10" placeholder="請填正式姓名" autocomplete="off" aria-label="本名">${LIVE.gl ? `<h3>你是…</h3><button class="iv" data-b="-1"><b>受邀來玩的親友</b><small>可以玩全部的遊戲，不參加抽獎</small></button>${H.length ? `<p class="or">或是跟報名的學員一起來：</p><div class="bs">${H.map(([g, i]) => `<button data-b="${i}">${esc(g.n)}</button>`).join("")}</div>` : ""}` : `<div class="bs">${Object.entries(WHO).map(([k, t]) => `<button data-b="${k}">${t}</button>`).join("")}</div>`}<div class="sp"></div><button class="go" id="fok">下一步</button>${LIVE.gl ? '<button class="go lk" id="bk">我有報名，回名單找</button>' : ""}</div>`;
  $("rn").value = form.rn;
  const ck = () => {
    $("fok").disabled = liveNm($("rn").value).length < 2 || (LIVE.gl ? by === null : !wh);
    ph.querySelectorAll("[data-b]").forEach((b) => b.classList.toggle("on", b.dataset.b === String(LIVE.gl ? by : wh)));
  };
  ck();
  $("rn").oninput = ck;
  ph.querySelector(".wf").onclick = (e) => {
    var _a, _b;
    const b = e.target.closest("[data-b]");
    if (!b) return;
    if (LIVE.gl) {
      by = +b.dataset.b;
      wh = by >= 0 ? "f" : "i";
    } else wh = b.dataset.b;
    snd.play("select", 0.7);
    (_b = (_a = document.activeElement) == null ? void 0 : _a.blur) == null ? void 0 : _b.call(_a);
    ck();
  };
  $("fok").onclick = () => done({ rn: $("rn").value.replace(/\s+/g, " ").trim(), by: by != null ? by : -1, g: wh || "f" });
  if ($("bk")) $("bk").onclick = () => {
    form.fr = false;
    phone();
  };
}
function reJoin() {
  const me = { n: "回來了", c: form.coach || "jh" };
  form.sent = true;
  net.join(ME, me.n, me.c);
  phone();
}
function latePage(ph) {
  if (form.re && !form.ok) return whoForm(ph);
  ph.innerHTML = `<div class="mid">${form.msg ? `<p class="msg2">${esc(form.msg)}</p>` : ""}<h3>這一場已經開始了</h3><p>看大螢幕幫忙加油！</p><button class="go lk2" id="re">我剛剛有進場，換到這支手機</button></div>`;
  $("re").onclick = () => {
    form.re = true;
    form.ok = form.fr = false;
    form.msg = "";
    phone();
  };
}
const wonBar = () => {
  var _a;
  const e = $("wb"), k = (_a = room.players[ME]) == null ? void 0 : _a.wn, n = { s: PRIZE.shirt, w: PRIZE.watch, o: PRIZE.shoes }[k];
  e.hidden = !n || !!$("ph").querySelector(".wn,.pick,.wf");
  if (n) e.textContent = `你抽中 ${n}！還沒領的話，找工作人員領`;
};
const myN = () => {
  const f = LIVE.flags || {};
  return (f.b ? 1 : 0) + (f.t ? 1 : 0);
};
const myG = () => {
  var _a;
  return ((_a = LIVE.me) == null ? void 0 : _a.g) || form.g || "f";
}, noDraw = () => NODRAW.includes(myG());
const tix = (nm, sm) => {
  const f = LIVE.flags || {};
  return `<div class="tx ${sm ? "sm" : ""}">${[["b", "賓果"], ["t", "任務"]].map(([k, t]) => f[k] ? `<span class="on"><i>${t} ✓</i><b>${esc(nm)}</b></span>` : `<span><i>${t}</i><b>還沒</b></span>`).join("")}</div>`;
};
const playOnly = () => myG() === "c" ? "教練一起玩，不參加抽獎。" : form.by >= 0 && LIVE.me ? "報名的攜伴名額滿了，先一起玩。要參加抽獎，請到兌換處找工作人員。" : "你是受邀來玩的親友，這次不參加抽獎，盡量玩！";
const myLine = (nm) => noDraw() ? `<p class="ml">${playOnly()}</p>` : `<div class="ml">${myN() ? `籤筒裡有你 <b>${myN()}</b> 張籤` : "籤筒裡還沒有你的籤，<br>這一獎先幫朋友加油！"}${myN() ? tix(nm, 1) : ""}</div>`;
function myBox(p) {
  if (noDraw()) return `<div class="cb"><p style="font-size:21px">${playOnly()}</p></div>`;
  const n = myN();
  return `<div class="cb"><p>${n ? `籤筒裡有你 <b>${n}</b> 張籤` : "籤筒裡還沒有你的籤"}</p>${tix(LIVE.tag || p.name)}<small>${n === 2 ? "兩張籤比一張容易被抽到，<br>不是抽兩次。每人最多中一個獎。" : room.lk ? "兌換已經截止，等一下看大螢幕抽獎。" : n === 1 ? "再完成另一項，就多放一張籤，更容易被抽到。" : "完成賓果放 1 張，完成任務再放 1 張。<br>完成後給教練看，教練會幫你放籤。"}</small></div>`;
}
function tapBig(label, cls, f) {
  return `<div role="button" class="all ${cls}" id="all">${HP}<b>${label}</b><span id="aT"></span><small id="aS">${f || ""}</small></div>`;
}
function showPhone(ph, p) {
  const f = room.phase, m = room.sm;
  live = null;
  step = null;
  if (f === "slot") {
    const won = inSv();
    if (!won && p.wn === "s" && m === "show") setWn(p, null);
    if (won) {
      ph.innerHTML = `<div class="mid wn"><h3>${esc(LIVE.tag || p.name)}</h3><div class="huge">你中了！</div><p>上台領 ${PRIZE.shirt}</p></div>`;
      if (p.wn !== "s") {
        setWn(p, "s");
        buzz([120, 60, 120, 60, 260]);
        snd.play("win", 1);
      }
      return true;
    }
    if (m === "pump") {
      ph.innerHTML = tapBig("幫 Solo 拉！", "go2 pull", "整個畫面都能點，看大螢幕");
      const b = $("all");
      let ts = [], e = 0;
      step = () => {
        const n = performance.now();
        if (ts.length && n - ts[ts.length - 1] < 45) return;
        ts.push(n);
        snd.play(ts.length % 2 ? "hitl" : "hitr", 0.55, 0.95 + Math.min(0.35, ts.length * 0.03));
        buzz(18);
        kick(b);
        pop(b, "用力");
      };
      press(b, step);
      live = () => {
        const n = performance.now();
        ts = ts.filter((t2) => n - t2 < 1e3);
        const E = clamp(ts.length / 8, 0, 1);
        if (Math.abs(E - e) > 0.04 || !E && e) {
          e = E;
          net.energy(ME, E);
        }
        const t = E > 0.6 ? "拉桿在動了！" : E > 0.2 ? "再快一點！" : "快點這裡，狂點！";
        if ($("aT").textContent !== t) $("aT").textContent = t;
      };
      return true;
    }
    net.energy(ME, 0);
    ph.innerHTML = `<div class="mid">${m === "ready" ? myLine(LIVE.tag || p.name) : ""}<h3>${m === "ready" ? "福利社拉霸機" : m === "show" ? "恭喜得獎的人！" : "抬頭看大螢幕"}</h3><div class="huge">${m === "ready" ? "準備" : m === "show" ? "下一獎還有機會" : "拉霸轉動中"}</div><p>${m === "ready" ? "等一下狂點手機，幫 Solo 拉拉桿！" : m === "show" ? "接著是教練應援賽。" : "會是你嗎？"}</p></div>`;
    return true;
  }
  if (f === "last" || f === "gar") {
    const on = inSv();
    if (m === "ready") p.was = on;
    if (on) p.was = true;
    if (f === "gar" && !on && p.wn === "w") setWn(p, null);
    if (f === "gar") {
      ph.innerHTML = on ? `<div class="mid wn"><h3>${esc(LIVE.tag || p.name)}</h3><div class="huge">你中了！</div><p>最後亮著的手機就是你。<br>上台領 ${PRIZE.watch}！</p></div>` : room.thx ? `<div class="mid"><div class="huge">謝謝你<br>來玩！</div><p style="font-weight:700;font-size:20px">NID 高雄尾牙，明年見。${p.wn ? "<br>記得領你的獎品！" : ""}</p></div>` : `<div class="mid dk"><div class="huge">下次再來</div><p>${PRIZE.watch} 被 ${esc(room.pn || "")} 帶走了。</p></div>`;
      if (on && p.wn !== "w") {
        setWn(p, "w");
        buzz([200, 80, 200, 80, 400]);
        snd.play("win", 1);
      }
      return true;
    }
    if (on) {
      if (p.rn !== room.ln) {
        if (p.rn !== void 0 && m !== "ready") buzz([40, 60, 40]);
        p.rn = room.ln;
      }
      ph.innerHTML = `<div role="button" class="all pray" id="all">${HP}<b>你還在！</b><span id="aT">${m === "ready" ? `${room.ln} 支手機亮著` : `還剩 ${room.ln} 支`}</span><em>祈禱</em><small>一直點，心誠則靈（純氣氛）</small></div>`;
      const b = $("all");
      step = () => {
        buzz(18);
        kick(b);
        pop(b, rnd(["拜託", "選我", "🙏", "亮著"]), true);
        snd.play("tap", 0.5, 0.9 + Math.random() * 0.4);
      };
      press(b, step);
      return true;
    }
    if (!p.was && !inSv() && m !== "ready" && myG() === "s" && myN() && !p.wn && !room.lall) p.was = true;
    if (p.was) {
      if (!p.ko) p.kb = coach(room.kb) ? room.kb : "";
      ph.innerHTML = p.kb ? `<div class="mid dk">${fig(p.kb).replace("<svg", '<svg style="height:190px"')}<div class="huge">被踢飛了</div><p>${coach(p.kb).name}教練把你踢走了。<br>抬頭看誰留到最後！</p></div>` : '<div class="mid dk"><div class="huge">下次再來</div><p>你的手機暗掉了。<br>抬頭看誰撐到最後！</p></div>';
      if (!p.ko) {
        p.ko = 1;
        buzz(300);
        snd.play("oops", 0.8);
      }
      return true;
    }
    if (p.wn === "s") {
      ph.innerHTML = `<div class="mid"><h3>最後亮著的手機</h3><div class="huge">看大螢幕</div><p>你已經抽中衣服了，<br>這一獎幫朋友加油！</p></div>`;
      return true;
    }
    ph.innerHTML = `<div class="mid"><h3>最後亮著的手機</h3><div class="huge">看大螢幕</div><p>${noDraw() ? playOnly() : "fv".includes(myG()) ? "這一獎是學員才能抽，<br>幫你朋友加油吧！" : "這一獎是完成賓果或任務的學員才能抽，<br>幫你朋友加油吧！"}</p></div>`;
    return true;
  }
  return false;
}
