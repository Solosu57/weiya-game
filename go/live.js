"use strict";
const LIVE = { flags: {}, tag: "", guests: [], cfg: { apiKey: "AIzaSyCnWyE0NgbdTtQBwu973D9lSGr3G7cBl38", authDomain: "nid-weiya.firebaseapp.com", databaseURL: "https://nid-weiya-default-rtdb.asia-southeast1.firebasedatabase.app", projectId: "nid-weiya", appId: "1:651860075816:web:5e002f848c2d9aa47c1c1d" }, code: "" };
(() => {
  let k = "";
  try {
    k = localStorage.getItem("nid_host") || "";
  } catch (e) {
  }
  const m = location.hash.match(/^#host-([a-z0-9]{8,20})$/);
  if (m) {
    k = m[1];
    try {
      localStorage.setItem("nid_host", k);
    } catch (e) {
    }
    history.replaceState(null, "", location.pathname + "#screen");
  }
  LIVE.code = location.hash === "#screen" ? k : "";
})();
const liveSleep = (ms) => new Promise((r) => setTimeout(r, ms)), liveLimit = (p, ms) => Promise.race([p, liveSleep(ms).then(() => {
  throw Error("timeout");
})]);
function liveScript(src) {
  return new Promise((y, n) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = y;
    s.onerror = () => {
      s.remove();
      n(Error("load"));
    };
    document.head.append(s);
  });
}
const liveNm = (s) => String(s || "").normalize("NFKC").toLowerCase().replace(/[\s\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "");
LIVE.key = (d, u) => +d.gi >= 0 ? "g" + +d.gi : liveNm(d.rn) ? "n" + (+d.by >= 0 ? +d.by : "x") + "_" + [...liveNm(d.rn)].map((c) => c.codePointAt(0).toString(36)).join("_") : u;
LIVE.unkey = (k) => k[0] === "n" ? k.replace(/^n\w+?_/, "").split("_").map((c) => {
  try {
    return String.fromCodePoint(parseInt(c, 36));
  } catch (e) {
    return "";
  }
}).join("") : k;
const liveVar = { "眞": "真", "鍾": "鐘", "晧": "皓", "皞": "皓", "佩": "珮", "恒": "恆", "勛": "勳", "薰": "勳", "祁": "祈", "昱": "煜", "淸": "清", "鈺": "玉", "群": "羣" }, liveBi = (s) => liveNm(s).replace(/[.#$\[\]\/]/g, "").replace(/./gu, (c) => liveVar[c] || c);
LIVE.index = (L) => {
  const x = {};
  L.forEach((p, i) => {
    const n = liveBi(p.n);
    for (let k = 0; k < n.length - 1; k++) (x[n.slice(k, k + 2)] = x[n.slice(k, k + 2)] || {})["i" + i] = { n: p.n, g: p.g };
  });
  return x;
};
LIVE.find = async (q) => {
  const s = liveBi(q);
  if (s.length < 2) return null;
  const v = (await liveLimit(firebase.database().ref("wy/x/" + s.slice(0, 2)).get(), 8e3)).val() || {};
  const L = Object.entries(v).map(([k, p]) => [+k.slice(1), p]).filter(([, p]) => liveBi(p.n).includes(s));
  L.forEach(([i, p]) => {
    LIVE.guests[i] = { k: 0, ...LIVE.guests[i], ...p };
  });
  return L;
};
let liveOff = 0;
LIVE.now = () => Math.round(Date.now() + liveOff);
function liveWake(db) {
  let t = 0, at = 0;
  const hid = () => {
    at = Date.now();
    clearTimeout(t);
    t = setTimeout(() => db.goOffline(), 4e4);
  }, vis = () => {
    clearTimeout(t);
    if (at && Date.now() - at > 6e3) db.goOffline();
    at = 0;
    db.goOnline();
  };
  document.addEventListener("visibilitychange", () => document.hidden ? hid() : vis());
  addEventListener("pageshow", (e) => {
    if (e.persisted) vis();
  });
  addEventListener("online", () => {
    db.goOffline();
    db.goOnline();
  });
}
const liveSS = { get(k) {
  try {
    return sessionStorage.getItem(k);
  } catch (e) {
    return null;
  }
}, set(k, v) {
  try {
    v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v);
  } catch (e) {
  }
} };
let liveTry = +liveSS.get("nid_try") || 0, liveWhy = liveSS.get("nid_why") || "", liveFixing = false;
if (liveTry >= 2) try {
  Object.defineProperty(window, "indexedDB", { value: void 0, configurable: true });
} catch (e) {
}
const liveNote = (t) => {
  let e = document.getElementById("lvn");
  if (!t) {
    e == null ? void 0 : e.remove();
    return;
  }
  if (!e) {
    e = document.createElement("div");
    e.id = "lvn";
    e.setAttribute("role", "alert");
    e.style.cssText = "position:fixed;left:12px;right:12px;top:12px;z-index:99;background:#C5281C;color:#fff;font:900 18px/1.45 sans-serif;padding:14px;text-align:center";
    document.body.append(e);
  }
  e.textContent = t;
};
async function liveFix(why) {
  if (liveFixing) return;
  liveFixing = true;
  console.warn("寫不進去", why);
  if (liveTry >= 3) {
    liveNote("這支手機的瀏覽器連不進去。請換 Chrome 打開同一個 QR code，或請工作人員幫忙。");
    return;
  }
  liveSS.set("nid_try", liveTry + 1);
  liveSS.set("nid_why", why);
  liveNote("重新連線中，不用動，等 3 秒…");
  try {
    if (why !== "auth") await liveLimit(firebase.auth().signOut(), 1500);
  } catch (e) {
  }
  location.reload();
}
async function liveRoom() {
  var _a;
  if (!((_a = window.firebase) == null ? void 0 : _a.app)) {
    const idb = await Promise.race([new Promise((y) => {
      try {
        const r = indexedDB.open("nid_probe");
        r.onsuccess = () => {
          r.result.close();
          y(true);
        };
        r.onerror = r.onblocked = () => y(false);
      } catch (e) {
        y(false);
      }
    }), liveSleep(2500).then(() => false)]);
    if (!idb) try {
      Object.defineProperty(window, "indexedDB", { value: void 0, configurable: true });
    } catch (e) {
    }
  }
  const S = ["https://www.gstatic.com/firebasejs/10.12.2/firebase-", "https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-"], get = async (n, ok) => {
    let er;
    for (const b of S) {
      if (ok()) return;
      try {
        await liveLimit(liveScript(b + n + "-compat.js"), 9e3);
        if (ok()) return;
      } catch (e) {
        er = e;
      }
    }
    if (!ok()) throw er || Error("load");
  };
  await get("app", () => {
    var _a2;
    return (_a2 = window.firebase) == null ? void 0 : _a2.app;
  });
  await get("auth", () => firebase.auth);
  await get("database", () => firebase.database);
  if (!firebase.apps.length) firebase.initializeApp(LIVE.cfg);
  const user = firebase.auth().currentUser || await liveLimit(new Promise((y, n) => {
    const off = firebase.auth().onAuthStateChanged((u) => {
      if (u) {
        off();
        y(u);
      } else firebase.auth().signInAnonymously().catch(n);
    });
  }), 12e3);
  if (liveTry >= 3) try {
    firebase.database.INTERNAL.forceLongPolling();
  } catch (e) {
  }
  const uid = user.uid, db = firebase.database(), host = !!LIVE.code, clean = (o) => JSON.parse(JSON.stringify(o));
  LIVE.uid = uid;
  db.ref(".info/serverTimeOffset").on("value", (s) => {
    liveOff = +s.val() || 0;
  });
  let err = () => {
  }, online = null;
  if (host) {
    await liveLimit(db.ref("hosts/" + uid).set(LIVE.code), 12e3);
    let hv = null, lastO = {};
    const known = /* @__PURE__ */ new Set();
    const mid = Math.random().toString(36).slice(2, 12), hl = db.ref("wy/hl");
    await liveLimit(hl.set(mid), 12e3);
    let dead = false;
    const mine = (v) => {
      var _a2;
      if (dead || !v || v === mid) return !dead;
      dead = true;
      db.goOffline();
      (_a2 = LIVE.onTaken) == null ? void 0 : _a2.call(LIVE);
      return false;
    };
    hl.on("value", (s) => mine(s.val()), () => {
    });
    const cloud = await liveLimit(db.ref("wy/s").get(), 12e3).then((s) => s.val(), () => null);
    LIVE.cloud = cloud ? JSON.parse(cloud) : null;
    let ct = 0, cs = null;
    LIVE.save = (o) => {
      cs = JSON.stringify(o);
      if (!ct) ct = setTimeout(() => {
        ct = 0;
        if (!dead && online) db.ref("wy/s").set(cs).catch(() => {
        });
      }, 1500);
    };
    LIVE.clearMod = () => db.ref("wy/m").set(null).catch(() => {
    });
    LIVE.load = (L, S2) => Promise.all([db.ref("wy/g").set(L), db.ref("wy/gs").set(S2), db.ref("wy/x").set(LIVE.index(L)), db.ref("wy/gh").set({ m: 1, l: Object.fromEntries(L.map((p, i) => ["i" + i, p]).filter(([, p]) => p.k > 0).map(([i, p]) => [i, { n: p.n, k: p.k }])) })]);
    db.ref(".info/connected").on("value", (s) => {
      const on = !!s.val();
      if (online && !on) err();
      if (on && !online) hl.get().then((s2) => {
        if (!mine(s2.val())) return;
        online = true;
        if (hv) db.ref("wy/h").set(hv).catch(() => {
        });
      }).catch(() => {
        online = true;
      });
      else online = on;
    });
    db.ref("wy/b").on("value", (s) => {
      var _a2;
      return (_a2 = LIVE.onFlags) == null ? void 0 : _a2.call(LIVE, s.val());
    }, () => {
    });
    db.ref("wy/m").on("value", (s) => {
      var _a2;
      return (_a2 = LIVE.onMod) == null ? void 0 : _a2.call(LIVE, s.val());
    }, () => {
    });
    db.ref("wy/g").on("value", (s) => {
      var _a2;
      LIVE.guests = Object.values(s.val() || {});
      (_a2 = LIVE.onGuests) == null ? void 0 : _a2.call(LIVE);
    }, () => {
    });
    let rj = "";
    LIVE.roster = (o) => {
      const k = JSON.stringify(o);
      if (k === rj || dead || !online) return;
      rj = k;
      db.ref("wy/r").set(o).catch(() => {
        rj = "";
      });
    };
    return {
      uid,
      async presence(o) {
        if (dead) return;
        const { out, ...h } = clean(o), by = {};
        (out || []).forEach((x) => (by[x[1].slice(1)] = by[x[1].slice(1)] || []).push(x));
        for (const u in by) {
          const v = by[u].slice(-3), k2 = JSON.stringify(v);
          if (lastO[u] !== k2 && known.has(u)) {
            lastO[u] = k2;
            db.ref("wy/o/" + u).set(v).catch(() => {
            });
          }
        }
        const k = JSON.stringify(h);
        if (k !== JSON.stringify(hv)) {
          hv = h;
          if (online && !dead) return db.ref("wy/h").set(h);
        }
      },
      onPeers(f, e) {
        err = e || err;
        let was = {}, t = 0, snap = {};
        db.ref("wy/p").on("value", (s) => {
          snap = s.val() || {};
          if (!t) t = setTimeout(() => {
            t = 0;
            const now = {}, left = [];
            for (const u in snap) {
              known.add(u);
              if (snap[u].on) now[u] = { peer: u, sameTab: false, presence: { ...snap[u], r: "p" } };
            }
            for (const u in was) if (!now[u]) left.push(was[u]);
            was = now;
            f({ peers: Object.values(now), left, joined: [], updated: [] });
          }, 40);
        }, () => err());
      }
    };
  }
  liveWake(db);
  const me = db.ref("wy/p/" + uid);
  let all = {}, pend = {}, tm = 0;
  const flush = () => {
    clearTimeout(tm);
    tm = 0;
    const p = pend;
    pend = {};
    if (!Object.keys(p).length) return;
    const job = me.update(p);
    job.catch((e) => {
      if (/permission/i.test(((e == null ? void 0 : e.code) || "") + ((e == null ? void 0 : e.message) || ""))) liveFix("perm");
    });
    if (p.n && p.c) (async () => {
      for (let i = 0; i < 2; i++) {
        const n0 = Date.now();
        while (!online && Date.now() - n0 < 15e3) await liveSleep(300);
        if (!online) return;
        try {
          await liveLimit(i ? me.update({ ...all, on: true }) : job, 5e3);
          liveTry = 0;
          liveSS.set("nid_try", null);
          return;
        } catch (e) {
          if (!/timeout/.test((e == null ? void 0 : e.message) || "")) return;
        }
      }
      if (online) liveFix("slow");
    })();
    return job;
  };
  firebase.auth().onAuthStateChanged((u) => {
    if ((u == null ? void 0 : u.uid) !== uid) liveFix("auth");
  });
  db.ref("wy/p/" + uid + "/on").on("value", (s) => {
    if (s.val() === false && online && !document.hidden && !liveFixing) me.update({ ...all, on: true }).catch(() => {
    });
  }, () => {
  });
  db.ref(".info/connected").on("value", async (s) => {
    var _a2, _b;
    online = !!s.val();
    if (!online) {
      (_a2 = LIVE.onNet) == null ? void 0 : _a2.call(LIVE, false);
      return;
    }
    try {
      await me.onDisconnect().update({ on: false });
      await me.update({ ...all, on: true });
      (_b = LIVE.onNet) == null ? void 0 : _b.call(LIVE, true);
    } catch (e) {
      if (/permission/i.test(((e == null ? void 0 : e.code) || "") + ((e == null ? void 0 : e.message) || ""))) liveFix("perm");
    }
  });
  let wk = "";
  LIVE.watch = (d) => {
    const k = LIVE.key(d, uid);
    if (k === wk) return;
    wk = k;
    LIVE.flags = {};
    db.ref("wy/b/" + k).on("value", (s) => {
      var _a2;
      if (wk === k) {
        LIVE.flags = s.val() || {};
        (_a2 = LIVE.onMe) == null ? void 0 : _a2.call(LIVE);
      }
    }, () => {
    });
  };
  db.ref("wy/r/" + uid).on("value", (s) => {
    var _a2, _b, _c, _d, _e, _f;
    const g0 = (_a2 = LIVE.me) == null ? void 0 : _a2.g;
    LIVE.me = s.val();
    (_c = LIVE.onWon) == null ? void 0 : _c.call(LIVE, ((_b = LIVE.me) == null ? void 0 : _b.w) || null);
    if (g0 && LIVE.me && g0 !== LIVE.me.g) (_d = LIVE.onMe) == null ? void 0 : _d.call(LIVE);
    const t = ((_e = s.val()) == null ? void 0 : _e.n) || "";
    if (t !== LIVE.tag) {
      LIVE.tag = t;
      (_f = LIVE.onMe) == null ? void 0 : _f.call(LIVE);
    }
  }, () => {
  });
  db.ref("wy/gh").on("value", (s) => {
    var _a2;
    const v = s.val();
    LIVE.gl = !!(v == null ? void 0 : v.m);
    for (const k in (v == null ? void 0 : v.l) || {}) {
      const i = +k.slice(1);
      LIVE.guests[i] = { g: "s", ...LIVE.guests[i], ...v.l[k] };
    }
    (_a2 = LIVE.onGuests) == null ? void 0 : _a2.call(LIVE);
  }, () => {
    var _a2;
    LIVE.gl = false;
    (_a2 = LIVE.onGuests) == null ? void 0 : _a2.call(LIVE);
  });
  return {
    uid,
    async presence(o) {
      const { r, u, ...p } = clean(o);
      if (p.dx && liveWhy) {
        p.dx = Array.from({ length: 8 }, (_, i) => {
          var _a2;
          return (_a2 = p.dx[i]) != null ? _a2 : 0;
        });
        p.dx[7] = liveWhy;
      }
      Object.assign(all, p);
      Object.assign(pend, p);
      if (Object.keys(p).some((k) => k !== "e")) return flush();
      if (!tm) tm = setTimeout(() => {
        var _a2;
        return (_a2 = flush()) == null ? void 0 : _a2.catch(() => {
        });
      }, 110);
    },
    onPeers(f, e) {
      err = e || err;
      let h = null, o = [];
      const go = () => f({ peers: [{ peer: uid, sameTab: true, presence: { r: "p" } }, ...h ? [{ peer: "host", sameTab: false, presence: { ...h, r: "h", out: o } }] : []], left: [], joined: [], updated: [] });
      db.ref("wy/h").on("value", (s) => {
        h = s.val();
        go();
      }, () => err());
      db.ref("wy/o/" + uid).on("value", (s) => {
        o = Object.values(s.val() || {});
        go();
      }, () => {
      });
    }
  };
}
