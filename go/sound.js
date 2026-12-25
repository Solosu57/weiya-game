"use strict";
const BGM = { lobby: { f: "bgm_lobby", v: 0.42, loop: [2.449, 19.592] }, race: { f: "bgm_race", v: 0.42, loop: [1.905, 30.476] }, sprint: { f: "bgm_sprint", v: 0.46, loop: [1.622, 25.946] } };
const SFX = ["select", "join", "n3", "n2", "n1", "n0", "stage", "whistle", "stop", "caught", "throw", "boost", "kiss", "hurdle", "crash", "thud", "tap", "hitl", "hitr", "splat", "squeak", "boing", "cheer", "cheer_big", "win", "roll", "oops"];
const snd = (() => {
  let ac = null, on = true, cur = null, want = null, bus, mus;
  const buf = {}, last = {};
  const get = (f) => buf[f] || (buf[f] = fetch(`audio/${f}.mp3`).then((r) => {
    if (!r.ok) throw 0;
    return r.arrayBuffer();
  }).then((b) => new Promise((y, n) => ac.decodeAudioData(b, y, n))).catch(() => null));
  function unlock() {
    if (!ac) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return;
      ac = new A();
      const c = ac.createDynamicsCompressor();
      c.threshold.value = -10;
      c.connect(ac.destination);
      bus = ac.createGain();
      bus.connect(c);
      mus = ac.createGain();
      mus.connect(c);
      SFX.forEach(get);
    }
    if (ac.state !== "running") ac.resume().catch(() => {
    });
    if (want && !cur) music(want);
  }
  function play(n, v = 1, rate = 1, gap = 0) {
    if (!on || !ac) return;
    const t = ac.currentTime;
    if (gap && last[n] && t - last[n] < gap) return;
    last[n] = t;
    get(n).then((b) => {
      if (!b) return;
      const s = ac.createBufferSource(), g = ac.createGain();
      s.buffer = b;
      s.playbackRate.value = rate;
      g.gain.value = v;
      s.connect(g).connect(bus);
      s.start();
    });
  }
  function music(k) {
    want = k;
    if (!ac) return;
    if (cur && cur.k === k) return;
    if (cur) {
      const o = cur;
      o.g.gain.setTargetAtTime(0, ac.currentTime, 0.25);
      setTimeout(() => {
        try {
          o.s.stop();
        } catch (e) {
        }
      }, 1200);
      cur = null;
    }
    if (!k) return;
    const m = BGM[k], me = cur = { k, s: null, g: ac.createGain() };
    get(m.f).then((b) => {
      if (!b || cur !== me) return;
      const s = me.s = ac.createBufferSource();
      s.buffer = b;
      s.loop = true;
      if (m.loop) {
        s.loopStart = m.loop[0];
        s.loopEnd = m.loop[0] + m.loop[1];
      }
      me.g.gain.value = on ? m.v : 0;
      s.connect(me.g).connect(mus);
      s.start(0, m.loop ? m.loop[0] : 0);
    });
  }
  const duck = (v, s) => {
    if (cur && ac && on) {
      const g = cur.g.gain, m = BGM[cur.k].v;
      g.setTargetAtTime(m * v, ac.currentTime, 0.04);
      g.setTargetAtTime(m, ac.currentTime + s, 0.12);
    }
  };
  const set = (x) => {
    on = x;
    if (cur) cur.g.gain.value = on ? BGM[cur.k].v : 0;
  };
  for (const e of ["pointerdown", "keydown", "touchend"]) addEventListener(e, unlock, { capture: true, passive: true });
  document.addEventListener("visibilitychange", () => {
    if (ac && !document.hidden) ac.resume().catch(() => {
    });
  });
  return { play, music, duck, set, get on() {
    return on;
  } };
})();
