"use strict";
var _a, _b, _c, _d, _e, _f, _g;
const STAGE_SEC = 55;
const PRAC_SEC = 25;
const LAPS = [0, 2, 4, 7];
let FAKE = 0;
const FAIR = {
  tap1: 11,
  tap3: 12,
  // 每秒點幾下算滿分（調高才分得出誰比較拚）
  effort: 0.5,
  effortMax: 0.16,
  // 全隊平均比別隊拚多少，教練就快多少
  pad: 4,
  padItem: 1,
  // 人少的隊伍先補這麼多「平均水準」的人，避免一個人就左右勝負
  good: 4.8,
  bad: 3.9,
  // 全隊每人丟中一次，總共加速、變慢幾秒
  big: 0.65,
  // 累積多少份量觸發摔倒或老人擋路（1 = 一整隊每人丟一次）
  catchUp: 3e-3
};
const wt = (p) => 1 / (team(p.coach).length + FAIR.padItem);
const GRACE = 0.75;
const ITEM = {
  gel: { name: "能量膠", good: true, act: "餵" },
  kiss: { name: "Solo 親一下", good: true, act: "親" },
  hurdle: { name: "跨欄", good: false, act: "擺在", fx: "要跨欄，會變慢" },
  elder: { name: "操場老人", good: false, act: "擋住", fx: "要閃人，會變慢" }
};
const COACH = [
  { id: "jh", name: "傑化", color: "#0F6B66", nick: "不死鳳凰", sub: "阿基里斯腱差點撕裂，照樣飛回賽場", tags: ["雄中田徑隊 菁英選手", "大專盃 健美先生", "Garmin 特約贊助 HYROX 混合訓練選手"], arms: "flex" },
  { id: "mr", name: "明儒", color: "#C5281C", nick: "靦腆小鮮肉", sub: "場下害羞，場上不留情", tags: ["現役室內賽 王者", "800 公尺 1:59.59", "HYROX 明日之星"], arms: "up" },
  { id: "cj", name: "宸瑨", color: "#294A7A", nick: "長跑一哥", sub: "馬拉松界，聽到名字就聞風喪膽", tags: ["台北馬全馬 2:31:39", "今年重返 馬拉松百傑榮耀", "海軍陸戰隊 兩棲偵搜大隊"], arms: "hip" },
  { id: "az", name: "阿哲", color: "#9A4E12", nick: "奪牌推手", sub: "五分割帽不離頭，出國比賽不空手", tags: ["左營國訓中心 專業教練", "帶台灣國手出國奪牌", "獎牌背後的 關鍵人物"], arms: "cross" }
];
const NAMES = ["小魚", "大雄", "阿翔", "小雯", "柚子", "Joyce", "阿德", "小安", "Amy", "阿寶", "Ryan", "小晴", "阿龍", "Tina", "小P", "阿峰", "Wendy", "小米", "阿凡", "Sandy", "阿宏", "Lulu", "小J", "阿明", "Cindy", "阿志", "Grace", "小綠", "阿昌", "Emma", "阿誠", "小貝", "Kevin", "阿玲", "芋圓", "Peggy", "大頭", "小虎", "Vicky", "阿勳", "Nina", "糖糖", "阿賢"];
const ICON = {
  gel: '<svg viewBox="0 0 80 100"><g stroke="#2A1A12" stroke-width="5" stroke-linejoin="round"><path d="M30 4h20v14H30z" fill="#C5281C"/><path d="M14 18h52l-4 76H18z" fill="#FFDC00"/><path d="M14 18h52l-1 16H15z" fill="#C5281C"/></g><text x="40" y="76" text-anchor="middle" font-size="30" font-weight="900" fill="#2A1A12">膠</text></svg>',
  kiss: '<svg viewBox="0 0 150 140"><g stroke="#2A1A12" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"><path d="M30 60c-9 8-7 16-4 22-6 8 0 16 6 18 2 8 10 8 14 4h38c4 4 12 4 14-4 6-2 12-10 6-18 3-6 5-14-4-22z" fill="#17120F"/><path d="M4 140q-1-26 26-29h70q27 3 26 29z" fill="#DDAA80"/><path d="M34 140l3-29q28 16 56 0l3 29z" fill="#1F1F25"/><path d="M48 92v20q17 12 34 0V92z" fill="#C98F66"/><path d="M32 52v24q1 14 14 23 9 7 19 7t19-7q13-9 14-23V52z" fill="#DDAA80"/><path d="M33 42Q33 6 65 6t32 36l2 8H31z" fill="#1F1F25"/><path d="M20 58q3-17 16-23 29 9 58 0 13 6 16 23-19-9-45-9T20 58z" fill="#3A3A44"/><path d="M130 40c-9-13-22 0-14 10l14 14 14-14c8-10-5-23-14-10z" fill="#E8456B"/></g><g fill="none" stroke="#17120F" stroke-linecap="round"><path d="M40 62h15M75 62h15" stroke-width="7"/><path d="M42 74h12" stroke-width="4.5"/><path d="M104 120q8 2 14 10M108 116q4 10 2 20M116 122q-8 4-12 12" stroke-width="3.5" stroke="#27323C"/></g><circle cx="82" cy="74" r="4.2" fill="#17120F"/><path d="M61 82q4 3 8 0" fill="none" stroke="#B57A52" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="65" cy="93" rx="6" ry="4.5" fill="#B8695A" stroke="#2A1A12" stroke-width="2.5"/><path d="M80 90q5 2 6-3" fill="none" stroke="#B57A52" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="80" r="3.4" fill="#F0C040" stroke="#2A1A12" stroke-width="2"/><circle cx="100" cy="80" r="3.4" fill="#F0C040" stroke="#2A1A12" stroke-width="2"/></svg>',
  hurdle: '<svg viewBox="0 0 110 100"><g stroke="#2A1A12" stroke-width="5" stroke-linejoin="round"><path d="M18 44v48M92 44v48M6 93h26M78 93h26" fill="none"/><path d="M8 18h94v26H8z" fill="#fff"/><path d="M8 18h19v26H8zM46 18h19v26H46zM83 18h19v26H83z" fill="#C5281C"/></g></svg>',
  elder: '<svg viewBox="0 0 80 100"><g stroke="#2A1A12" stroke-width="5" stroke-linejoin="round"><path d="M16 96q0-34 24-34t24 34z" fill="#fff"/><circle cx="40" cy="42" r="20" fill="#D9A77F"/><path d="M22 28q0-20 18-20t18 20z" fill="#D8C08A"/><path d="M8 28h64l-6 8H14z" fill="#D8C08A"/></g><circle cx="33" cy="45" r="2.6"/><circle cx="47" cy="45" r="2.6"/><path d="M34 54q6 4 12 0" fill="none" stroke="#2A1A12" stroke-width="3"/></svg>'
};
const HASH = location.hash.slice(1), VIEW = HASH === "screen" && LIVE.code ? "screen" : "phone", PHONE = VIEW === "phone";
document.body.classList.add("v-" + VIEW);
addEventListener("hashchange", () => location.reload());
const $ = (i) => document.getElementById(i), esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const coach = (i) => COACH.find((c) => c.id === i), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), rnd = (a) => a[Math.floor(Math.random() * a.length)];
const fig = (i) => `<svg viewBox="-4 0 208 262" aria-hidden="true">${ART[i]}</svg>`, calm = matchMedia("(prefers-reduced-motion:reduce)");
const rid = () => Math.random().toString(36).slice(2, 8);
const room = { phase: "lobby", stage: 0, light: "go", ls: 0, players: {}, winner: null, prize: null, gone: [], round: rid(), t0: Date.now() };
const ME = "me";
const list = () => Object.values(room.players), team = (i) => list().filter((p) => p.coach === i);
const TAG = () => room.round + (room.mt || "");
const fresh = () => ({ tap: 0, miss: 0, item: 0, step: 0 });
const net = {
  join(id, name, c) {
    var _a2;
    if (PHONE) {
      form.ts = LIVE.now();
      room.players[ME] = { id: ME, name, coach: c, g: form.g, e: 0, st: fresh() };
      store.set("me", { n: name, c, ...idOf(), gn: (_a2 = guest(form.gi)) == null ? void 0 : _a2.n, u: LIVE.uid, j: room.round });
      link.send({ n: name, c, ...idOf(), j: room.round, st: [0, 0, TAG()], dx: [TEL.dev] });
      return;
    }
    let p = room.players[id];
    if (!p) {
      if (list().length >= SEATS.length) {
        const f = list().find((q) => q.fake);
        if (f) delete room.players[f.id];
      }
      const slot = freeSlot();
      p = room.players[id] = { id, slot, hide: slot >= SEATS.length, g: "f", seat: SEATS[ORDER[slot % SEATS.length]], k: slot * 0.618 % 1, me: id === ME, e: 0, st: fresh() };
    }
    p.name = name;
    p.coach = c;
    if (p.gi === void 0) p.gi = -1;
    p.color = coach(c).color;
    p.pop = 0.9;
    nameTag(p);
    labels.push({ t: time, d: p.fake || id[0] === "f" || list().length > 12 ? 1.5 : 3.4, p, txt: `${name} 押 ${coach(c).name}`, c: p.color });
    snd.play("join", id[0] === "f" ? 0.16 : 0.8, 0.94 + Math.random() * 0.12, 0.12);
    lobbyUI();
  },
  energy(id, e) {
    const p = room.players[id];
    if (p) p.e = e;
    if (PHONE) link.send({ e: Math.round(e * 20) / 20 });
  },
  caught(id) {
    if (PHONE) {
      link.send({ cg: ++link.cg });
      return;
    }
    const p = room.players[id];
    if (!p || room.phase !== "race" || room.stage !== 1 || p.cl === room.ls) return;
    p.cl = room.ls;
    p.st.miss++;
    const r = R[p.coach];
    r.pen = Math.min(3, r.pen + 3.6 * wt(p));
    r.flash = 1;
    float(r, `${p.name} 亂動！`, "#D3210F");
    say(`<b>${esc(p.name)}</b> 亂動被抓，${coach(p.coach).name} <span class="dn">▼ 罰站</span>`, id[0] !== "f");
    snd.play("caught", id[0] === "f" ? 0.3 : 0.8, 1, 0.18);
  },
  item(id, k, to) {
    if (PHONE) {
      link.send({ it: [++link.is, k, to] });
      return;
    }
    const p = room.players[id];
    if (p && room.phase === "race" && room.stage === 2) {
      p.st.item++;
      (p.kd = p.kd || {})[k] = (p.kd[k] || 0) + 1;
      p.cheer = 1;
      shots.push({ k, p, to, t: 0, T: 0.85, from: [p.seat[0], p.seat[1] + 1.6, p.seat[2]] });
      snd.play("throw", id[0] === "f" ? 0.2 : 0.7, 0.9 + Math.random() * 0.25, 0.06);
    }
  }
};
function tell(p, cl, h) {
  if (p.me) outcome(cl, h);
  else if (p.id[0] === "r") {
    link.out.push([++link.on, p.id, cl, h]);
    if (link.out.length > 7) link.out.shift();
    link.push();
  }
}
const store = { get(k) {
  try {
    return JSON.parse(localStorage.getItem("nidwy_" + k));
  } catch (e) {
    return null;
  }
}, set(k, v) {
  try {
    v === null ? localStorage.removeItem("nidwy_" + k) : localStorage.setItem("nidwy_" + k, JSON.stringify(v));
  } catch (e) {
  }
} };
let UID = store.get("uid");
if (!/^[a-z0-9]{8,24}$/.test(UID || "")) {
  UID = rid() + rid() + rid();
  store.set("uid", UID);
}
function save() {
  var _a2;
  if (PHONE) return;
  const o = { at: Date.now(), round: room.round, phase: room.prac || room.pd ? "intro" : room.phase, mt: room.mt || 0, winner: room.winner, prize: room.prize, gone: room.gone, rank: room.rank && room.rank.map((x) => ({ id: x.id, d: x.d })), won: room.won, out: room.out, thx: room.thx, lkm: room.lkm, ps: list().map((p) => [p.id, p.name, p.coach, p.st, p.fake ? 1 : 0, p.raw || p.name, p.g, p.fl, p.gi, p.rn, p.by, p.ts, p.t0, p.hd]), rf: room.rf || {} };
  store.set("game", o);
  (_a2 = LIVE.save) == null ? void 0 : _a2.call(LIVE, o);
}
function restore() {
  const g = store.get("game");
  if (!g || Date.now() - g.at > 8 * 36e5 || !Array.isArray(g.ps) || !g.ps.length) return false;
  const after = ["finish", "result", "duel", "crown", "win", "draw", "done", "last", "gar", "end"].includes(g.phase) && g.rank;
  room.round = g.round;
  room.won = g.won || {};
  room.out = g.out || {};
  room.lkm = g.lkm;
  room.mt = g.mt || 0;
  room.t0 = Date.now();
  g.ps.forEach(([id, n, c, st, fk, raw, wh, fl, gi, rn, by, ts, t0, hd]) => {
    if (!coach(c) || fk && !after || id === ME) {
      if (id !== ME || !after) return;
    }
    net.join(id, n, c);
    const p = room.players[id];
    if (p) {
      p.fake = !!fk;
      p.st = st;
      p.raw = raw;
      p.off = !fk;
      p.g = wh || "f";
      if (fl) p.fl = fl;
      p.gi = gi != null ? gi : -1;
      p.rn = rn || "";
      p.by = by != null ? by : -1;
      p.ts = ts || 0;
      p.t0 = t0 || 0;
      p.hd = hd || "";
    }
  });
  room.rf = g.rf || {};
  labels = [];
  if (!after) {
    store.set("game", null);
    return false;
  }
  room.rank = g.rank;
  room.winner = coach(g.winner) ? g.winner : null;
  room.gone = g.gone || [];
  const w = room.players[g.prize];
  {
    const k = Object.keys(room.won).find((i) => room.won[i] === "watch");
    if (k && room.players[k]) {
      room.la = { m: "gar", t: time, ps: [k], n: 1, n0: 1, r: 0, out: {}, fx: { [k]: [0, 0.1, 12] }, dt: -9 };
      room.thx = !!g.thx;
      only("las");
      go("gar");
      lastUI();
      return true;
    }
  }
  if (["done", "last", "gar"].includes(g.phase) && w) {
    prizeUI(w);
  } else if (["crown", "win", "draw", "done"].includes(g.phase) && room.winner) win();
  else duel();
  return true;
}
let lockS = null;
const awake = async () => {
  var _a2;
  try {
    if (!document.hidden && !(PHONE && room.phase === "lobby") && (!lockS || lockS.released)) lockS = await ((_a2 = navigator.wakeLock) == null ? void 0 : _a2.request("screen"));
  } catch (e) {
  }
};
document.addEventListener("visibilitychange", () => {
  awake();
  if (PHONE && document.hidden && room.players[ME]) net.energy(ME, 0);
});
addEventListener("pointerdown", awake, { passive: true });
const link = {
  rm: null,
  cg: PHONE ? Math.floor(Date.now() / 1e3) : 0,
  is: PHONE ? Math.floor(Date.now() / 1e3) : 0,
  on: 0,
  out: [],
  seen: {},
  lastOut: 0,
  buf: {},
  host: null,
  js: "",
  send(o) {
    Object.assign(this.buf, o);
    if (this.rm) this.rm.presence(o).catch(() => {
    });
  },
  push() {
    var _a2;
    if (PHONE || !this.rm || this.dead) return;
    const w = room.winner, o = { r: "h", t0: room.t0, rd: room.round, ph: room.phase, sg: room.stage, lt: room.light, ls: room.ls, bf: room.brief > time ? 1 : 0, nm: room.n || 0, mt: room.mt || 0, pr: room.prac ? 1 : room.pd ? 2 : 0, w: room.phase === "duel" ? "" : w || "", al: w && !team(w).some(okS) ? 1 : 0, lg: LG, pz: room.prize || "", pn: room.phase === "gar" ? room.players[room.la.ps[0]].name : room.prize ? room.players[room.prize].name : "", sm: room.phase === "slot" ? room.sl.m : ["last", "gar"].includes(room.phase) ? room.la.m : "", sv: room.phase === "slot" ? uids(room.sl.w.filter((x, i) => x && room.sl.rv[i])) : ["last", "gar"].includes(room.phase) ? uids(room.la.ps.slice(0, room.la.n)) : [], ln: room.la && room.phase === "last" ? room.la.n : 0, kb: room.phase === "last" ? room.la.kb : "", lk: room.lkm || room.phase !== "lobby" ? 1 : 0, tk: list().filter((p) => p.gi >= 0).map((p) => p.gi).join(), th: room.thx ? 1 : 0, ev: room.ev || [], la: ((_a2 = room.la) == null ? void 0 : _a2.all) ? 1 : 0, rk: room.rank ? room.rank.map((x) => x.id) : [], out: this.out };
    const js = JSON.stringify(o);
    if (js === this.js) return;
    this.js = js;
    this.rm.presence(o).catch(() => {
    });
  },
  async start() {
    var _a2, _b2;
    let rm = null;
    for (let n = 0; !rm; n++) {
      try {
        rm = await liveRoom();
      } catch (e) {
        console.warn("連線失敗", e == null ? void 0 : e.message);
        if (PHONE) waiting(n < 2 ? "連線比較慢，正在重試…" : "網路不太穩。請換成 4G／5G 或現場 Wi-Fi，會自動再連。");
        else chip(/permission/i.test((e == null ? void 0 : e.message) || (e == null ? void 0 : e.code) || "") ? "主持人代碼不對" : "連不上，重試中");
        await liveSleep(Math.min(6e3, 1200 * (n + 1)));
      }
    }
    if (PHONE) {
      UID = rm.uid;
      rm.presence({ dx: [TEL.dev] }).catch(() => {
      });
      let nt = 0;
      LIVE.onNet = (on) => {
        clearTimeout(nt);
        if (on) document.body.classList.remove("offline");
        else nt = setTimeout(() => document.body.classList.add("offline"), 1500);
      };
    } else {
      const c = LIVE.cloud, me = store.get("game");
      if (c && Date.now() - c.at < 8 * 36e5 && ((_a2 = c.ps) == null ? void 0 : _a2.length) && c.at > ((me == null ? void 0 : me.at) || 0) + (((_b2 = me == null ? void 0 : me.ps) == null ? void 0 : _b2.length) ? 4e3 : -1e12)) {
        store.set("game", c);
        location.reload();
        return;
      }
    }
    this.rm = rm;
    if (PHONE) rm.presence({ r: "p", u: UID, ...this.buf }).catch(() => {
    });
    else {
      this.push();
      setInterval(() => this.push(), 150);
    }
    rm.onPeers((ch) => PHONE ? this.client(ch.peers) : this.server(ch), () => chip("連線中斷"));
  },
  /* 主機：收手機送來的東西，全部檢查過才採用 */
  server(ch) {
    if (this.dead) return;
    ch.left.forEach((q) => {
      const p = room.players[pid(q)];
      if (!p) return;
      p.e = 0;
      p.off = true;
    });
    ch.peers.forEach((q) => {
      var _a2, _b2;
      const d = q.presence || {};
      if (q.sameTab || d.r !== "p") return;
      const id = pid(q);
      if (!claim(id, d)) return;
      const S = this.seen[id] || (this.seen[id] = { cg: +d.cg || 0, is: Array.isArray(d.it) ? +d.it[0] || 0 : 0 });
      let p = room.players[id];
      if (d.j === room.round && typeof d.n === "string" && d.n.trim() && coach(d.c) && ["lobby", "slot", "intro", "count", "race"].includes(room.phase)) {
        const raw = cutName(d.n);
        if (!p || p.nw && ["slot", "intro"].includes(room.phase) || room.phase === "lobby" && (p.coach !== d.c || p.raw !== raw)) {
          if (raw) {
            const hd = p == null ? void 0 : p.hd;
            net.join(id, uniq(id, hd || raw), d.c);
            p = room.players[id];
            if (p) {
              p.raw = raw;
              p.nw = false;
            }
          }
        }
      }
      if (!p) {
        if (d.j === room.round && +d.ts) tellOut(id, +d.ts, "n");
        return;
      }
      if (room.phase === "lobby" || !p.ts || LIVE.key(d, "") === keyOf(p)) setWho(p, d);
      p.off = false;
      p.e = clamp(+d.e || 0, 0, 1);
      if (Array.isArray(d.st) && d.st[2] === TAG()) {
        const dt = time - ((_a2 = p.stT) != null ? _a2 : time - 1);
        p.stT = time;
        if (["race", "finish"].includes(room.phase)) [["tap", 0, 16], ["step", 1, 22]].forEach(([k, i, r]) => {
          p.st[k] = Math.max(p.st[k], Math.min(+d.st[i] || 0, Math.floor(p.st[k] + r * dt + 15)));
        });
      }
      if (Array.isArray(d.dx)) p.dx = d.dx.slice(0, 8).map((x, i) => i ? +x || 0 : String(x).slice(0, 8));
      if ((+d.cg || 0) > S.cg) {
        S.cg = +d.cg;
        net.caught(id);
      }
      if (Array.isArray(d.it) && +d.it[0] > S.is) {
        S.is = +d.it[0];
        if (time - ((_b2 = p.itT) != null ? _b2 : -99) >= 4.5 && ITEM[d.it[1]] && coach(d.it[2]) && ITEM[d.it[1]].good === (d.it[2] === p.coach)) {
          p.itT = time;
          net.item(id, d.it[1], d.it[2]);
        }
      }
    });
    applyMod();
    this.push();
    rosterPush();
    const n = ch.peers.filter((q) => {
      var _a2;
      return !q.sameTab && ((_a2 = q.presence) == null ? void 0 : _a2.r) === "p";
    }).length;
    chip(n ? `已連上 ${n} 支手機` : "等待手機連線");
  },
  /* 手機：跟著主機換畫面 */
  client(ps) {
    var _a2, _b2, _c2, _d2, _e2;
    const h = ps.filter((q) => {
      var _a3;
      return ((_a3 = q.presence) == null ? void 0 : _a3.r) === "h";
    }).sort((a, b) => b.presence.t0 - a.presence.t0)[0], me = ps.find((q) => q.sameTab);
    if (!h) {
      if (this.host) {
        this.host = null;
      }
      waiting("活動還沒開始，先等一下。<br>主持人一開場，這裡會自動進去。");
      return;
    }
    if (!store.get("lang")) setLang(h.presence.lg);
    const d = h.presence, my = "r" + UID, first = !this.host;
    this.host = h.peer;
    if (d.rd !== room.round) {
      room.round = d.rd;
      form.sent = false;
      delete room.players[ME];
      this.lastOut = ((_a2 = d.out) == null ? void 0 : _a2.length) ? d.out[d.out.length - 1][0] : 0;
      const o = store.get("me");
      if (o && o.j === d.rd && coach(o.c)) {
        form.name = o.n;
        form.coach = o.c;
        form.g = WHO[o.g] ? o.g : "f";
        form.gi = (_b2 = o.gi) != null ? _b2 : -1;
        form.rn = o.rn || "";
        form.by = (_c2 = o.by) != null ? _c2 : -1;
        form.ts = o.ts || 0;
        if (o.u && o.u !== LIVE.uid) {
          form.ts = LIVE.now();
          store.set("me", { ...o, ts: form.ts, u: LIVE.uid });
        }
        form.ok = true;
        form.sent = true;
        if (form.gi >= 0 && o.gn) LIVE.guests[form.gi] = { k: 0, n: o.gn, g: o.g, ...LIVE.guests[form.gi] };
        (_d2 = LIVE.watch) == null ? void 0 : _d2.call(LIVE, form);
        room.players[ME] = { id: ME, name: o.n, coach: o.c, g: form.g, e: 0, st: fresh(), wn: o.wn };
        this.send({ n: o.n, c: o.c, ...idOf(), j: o.j });
      }
    }
    if ((+d.mt || 0) !== (room.mt || 0)) {
      room.mt = +d.mt || 0;
      Object.assign(TEL, { m1: 0, m3: 0, rt: {}, lat: [], pick: [] });
      const q = room.players[ME];
      if (q) {
        q.st = fresh();
        q.e = 0;
        syncSt(q);
        tel();
      }
    }
    const was = [room.phase, room.stage, room.light, room.prize, room.n, room.sm, room.ln, room.lk, room.thx, (room.sv || []).includes(ME_ID())].join(), pl = room.light;
    Object.assign(room, { phase: HOST[d.ph] ? d.ph : "lobby", stage: +d.sg || 0, light: d.lt, ls: d.ls, n: d.nm, winner: d.w || null, sm: d.sm || "", sv: Array.isArray(d.sv) ? d.sv : [], ln: +d.ln || 0, kb: String(d.kb || ""), lk: !!d.lk, tk: String(d.tk || ""), thx: !!d.th, ev: Array.isArray(d.ev) ? d.ev : [], lall: !!d.la, mt: +d.mt || 0, prac: d.pr === 1, pd: d.pr === 2, all: !!d.al, prize: d.pz ? d.pz === my ? ME : "x" : null, pn: String(d.pn || ""), rank: Array.isArray(d.rk) && d.rk.length ? d.rk.map((i) => ({ id: i })) : null });
    if (form.sent && room.players[ME] && room.ev.some((x) => x[0] === ME_ID() && form.ts <= x[1])) {
      const k = room.ev.find((x) => x[0] === ME_ID())[2];
      form.sent = form.ok = form.re = false;
      delete room.players[ME];
      store.set("me", null);
      this.send({ j: "", gi: -1, by: -1, rn: "" });
      wonBar();
      form.msg = { b: "這個名字正在另一支手機上玩。先把那支的頁面關掉，再試一次。", n: "找不到你的進場資料，這一場先看大螢幕加油。", x: "工作人員把這個名字移出了。有問題請到兌換處。" }[k] || "你已經換到另一支手機了。要改回這支，再選一次名字。";
      phone();
      return;
    }
    if (room.light !== pl) lightAt = performance.now();
    if (first || was !== [room.phase, room.stage, room.light, room.prize, room.n, room.sm, room.ln, room.lk, room.thx, (room.sv || []).includes(ME_ID())].join()) {
      cue(was.split(",")[0]);
      phone();
    }
    if (room.players[ME] && ((_e2 = LIVE.me) == null ? void 0 : _e2.w)) LIVE.onWon(LIVE.me.w);
    (d.out || []).forEach((o) => {
      if (o[0] > this.lastOut) {
        this.lastOut = o[0];
        if (o[1] === my) outcome(o[2], o[3]);
      }
    });
  }
};
const pid = (q) => {
  var _a2;
  return "r" + (/^[a-z0-9]{8,24}$/.test(((_a2 = q.presence) == null ? void 0 : _a2.u) || "") ? q.presence.u : q.peer);
};
const chip = (t) => {
  if ($("net").textContent !== t) $("net").textContent = t;
};
let lightAt = 0;
const waiting = (t) => {
  if (PHONE) $("ph").innerHTML = `<div class="mid"><div class="huge">教練對決</div><p style="font-weight:700;font-size:18px">${t}</p></div>`;
};
function cue(from) {
  var _a2;
  if (!PHONE) return;
  const f = room.phase;
  if (f === "count") snd.play("n" + (room.n || 0), 0.5);
  if (f === "race" && from !== "race") snd.play("stage", 0.6);
  if (f === "crown") {
    snd.play(room.winner === ((_a2 = room.players[ME]) == null ? void 0 : _a2.coach) ? "win" : "cheer", 0.7);
    buzz([60, 40, 60]);
  }
  if (f === "finish") snd.play(room.rank && room.players[ME] && room.rank[0].id === room.players[ME].coach ? "win" : "cheer", 0.7);
  if (f === "done") snd.play(room.prize === ME ? "win" : "join", 0.9);
}
const ORDER = [...SEATS.keys()].sort((a, b) => {
  const f = (i) => Math.abs(SEATS[i][0]) * 0.55 + SEATS[i][1] * 1.3 + i * 0.618 % 1 * 2;
  return f(a) - f(b);
});
const freeSlot = () => {
  const u = new Set(list().map((p) => p.slot));
  let i = 0;
  while (u.has(i)) i++;
  return i;
};
let G, atlasCv;
const dyn = new Batch(), fansB = new Batch(), fxB = new Batch(), ov = $("ov").getContext("2d");
for (const k of ["fillText", "strokeText", "measureText"]) {
  const f = ov[k];
  ov[k] = function(t, ...a) {
    return f.call(this, LG === "en" ? T(String(t)) : t, ...a);
  };
}
if (!PHONE) try {
  G = new HDGL($("gl"));
  G.ready = loadHD(G).catch((e) => console.error("HD", e));
  atlasCv = document.createElement("canvas");
  makeAtlas(atlasCv);
  G.atlas(atlasCv);
  buildScene();
} catch (e) {
  $("stage").innerHTML = '<p style="padding:60px;font-size:30px;background:#FBF3DF">這台裝置的瀏覽器不支援 3D，請改用電腦版 Chrome。</p>';
  throw e;
}
const tagCv = document.createElement("canvas");
tagCv.width = 256;
tagCv.height = 78;
function nameTag(p) {
  if (!G || p.slot > 95) return;
  const x = tagCv.getContext("2d");
  x.fillStyle = p.color;
  x.fillRect(0, 0, 256, 78);
  x.strokeStyle = "#F4E7CB";
  x.lineWidth = 5;
  x.strokeRect(4, 4, 248, 68);
  x.fillStyle = "#fff";
  x.font = '900 52px "Noto Sans TC","PingFang TC",sans-serif';
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText(p.name, 128, 41, 232);
  G.patch(tagCv, p.slot % 8 * 256, 1024 + Math.floor(p.slot / 8) * 78);
}
if (G) document.fonts.load('900 60px "Noto Serif TC"', "終點福利社前集合高雄尾牙教練對決能量膠").then(() => Promise.all([document.fonts.load("900 60px Archivo", "NID"), document.fonts.load('900 52px "Noto Sans TC"', "小")])).then(() => {
  makeAtlas(atlasCv);
  G.atlas(atlasCv);
  list().forEach(nameTag);
}).catch(() => {
});
let time = 0, labels = [], shots = [], elders = [], hurdles = [], puffs = [], R = {}, cut = { n: -1, t: 0 }, slowmo = 0, cam = { eye: [0, 4, 2], at: [0, 2, 18], fov: 0.7 };
const LX = { jh: 5.4, mr: 1.8, cj: -1.8, az: -5.4 };
function initRace() {
  R = {};
  COACH.forEach((c) => R[c.id] = { id: c.id, d: 0, v: 0, e: 0.5, boost: 0, kiss: 0, slow: 0, fall: 0, jump: 0, safe: 0, side: 0, pen: 0, hold: 0, ph: Math.random() * 6, meter: { hurdle: 0, elder: 0 }, dodge: false });
  shots = [];
  elders = [];
  hurdles = [];
  puffs = [];
}
const place = (r) => track(r.d, LANES[r.id] * LANE + r.side);
const frameAt = (q) => M.mul(M.t(q.p[0], 0.1, q.p[2]), M.ry(Math.atan2(q.f[0], q.f[2])));
const leadList = () => Object.values(R).sort((a, b) => b.d - a.d), TOTAL = LAPS[3] * PER, vOf = (n) => (LAPS[n] - LAPS[n - 1]) * PER / (room.prac ? Math.min(PRAC_SEC, STAGE_SEC) : STAGE_SEC);
function hit(s) {
  const r = R[s.to], c = coach(s.to), it = ITEM[s.k], real2 = s.p.id[0] !== "f", pos = place(r).p, who = esc(s.p.name);
  r.flash = 1;
  if (it.good) {
    r.boost = Math.min(6, r.boost + FAIR.good * wt(s.p));
    if (s.k === "kiss") {
      if (time - (room.kt || -9) > 3.5 || time < room.kt) {
        room.kt = time;
        r.kiss = 1.5;
      }
      snd.play("kiss", real2 ? 1 : 0.55, 0.95 + Math.random() * 0.1, 0.25);
      if (r.kiss > 1.4) for (let i = 0; i < 4; i++) puff(pos, "#E8456B", 1.3, 1);
    } else {
      snd.play("boost", real2 ? 0.8 : 0.35, 1, 0.2);
      for (let i = 0; i < 2; i++) puff(pos, "#FFDC00", 1.4);
    }
    say(s.k === "kiss" ? `<b>${who}</b> 請 Solo 親 ${c.name} <span class="up">▲ 變快</span>` : `<b>${who}</b> 餵 ${c.name} 能量膠 <span class="up">▲ 變快</span>`, real2);
    float(r, `${s.p.name} ▲ ${s.k === "kiss" ? "啾！" : "加速"}`, s.k === "kiss" ? "#C22F55" : "#1F7A3D");
    tell(s.p, "g", s.k === "kiss" ? `Solo 親了 ${c.name}！<br>▲ 全身充滿力量` : `${c.name} 吃到了！<br>▲ 正在加速`);
    return;
  }
  r.slow = Math.min(5, r.slow + FAIR.bad * wt(s.p));
  r.meter[s.k] += wt(s.p);
  const left2 = FAIR.big - r.meter[s.k];
  snd.play("hurdle", real2 ? 0.7 : 0.3, 0.85 + Math.random() * 0.3, 0.12);
  float(r, `${s.p.name} ▼ ${it.name}`, "#2B4FA8");
  say(`<b>${who}</b> ${s.k === "hurdle" ? "在" : "請老人擋"} ${c.name}${s.k === "hurdle" ? " 前面擺跨欄" : ""} <span class="dn">▼ 變慢</span>`, real2);
  const mine2 = (s.k === "hurdle" ? hurdles : elders).filter((o) => o.lane === s.to && o.d > r.d).length;
  if (left2 > 0 || r.safe > 0) {
    if (left2 <= 0) r.meter[s.k] = FAIR.big * 0.95;
    if (mine2 < 1 && (s.k === "hurdle" ? hurdles : elders).length < 3) {
      if (s.k === "hurdle") hurdles.push({ lane: s.to, d: r.d + 6.5, life: 7, f: 0 });
      else elders.push({ lane: s.to, d: r.d + 8, off: Math.random() < 0.5 ? -0.5 : 0.5, k: Math.random(), life: 7 });
    }
    tell(s.p, "d", `命中 ${c.name}，▼ 變慢`);
    return;
  }
  r.meter[s.k] = 0;
  r.safe = 5;
  snd.play("thud", 0.9);
  if (s.k === "hurdle") {
    for (let i = 0; i < 3; i++) hurdles.push({ lane: s.to, d: r.d + 5 + i * 1.5, life: 7, f: 0, trip: i === 0, big: 1 });
    banner(`${c.name} 小心跨欄！`, `${s.p.name} 擺上最後一個`);
    focus(s.to, 2.8, "side1");
  } else {
    for (let i = 0; i < 2; i++) elders.push({ lane: s.to, d: r.d + 7.5 + i * 1.6, off: (i - 0.5) * 0.9, k: Math.random(), life: 6, big: 1 });
    banner(`老人散步中，${c.name} 快閃！`, `${s.p.name} 請來最後一位`);
    focus(s.to, 2.6, "back");
  }
  tell(s.p, "d", s.k === "hurdle" ? `三個跨欄排好了！<br>▼ ${c.name} 要摔了` : `老人擋住 ${c.name}！<br>▼ 要繞路`);
}
const float = (r, txt, c) => {
  if (room.stage === 2 && labels.some((l) => l.r === r && time - l.t < 0.8)) return;
  labels = labels.filter((l) => l.r !== r || room.stage !== 2);
  labels.push({ t: time, d: 1.5, r, txt, c });
};
function puff(p, c, s = 1, h = 0) {
  if (puffs.length < 170) puffs.push({ p: [p[0] + (Math.random() - 0.5) * 0.5, p[1] + 0.25 + (s > 1 ? 1 : 0), p[2] + (Math.random() - 0.5) * 0.5], v: [(Math.random() - 0.5) * 2.5 * s, 1.2 * s + h, (Math.random() - 0.5) * 2.5 * s], l: h ? 1.1 : 0.6, c, h });
}
const focus = (id, s, k) => {
  cut = { n: cut.n + 1, t: time, hold: s, id, k: k || "near" };
};
function setLight(l) {
  room.light = l;
  room.ls++;
  room.lt = time;
  room.word = 0;
  lightAt = performance.now();
  if (l === "stop") {
    room.ld = 2.3 + Math.random() * 0.9;
    snd.play("stop", 0.9);
    snd.duck(0.12, room.ld);
    if (cut.k !== "wood") cut = { n: cut.n + 1, t: time, hold: 9, k: "wood" };
    const q = room.ls;
    list().forEach((p) => {
      if (p.fake && Math.random() < 0.1) later(() => room.ls === q && net.caught(p.id), 750 + Math.random() * 1300);
    });
  } else {
    room.ld = 2.8 + Math.random() * 3.2;
    Object.values(R).forEach((r) => {
      r.hold = r.pen;
      r.pen = 0;
    });
  }
  link.push();
  if (!PHONE && room.players[ME]) phone();
}
function lightUI() {
  const on = room.phase === "race" && room.stage === 1 && room.brief < time, w = $("wood");
  w.hidden = !on;
  $("stage").classList.toggle("lgo", on && room.light === "go");
  $("stage").classList.toggle("lst", on && room.light === "stop");
  if (!on) return;
  w.classList.toggle("stop", room.light === "stop");
  if (room.light === "go") {
    const k = Math.min(3, 1 + Math.floor((time - room.lt) / room.ld * 3));
    if (k !== room.word) {
      room.word = k;
      [...w.children].forEach((e, i) => e.classList.toggle("on", i < k));
      snd.play("n3", 0.5, 0.9 + k * 0.12);
    }
  }
}
function sim(dt) {
  const rs = Object.values(R), n = Math.max(1, room.stage || 3), stop = room.phase === "race" && n === 1 && room.light === "stop" && room.brief < time, grp = COACH.map((c) => team(c.id).filter((p) => !p.off)), raw = grp.map((t) => t.length ? t.reduce((a, p) => a + p.e, 0) / t.length : null), ok = raw.filter((x) => x !== null), avg = ok.reduce((a, b) => a + b, 0) / Math.max(1, ok.length), act = raw.map((x, i) => x === null ? avg : (x * grp[i].length + avg * FAIR.pad) / (grp[i].length + FAIR.pad)), md = rs.reduce((a, r) => a + r.d, 0) / 4;
  if (room.phase === "race" && n === 1 && room.brief < time && time - room.lt > room.ld) setLight(room.light === "go" ? "stop" : "go");
  const pace = 1 + clamp((LAPS[n - 1] * PER + vOf(n) * (time - room.st) - Math.max(...rs.map((r) => r.d))) / 20, -0.15, 0.6), V0 = vOf(n) * (n === 1 ? 1.25 : 1);
  COACH.forEach((c, i) => {
    const r = R[c.id], e = act[i];
    r.e += (e - r.e) * Math.min(1, dt * 2);
    let m = 1 + (n === 2 ? 0 : clamp((r.e - avg) * FAIR.effort, -FAIR.effortMax, FAIR.effortMax)) + clamp((md - r.d) * FAIR.catchUp, -0.05, 0.05);
    if (r.boost > 0) {
      m += 0.36;
      r.boost -= dt;
    }
    if (r.kiss > 0) r.kiss -= dt;
    if (r.slow > 0) {
      m *= 0.74;
      r.slow -= dt;
    }
    if (r.jump > 0) r.jump -= dt;
    if (r.fall > 0) {
      m *= 0.06;
      r.fall -= dt;
    }
    r.safe -= dt;
    if (r.hold > 0 && !stop) {
      m = 0;
      r.hold -= dt;
    }
    if (stop) m = 0;
    let goal = 0;
    r.dodge = false;
    for (const o of elders) {
      if (o.lane !== r.id) continue;
      const g = o.d - r.d;
      if (g > -1 && g < 3.2) {
        if (o.big) m *= 0.55;
        r.dodge = true;
        goal = o.off > 0 ? -0.75 : 0.75;
        break;
      }
    }
    r.side += (goal - r.side) * Math.min(1, dt * 7);
    for (const o of hurdles) {
      if (o.lane !== r.id || o.f) continue;
      const g = o.d - r.d;
      if (g < 1.15) {
        if (o.trip && r.jump <= 0) {
          o.f = 0.01;
          r.fall = 1.7;
          snd.play("crash", 0.9);
          banner(`${c.name} 摔了！`, "爬起來繼續跑");
          hurdles.forEach((q) => {
            if (q.lane === r.id && !q.f && q.d - r.d < 5) q.f = 0.01;
          });
        } else {
          o.f = -1;
          r.jump = 0.55;
          if (o.big) r.slow = Math.max(r.slow, 0.5);
        }
      }
    }
    const want = V0 * m * (room.done ? 0.45 : pace);
    r.v += (want - r.v) * Math.min(1, dt * (stop ? 14 : 5));
    r.d += r.v * dt;
    r.ph += r.v * dt * 1.55;
    r.flash = Math.max(0, (r.flash || 0) - dt * 2);
    if (Math.random() < dt * (r.boost > 0 ? n === 2 ? 9 : 20 : 7) && r.v > 1) puff(place(r).p, r.boost > 0 ? "#FFDC00" : "#E9B79A");
  });
  elders.forEach((o) => {
    o.d += 1.1 * dt;
    o.life -= dt;
  });
  elders = elders.filter((o) => o.life > 0 && o.d > R[o.lane].d - 1.2);
  hurdles.forEach((o) => {
    o.life -= dt;
    if (o.f > 0) o.f = Math.min(1, o.f + dt * 4);
  });
  hurdles = hurdles.filter((o) => o.life > 0 && o.d > R[o.lane].d - 1.6);
  shots.forEach((s) => {
    s.t += dt;
    if (s.t >= s.T && !s.done) {
      s.done = true;
      hit(s);
    }
  });
  shots = shots.filter((s) => !s.done);
}
const SHOT = ["front", "side", "chase", "front2", "air"];
function camera(dt) {
  let e, a, f = 0.75;
  const t = time;
  if (["slot", "last", "gar", "end"].includes(room.phase)) [e, a, f] = showCam(room.phase);
  else if (room.phase === "lobby") {
    {
      const x = Math.sin(t * 0.3) * 7 * Math.min(1, list().length / 30);
      e = [x * 0.12, 4.3, -2];
      a = [x * 0.15, 3.1, 16];
      f = 0.62;
    }
  } else if (room.phase === "intro") {
    const c = CAST[room.who], x = LX[c.id], q = t - room.wt, z = Math.exp(-q * 1.6);
    e = [x + 1.2 + Math.sin(q * 0.35) * 0.35, 1.45 + z * 0.7, 6.5 - z * 2.2];
    a = [x + 1.75, 1.72, 11.6];
    f = 0.64;
  } else if (room.phase === "count") {
    const q = clamp((t - room.wt) / 3.4, 0, 1);
    e = [16 - q * 3, 2.2 - q * 0.5, 13.5 - q * 1.5];
    a = [6, 1.4, 13];
    f = 0.72;
  } else if (room.phase === "race" || room.phase === "finish") {
    const L = leadList(), rem = TOTAL - L[0].d;
    if (t - cut.t > (cut.hold || 4.4)) cut = { n: cut.n + 1, t, k: room.stage === 1 ? "wood" : null, hold: room.stage === 1 ? 9 : room.stage === 2 ? 6.5 : 4.4 };
    if (room.phase === "finish" || rem < 13) {
      e = [16.5, 2.3, 17.9];
      a = [7.2, 1.5, 12.8];
      f = 0.7;
    } else {
      const r = cut.id && R[cut.id] ? R[cut.id] : null, mid = r ? r.d : L[0].d * 0.62 + L[1].d * 0.38, q = track(mid, r ? LANES[r.id] * LANE : 0), p = q.p, F = q.f, out = [F[2] * -1, 0, F[0]], k = cut.k || SHOT[cut.n % SHOT.length], w = (o) => V.add(V.add(p, V.mul(F, o[0])), V.add(V.mul(out, o[1]), [0, o[2], 0]));
      if (k === "near") {
        e = w([5.4, -3.6, 3.1]);
        a = w([0.6, 0.2, 1.2]);
        f = 0.74;
      }
      if (k === "wood") {
        e = w([-9.6, 1.1, 5]);
        a = w([5.5, 0, 2]);
        f = 0.8;
      }
      if (k === "side1") {
        e = w([3.4, -7, 2.1]);
        a = w([2.6, 0.5, 1.1]);
        f = 0.8;
      }
      if (k === "back") {
        e = w([-8.6, -1.2, 5.2]);
        a = w([4, 0, 0.6]);
        f = 0.76;
      }
      if (k === "front") {
        e = w([10, -1.5, 1.5]);
        a = w([-1, 0, 1.4]);
        f = 0.7;
      }
      if (k === "side") {
        e = w([1.6, -9, 2.4]);
        a = w([-0.4, 1, 1.5]);
        f = 0.84;
      }
      if (k === "chase") {
        e = w([-10, -0.6, room.stage === 2 ? 5 : 3.3]);
        a = w([5, 0, room.stage === 2 ? 0.6 : 1.2]);
        f = room.stage === 3 ? 1.02 : 0.86;
      }
      if (k === "front2") {
        e = w([9, 3.6, 3.2]);
        a = w([-1.5, -0.4, 1.1]);
        f = 0.74;
      }
      if (k === "air") {
        e = [p[0] * 0.45, 20, p[2] * 0.4 + 19];
        a = [p[0] * 0.6, 0, p[2] * 0.6];
        f = 0.78;
      }
    }
  } else if (room.phase === "crown") {
    const u = clamp((t - room.wt) / 8, 0, 1);
    e = [-6.3 + Math.sin(u * 3) * 0.6, 2.5, 9.4 - u * 1.6];
    a = [-6.5, 1.75, 0.4];
    f = 0.74;
    const q = t - (room.shake || -9);
    if (q >= 0 && q < 0.35) {
      const m = (1 - q / 0.35) * 0.28;
      e = [e[0] + Math.sin(q * 90) * m, e[1] + Math.cos(q * 80) * m, e[2]];
    }
  } else {
    e = [-3.2 + Math.sin(t * 0.25) * 0.3, 2.9, 10.8];
    a = [-1.95, 1.85, -0.3];
    f = 0.8;
  }
  const key = room.phase + cut.n + (room.who || 0) + (room.winner || ""), s = key !== cam.key || calm.matches ? 1 : Math.min(1, dt * 7);
  cam = { key, eye: V.mix(cam.eye, e, s), at: V.mix(cam.at, a, s), fov: cam.fov + (f - cam.fov) * s };
}
const imp = { p: [-9, 0.1, 1.9], f: 0, m: "idle", t: 0, last: 0, key: "", id: null, pu: 0, ph: 0, say: "", st: 0 };
let hurt = {};
const FLAT = -1.4, lerp = (a, b, u) => a + (b - a) * u;
function knocked(base, face, d, k) {
  const D = 2.7, air = 0.55, back = D - 0.5, g = [base[0] + k.dx, 0.1, base[2] + k.dz];
  let p, rx = 0, po = { t: time, ph: time * 14, amp: 1 };
  if (d < air) {
    const u = d / air;
    p = V.mix(base, g, u);
    p[1] += Math.sin(u * Math.PI) * k.h;
    rx = -u * (Math.PI * 2 * k.sp) + u * FLAT;
  } else if (d < back) {
    p = [...g];
    p[1] += 0.3;
    rx = FLAT;
    po = { t: time, stars: true };
  } else {
    const u = Math.min(1, (d - back) / 0.5);
    p = V.mix(g, base, u);
    p[1] += Math.sin(u * Math.PI) * 1.1 + 0.3 * (1 - u);
    rx = FLAT * (1 - u);
    po = { t: time, arms: "up", wave: 0 };
  }
  return { p, po, F: M.mul(M.t(...p), M.mul(M.ry(face), M.mul(M.t(0, d < air ? 0.9 * Math.sin(d / air * Math.PI) : 0, 0), M.rx(rx)))), D };
}
function impTick(bases, dz) {
  const key = room.phase, dt = Math.min(0.12, Math.max(0, time - imp.last));
  imp.last = time;
  if (imp.key !== key) {
    hurt = {};
    Object.assign(imp, { key, m: "idle", t: time, pu: 0, id: null });
    const b = Object.values(bases)[0];
    imp.p = [b[0] - 4, 0.1, b[2] + dz * 1.3];
  }
  const u = time - imp.t, set = (m, say2) => {
    imp.m = m;
    imp.t = time;
    if (say2 !== void 0) {
      imp.say = say2;
      imp.st = time;
    }
  };
  const ids = Object.keys(bases).filter((i) => !hurt[i] || time - hurt[i].t > 2.7);
  if (imp.m === "idle") {
    imp.pu = 0;
    if (u > 0.5 && ids.length) {
      let i = rnd(ids);
      if (i === imp.id && ids.length > 1) i = rnd(ids.filter((x) => x !== i));
      imp.id = i;
      const b = bases[i];
      imp.sd = imp.p[0] < b[0] ? -1 : 1;
      set("walk");
    }
  } else if (imp.m === "walk") {
    const b = bases[imp.id], far = b[1] > 0.4 ? 1.75 : 1.15, g = [b[0] + imp.sd * far, 0.1, b[2] + dz * (b[1] > 0.4 ? 1.35 : 0.25)], v = [g[0] - imp.p[0], 0, g[2] - imp.p[2]], n = Math.hypot(v[0], v[2]), sp = 2.7 * dt;
    if (n > 0.08) {
      const k = Math.min(1, sp / n);
      imp.p[0] += v[0] * k;
      imp.p[2] += v[2] * k;
      imp.f = Math.atan2(v[0], v[2]);
      imp.ph += dt * 9;
    } else {
      imp.from = [...imp.p];
      set(b[1] > 0.4 ? "hop" : "sneak");
    }
  } else if (imp.m === "hop") {
    const b = bases[imp.id], k = Math.min(1, u / 0.45);
    imp.p = V.mix(imp.from, [b[0] + imp.sd * 0.72, b[1], b[2] + dz * 0.35], k);
    imp.p[1] += Math.sin(k * Math.PI) * 0.9;
    if (k >= 1) set("sneak");
  } else if (imp.m === "sneak") {
    const b = bases[imp.id];
    imp.f = Math.atan2(b[0] - imp.p[0], b[2] - imp.p[2]);
    if (u > 0.55) {
      if (Math.random() < 0.24) {
        set("ouch", "哎唷！");
        imp.o = [...imp.p];
        imp.k = { dx: imp.sd * 1.7, dz: dz * 1.2, h: 2, sp: 1 };
        hurt[imp.id + "!"] = { t: time };
        snd.play("boing", 0.45);
        snd.play("thud", 0.5);
      } else {
        const big = Math.random() < 0.4;
        hurt[imp.id] = { t: time, dx: -imp.sd * (big ? 1.5 : 1.2), dz: dz * (1.2 + (b[1] > 0.4 ? 0.9 : 0)), h: big ? 2.5 : 0.9, sp: big ? 2 : 0, say: rnd(["喂！", "誰推我！", "又是你！", "哎！"]) };
        set("push", rnd(["嘿嘿", "走開啦", "借過～", "送你一程"]));
        snd.play(big ? "boing" : "throw", 0.45);
        snd.play("thud", 0.45);
        for (let i = 0; i < 7; i++) puff([b[0], b[1] + 0.6, b[2]], "#F4E7CB", 1.3);
      }
    }
  } else if (imp.m === "push") {
    imp.pu = u < 0.12 ? u / 0.12 : Math.max(0, 1 - (u - 0.3) * 3);
    if (u > 0.7) {
      if (imp.p[1] > 0.4) {
        imp.from = [...imp.p];
        set("down");
      } else set("laugh");
    }
  } else if (imp.m === "down") {
    const k = Math.min(1, u / 0.4);
    imp.p = V.mix(imp.from, [imp.from[0] + imp.sd * 0.9, 0.1, imp.from[2] + dz * 1.2], k);
    imp.p[1] += Math.sin(k * Math.PI) * 0.6;
    if (k >= 1) set("laugh");
  } else if (imp.m === "laugh") {
    imp.f = dz > 0 ? 0 : Math.PI;
    if (u > 1.3) set("idle");
  } else if (imp.m === "ouch" && u > 2.7) {
    imp.p = [imp.o[0] + imp.k.dx, 0.1, imp.o[2] + imp.k.dz];
    set("idle");
  }
  for (const i in hurt) if (time - hurt[i].t > 2.8) delete hurt[i];
}
function impDraw(dec) {
  const u = time - imp.t;
  let p = imp.p, F, po = { walk: 1, ph: imp.ph, amp: imp.m === "walk" ? 1 : 0, push: imp.pu, lean: imp.m === "sneak" ? 0.4 : 0.08 };
  if (imp.m === "ouch") {
    const d = Math.min(u, 2.15), q = knocked(imp.o, imp.f, d, imp.k);
    p = q.p;
    F = q.F;
    po = { up: 1 };
  } else F = M.mul(M.t(p[0], p[1] + (imp.m === "laugh" ? Math.abs(Math.sin(u * 11)) * 0.28 : 0), p[2]), M.ry(imp.f));
  if (imp.m === "laugh") po = { up: 1 };
  drawSolo(dyn, dec, F, imp.m === "walk" ? 0 : time, 0, po);
  podT.push(["solo", [p[0], p[1] + (imp.m === "ouch" ? 1.7 : 3.05), p[2]]]);
  if (time - imp.st < 1.2 && imp.say) bub.push([[p[0], p[1] + 3.75, p[2]], imp.say]);
}
function coachAt(dec, id, base, face, po) {
  const k = hurt[id], d = k ? time - k.t : 9, hitBack = hurt[id + "!"] && time - hurt[id + "!"].t < 0.5;
  if (k && d < 2.7) {
    const q = knocked(base, face, d, k);
    drawCoach(dyn, dec, id, q.F, q.po);
    podT.push([id, [q.p[0], q.p[1] + (d > 0.5 && d < 2.2 ? 1.6 : 2.95), q.p[2]]]);
    if (d < 1.3) bub.push([[q.p[0], q.p[1] + 2.3, q.p[2]], k.say]);
    return;
  }
  const near = imp.id === id && (imp.m === "sneak" || hitBack), f = near ? Math.atan2(imp.p[0] - base[0], imp.p[2] - base[2]) : face;
  drawCoach(dyn, dec, id, M.mul(M.t(...base), M.ry(hitBack ? f : face)), hitBack ? { ph: Math.PI / 2, amp: 1.25, lean: -0.35, t: time, hop: 0.12 } : po);
  podT.push([id, [base[0], base[1] + 2.95, base[2]]]);
}
let bub = [];
const PX = [-6.6, -8.7, -4.5, -2.6], PY = [1.5, 1, 0.6, 0], KICK = [1.5, 2.15, 2.8, 3.6], FLY = 0.42, STICK = 0.55, SLIDE = 2.3, GX = [-2.35, 0.95, 2.45, -0.75], GY = [0.25, -0.1, 0.35, 0.05];
let podT = [], smash = [];
function stand(dec) {
  const o = room.rank ? room.rank.map((x) => x.id) : COACH.map((c) => c.id), w = room.phase === "duel" ? null : room.winner, t = room.phase === "crown" ? time - room.wt : 99, wi = o.indexOf(w);
  for (let i = 0; i < 3; i++) {
    dyn.box(I, [PX[i], PY[i] / 2 + 0.06, 0], [2, PY[i], 1.7], [C.mus, "#8FA3AB", "#C98A5A"][i], 0.05);
    dec(M.mul(M.t(PX[i], PY[i] / 2 + 0.06, 0.87), M.s(0.62, Math.min(0.8, PY[i] * 0.9), 1)), "n" + (i + 1));
  }
  const cheer = (i) => ({ arms: i ? i === 3 ? "cross" : "hip" : Math.sin(time * 2) > 0 ? "up" : "flex", wave: time * 6, t: time, hop: i ? 0 : Math.abs(Math.sin(time * 6)) * 0.35 });
  if (!w) {
    const b = {};
    o.forEach((id, i) => {
      b[id] = [PX[i], PY[i] + 0.1, 0];
    });
    const vis = { ...b };
    delete vis[o[3]];
    impTick(vis, 1);
    o.forEach((id, i) => coachAt(dec, id, b[id], -0.12, cheer(i)));
    impDraw(dec);
    return;
  }
  const lose = [...o.map((id, i) => i).filter((i) => i !== wi), 9], spot = [[-9.4, 0.1, 2.2], [-7.6, 0.1, 3], [-5.8, 0.1, 3], [-4.2, 0.1, 2.3]], fw = V.norm(V.sub(cam.at, cam.eye)), rt = V.norm([-fw[2], 0, fw[0]]), up = [rt[1] * fw[2] - rt[2] * fw[1], rt[2] * fw[0] - rt[0] * fw[2], rt[0] * fw[1] - rt[1] * fw[0]], fc = Math.atan2(-fw[0], -fw[2]);
  {
    const p0 = [PX[wi], PY[wi] + 0.1, 0], u = clamp((t - 0.5) / 0.9, 0, 1), p = V.mix(p0, [PX[0], PY[0] + 0.1, 0], u);
    p[1] += Math.sin(u * Math.PI) * (wi ? 1.9 : 1.1);
    let fy = 0, po;
    const n = KICK.findIndex((k) => t > k - 0.15 && t < k + 0.3), end = t > 4.4;
    if (t < 1.4) po = { arms: "up", wave: 0, t: time };
    else if (n >= 0) {
      const v = lose[n], x = v === 9 ? -10.3 : PX[v];
      fy = v === 0 ? 0 : Math.atan2(x - PX[0], 0.8);
      po = { ph: Math.PI / 2, amp: 1.25, lean: -0.35, t: time, hop: 0.12 };
    } else po = { arms: end ? "up" : "hip", wave: time * 8, t: time, hop: end ? Math.abs(Math.sin(time * 6)) * 0.4 : 0 };
    drawCoach(dyn, dec, w, M.mul(M.t(...p), M.ry(fy)), po);
    podT.push([w, [p[0], p[1] + 2.95, p[2]]]);
  }
  lose.forEach((i, k) => {
    const solo = i === 9, d = t - KICK[k], from = solo ? [-10.3, 0.1, 1.2] : [PX[i], PY[i] + 0.1, 0], put = (B, F, po) => solo ? drawSolo(B, dec, F, po.t || 0, 0, po.arms === "up" || po.stars ? { up: 1 } : { walk: 1 }) : drawCoach(B, dec, o[i], F, po), id = solo ? "solo" : o[i];
    if (d < 0) {
      if (solo) {
        const hop = Math.abs(Math.sin(time * 9)) * 0.2;
        drawSolo(dyn, dec, M.mul(M.t(from[0], 0.1 + hop, from[2]), M.ry(0.3)), time, 0, { up: 1 });
      } else drawCoach(dyn, dec, o[i], M.mul(M.t(...from), M.ry(-0.12)), cheer(i));
      podT.push([id, [from[0], from[1] + (solo ? 3.05 : 2.95), from[2]]]);
      return;
    }
    if (t > 90) {
      put(dyn, M.mul(M.t(spot[k][0], 0.42, spot[k][2]), M.mul(M.ry((k - 1.5) * 0.45), M.rx(FLAT))), { t: time, stars: true });
      return;
    }
    const at = (x, y2) => V.add(V.add(V.add(cam.eye, V.mul(fw, 5)), V.mul(rt, x)), V.mul(up, y2)), s1 = clamp((d - FLY - STICK) / SLIDE, 0, 1), y = GY[k] - s1 * s1 * 4.6 - s1 * 0.5;
    if (s1 >= 1) return;
    const g = at(GX[k], y);
    if (d < FLY) {
      const u = d / FLY, m = V.mix(V.add(from, [0, 1.3, 0]), g, u * u);
      put(fxB, M.mul(M.t(...m), M.mul(M.ry(fc), M.mul(M.rx(-u * Math.PI * 4), M.t(0, -1.4, 0)))), { t: time, arms: "up", wave: time * 20, ph: time * 20, amp: 1 });
    } else {
      const e = d - FLY, sq = Math.exp(-e * 7) * Math.cos(e * 26), wob = Math.sin(e * 6 + k) * 0.05 * (s1 > 0 ? 1 : 0);
      if (!smash.some((q) => q.k === k)) {
        const c = G.project(g);
        if (c) smash.push({ k, x: c[0], y: c[1], t: time });
      }
      put(fxB, M.mul(M.t(...g), M.mul(M.ry(fc), M.mul(M.mul(M.rz ? M.rz((k % 2 ? 0.16 : -0.18) + wob) : M.t(0, 0, 0), M.s(1.12 + sq * 0.25, 1.02 - sq * 0.22, 0.42)), M.t(0, -1.4, 0)))), { t: 1, arms: "up", wave: 0 });
    }
  });
}
function render(dt) {
  HDQ.length = 0;
  for (const b of [dyn, fansB, fxB]) b.clear();
  G.q.n = 0;
  const dec = (m, n) => G.decal(m, REG[n]);
  DECALS.forEach((d) => dec(d[0], d[1]));
  const lobby = ["lobby", "intro", "slot", "last", "gar", "end"].includes(room.phase);
  if (!lobby) GATED.forEach((d) => dec(d[0], d[1]));
  const podium = ["duel", "crown", "win", "draw", "done"].includes(room.phase);
  const FANS = [];
  list().forEach((p) => {
    p.cheer = Math.max(0, (p.cheer || 0) - dt * 0.9);
    if (room.phase === "race") p.cheer = room.stage === 1 && room.light === "stop" ? 0 : Math.max(p.cheer, p.e * 0.75);
    if (room.phase === "finish") p.cheer = p.coach === room.rank[0].id ? 1 : 0.1;
    p.pop = Math.max(0, (p.pop || 0) - dt * 1.6);
    if (!p.hide) FANS.push(p);
  });
  podT = [];
  bub = [];
  if (!["crown", "last"].includes(room.phase)) smash = [];
  const extra = ["slot", "last", "gar", "end"].includes(room.phase);
  FANS.forEach((p) => ["last", "gar", "end"].includes(room.phase) ? lastFan(dec, p) : drawFan(fansB, dec, p, time));
  if (room.phase === "slot") slotDraw(dec);
  else if (extra) lastDraw(dec);
  else if (podium) stand(dec);
  else if (lobby) {
    const inL = room.phase === "lobby";
    if (inL) {
      const b = {};
      COACH.forEach((c) => b[c.id] = [LX[c.id], 0.1, 11.6]);
      impTick(b, -1);
      COACH.forEach((c) => coachAt(dec, c.id, b[c.id], Math.PI, { arms: Math.sin(time * 0.9 + LX[c.id]) > 0.5 ? "up" : "hip", wave: time * 6 + LX[c.id], t: time, hop: Math.abs(Math.sin(time * 3 + LX[c.id])) * 0.06 }));
      impDraw(dec);
    } else CAST.filter((c, i) => i === room.who).forEach((c) => drawCoach(dyn, dec, c.id, M.mul(M.t(LX[c.id], 0.1, 11.6), M.ry(Math.PI)), { arms: Math.sin((time - room.wt) * 0.8) > 0.55 ? "up" : c.arms, wave: time * 6 + LX[c.id], t: time, hop: Math.abs(Math.sin(time * 3 + LX[c.id])) * 0.06 }));
  } else {
    Object.values(R).forEach((r) => {
      const q = place(r), run = room.phase !== "count", F = frameAt(q), stop = room.phase === "race" && room.stage === 1 && room.light === "stop" && room.brief < time, u = r.jump > 0 ? 1 - r.jump / 0.55 : 0, fl = r.fall > 0 ? Math.min(1, (1.7 - r.fall) * 5, r.fall * 3) : 0;
      r.am = stop ? Math.max(r.am || 0, 0.85) : run ? clamp(r.v / 6, 0.2, 1.1) : 0;
      drawCoach(dyn, dec, r.id, fl ? M.mul(F, M.mul(M.t(0, 0.25 * fl, 0), M.rx(1.35 * fl))) : F, { ph: run ? r.ph : 0, amp: r.am, lean: run ? 0.14 + (r.boost > 0 ? 0.2 : 0) + (room.stage === 3 ? 0.1 : 0) : 0.3, t: stop ? 1 : time, hop: u ? Math.sin(u * Math.PI) * 1.05 : 0, stars: r.fall > 0, arms: room.phase === "finish" && room.rank[0].id === r.id ? "up" : null, wave: time * 8 });
      if (r.kiss > 0) {
        const k = Math.sin(Math.min(1, (1.5 - r.kiss) / 1.5) * Math.PI);
        drawSolo(dyn, dec, M.mul(F, M.mul(M.t(-1.45 + k * 0.4, 0, 0.28), M.mul(M.ry(Math.PI / 2 - 0.35), M.s(1.12, 1.12, 1.12)))), time, k);
      }
      if (r.boost > 0) for (let i = 0; i < 3; i++) {
        const b = V.add(q.p, V.mul(q.f, -(1 + i * 0.7)));
        fxB.put("ball", M.mul(frameAt({ p: [b[0], 0.6 + i * 0.35, b[2]], f: q.f }), M.s(0.06, 0.06, 0.6)), "#FFDC00", 0, 1);
      }
    });
    if (room.phase === "race" && room.stage === 1) {
      const L = leadList()[0].d + 11.5;
      room.od = room.od === void 0 || Math.abs(room.od - L) > 6 ? L : room.od + (L - room.od) * Math.min(1, dt * 4);
      const q = track(room.od, 0), lk = room.light === "stop" && room.brief < time;
      room.oy = (room.oy || 0) + ((lk ? Math.PI : 0) - (room.oy || 0)) * Math.min(1, dt * 16);
      drawOfficer(dyn, M.mul(frameAt(q), M.mul(M.ry(room.oy), M.s(2.15, 2.15, 2.15))), time, lk);
    }
    hurdles.forEach((o) => drawHurdle(dyn, frameAt(track(o.d, LANES[o.lane] * LANE)), Math.max(0, o.f)));
    elders.forEach((o) => drawElder(dyn, o.k, frameAt(track(o.d, LANES[o.lane] * LANE + o.off)), time));
  }
  let fly = 0;
  shots.forEach((s) => {
    const u = s.t / s.T, to = place(R[s.to]).p, p = V.mix(s.from, [to[0], 1.6, to[2]], u);
    p[1] += Math.sin(u * Math.PI) * 3.2;
    s.pos = p;
    if (++fly > (s.p.id[0] === "f" ? 2 : 5)) return;
    drawItem(fxB, dec, s.k, M.mul(M.t(...p), M.mul(M.ry(time * 6), M.mul(M.rx(0.3), M.s(1.1, 1.1, 1.1)))));
  });
  puffs.forEach((p) => {
    p.l -= dt;
    p.p = V.add(p.p, V.mul(p.v, dt));
    if (p.h) heart(fxB, M.mul(M.t(...p.p), M.ry(Math.atan2(cam.eye[0] - p.p[0], cam.eye[2] - p.p[2]))), Math.max(0.05, p.l * 0.7), p.c);
    else fxB.put("ball", sc(p.p, Math.max(0.01, p.l * 0.12)), "#D98E72", 0, 0);
  });
  puffs = puffs.filter((p) => p.l > 0);
  cam.dof = extra ? room.phase === "gar" ? 0.8 : room.phase === "slot" ? 0.4 : 0 : room.phase === "intro" ? 1 : room.phase === "crown" ? 0 : podium ? 0.45 : lobby ? 0.3 : 0;
  cam.foc = extra ? 11.7 - cam.eye[2] : room.phase === "intro" ? 11.6 - cam.eye[2] : lobby ? 13.4 : 0;
  G.draw(cam, [{ b: flatB }, { b: stat, shadow: true }, ...lobby ? [] : [{ b: gateB, shadow: true }], { b: fansB }, { b: dyn, shadow: true }, { b: fxB }], time);
  overlay();
}
function tagAt(p, txt, bg, size2 = 24, fg = "#fff") {
  const q = G.project(p);
  if (!q || q[0] < -80 || q[0] > 1360 || q[1] < 10 || q[1] > 740) return;
  ov.font = `900 ${size2}px "Noto Sans TC","PingFang TC",sans-serif`;
  const w = ov.measureText(txt).width + size2 * 0.9, h = size2 * 1.45, x = clamp(q[0] - w / 2, 4, 1276 - w), y = q[1] - h;
  ov.fillStyle = "#2A1A12";
  ov.fillRect(x - 3, y - 3, w + 6, h + 6);
  ov.fillStyle = bg;
  ov.fillRect(x, y, w, h);
  ov.fillStyle = fg;
  ov.textAlign = "center";
  ov.textBaseline = "middle";
  ov.fillText(txt, x + w / 2, y + h / 2 + 1);
}
function overlay() {
  const c = $("ov"), k = c.width / 1280;
  ov.setTransform(k, 0, 0, k, 0, 0);
  ov.clearRect(0, 0, 1280, 720);
  if (room.phase === "race" && (room.stage === 3 || cut.id && room.stage === 2) && !calm.matches) {
    ov.fillStyle = "rgba(255,255,255,.5)";
    for (let i = 0; i < 40; i++) {
      const a = i / 40 * 6.283 + Math.sin(i * 7 + Math.floor(time * 14)) * 0.08, r = 1 + 0.16 * Math.sin(i * 5 + Math.floor(time * 14) * 3);
      ov.beginPath();
      ov.moveTo(640 + Math.cos(a) * 560 * r, 360 + Math.sin(a) * 330 * r);
      ov.lineTo(640 + Math.cos(a - 0.012) * 1200, 360 + Math.sin(a - 0.012) * 900);
      ov.lineTo(640 + Math.cos(a + 0.012) * 1200, 360 + Math.sin(a + 0.012) * 900);
      ov.fill();
    }
  }
  if (["race", "finish", "count"].includes(room.phase)) leadList().slice().reverse().forEach((r) => {
    const p = place(r).p, st = stat4(r);
    tagAt([p[0], 3.05, p[2]], coach(r.id).name, coach(r.id).color, 24);
    if (st && !labels.some((l) => l.r === r)) tagAt([p[0], 3.75, p[2]], st, st[0] === "▲" ? "#1F7A3D" : "#2B4FA8", 26);
  });
  if (["lobby", "duel", "crown", "slot", "last", "gar"].includes(room.phase)) {
    podT.forEach(([i, p]) => i === "solo" ? tagAt(p, "Solo", "#17171B", room.phase === "crown" ? 30 : 24, "#FFDC00") : tagAt(p, coach(i).name, coach(i).color, room.phase === "crown" ? 32 : 25));
    bub.forEach(([p, t]) => tagAt(p, t, "#fff", 26, "#C5281C"));
  }
  smash.forEach((q) => {
    const d = time - q.t, a = clamp(3.4 - d, 0, 1);
    if (a <= 0) return;
    ov.save();
    ov.globalAlpha = a;
    ov.translate(q.x, q.y);
    ov.lineJoin = "round";
    for (const [w, c2] of [[7, "rgba(42,26,18,.55)"], [3, "#fff"]]) {
      ov.lineWidth = w;
      ov.strokeStyle = c2;
      for (let i = 0; i < 11; i++) {
        const g = i / 11 * 6.283 + Math.sin(i * 9 + q.k) * 0.2, L = 130 + (i * 53 + q.k * 31) % 90;
        ov.beginPath();
        ov.moveTo(Math.cos(g) * 20, Math.sin(g) * 20);
        ov.lineTo(Math.cos(g + 0.09) * L * 0.5, Math.sin(g + 0.09) * L * 0.5);
        ov.lineTo(Math.cos(g - 0.05) * L, Math.sin(g - 0.05) * L);
        if (i % 2) {
          ov.moveTo(Math.cos(g + 0.09) * L * 0.5, Math.sin(g + 0.09) * L * 0.5);
          ov.lineTo(Math.cos(g + 0.5) * L * 0.62, Math.sin(g + 0.5) * L * 0.62);
        }
        ov.stroke();
      }
    }
    if (d < 0.8) {
      const z = 1 + Math.exp(-d * 14) * 1.2;
      ov.scale(z, z);
      ov.rotate(q.k % 2 ? 0.12 : -0.12);
      ov.font = '900 88px "Noto Serif TC",serif';
      ov.textAlign = "center";
      ov.textBaseline = "middle";
      ov.lineWidth = 18;
      ov.strokeStyle = "#2A1A12";
      ov.strokeText("啪！", 0, -150);
      ov.fillStyle = "#FFDC00";
      ov.fillText("啪！", 0, -150);
    }
    ov.restore();
  });
  shots.filter((s) => s.pos && s.p.id[0] !== "f").slice(0, 5).forEach((s) => tagAt(V.add(s.pos, [0, 0.9, 0]), s.p.name, s.p.me ? "#FFDC00" : "#FBF3DF", s.p.me ? 26 : 19, "#2A1A12"));
  elders.forEach((o, i) => i % 2 === 1 && i === elders.length - 1 && tagAt(V.add(track(o.d, LANES[o.lane] * LANE).p, [0, 2.8, 0]), "散步中，借過", "#FBF3DF", 20, "#2A1A12"));
  labels = labels.filter((l) => time - l.t < l.d);
  const cnt = {};
  labels.forEach((l) => {
    const u = (time - l.t) / l.d;
    if (l.p) {
      tagAt([l.p.seat[0], l.p.seat[1] + 2.1 + u * 0.5, l.p.seat[2]], l.txt, l.c, 28);
    } else if (room.phase === "race") {
      const n = cnt[l.r.id] = (cnt[l.r.id] || 0) + 1;
      if (n < 2 && l.show !== false) {
        const p = place(l.r).p;
        tagAt([p[0], 4 + n * 0.62 + u * 0.6, p[2]], l.txt, l.c, 20);
      }
    }
  });
  if (["race"].includes(room.phase)) {
    const X = 1130, Y = 610;
    ov.font = '900 20px "Noto Sans TC",sans-serif';
    ov.fillStyle = "rgba(251,243,223,.92)";
    ov.fillRect(X - 126, Y - 84, 252, 168);
    ov.lineWidth = 4;
    ov.strokeStyle = "#2A1A12";
    ov.strokeRect(X - 126, Y - 84, 252, 168);
    ov.lineWidth = 26;
    ov.strokeStyle = "#C5281C";
    ov.beginPath();
    for (let i = 0; i <= 60; i++) {
      const p = track(i / 60 * PER).p;
      ov.lineTo(X + p[0] * 3.1, Y + p[2] * 3.6);
    }
    ov.stroke();
    const f = track(0).p;
    ov.fillStyle = "#fff";
    ov.fillRect(X + f[0] * 3.1 - 3, Y + f[2] * 3.6 - 14, 6, 28);
    ov.fillStyle = "#2A1A12";
    ov.textAlign = "center";
    ov.textBaseline = "middle";
    ov.fillText(`第 ${Math.min(LAPS[3], 1 + Math.floor(leadList()[0].d / PER))} / ${LAPS[3]} 圈`, X, Y);
    leadList().reverse().forEach((r) => {
      const p = place(r).p, x = X + p[0] * 3.1, y = Y + p[2] * 3.6;
      ov.beginPath();
      ov.arc(x, y, 12, 0, 7);
      ov.fillStyle = coach(r.id).color;
      ov.fill();
      ov.lineWidth = 3;
      ov.strokeStyle = "#fff";
      ov.stroke();
      ov.fillStyle = "#fff";
      ov.font = '900 13px "Noto Sans TC",sans-serif';
      ov.textAlign = "center";
      ov.textBaseline = "middle";
      ov.fillText(coach(r.id).name[0], x, y + 1);
    });
  }
  conf.forEach((b) => {
    b.y += b.v;
    b.x += Math.sin(b.a += 0.08) * 2;
    ov.save();
    ov.translate(b.x, b.y);
    ov.rotate(b.a);
    ov.fillStyle = b.c;
    ov.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2);
    ov.restore();
  });
  conf = conf.filter((b) => b.y < 740);
}
let conf = [];
const party = () => {
  if (!calm.matches) conf = Array.from({ length: 150 }, () => ({ x: Math.random() * 1280, y: -Math.random() * 500, v: 4 + Math.random() * 5, s: 9 + Math.random() * 12, a: Math.random() * 6, c: rnd(["#C5281C", "#0F6B66", "#E5A823", "#FBF3DF", "#294A7A"]) }));
};
const beep = () => {
}, thud = () => snd.play("thud"), fanfare = () => snd.play("win");
const only = (...ids) => ["ttl", "qr", "cards", "lap", "board", "ban", "num", "intro", "res", "win", "big", "brief", "wood", "final", "slt", "las", "fin"].forEach((i) => $(i).hidden = !ids.includes(i));
let sayT = 0;
function say(h, real2) {
  const f = $("feed");
  if (time - sayT < (real2 && list().filter((p2) => p2.id[0] !== "f").length < 8 ? 0.25 : 1)) return;
  sayT = time;
  const p = document.createElement("p");
  p.innerHTML = h;
  f.append(p);
  while (f.children.length > 3) f.firstChild.remove();
  setTimeout(() => p.remove(), 3600);
}
let banT = 0;
function banner(a, b, good) {
  const e = $("ban");
  e.hidden = true;
  void e.offsetWidth;
  e.innerHTML = `${esc(a)}<small>${esc(b || "")}</small>`;
  e.className = "a" + (good ? " g" : "");
  e.hidden = false;
  clearTimeout(banT);
  banT = later(() => e.hidden = true, 2100);
}
function lobbyUI() {
  $("cnt").textContent = list().length;
  {
    const n = list().filter((p) => chance(p) > 0).length;
    $("cnf").textContent = n ? `籤筒裡 ${n} 人` : "";
  }
  $("feed").style.bottom = "112px";
  if (!$("cards").children.length) $("cards").innerHTML = COACH.map((c) => `<button class="b" data-c="${c.id}"><div class="t" style="background:${c.color}">${c.name}</div><span></span></button>`).join("");
  COACH.forEach((c) => {
    const b = $("cards").querySelector(`[data-c=${c.id}]`), n = team(c.id).length;
    b.querySelector("span").innerHTML = `<b>${n}</b> 人押`;
    b.tabIndex = room.phase === "duel" ? 0 : -1;
    b.className = "b";
  });
}
$("board").innerHTML = COACH.map((c) => `<div class="b" id="b-${c.id}"><i style="background:${c.color}"></i>${c.name}<s></s></div>`).join("");
const stat4 = (r) => r.fall > 0 ? "▼ 摔倒" : room.stage === 1 && r.hold > 0 && room.light === "go" ? "▼ 罰站" : r.dodge ? "▼ 閃老人" : r.jump > 0 ? "▼ 跨欄" : r.kiss > 0 ? "▲ 被親到" : r.boost > 0 ? "▲ 加速" : r.slow > 0 ? "▼ 變慢" : "";
function boardUI() {
  const L = leadList();
  L.forEach((r, i) => {
    const e = $("b-" + r.id), s = e.querySelector("s");
    e.style.top = i * 60 + "px";
    e.querySelector("i").textContent = i + 1;
    const t = stat4(r) || (i ? "差 " + (L[0].d - r.d).toFixed(1) + " m" : "領先");
    if (s.textContent !== t) {
      s.textContent = t;
      s.className = t[0] === "▲" ? "up" : t[0] === "▼" ? "dn" : "";
    }
  });
}
const real = () => list().filter((p) => !"fm".includes(p.id[0])), mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
let fpsN = 0, fpsT = 0;
function sample() {
  if (room.phase !== "race" || room.brief > time) return;
  const n = room.stage;
  real().forEach((p) => {
    const L = p.log || (p.log = { 1: [], 3: [], off: 0 });
    if (p.off) L.off++;
    else if (n === 3 || n === 1 && room.light === "go" && time - room.lt > 0.8) L[n].push(p.e);
  });
}
function report() {
  const rs = real();
  if (!rs.length) return;
  const f1 = (x) => x.toFixed(1), part = (a, k) => {
    const t = Math.ceil(a.length / 3);
    return f1(mean(a.slice(0, t)) * k) + "→" + f1(mean(a.slice(t, 2 * t)) * k) + "→" + f1(mean(a.slice(2 * t)) * k);
  }, d = /* @__PURE__ */ new Date();
  const txt = `【${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}】真人 ${rs.length}、電腦 ${list().length - rs.length}｜大螢幕每秒 ${fpsT ? Math.round(fpsN / fpsT) : "?"} 格
名次：` + room.rank.map((r, i) => `${i + 1}${coach(r.id).name}(${team(r.id).length}人,${i ? "-" + f1(room.rank[0].d - r.d) + "m" : "冠軍"})`).join(" ") + "\n" + rs.map((p) => {
    const L = p.log || { 1: [], 3: [], off: 0 }, x = p.dx || [], k = p.kd || {};
    return `・${p.name}/${coach(p.coach).name}/${x[0] || "?"}｜一關 平均${f1(mean(L[1]) * FAIR.tap1)}下/秒(前中後 ${part(L[1], FAIR.tap1)}) 最快${x[1] || "?"} 共${p.st.tap}下 被抓${p.st.miss} 停手${x[3] ? x[3] + "ms" : "?"}｜二關 膠${k.gel || 0} 親${k.kiss || 0} 欄${k.hurdle || 0} 老人${k.elder || 0} 選道具${x[6] ? x[6] + "秒" : "?"} 延遲${x[4] ? x[4] + "ms" : "?"}｜三關 平均${f1(mean(L[3]) * FAIR.tap3)}下/秒(前中後 ${part(L[3], FAIR.tap3)}) 最快${x[2] || "?"} 共${p.st.step}步｜斷線${(L.off * 0.5).toFixed(0)}秒`;
  }).join("\n");
  const old = store.get("rep") || [];
  store.set("rep", [...old, txt].slice(-8));
  repUI();
}
const repUI = () => {
  $("rep").hidden = !(store.get("rep") || []).length;
};
$("rep").onclick = async () => {
  const t = (store.get("rep") || []).join("\n\n"), b = $("rep"), ok = (m) => {
    b.textContent = m;
    setTimeout(() => b.textContent = "複製數據", 2500);
  };
  $("repx").hidden = false;
  $("repx").querySelector("textarea").value = t;
  try {
    await navigator.clipboard.writeText(t);
    ok("已複製！");
  } catch (e) {
    const a = $("repx").querySelector("textarea");
    a.focus();
    a.select();
    try {
      document.execCommand("copy") ? ok("已複製！") : ok("請手動複製");
    } catch (_) {
      ok("請手動複製");
    }
  }
};
$("repc").onclick = () => {
  $("repx").hidden = true;
};
const SAFARI = /iPhone|iPad/.test(navigator.userAgent) && /Version\/[\d.]+.*Safari/.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS|Line\//.test(navigator.userAgent);
if (SAFARI) document.body.classList.add("sf");
const TEL = { dev: /iPhone|iPad/.test(navigator.userAgent) ? "iPhone" + (SAFARI ? "-S" : /CriOS/.test(navigator.userAgent) ? "-C" : "") : /Android/.test(navigator.userAgent) ? "Android" : "電腦", m1: 0, m3: 0, rt: {}, lat: [], pick: [] };
function tel() {
  const r = Object.values(TEL.rt), dx = [TEL.dev, TEL.m1, TEL.m3, r.length ? Math.round(mean(r)) : 0, TEL.lat.length ? Math.max(1, Math.round(mean(TEL.lat))) : 0, TEL.lat.length, TEL.pick.length ? +mean(TEL.pick).toFixed(1) : 0];
  if (PHONE) link.send({ dx });
  else if (room.players[ME]) room.players[ME].dx = dx;
}
let timers = [];
const later = (f, ms) => {
  const t = setTimeout(f, ms);
  timers.push(t);
  return t;
}, every = (f, ms) => {
  const t = setInterval(f, ms);
  timers.push(t);
  return t;
}, clearAll = () => {
  timers.forEach((t) => {
    clearTimeout(t);
    clearInterval(t);
  });
  timers = [];
};
function go(p) {
  room.phase = p;
  room.wt = time;
  if (!PHONE && room.md) applyMod();
  snd.music(p === "race" ? room.stage === 3 ? "sprint" : "race" : p === "count" ? null : "lobby");
  ui();
  link.push();
  save();
  awake();
  if (!PHONE) phone();
}
const CAST = ["mr", "cj", "az", "jh"].map(coach);
function intro() {
  room.prac = room.pd = false;
  only("intro");
  $("feed").innerHTML = "";
  room.who = 0;
  go("intro");
  introShow();
}
function introShow() {
  const c = CAST[room.who];
  room.wt = time;
  const e = $("intro");
  e.hidden = true;
  void e.offsetWidth;
  e.style.setProperty("--c", c.color);
  e.innerHTML = `<p class="nk">${c.nick}</p><h2>${c.name}<small>教練</small></h2><p class="sb">${c.sub}</p><ul>${c.tags.map((t, i) => `<li style="animation-delay:${0.7 + i * 0.45}s">${t}</li>`).join("")}</ul><p class="ct" style="animation-delay:${0.9 + c.tags.length * 0.45}s">應援團 <b>${team(c.id).length}</b> 人</p>`;
  e.hidden = false;
  thud();
  snd.play("cheer", 0.6);
  ui();
}
function introNext() {
  if (room.phase !== "intro") return;
  if (room.who < 3) {
    room.who++;
    introShow();
  } else if (room.pd) {
    room.pd = false;
    count();
  } else practice();
}
function practice() {
  room.prac = true;
  room.pd = false;
  count();
}
function pracEnd() {
  room.done = true;
  clearAll();
  room.rank = leadList().map((r) => ({ ...r }));
  boardUI();
  go("finish");
  room.stage = 0;
  only("lap", "board");
  banner("試玩結束", "這場不算，等一下才是正式比賽", true);
  snd.play("cheer_big", 0.9);
  later(() => {
    clearAll();
    Object.assign(room, { prac: false, pd: true, rank: null, done: false, stage: 0, who: 3 });
    only("intro");
    $("feed").innerHTML = "";
    list().forEach((p) => {
      p.st = fresh();
      p.e = 0;
    });
    const e = $("intro");
    e.hidden = true;
    void e.offsetWidth;
    e.style.setProperty("--c", "#C5281C");
    e.innerHTML = '<p class="nk">試玩結束</p><h2>正式比賽</h2><p class="sb">剛剛的成績不算，全部從零開始</p>';
    e.hidden = false;
    go("intro");
  }, 4200);
}
function count() {
  clearAll();
  room.mt = (room.mt || 0) % 98 + 1;
  list().forEach((p) => {
    p.st = fresh();
    p.stT = p.itT = void 0;
    p.e = 0;
  });
  room.stage = 0;
  room.brief = 0;
  room.rank = null;
  initRace();
  only("num");
  go("count");
  let n = 3;
  const step2 = () => {
    room.n = n;
    snd.play("n" + n, 0.9);
    if (n) {
      $("num").textContent = n;
      phone();
      link.push();
      n--;
      later(step2, 1e3);
    } else {
      only("lap", "board");
      start();
    }
  };
  room.n = 3;
  step2();
}
const STG = [null, ["一二三木頭人", "綠框狂點 ▲ 跑，教官回頭就停手", "手機整個畫面都能點，看大螢幕就好<br>教官轉身時狂點，回頭時不准動！", "亂動被抓，教練要罰站"], ["福利社道具戰", "幫自己人 ▲ 變快，整對手 ▼ 變慢", "手機會發道具，選一個丟出去<br>能量膠、Solo 親一下 ▲　跨欄、老人 ▼", "看大螢幕，你的名字會跟著道具飛"], ["最後衝刺", "左右輪流狂點，越快 ▲ 教練越快", "兩隻拇指左右輪流狂點<br>點越快，教練衝越快！", "不用看手機，點就對了"]];
function stage(n) {
  room.stage = n;
  room.st = time;
  room.brief = time + 3.6;
  $("lapN").textContent = room.prac ? `試玩 ${n}/3` : `第 ${n} 關`;
  $("lapT").textContent = STG[n][0];
  $("lapP").textContent = STG[n][1];
  $("ban").hidden = true;
  $("brief").hidden = true;
  void $("brief").offsetWidth;
  $("brief").innerHTML = `<h2>${room.prac ? "試玩" : `第 ${n} 關`}　${STG[n][0]}</h2><p>${STG[n][2]}</p><small>${STG[n][3]}</small>`;
  $("brief").hidden = false;
  snd.play("stage", 0.9);
  snd.play("cheer", 0.5);
  snd.music(n === 3 ? "sprint" : "race");
  room.light = "go";
  room.ls++;
  room.lt = time + 3.6;
  room.ld = 4;
  room.word = 0;
  list().forEach((p) => {
    if (!p.fake) p.e = 0;
  });
  later(() => {
    $("brief").hidden = true;
    snd.play("whistle", 0.7);
    link.push();
  }, 3600);
  link.push();
  phone();
}
function start() {
  go("race");
  room.done = false;
  $("feed").style.bottom = "20px";
  cut = { n: 0, t: time, k: "wood", hold: 9 };
  stage(1);
  const sk = {}, wave = {};
  COACH.forEach((c) => wave[c.id] = [Math.random() * 6, 0.25 + Math.random() * 0.35]);
  list().forEach((p) => {
    if (!p.fake) return;
    sk[p.id] = 0.35 + Math.random() * 0.5;
  });
  every(() => list().forEach((p) => {
    if (!p.fake) return;
    const w = wave[p.coach];
    net.energy(p.id, clamp(sk[p.id] + 0.28 * Math.sin(time * w[1] * 2 + w[0]) + (Math.random() - 0.5) * 0.2, 0.05, 1));
    if (room.stage === 1 && room.light === "go") p.st.tap += Math.round(sk[p.id] * 3);
    if (room.stage === 3) p.st.step += Math.round(1 + sk[p.id] * 2.2);
    if (room.stage === 2 && room.brief < time && Math.random() < 0.045) {
      if (Math.random() < 0.45) net.item(p.id, Math.random() < 0.5 ? "gel" : "kiss", p.coach);
      else {
        const L = leadList().filter((r) => r.id !== p.coach);
        net.item(p.id, Math.random() < 0.5 ? "hurdle" : "elder", (Math.random() < 0.5 ? L[0] : rnd(L)).id);
      }
    }
  }), 400);
  every(boardUI, 150);
  every(sample, 500);
  fpsN = fpsT = 0;
  real().forEach((p) => {
    p.log = null;
    p.kd = {};
  });
}
function finish() {
  if (room.prac) return pracEnd();
  room.done = true;
  clearAll();
  room.rank = leadList().map((r) => ({ ...r }));
  report();
  boardUI();
  go("finish");
  room.stage = 0;
  slowmo = 1.6;
  only("lap", "board");
  banner(`${coach(room.rank[0].id).name}教練 衝線！`, "應援賽冠軍", true);
  snd.music(null);
  fanfare();
  snd.play("cheer_big", 0.9);
  party();
  later(() => {
    slowmo = 0;
  }, 2600);
  later(duel, 4200);
}
const mvp = () => {
  const best = (f) => list().sort((a, b) => f(b) - f(a))[0];
  return [["木頭王", (p) => p.st.tap - p.st.miss * 150, (p) => `點 ${p.st.tap} 下，${p.st.miss ? `被抓 ${p.st.miss} 次` : "一次都沒被抓"}`], ["道具王", (p) => p.st.item, (p) => `丟了 ${p.st.item} 個道具`], ["狂點王", (p) => p.st.step, (p) => `衝刺 ${p.st.step} 步，每秒 ${(p.st.step / STAGE_SEC).toFixed(1)} 下`]].map(([n, f, u]) => {
    const p = best(f);
    return p ? `<div><i>${n}</i><b>${esc(p.name)}</b><span>${u(p)}</span></div>` : "";
  }).join("");
};
function duel() {
  room.winner = null;
  room.prize = null;
  room.gone = [];
  $("feed").innerHTML = "";
  only("final");
  go("duel");
  finalUI();
}
function finalUI() {
  const n = list().length, fs = n > 46 ? 17 : n > 34 ? 19 : 22, w = room.winner && coach(room.winner), o = room.rank ? room.rank.map((x) => coach(x.id)) : COACH;
  $("final").innerHTML = `<div class="b fp"><h2>應援賽冠軍：${o[0].name}</h2><div class="mv">${mvp()}</div><div class="fr">${o.map((c, i) => {
    const t = team(c.id);
    return `<div style="--c:${c.color}"><span class="fh"><b>${c.name}</b><i>第 ${i + 1} 名・${t.length} 人押</i></span><span class="fn" style="font-size:${fs}px">${t.map((p) => `<u>${esc(p.name)}</u>`).join("") || "<em>沒有人押</em>"}</span></div>`;
  }).join("")}</div><div class="fw"><h3>真人對決，誰是冠軍？</h3><div>${COACH.map((c) => `<button data-w="${c.id}" style="background:${c.color}">${c.name}</button>`).join("")}</div></div></div>` + (w ? `<div class="ask"><div><h3>確定<b style="color:${w.color}">${w.name}教練</b>是冠軍？</h3><p>${team(w.id).some(okS) ? `按確認後，他會登上冠軍台，再從押他的 ${team(w.id).filter(okS).length} 人裡面抽獎` : "沒有學員押他，按確認後全部學員一起抽"}</p><div><button data-y="1">確認</button><button data-y="0">選錯了</button></div></div></div>` : "");
}
$("final").onclick = (e) => {
  const y = e.target.closest("[data-y]"), b = e.target.closest("[data-w]");
  if (room.phase !== "duel") return;
  if (y) {
    if (y.dataset.y === "1") crown();
    else {
      room.winner = null;
      finalUI();
      ui();
    }
  } else if (b && !room.winner) pick(b.dataset.w);
};
function pick(i) {
  if (room.phase !== "duel") return;
  room.winner = i;
  finalUI();
  ui();
  thud();
}
function crown() {
  if (room.phase !== "duel" || !room.winner) return;
  only();
  go("crown");
  room.ck = 0;
}
const CROWN = [[0.5, () => snd.play("throw", 1, 0.8)], ...KICK.flatMap((k, i) => [[k, () => {
  room.shake = time;
  snd.play("boing", 0.8, 0.85 + i * 0.1);
  snd.play("thud", 0.8);
}], [k + FLY, () => {
  room.shake = time;
  snd.play("splat", 1, 0.9 + i * 0.08);
  snd.play("crash", 0.7, 1.1);
}], [k + FLY + STICK, () => snd.play("squeak", 0.55, 0.85 + i * 0.13)]]), [4.75, () => {
  banner(`${coach(room.winner).name}教練是冠軍！`, "閒雜人等全部清場", true);
  fanfare();
  snd.play("cheer_big", 1);
  party();
}], [8, () => win()]].sort((a, b) => a[0] - b[0]);
function crownTick() {
  while (room.phase === "crown" && CROWN[room.ck] && time - room.wt >= CROWN[room.ck][0]) CROWN[room.ck++][1]();
}
const okS = (p) => SHOES_WHO.includes(p.g || "f") && !room.gone.includes(p.id) && !(ONE_EACH && hasWon(p) && room.won[p.id] !== "shoes"), left = () => {
  const h = team(room.winner).filter(okS);
  return h.length ? h : list().filter(okS);
};
function win() {
  room.prize = null;
  only("win");
  wheelUI();
  go("win");
}
let wheel = { ps: [], a: 0 };
function wheelUI() {
  const ps = wheel.ps = left(), n = ps.length, t = team(room.winner).length;
  wheel.a = 0;
  $("win").innerHTML = `<h2>${coach(room.winner).name}教練獲勝！</h2><p>${!n ? "現場沒有學員可以抽跑鞋" : team(room.winner).some(okS) ? `押中的 ${n} 人，抽 adidas 跑鞋` : "沒有學員押中，全部學員一起抽 adidas 跑鞋"}</p><div class="wh"><canvas id="whl" width="1160" height="1160"></canvas><i></i><b id="hub"></b></div>`;
  const x = $("whl").getContext("2d"), R0 = 566, sg = Math.PI * 2 / n, P = ["#C5281C", "#F4E7CB", "#0F6B66", "#E5A823", "#294A7A"];
  x.translate(580, 580);
  ps.forEach((p, i) => {
    let k = i % 5;
    if (i === n - 1 && n > 1 && k === 0) k = 2;
    const a = -Math.PI / 2 + i * sg;
    x.beginPath();
    x.moveTo(0, 0);
    x.arc(0, 0, R0, a, a + sg);
    x.closePath();
    x.fillStyle = P[k];
    x.fill();
    x.lineWidth = n > 1 ? 6 : 0.1;
    x.strokeStyle = "#2A1A12";
    x.stroke();
    x.save();
    x.rotate(a + sg / 2);
    let fs = Math.min(84, Math.max(26, sg * 400 * 0.8));
    x.font = `900 ${fs}px "Noto Sans TC","PingFang TC",sans-serif`;
    const w = x.measureText(p.name).width;
    if (w > 360) {
      fs *= 360 / w;
      x.font = `900 ${fs}px "Noto Sans TC","PingFang TC",sans-serif`;
    }
    x.fillStyle = k === 1 || k === 3 ? "#2A1A12" : "#fff";
    x.textAlign = "right";
    x.textBaseline = "middle";
    x.fillText(p.name, R0 - 34, 2);
    x.restore();
  });
  x.beginPath();
  x.arc(0, 0, R0, 0, 7);
  x.lineWidth = 16;
  x.strokeStyle = "#2A1A12";
  x.stroke();
  $("hub").textContent = n + " 人";
}
function draw() {
  const ps = left();
  if (!ps.length) return lastStart();
  only("win");
  wheelUI();
  go("draw");
  const i = Math.floor(Math.random() * ps.length), w = ps[i], sg = 360 / ps.length, end = 360 * (calm.matches ? 1 : 8) - (i + 0.18 + Math.random() * 0.64) * sg, D = calm.matches ? 800 : 9e3, t0 = performance.now();
  let last = 0;
  const step2 = () => {
    const u = Math.min(1, (performance.now() - t0) / D), a = wheel.a = end * (1 - Math.pow(1 - u, 3.4));
    $("whl").style.transform = `rotate(${a}deg)`;
    const k = Math.floor(a / sg);
    if (k !== last) {
      last = k;
      snd.play("roll", 0.7, 0.8 + u * 0.6, 0.045);
    }
    const top = ps[Math.floor((360 - a % 360) % 360 / sg) % ps.length];
    $("hub").textContent = top.name;
    if (u < 1) return later(step2, 16);
    snd.play("thud", 0.9);
    later(() => prizeUI(w), 1300);
  };
  step2();
}
function prizeUI(w) {
  room.prize = w.id;
  award(w, "shoes");
  $("big").innerHTML = `<span>恭喜抽中 adidas 跑鞋</span><b>${esc(w.name)}</b><span>${realTag(w)}押 ${coach(w.coach).name}教練</span>`;
  only("big");
  go("done");
  fanfare();
  party();
}
function reset() {
  const me = room.players[ME];
  clearAll();
  slowmo = 0;
  conf = [];
  labels = [];
  shots = [];
  elders = [];
  hurdles = [];
  link.out = [];
  Object.assign(room, { round: rid(), light: "go", brief: 0, od: void 0, players: {}, winner: null, prize: null, gone: [], rank: null, stage: 0, done: false, won: {}, out: {}, sl: null, la: null, lkm: false, thx: false, ev: [], prac: false, pd: false });
  if (me) form.name = me.name;
  form.sent = false;
  only("ttl", "qr", "cards");
  $("feed").innerHTML = "";
  store.set("game", null);
  room.rf = {};
  go("lobby");
  lobbyUI();
  crowd();
}
const NAMES_EN = "Alex,Mia,Tom,Joyce,Ben,Amy,Ryan,Lily,Max,Tina,Leo,Wendy,Sam,Sandy,Jack,Lulu,Eric,Cindy,Noah,Grace,Kai,Emma,Luke,Kevin,Zoe,Peggy,Omar,Vicky,Finn,Nina,Hugo,Ivy,Dan,Ruby,Theo,Anna,Jay,Bella,Ken,Rosa,Paul,Chloe,Marc".split(",");
const botName = (i) => (LG === "en" ? NAMES_EN : NAMES)[i % 43 % (LG === "en" ? NAMES_EN.length : NAMES.length)];
document.querySelectorAll(".lgb").forEach((b) => b.onclick = () => {
  const l = LG === "en" ? "zh" : "en";
  store.set(PHONE ? "lang" : "hlang", l);
  setLang(l);
  if (!PHONE) {
    list().forEach((p) => {
      if (p.fake) {
        p.name = botName(+p.id.slice(1));
        nameTag(p);
      }
    });
    link.push();
  }
});
new MutationObserver(() => {
  if (PHONE) wonBar();
  $("lgp").hidden = !PHONE || !!(room.players[ME] && !$("ph").querySelector(".pick"));
}).observe($("ph"), { childList: true });
function crowd() {
  let i = 0;
  const one = () => {
    if (room.phase !== "lobby" || i >= FAKE) return;
    const id = "f" + i;
    if (room.players[id]) {
      i++;
      return one();
    }
    net.join(id, botName(i), rnd(COACH).id);
    Object.assign(room.players[id], { fake: true, g: Math.random() < 0.7 ? "s" : rnd(["f", "v"]), fl: { b: Math.random() < 0.6, t: Math.random() < 0.45 } });
    i++;
    later(one, i < 8 ? 700 : 260 + Math.random() * 420);
  };
  later(one, 700);
}
const HOST = { slot: ["開始集氣", slotGo, ""], last: ["開始淘汰", lastGo, "每一輪會自動往下走。"], gar: ["頒完獎，謝謝大家", thanks, "畫面會停在得獎的人。不在場可以重抽。"], lobby: ["開始拉霸，抽衣服", slotStart, "大家掃 QR code 進場。人到齊再按開始。"], intro: ["下一位", introNext, "念完再按，不會自動跳。"], count: ["倒數中", null, ""], race: ["比賽進行中", null, "拿手機玩，抬頭看大螢幕就好。" + (VIEW === "both" ? "沒有手機時用右邊那支，鍵盤 F、J 代替點擊。" : "")], finish: ["衝線", null, ""], duel: ["等教練比完", crown, "四位教練比完後，在大螢幕點冠軍的名字，再按確認。放著不動也沒關係。"], crown: ["登上冠軍台", null, ""], win: ["轉動大轉盤", draw, "只從押中的人裡面抽。"], draw: ["抽獎中", null, ""], done: ["最後一獎：抽手錶", lastStart, "抽到的人不在場，可以重抽。"] };
const ALT = () => {
  var _a2, _b2;
  return { lobby: ["跳過拉霸，直接應援賽", intro], intro: room.who !== 3 ? null : room.pd ? ["再試玩一次", practice] : ["跳過試玩，直接正式比賽", count], slot: ((_a2 = room.sl) == null ? void 0 : _a2.m) === "ready" ? ["回到進場", () => {
    only("ttl", "qr", "cards");
    go("lobby");
    lobbyUI();
  }] : ((_b2 = room.sl) == null ? void 0 : _b2.m) === "pump" ? ["直接拉下去", slotForce] : null }[room.phase] || null;
};
function ui() {
  const [t, f, p] = HOST[room.phase], al = ALT(), sm = room.phase === "slot" ? room.sl.m : room.phase === "last" ? room.la.m : "";
  $("alt").hidden = !al;
  if (al) $("alt").textContent = al[0];
  $("lk").hidden = room.phase !== "lobby";
  $("lk").textContent = room.lkm ? "兌換：已截止" : "兌換：開放中";
  $("next").textContent = room.phase === "intro" ? room.who < 3 ? `下一位：${CAST[room.who + 1].name}` : room.pd ? "開始正式比賽" : "先試玩一次" : room.phase === "duel" && room.winner ? `確認：${coach(room.winner).name}是冠軍` : room.phase === "gar" && room.thx ? "今晚結束" : sm === "show" ? "接著：教練介紹" : sm && sm !== "ready" ? room.phase === "slot" ? sm === "pump" ? "集氣中" : "拉霸中" : "淘汰中" : room.phase === "lobby" && shirtN() >= 3 ? "衣服抽完了，接著教練介紹" : t;
  $("next").disabled = !f || sm && sm !== "ready" && sm !== "show" || room.phase === "last" && !room.la.n || room.phase === "gar" && room.thx || room.phase === "duel" && !room.winner;
  $("tip").textContent = room.phase === "gar" && room.thx ? "" : p + (f ? "（空白鍵也可以）" : "");
  $("redo").textContent = room.phase === "win" ? "選錯教練，重選" : "不在場，重抽";
  $("redo").hidden = !(room.phase === "win" || room.phase === "gar" && !room.thx || room.phase === "done" && left().some((q) => q.id !== room.prize));
}
$("alt").onclick = () => {
  var _a2;
  return (_a2 = ALT()) == null ? void 0 : _a2[1]();
};
$("lk").onclick = () => {
  room.lkm = !room.lkm;
  ui();
  link.push();
  save();
};
$("slt").onclick = (e) => {
  const b = e.target.closest("[data-r]");
  if (b) slotRedraw(+b.dataset.r);
};
$("next").onclick = () => {
  const f = room.phase === "slot" && room.sl.m === "show" ? intro : HOST[room.phase][1];
  if (f && !$("next").disabled) f();
};
$("redo").onclick = () => {
  if (room.phase === "gar") return lastRedraw();
  if (room.phase === "win") return duel();
  room.gone.push(room.prize);
  delete room.won[room.prize];
  draw();
};
$("reset").onclick = () => twice($("reset"), reset, "名單會清空，再按一次");
$("snd").onclick = () => {
  snd.set(!snd.on);
  $("snd").textContent = "音效：" + (snd.on ? "開" : "關");
  $("snd").setAttribute("aria-pressed", snd.on);
};
function full(on) {
  var _a2, _b2, _c2;
  $("wrap").classList.toggle("full", on);
  if (on) {
    (_a2 = document.activeElement) == null ? void 0 : _a2.blur();
    (_c2 = (_b2 = document.documentElement).requestFullscreen) == null ? void 0 : _c2.call(_b2).catch(() => {
    });
  } else if (document.fullscreenElement) document.exitFullscreen().catch(() => {
  });
}
$("fk").onclick = () => {
  FAKE = FAKE ? 0 : 43;
  $("fk").textContent = "電腦觀眾：" + (FAKE ? "開" : "關");
  $("fk").setAttribute("aria-pressed", !!FAKE);
  if (room.phase === "lobby") {
    clearAll();
    if (FAKE) crowd();
    else {
      list().forEach((p) => {
        if (p.fake) delete room.players[p.id];
      });
      lobbyUI();
    }
  }
};
$("fs").onclick = () => full(true);
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) $("wrap").classList.remove("full");
});
addEventListener("keydown", (e) => {
  var _a2, _b2;
  if ((_b2 = (_a2 = e.target).closest) == null ? void 0 : _b2.call(_a2, "input")) return;
  if (e.key === "Escape") full(false);
  if (e.code === "Space" && !e.target.closest("button")) {
    e.preventDefault();
    if (!e.repeat) $("next").click();
  }
  if (/^[1-4]$/.test(e.key)) pick(COACH[e.key - 1].id);
  const k = e.key.toLowerCase();
  if (!e.repeat && (k === "f" || k === "j") && step) step(k === "f" ? 0 : 1);
});
const form = { name: "", coach: null, g: null, gi: -1, rn: "", by: -1, ok: false, ts: 0, sent: false };
let step = null, live = null, outcome = () => {
};
const setWn = (p, k) => {
  p.wn = k;
  const o = store.get("me");
  if (o) {
    o.wn = k;
    store.set("me", o);
  }
};
if (PHONE) {
  LIVE.onMe = () => {
    var _a2;
    const p = room.players[ME], m = LIVE.me;
    if (p && form.re && m && coach(m.c)) {
      p.coach = form.coach = m.c;
      p.name = m.n;
      form.re = false;
      link.send({ n: m.raw || m.n, c: m.c });
      store.set("me", { n: m.raw || m.n, c: m.c, ...idOf(), gn: (_a2 = guest(form.gi)) == null ? void 0 : _a2.n, u: LIVE.uid, j: room.round });
      phone();
    } else if (room.phase === "lobby" && form.sent && p) phone();
  };
  LIVE.onWon = (k) => {
    const p = room.players[ME];
    if (!p) return;
    const v = { shirt: "s", watch: "w", shoes: "o" }[k] || null;
    if ((p.wn || null) !== v && (v || p.wn)) setWn(p, v);
    wonBar();
  };
}
const mine = (c) => `<div class="mine" style="background:${c.color}"><div>我押的教練<b>${c.name}</b></div>${fig(c.id)}</div>`;
const gauge = (c) => `<div class="spd"><p id="gT">你讓${c.name}：普通</p><div class="gz"><i>▼ 變慢</i><i>普通</i><i>▲ 變快</i><u id="gU" style="left:50%"></u></div></div>`;
function setGauge(c, e) {
  if (!$("gU")) return;
  $("gU").style.left = clamp(e * 100, 3, 97) + "%";
  const z = e < 0.3 ? 0 : e < 0.55 ? 1 : 2;
  $("gT").innerHTML = `你讓${c.name}：<span class="${["dn", "", "up"][z]}">${["▼ 變慢", "普通", "▲ 變快"][z]}</span>`;
}
const feet = (tip) => `<div class="feet sp">${[0, 1].map((i) => `<div role="button" class="ft" data-f="${i}" aria-label="${i ? "右" : "左"}腳">${HP}<span class="c">${i ? "右" : "左"}</span><em></em><small>${tip}</small></div>`).join("")}</div>`;
let hapt = null;
const buzz = (n) => {
  try {
    if (navigator.vibrate) {
      navigator.vibrate(n);
      return;
    }
    if (!hapt) {
      hapt = document.createElement("label");
      hapt.className = "hapt";
      hapt.setAttribute("aria-hidden", "true");
      hapt.innerHTML = '<input type="checkbox" switch tabindex="-1">';
      document.body.append(hapt);
    }
    hapt.click();
  } catch (e) {
  }
};
const HP = '<input type="checkbox" switch class="hp" tabindex="-1" aria-hidden="true">';
const kick = (b, cls = "pn") => {
  b.classList.remove(cls);
  void b.offsetWidth;
  b.classList.add(cls);
};
function pop(b, t, big) {
  const e = document.createElement("u");
  e.className = "pop" + (big ? " big" : "");
  e.textContent = t;
  e.style.left = 30 + Math.random() * 40 + "%";
  b.append(e);
  setTimeout(() => e.remove(), 600);
  if (b.querySelectorAll(".pop").length > 7) b.querySelector(".pop").remove();
}
function press(b, f) {
  b.onpointerdown = (e) => {
    e.preventDefault();
    b.classList.add("dnn");
    f();
  };
  b.onpointerup = b.onpointerleave = b.onpointercancel = () => b.classList.remove("dnn");
  b.onclick = (e) => {
    if (e.detail === 0) f();
  };
  b.oncontextmenu = (e) => e.preventDefault();
}
const flash = (i, t, c) => {
  const e = $("ph").querySelector(`[data-f="${i}"] em`);
  if (!e) return;
  e.textContent = t;
  e.style.color = c;
  clearTimeout(e._t);
  e._t = setTimeout(() => e.textContent = "", 480);
};
const showBet = () => {
  if (PHONE) setTimeout(() => {
    const b = $("bet"), v = window.visualViewport;
    if (b && b.getBoundingClientRect().bottom > (v ? v.height : innerHeight) - 90) b.scrollIntoView({ block: "center", behavior: "smooth" });
  }, 380);
};
const syncSt = (p) => {
  if (PHONE) link.send({ st: [p.st.tap, p.st.step, TAG()] });
};
let taps = [], pkey = "";
function phone() {
  var _a2, _b2, _c2;
  if (VIEW === "screen") return;
  const ph = $("ph"), p = room.players[ME], f = room.phase, c = p && coach(p.coach);
  if (PHONE) {
    const fm = !p || f === "lobby";
    if (ph.classList.contains("fm") && !fm || p && $("bet")) scrollTo(0, 0);
    ph.classList.toggle("fm", fm);
  }
  step = null;
  live = null;
  outcome = () => {
  };
  if ((f === "lobby" || ["slot", "intro"].includes(f) && !p) && !form.sent) {
    form.re = false;
    Object.assign(TEL, { m1: 0, m3: 0, rt: {}, lat: [], pick: [] });
    if (!form.ok) return whoForm(ph);
    const sel = coach(form.coach);
    ph.innerHTML = `<div class="me1"><span>${esc(whoText())}</span><button id="rew">換人</button></div><label for="nm">取個綽號（會掛在小人身上）<input id="nm" maxlength="10" autocomplete="off" enterkeyhint="done" placeholder="想叫什麼都可以"></label><h3>你押哪一位教練？</h3><div class="pick ${sel ? "has" : ""}">${COACH.map((k) => `<button data-c="${k.id}" style="--c:${k.color}" class="${form.coach === k.id ? "on" : ""}" aria-pressed="${form.coach === k.id}">${fig(k.id)}<span style="background:${k.color}">${k.name}</span></button>`).join("")}</div><button class="go" id="bet"></button>`;
    $("nm").value = form.name;
    const ok = () => {
      const b = $("bet"), s = coach(form.coach), n = cutName(form.name), w = WHO[form.g];
      b.disabled = !s || !n || !w;
      b.className = "go" + (s && n && w ? " rdy" : "");
      if (s) b.style.setProperty("--c", s.color);
      b.textContent = !n ? "先取個綽號" : !s ? "點一位教練" : `押 ${s.name}，進場！`;
    };
    ok();
    $("nm").oninput = (e) => {
      form.name = e.target.value;
      ok();
    };
    $("rew").onclick = () => {
      form.ok = false;
      snd.play("select", 0.7);
      phone();
    };
    ph.querySelector(".pick").onclick = (e) => {
      var _a3, _b3;
      const b = e.target.closest("[data-c]");
      if (!b) return;
      form.coach = b.dataset.c;
      const g = ph.querySelector(".pick");
      g.classList.add("has");
      g.querySelectorAll("[data-c]").forEach((x) => {
        x.classList.toggle("on", x === b);
        x.setAttribute("aria-pressed", x === b);
      });
      snd.play("select", 0.9, 1 + COACH.findIndex((k) => k.id === form.coach) * 0.07);
      buzz(35);
      (_b3 = (_a3 = document.activeElement) == null ? void 0 : _a3.blur) == null ? void 0 : _b3.call(_a3);
      ok();
      showBet();
    };
    $("bet").onclick = () => {
      form.sent = true;
      snd.play("join", 1);
      buzz([40, 40, 80]);
      net.join(ME, cutName(form.name), form.coach);
      phone();
    };
    return;
  }
  if (!p) return latePage(ph);
  if (["slot", "last", "gar", "end"].includes(f) && showPhone(ph, p)) return;
  if (f === "lobby") {
    ph.innerHTML = mine(c) + `<div class="mid"><h3>${LIVE.tag ? esc(LIVE.tag) + "，你進場了！" : "正在進場…"}</h3><p style="font-weight:700">${esc(whoText())}<br>看台上掛著你綽號的小人就是你。</p>${myBox(p)}<p>可以先鎖螢幕，資格不會不見。<br>遊戲開始再打開這頁，或重新掃 QR code。</p></div><button class="go" id="chg" style="background:var(--pale)">改綽號或教練</button>`;
    $("chg").onclick = () => {
      form.sent = false;
      snd.play("select", 0.7);
      phone();
    };
    return;
  }
  if (f === "count" || f === "intro") {
    ph.innerHTML = mine(c) + `<div class="mid"><h3>${f === "intro" ? room.pd ? "接下來是正式比賽" : "看大螢幕，教練出場" : room.prac ? "試玩一次，不算成績" : "手指準備"}</h3><div class="huge" style="font-size:120px">${f === "count" ? room.n || "" : ""}</div><p style="font-weight:700">第一關：一二三木頭人<br>整個畫面都能點，看大螢幕就好。</p></div>`;
    return;
  }
  if (f === "race" && room.stage === 1) {
    ph.innerHTML = mine(c) + '<div role="button" class="all" id="all">' + HP + '<b id="aB"></b><span id="aT"></span><small id="aS"></small></div>';
    const b = $("all");
    let bad = -1, e = 0, seen = "";
    const br = () => PHONE ? performance.now() < p.b1 : room.brief > time;
    if (p.bs !== 1) {
      p.bs = 1;
      p.b1 = performance.now() + 3400;
      taps = [];
    }
    step = () => {
      const n = performance.now();
      if (br()) return;
      if (room.light === "stop") {
        if (n - lightAt < 2500) {
          TEL.rt[room.ls] = n - lightAt;
          tel();
        }
        if (n - lightAt > GRACE * 1e3 && bad !== room.ls && p.bad !== room.ls) {
          bad = p.bad = room.ls;
          net.caught(ME);
          p.st.miss += PHONE ? 1 : 0;
          snd.play("caught", 0.9);
          buzz([120, 60, 120]);
        }
        return;
      }
      if (taps.length && n - taps[taps.length - 1] < 45) return;
      taps.push(n);
      {
        const v = taps.filter((t) => n - t < 1e3).length;
        if (v > TEL.m1) {
          TEL.m1 = v;
          tel();
        }
      }
      p.st.tap++;
      snd.play(taps.length % 2 ? "hitl" : "hitr", 0.55, 0.95 + Math.min(0.35, taps.length * 0.03));
      buzz(18);
      kick(b);
      pop(b, "▲");
      syncSt(p);
    };
    press(b, step);
    live = () => {
      const n = performance.now();
      taps = taps.filter((t) => n - t < 1e3);
      const st = br() ? "w" : room.light === "stop" ? p.bad === room.ls ? "x" : "s" : "g", E = st === "g" ? clamp(taps.length / FAIR.tap1, 0, 1) : 0;
      if (Math.abs(E - e) > 0.04 || !E && e) {
        e = E;
        net.energy(ME, E);
      }
      const k = st + (st === "g" ? E > 0.5 ? 2 : E > 0.2 ? 1 : 0 : "");
      if (k === seen) return;
      if (st === "s" && seen[0] === "g") buzz(220);
      seen = k;
      b.className = "all " + { g: "go2", s: "stop2", x: "bad", w: "" }[st];
      const T2 = { w: ["準備", "抬頭看大螢幕", "教官轉身就狂點，回頭就停手"], g: ["跑！", ["快點這裡！", "▲ 有在動，再快一點", `▲ ${c.name} 變快了！`][+k[1] || 0], "整個畫面都能點"], s: ["停！", "手放開，不准動", "教官正在看你"], x: ["被抓了", "▼ " + c.name + " 要罰站", "下一輪再加油"] }[st];
      $("aB").textContent = T2[0];
      $("aT").textContent = T2[1];
      $("aS").textContent = T2[2];
    };
    live();
    return;
  }
  if (f === "race" && room.stage === 2) {
    const riv = COACH.filter((k) => k.id !== c.id), rnd2 = () => [rnd(["gel", "kiss"]), rnd(["hurdle", "elder"])];
    let hand = rnd2(), sel = null, wait = 0, aim = null, aimK = "gel", sentAt = 0, gotAt = performance.now() + 3400;
    net.energy(ME, 0.5);
    ph.innerHTML = mine(c) + '<h3 id="hd"></h3><div class="its" id="its"></div><div class="tg" id="tg"></div><div class="out" id="out">丟完抬頭看大螢幕</div>';
    const fire = (k, t) => {
      aim = t;
      aimK = k;
      sentAt = performance.now();
      TEL.pick.push((sentAt - gotAt) / 1e3);
      net.item(ME, k, t);
      p.st.item += PHONE ? 1 : 0;
      snd.play("throw", 0.9);
      buzz(30);
      outcome("", `${ITEM[k].name} 飛向 ${coach(t).name}…<br>看大螢幕！`);
      sel = null;
      hand = null;
      wait = performance.now() + 6500;
      pics();
    };
    const pics = () => {
      if (!$("its")) return;
      $("hd").textContent = !hand ? "補貨中…" : sel ? "要整誰？" : "選一個道具";
      $("its").innerHTML = hand ? hand.map((k) => {
        const i = ITEM[k];
        return `<button data-k="${k}" class="${sel === k ? "on" : ""}">${ICON[k]}${i.name}<small class="${i.good ? "up" : "dn"}">${i.good ? `▲ ${c.name} 變快` : "▼ 對手變慢"}</small></button>`;
      }).join("") : "";
      $("its").classList.toggle("bigc", !!hand && !sel);
      $("tg").hidden = !!hand && !sel;
      $("tg").innerHTML = !hand ? '<div class="mid"><div class="huge">抬頭看！</div><p style="font-weight:700">你的道具正在飛</p></div>' : !sel ? '<p style="margin:auto;font-weight:700;font-size:18px">綠色幫自己人，藍色整對手</p>' : riv.map((k) => `<button data-t="${k.id}" style="background:${k.color}">${fig(k.id)}<span><b>${ITEM[sel].act} ${k.name}${sel === "hurdle" ? " 前面" : ""}</b><span>▼ ${ITEM[sel].fx}</span></span></button>`).join("");
    };
    pics();
    $("its").onclick = (e) => {
      const b = e.target.closest("[data-k]");
      if (!b || !hand) return;
      const k = b.dataset.k;
      snd.play("select", 0.8, ITEM[k].good ? 1.15 : 0.85);
      if (ITEM[k].good) fire(k, c.id);
      else {
        sel = k;
        pics();
      }
    };
    $("tg").onclick = (e) => {
      const b = e.target.closest("[data-t]");
      if (b && sel) fire(sel, b.dataset.t);
    };
    live = () => {
      if (!hand && performance.now() > wait) {
        hand = rnd2();
        gotAt = performance.now();
        snd.play("select", 0.4, 1.4);
        pics();
      }
    };
    outcome = (cl, h) => {
      if (cl && sentAt) {
        TEL.lat.push(Math.max(1, performance.now() - sentAt - 850));
        sentAt = 0;
        tel();
      }
      const o = $("out");
      if (o) {
        o.className = "out " + (cl === "g" || cl === "d" ? cl : "");
        o.innerHTML = cl ? "下一個道具準備中…" : String(h).split("<br>").map(esc).join("<br>");
        if (cl && !hand && aim && $("tg")) {
          const g = cl === "g";
          $("hd").textContent = g ? "送到了！" : "打中了！";
          $("tg").innerHTML = `<div class="hitc ${g ? "g" : "d"}">${fig(aim)}<b>${g ? "▲" : "▼"} ${coach(aim).name}${g ? "變快了" : "變慢了"}</b><span>你的${ITEM[aimK].name}${g ? "送到了" : "命中"}</span></div>`;
        }
        if (cl) {
          buzz(cl === "g" ? [30, 40, 70] : [90, 40, 90]);
          snd.play(cl === "g" ? "boost" : "hurdle", 0.7);
        }
      }
    };
    return;
  }
  if (f === "race") {
    ph.innerHTML = mine(c) + gauge(c) + '<h3 id="hd">左右輪流狂點！</h3>' + feet("輪流點");
    let last = -1, ts = [], e0 = -1;
    step = (i) => {
      const n = performance.now();
      if (i === last) {
        flash(i, "換另一腳", "#2A1A12");
        return;
      }
      last = i;
      if (ts.length && n - ts[ts.length - 1] < 35) return;
      ts.push(n);
      {
        const v = ts.filter((t) => n - t < 1e3).length;
        if (v > TEL.m3) {
          TEL.m3 = v;
          tel();
        }
      }
      p.st.step++;
      const fb = $("ph").querySelector(`[data-f="${i}"]`), ten = p.st.step % 10 === 0, sp = Math.min(1, ts.length / FAIR.tap3);
      snd.play(i ? "hitr" : "hitl", 0.75, 1 + sp * 0.4);
      if (fb) {
        kick(fb);
        pop(fb, ten ? p.st.step + " 步！" : "+1", ten);
      }
      if (ten) {
        snd.play("boost", 0.3, 1.1 + sp * 0.5);
        kick($("ph"), "jolt");
        buzz([40, 20, 55]);
      } else buzz(22);
      syncSt(p);
    };
    ph.querySelectorAll(".ft").forEach((b) => press(b, () => step && step(+b.dataset.f)));
    live = () => {
      const n = performance.now();
      ts = ts.filter((t) => n - t < 1e3);
      const e = clamp(ts.length / FAIR.tap3, 0, 1);
      if (Math.abs(e - e0) > 0.04) {
        e0 = e;
        net.energy(ME, e);
        setGauge(c, e);
      }
      const h = `${p.st.step} 步！${e > 0.55 ? c.name + " 正在加速" : "再快一點"}`;
      if ($("hd").textContent !== h) $("hd").textContent = h;
    };
    return;
  }
  const rk = room.rank && room.rank.findIndex((r) => r.id === c.id) + 1, inP = room.winner && (p.coach === room.winner || (PHONE ? room.all : !team(room.winner).length)), pn = PHONE ? room.pn : (_a2 = room.players[room.prize]) == null ? void 0 : _a2.name;
  const txt = f === "finish" && room.prac ? '<h3>試玩結束</h3><div class="huge">會玩了！</div><p>這場不算，等一下才是正式比賽。</p>' : f === "finish" ? `<h3>${c.name} 跑第 ${rk} 名</h3><div class="huge">${rk === 1 ? "贏了！" : "好拚！"}</div><p>第一關被抓 ${p.st.miss} 次，用了 ${p.st.item} 個道具，<br>最後衝刺 ${p.st.step} 步。</p>` : f === "duel" ? `<h3>${c.name} 應援賽第 ${rk || "-"} 名</h3><div class="huge">真人對決</div><p>放下手機，大聲幫他加油！<br>可以先鎖螢幕，抽獎時再打開就好。</p>` : f === "crown" ? `<h3>冠軍是 ${((_b2 = coach(room.winner)) == null ? void 0 : _b2.name) || ""}教練！</h3><div class="huge">${room.winner === c.id ? "押中了！" : "抬頭看！"}</div>` : "fv".includes(myG()) && ["win", "draw"].includes(f) ? "<h3>看大螢幕抽獎</h3><p>跑鞋是學員才能抽，幫你朋友加油！</p>" : noDraw() && ["win", "draw"].includes(f) ? `<h3>看大螢幕抽獎</h3><p>${playOnly()}</p>` : p.wn === "s" && ["win", "draw"].includes(f) ? "<h3>你已經抽中衣服了</h3><p>這一獎幫朋友加油！</p>" : room.prize === ME && f === "done" ? '<h3>就是你！</h3><div class="huge">中獎</div><p>快上台領 adidas 跑鞋。</p>' : f === "done" ? `<h3>這次是 ${esc(pn || "")}</h3><p>謝謝你的應援！</p>` : inP ? "<h3>你在抽獎名單裡！</h3><p>看大螢幕。</p>" : `<h3>這次沒押中</h3><p>獲勝的是 ${((_c2 = coach(room.winner)) == null ? void 0 : _c2.name) || ""}教練。</p>`;
  ph.innerHTML = mine(c) + `<div class="mid">${txt}</div>`;
}
let prev = performance.now(), idleN = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const raw = Math.min(0.1, (now - prev) / 1e3);
  prev = now;
  if (PHONE) {
    if (live) live();
    return;
  }
  const dt = raw * (slowmo ? 0.3 : 1);
  time += dt;
  if (room.phase === "race") {
    fpsN++;
    fpsT += raw;
  }
  if (room.phase === "race" || room.phase === "finish") {
    let left2 = dt;
    while (left2 > 0) {
      const h = Math.min(0.034, left2);
      sim(h);
      left2 -= h;
    }
    if (room.phase === "race") {
      const L = leadList()[0];
      if (L.d >= TOTAL) finish();
      else if (room.stage < 3 && L.d >= LAPS[room.stage] * PER) stage(room.stage + 1);
    }
  }
  lightUI();
  if (room.phase === "crown") crownTick();
  if (room.phase === "slot") slotTick(dt);
  if (room.phase === "last") lastTick();
  if (live) live();
  camera(dt);
  if (room.phase !== "duel" || time - room.wt < 60 || ++idleN % 2 === 0) render(dt);
}
function size() {
  const w = $("fit").clientWidth, h = $("fit").clientHeight, k = Math.min(2, devicePixelRatio || 1, 1920 / Math.max(1, w));
  $("stage").style.transform = `scale(${w / 1280})`;
  for (const i of ["gl", "ov"]) {
    const c = $(i), W = Math.max(2, Math.round(w * k)), H = Math.max(2, Math.round(h * k));
    if (c.width !== W || c.height !== H) {
      c.width = W;
      c.height = H;
    }
  }
}
if (!PHONE) {
  const sizeRO = new ResizeObserver(size);
  sizeRO.observe($("fit"));
  size();
}
(_c = (_b = (_a = window.claude) == null ? void 0 : _a.hot) == null ? void 0 : _b.snapshot) == null ? void 0 : _c.call(_b, () => ({ name: form.name, coach: form.coach }));
const rosterPush = () => {
  var _a2;
  if (!PHONE && !link.dead) (_a2 = LIVE.roster) == null ? void 0 : _a2.call(LIVE, Object.fromEntries(list().filter((p) => "rm".includes(p.id[0])).map((p) => {
    var _a3, _b2;
    return [p.id[0] !== "r" ? p.id : p.id.slice(1), { n: p.name, c: p.coach, g: p.g || "f", gi: (_a3 = p.gi) != null ? _a3 : -1, rn: p.rn || "", by: (_b2 = p.by) != null ? _b2 : -1, ...(room.won || {})[p.id] ? { w: room.won[p.id] } : {}, ...p.hd ? { hd: 1 } : {}, ...p.raw ? { raw: p.raw } : {} }];
  })));
};
if (!PHONE) {
  LIVE.onMod = (m) => {
    room.md = m || {};
    applyMod();
    rosterPush();
  };
  LIVE.onTaken = () => {
    link.dead = true;
    clearAll();
    snd.music(null);
    $("tkn").hidden = false;
  };
  $("tkb").onclick = () => location.reload();
}
repUI();
LIVE.onGuests = () => {
  if (PHONE) {
    if (!form.sent && !form.ok && ["lobby", "slot", "intro"].includes(room.phase) && link.host) phone();
  } else {
    list().forEach((p) => p.fake || whoOf(p));
    applyMod();
    rosterPush();
    if (room.phase === "lobby") lobbyUI();
    if (["last", "gar"].includes(room.phase)) lastUI();
    if (room.phase === "slot") slotUI();
  }
};
if (!PHONE) LIVE.onFlags = (f) => {
  room.fl = f || {};
  list().forEach((p) => p.fake || whoOf(p));
  if (room.phase === "lobby") lobbyUI();
  if (room.phase === "slot" && room.sl.m === "ready") slotUI();
  rosterPush();
};
setInterval(() => {
  if (!PHONE && ["lobby", "slot"].includes(room.phase)) save();
}, 2e3);
setInterval(rosterPush, 1e3);
setLang(PHONE ? store.get("lang") || (/^zh/i.test(navigator.language || "zh") ? "zh" : "en") : store.get("hlang") || "zh");
function boot(d) {
  if (d == null ? void 0 : d.name) form.name = cutName(d.name);
  if (d && coach(d.coach)) form.coach = d.coach;
  if (PHONE) {
    waiting("連線中…");
    requestAnimationFrame(frame);
    link.start();
    return;
  }
  initRace();
  only("ttl", "qr", "cards");
  if (!restore()) {
    go("lobby");
    lobbyUI();
    crowd();
  }
  requestAnimationFrame(frame);
  link.start();
}
if ((_e = (_d = window.claude) == null ? void 0 : _d.hot) == null ? void 0 : _e.ready) window.claude.hot.ready(boot);
else boot((_g = (_f = window.claude) == null ? void 0 : _f.hot) == null ? void 0 : _g.data);
window.NID_OK = 1;
