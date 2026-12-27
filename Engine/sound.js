/* 소리. 효과음은 파일 없이 만들어 내고, 배경음악은 Source/Sound/Bgm 의 파일을 쓴다.
   음악 파일이 없으면 조용히 넘어간다. */
(function () {
  "use strict";
  let ctx = null, fxOn = true, bgmOn = true, track = null, key = null;
  const missing = new Set();

  function audio() {
    if (!ctx) { const Ctx = window.AudioContext || window.webkitAudioContext; if (Ctx) ctx = new Ctx(); }
    if (ctx && ctx.state !== "running") ctx.resume().catch(() => {});
    return ctx;
  }
  /* 음 하나: 높이(Hz), 시작(초), 길이(초), 크기, 파형, 끝 높이 */
  function tone(freq, at, length, gain, type, to) {
    const osc = ctx.createOscillator(), amp = ctx.createGain(), t = ctx.currentTime + at;
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t + length);
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t); osc.stop(t + length + 0.02);
  }
  function hiss(at, length, gain, cutoff) {
    const size = Math.ceil(ctx.sampleRate * length), buffer = ctx.createBuffer(1, size, ctx.sampleRate), data = buffer.getChannelData(0);
    for (let i = 0; i < size; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / size) ** 2;
    const src = ctx.createBufferSource(), low = ctx.createBiquadFilter(), amp = ctx.createGain();
    src.buffer = buffer; low.type = "lowpass"; low.frequency.value = cutoff; amp.gain.value = gain;
    src.connect(low).connect(amp).connect(ctx.destination);
    src.start(ctx.currentTime + at);
  }
  const bank = {
    type: () => tone(620 + Math.random() * 60, 0, 0.03, 0.018, "triangle"),
    tap: () => tone(880, 0, 0.05, 0.05, "triangle", 660),
    open: () => { hiss(0, 0.12, 0.12, 3200); tone(520, 0.02, 0.08, 0.04, "triangle", 780); },
    close: () => { hiss(0, 0.09, 0.1, 2200); tone(700, 0, 0.07, 0.03, "triangle", 460); },
    gain: () => [784, 988, 1319].forEach((f, i) => tone(f, i * 0.09, 0.3, 0.07, "triangle")),
    idea: () => [988, 1480].forEach((f, i) => tone(f, i * 0.07, 0.4, 0.07, "sine")),
    wrong: () => { tone(196, 0, 0.35, 0.16, "sawtooth", 92); hiss(0, 0.2, 0.2, 700); },
    objection: () => { hiss(0, 0.45, 0.5, 1500); tone(150, 0, 0.4, 0.35, "sine", 48); tone(440, 0, 0.2, 0.1, "square", 220); },
    hit: () => { hiss(0, 0.25, 0.4, 900); tone(120, 0, 0.3, 0.3, "sine", 45); },
    door: () => { tone(210, 0, 0.35, 0.05, "sawtooth", 160); hiss(0.3, 0.12, 0.25, 600); },
    banner: () => { hiss(0, 0.3, 0.14, 4000); [392, 587, 784].forEach((f, i) => tone(f, 0.05 + i * 0.05, 0.5, 0.06, "triangle")); },
    cuckoo: () => { tone(784, 0, 0.18, 0.1, "sine"); tone(622, 0.24, 0.3, 0.1, "sine"); },
    tick: () => tone(1800, 0, 0.02, 0.05, "square")
  };
  const alias = { doorOpen: "door", impact: "hit", shock: "hit", realization: "idea" };

  function play(name) {
    if (!fxOn) return;
    const make = bank[alias[name] || name];
    try { if (make && audio() && ctx.state === "running") make(); } catch (error) { /* 소리는 없어도 된다 */ }
  }
  /* 아이폰은 audio.volume 을 무시하므로 Web Audio 의 음량 조절을 거친다. */
  function route(el) {
    if (el.amp || !ctx || !location.protocol.startsWith("http")) return;
    el.amp = ctx.createGain(); el.amp.gain.value = 0; el.volume = 1;
    ctx.createMediaElementSource(el).connect(el.amp).connect(ctx.destination);
  }
  function volume(el, value) {
    if (el.amp) el.amp.gain.value = value; else el.volume = value;
    el.level = value;
  }
  function fade(el, to, ms, done) {
    const from = el.level, began = performance.now();
    clearInterval(el.fader);
    el.fader = setInterval(() => {
      const p = Math.min(1, (performance.now() - began) / ms);
      volume(el, from + (to - from) * p);
      if (p === 1) { clearInterval(el.fader); if (done) done(); }
    }, 40);
  }
  /* 같은 곡이면 그대로 이어지고, null 이면 멈춘다. */
  function music(next) {
    if (next === key) return;
    key = next;
    const old = track;
    track = null;
    if (old) fade(old, 0, 350, () => old.pause());
    const info = next && (window.SCENARIO_BGM_TRACKS || {})[next];
    if (!info || missing.has(next)) return;
    const el = new Audio(info.src);
    el.loop = true;
    route(el); volume(el, 0); el.full = info.volume;
    el.addEventListener("error", () => missing.add(next));
    track = el;
    if (bgmOn) el.play().then(() => track === el ? fade(el, el.full, info.fadeIn || 500) : el.pause()).catch(() => {});
  }
  function wake() {
    audio();
    if (track) route(track);
    if (track && track.paused && bgmOn) track.play().then(() => { if (track) fade(track, track.full, 400); }).catch(() => {});
  }
  document.addEventListener("visibilitychange", () => {
    if (!track) return;
    if (document.hidden) track.pause(); else wake();
  });
  window.SOUND = {
    play, music, wake,
    get key() { return key; },
    set(kind, on) {
      if (kind === "fx") fxOn = on;
      else { bgmOn = on; if (track) { if (on) wake(); else track.pause(); } }
    }
  };
})();
