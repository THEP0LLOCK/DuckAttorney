/* =====================================================================
   챕터2 엔진. 챕터1은 index.html 안의 엔진을 쓰고, 여기와 코드를 나누지 않는다.

   대본(Scenario/chapter2)은 장면(node)의 목록이다. 엔진은 지금 장면 하나를 그리고
   플레이어의 입력을 받아 다음 장면으로 옮긴다. 화면은 세 곳뿐이다.
     #scene 배경과 인물   #talk 대사   #acts 조작(선택지, 추궁, 제시, 도면 …)
   검사 도구는 window.GAME 을 통해 같은 함수를 부른다.
===================================================================== */
(function () {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const CAST = window.SCENARIO_CHARACTERS, PLACES = window.SCENARIO_BACKGROUNDS, PROOF = window.SCENARIO_EVIDENCE;
  const PLANS = window.SCENARIO_DIAGRAMS || {}, LAST_WORDS = window.SCENARIO_EPILOGUE_LINES || [];
  const CHAPTER = window.GAME_CHAPTERS[2], SAVE = CHAPTER.saveKey, SLOTS = 3, LIVES = 5;
  const story = new Map(window.SCENARIO_STORY.map((n) => [String(n.id), n]));
  const first = window.SCENARIO_STORY[0].id, badEnd = window.SCENARIO_STORY.find((n) => n.gameOver).id;
  (window.SCENARIO_GUILTY || []).forEach((n, i, all) => story.set(`sys-guilty-${i + 1}`, {
    ...n, id: `sys-guilty-${i + 1}`, type: "dialogue", grayscale: true, bgm: null, nextStep: all[i + 1] ? `sys-guilty-${i + 2}` : badEnd
  }));

  const state = {
    id: first, evidence: [], lives: LIVES, bgm: null, log: [], met: [], looked: [],
    typing: false, locked: false, step: 0, reply: null, picks: [], spot: null, proof: null,
    presenting: false, held: false, auto: false, skip: false, cover: "home", sheet: null
  };

  /* ── 저장 ─────────────────────────────────────────────
     SAVE       지금 장면. 장면이 바뀔 때마다 저장한다.
     SAVE_cp    되돌아갈 지점. autosave 가 적힌 장면에서만 바뀐다.
     SAVE_s1~3  직접 저장한 칸.                                    */
  const store = {
    get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } }
  };
  const config = { speed: 2, bgm: true, fx: true, ...store.get(`${SAVE}_set`) };
  const seen = new Set(store.get(`${SAVE}_seen`) || []);
  const snapshot = () => ({ currentId: state.id, evidenceIds: state.evidence, lives: state.lives, bgm: state.bgm, met: state.met, looked: state.looked, at: Date.now() });
  const snapshotOf = (data) => ({ ...data, at: Date.now() });
  const usable = (data) => !!data && story.has(String(data.currentId));
  function keep(n) {
    if (n.gameOver || String(n.id).startsWith("sys-") || !state.lives) return;
    store.set(SAVE, snapshot());
    if (n.autosave || n.dayBreak) store.set(`${SAVE}_cp`, snapshot());
  }
  function restore(data, fromSlot) {
    if (!usable(data)) { note("저장된 곳이 없습니다."); return; }
    state.evidence = (data.evidenceIds || []).filter((id) => PROOF[id]);
    state.lives = Math.min(LIVES, Math.max(1, data.lives || LIVES));
    state.met = data.met || []; state.looked = data.looked || []; state.log = [];
    /* 다른 판을 열었으면 되돌아갈 지점도 그 판의 것으로 바꾼다. */
    if (fromSlot || !usable(store.get(`${SAVE}_cp`))) store.set(`${SAVE}_cp`, snapshotOf(data));
    closeSheet(true); uncover();
    state.bgm = data.bgm ?? null;
    SOUND.music(state.bgm);
    go(data.currentId);
  }
  function restart() {
    Object.assign(state, { evidence: [], lives: LIVES, bgm: null, log: [], met: [], looked: [] });
    uncover(); go(first);
  }
  function retry() {
    const data = store.get(`${SAVE}_cp`);
    if (usable(data)) restore({ ...data, lives: LIVES }); else restart();
  }

  /* ── 장면 옮기기 ───────────────────────────────────── */
  let timers = [], typer = null, turn = 0, countdown = null;
  const node = () => story.get(String(state.id));
  const later = (fn, ms) => { const mine = turn; timers.push(setTimeout(() => { if (mine === turn) fn(); }, ms)); };
  const statement = () => node().statements?.[state.step];

  function go(id) {
    if (!story.has(String(id))) { note("다음 장면을 찾을 수 없습니다."); return; }
    turn++; timers.forEach(clearTimeout); timers = []; clearInterval(typer); clearTimeout(countdown);
    $("#fx .got")?.remove();
    Object.assign(state, { id, step: 0, reply: null, picks: [], spot: null, presenting: false, held: false, locked: false, typing: false });
    $("#panel").classList.remove("ready");
    const n = node();
    if ("bgm" in n) state.bgm = n.bgm;
    SOUND.music(state.bgm);
    keep(n);
    if (n.type === "dialogue" && state.skip && !seen.has(String(n.id))) toggle("skip", false);
    if (n.dayBreak) { partCover(n); return; }
    draw();
    const turnClock = (window.SCENARIO_CLOCK_TURN || {})[n.id];
    if (n.enterEffect === "objection") return burst(begin);
    if (turnClock && !state.skip) return clockTurn(turnClock, begin);
    if (n.enterEffect === "shake") { shake(); SOUND.play("hit"); }
    if (n.enterEffect === "flash") effect('<div class="flash"></div>', 420);
    if (n.type === "crossExamination" || n.type === "debate") return banner(n, begin);
    begin();
  }
  function begin() {
    const n = node();
    if (n.sound) SOUND.play(n.sound);
    say();
  }
  function leave(next, how) {
    if (how === "objection") return burst(() => go(next));
    if (how === "shake") { shake(); SOUND.play("hit"); }
    if (how === "flash") effect('<div class="flash"></div>', 420);
    go(next);
  }

  /* ── 대사 ──────────────────────────────────────────── */
  function current() {
    const n = node();
    if (state.reply) return state.reply;
    if (n.statements) {
      const s = statement();
      return { character: s.character || n.character, emotion: s.emotion || n.emotion, text: s.text, weak: s.weakPoint, testimony: n.type === "crossExamination" };
    }
    return n;
  }
  function say() {
    const line = current(), name = line.character && line.character !== "narrator" ? CAST[line.character]?.name || "" : "";
    draw();
    const last = state.log.at(-1);
    if (last?.text !== line.text) { state.log.push({ name, text: line.text }); if (state.log.length > 300) state.log.shift(); }
    const chars = [...line.text], el = $("#line");
    el.className = line.testimony ? "testimony" : /^\(/.test(line.text) ? "thought" : "";
    const paint = (count) => { el.innerHTML = `${esc(chars.slice(0, count).join(""))}<span class="rest">${esc(chars.slice(count).join(""))}</span>`; };
    clearInterval(typer);
    const pace = [0, 46, 27, 0][config.speed];
    if (!pace || state.skip) { spoken(); return; }
    let count = 0;
    state.typing = true; $("#panel").classList.remove("ready"); paint(0); controls();
    typer = setInterval(() => {
      count++; paint(count);
      if (count % 3 === 1 && chars[count - 1].trim()) SOUND.play("type");
      if (count >= chars.length) spoken();
    }, pace);
  }
  function spoken() {
    clearInterval(typer); state.typing = false;
    const n = node(), line = current(), el = $("#line"), at = line.weak ? line.text.indexOf(line.weak) : -1;
    el.innerHTML = n.gameOver ? `<b class="over">BAD END</b>${esc(line.text.replace(/^\[BAD END\]\s*/, ""))}` : at < 0 ? esc(line.text) : `${esc(line.text.slice(0, at))}<mark data-a="object">${esc(line.weak)}</mark>${esc(line.text.slice(at + line.weak.length))}`;
    $("#panel").classList.add("ready"); $("#voice").textContent = $("#name").textContent + " " + line.text;
    if (n.evidenceGain && !state.evidence.includes(n.evidenceGain)) {
      state.evidence.push(n.evidenceGain); keep(n); SOUND.play("gain");
      const got = PROOF[n.evidenceGain];
      effect(`<div class="got"><div class="photo"><img alt="" src="Source/Evidence/${esc(got.id)}.png"><b>${esc(got.name)}</b></div><span>사건 수첩에 넣었다</span></div>`, 2000);
      const book = $("#bookBtn"); book.classList.remove("new"); void book.offsetWidth; book.classList.add("new");
      toggle("skip", false);
    }
    if (n.type === "dialogue" && !seen.has(String(n.id))) { seen.add(String(n.id)); store.set(`${SAVE}_seen`, [...seen]); }
    controls();
    pace();
  }
  /* 자동, 넘기기, 토론의 시간 재기 */
  function pace() {
    clearTimeout(countdown);
    const n = node(), length = current().text.length;
    if (state.sheet || state.cover || state.typing) return;
    if (n.type === "debate" && !state.reply && !state.held) {
      const ms = Math.max(n.pauseMs || 2600, 2000 + length * 75), bar = $(".time i");
      if (bar) bar.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: ms, fill: "forwards" });
      countdown = setTimeout(() => move(1), ms);
    } else if (n.type === "dialogue" || state.reply) {
      if (state.skip) countdown = setTimeout(advance, 60);
      else if (state.auto) countdown = setTimeout(advance, 1100 + length * 62);
    }
  }
  function advance() {
    if (state.locked || state.sheet || state.cover) return;
    if (state.typing) { spoken(); return; }
    const n = node();
    if (state.reply) { const after = state.reply.after; state.reply = null; if (after) after(); else say(); return; }
    if (n.type === "dialogue") leave(n.nextStep, n.effect);
    else if (n.type === "end" && n.credits) credits();
    else if (n.type === "crossExamination") move(1);
  }
  function reply(character, text, after, emotion) {
    toggle("skip", false);
    state.reply = { character, text, emotion: emotion || (character === "hero" ? "surprised" : node().emotion), after };
    say();
  }
  function move(by) {
    const n = node();
    if (!n.statements || state.reply || state.locked) return;
    clearTimeout(countdown); state.held = false;
    state.step = (state.step + by + n.statements.length) % n.statements.length;
    say();
  }

  /* ── 추리: 맞으면 넘어가고, 틀리면 불이 하나 꺼진다 ── */
  function fail(text, next) {
    state.locked = true; state.lives--; state.presenting = false;
    SOUND.play("wrong"); shake(); effect('<div class="hurt"></div>', 500);
    drawHud(); const lamps = $("#lamps"); lamps.classList.add("hurt");
    later(() => {
      lamps.classList.remove("hurt"); state.locked = false;
      if (state.lives <= 0) { go(story.has("sys-guilty-1") ? "sys-guilty-1" : badEnd); return; }
      keep(node());
      state.picks = []; state.spot = null;
      reply("hero", text || "(이건 아닌 것 같다. 다시 생각해 보자.)", next == null ? null : () => go(next));
    }, 520);
  }
  function choose(index) {
    const c = node().choices?.[index];
    if (!c || state.locked || state.typing || state.reply) return;
    if (c.wrong) { fail(c.failText, c.nextStep); return; }
    if (!c.doneEvidence) state.looked.push(String(c.nextStep));
    SOUND.play("tap"); leave(c.nextStep, c.effect);
  }
  const isDone = (c) => !!c.doneEvidence && state.evidence.includes(c.doneEvidence);
  const isShown = (c) => (c.needsEvidence || []).every((id) => state.evidence.includes(id));
  function press() {
    const n = node(), s = statement();
    if (!s || state.locked || state.reply) return;
    SOUND.play("open");
    const next = s.pressNextStep == null ? null : () => go(s.pressNextStep);
    if (s.pressText) reply(s.character || n.character, s.pressText, next); else if (next) next();
  }
  function present(id) {
    const n = node(), s = n.type === "evidencePrompt" ? n : statement();
    if (!s || state.locked || state.reply) return;
    closeSheet(true); state.presenting = false; clearTimeout(countdown);
    const right = n.type === "evidencePrompt" ? [n.correctEvidenceId] : [s.contradictEvidenceId, ...(s.contradictEvidenceIds || [])];
    if (right.includes(id)) { leave(n.type === "evidencePrompt" ? n.successNextStep : s.contradictSuccessNextStep, "objection"); return; }
    if (s.evidenceFail?.[id]) { SOUND.play("close"); reply("hero", s.evidenceFail[id], null, "normal"); return; }
    fail(s.failText || s.contradictFailText || "(이 증거로는 모순을 짚을 수 없다.)", n.incorrectNextStep);
  }
  function pick(id) {
    if (state.locked) return;
    const at = state.picks.indexOf(id);
    if (at >= 0) state.picks.splice(at, 1); else { if (state.picks.length === 2) state.picks.shift(); state.picks.push(id); }
    SOUND.play("tap"); controls();
  }
  function link() {
    const n = node();
    if (state.picks.length < 2 || state.locked) return;
    if (n.correctPair.every((id) => state.picks.includes(id))) leave(n.successNextStep, n.successEffect || "objection");
    else fail(n.failText);
  }
  function aim(id) { if (state.locked) return; state.spot = id; SOUND.play("tap"); controls(); }
  function point() {
    const n = node();
    if (!state.spot || state.locked) return;
    if (state.spot === n.correctRegionId) leave(n.successNextStep, n.successEffect || "objection");
    else fail((n.regionFail || {})[state.spot] || n.failText);
  }

  /* ── 그리기 ────────────────────────────────────────── */
  let shownPlace = "", shownWho = "";
  const face = (who) => {
    const [x, y, size] = who.face || [.5, .25, .45];
    return `<span class="face"><img alt="" src="${esc(who.img)}" style="width:${100 / size}%;left:${50 - x * 100 / size}%;top:calc(50% - ${y * 100 / size}cqw)"></span>`;
  };
  function clockFace([hour, minute], id) {
    const h = (hour % 12) * 30 + minute / 2, m = minute * 6;
    return `<svg ${id ? `id="${id}"` : ""} viewBox="0 0 54 64" aria-hidden="true"><path d="M27 2 3 20v5h4v30h40V25h4v-5z" fill="#9b5b32"/><path d="M27 1 1 20l4 4L27 9l22 15 4-4z" fill="#f4f6f8"/><rect x="22" y="13" width="10" height="9" rx="4" fill="#4a2817"/><g class="bird"><circle cx="27" cy="18.5" r="3.6" fill="#3f8fd2"/><path d="M27 18l4.6 1.3L27 21z" fill="#ffc85e"/><circle cx="26" cy="17.4" r=".8" fill="#1b2336"/></g><circle cx="27" cy="39" r="14.5" fill="#fff8e6"/><g stroke="#1b2336" stroke-linecap="round"><path class="hh" d="M27 39v-7.5" stroke-width="3.2" transform="rotate(${h} 27 39)"/><path class="mm" d="M27 39V28" stroke-width="2" transform="rotate(${m} 27 39)"/></g><path d="M20 56v7M34 56v5" stroke="#c9a15c" stroke-width="2.5"/></svg>`;
  }
  const tense = (n) => !["dialogue", "end"].includes(n.type) && !(n.type === "choice" && !n.choices.some((c) => c.wrong));
  const lampHtml = () => Array.from({ length: LIVES }, (_, i) => `<i class="${i >= state.lives ? "out" : ""}"></i>`).join("");
  function drawHud() {
    const n = node(), place = PLACES[n.background];
    $("#place").innerHTML = place ? `${place.clock ? clockFace(place.clock) : ""}<span>${esc(place.name.replace("설야 펜션 ", ""))}</span>` : "";
    const lamps = $("#lamps");
    lamps.classList.toggle("off", !(tense(n) && !n.noPresent) && !state.locked && !n.gameOver);
    lamps.setAttribute("aria-label", `남은 기회 ${state.lives}번`);
    if (lamps.children.length !== LIVES) lamps.innerHTML = "<i></i>".repeat(LIVES);
    [...lamps.children].forEach((lamp, i) => lamp.classList.toggle("out", i >= state.lives));
    $("#bookBtn").innerHTML = `사건 수첩${state.evidence.length ? `<b>${state.evidence.length}</b>` : ""}`;
  }
  function draw() {
    const n = node(), line = current(), place = PLACES[n.background];
    $("#app").classList.toggle("gray", !!n.grayscale);
    drawHud();
    const src = place?.img || "";
    if (src !== shownPlace) {
      const bg = $("#bg"), layer = document.createElement("div");
      if (src) layer.style.backgroundImage = `url("${encodeURI(src)}")`; else layer.style.background = "#05080f";
      bg.append(layer); shownPlace = src;
      setTimeout(() => { while (bg.children.length > 1 && bg.firstChild !== layer) bg.firstChild.remove(); }, 400);
      snowfall($("#snow"), !!place?.snow);
    }
    const who = CAST[line.character], img = who && (who.emotions[line.emotion] || who.img), call = !!who?.remote && !n.inPerson;
    const key = img ? `${img}${call}` : "";
    if (key !== shownWho) {
      const same = shownWho && img && shownWho.split("/").slice(0, 4).join() === key.split("/").slice(0, 4).join();
      $("#cast").innerHTML = img ? `<div class="who${call ? " call" : ""}${same ? " still" : ""}"><img alt="" src="${esc(img)}"></div>` : "";
      shownWho = key;
    }
    if (who && !state.met.includes(line.character)) state.met.push(line.character);
    $("#name").textContent = who?.name || "";
    const faces = $("#faces"), debate = n.type === "debate";
    faces.hidden = !debate;
    if (debate) {
      const keys = [...new Set(n.statements.map((s) => s.character))];
      if (faces.dataset.key !== keys.join()) { faces.dataset.key = keys.join(); faces.innerHTML = keys.map((k) => face(CAST[k])).join(""); }
      keys.forEach((k, i) => faces.children[i].classList.toggle("on", k === line.character));
    }
    preload(n);
  }
  const loaded = new Set();
  function preload(n) {
    const next = [n.nextStep, n.successNextStep, ...(n.choices || []).map((c) => c.nextStep)].filter((id) => id != null);
    for (const id of next) {
      let m = story.get(String(id));
      for (let i = 0; m && i < 4; i++, m = story.get(String(m.nextStep))) {
        const who = CAST[m.character];
        for (const src of [PLACES[m.background]?.img, who && (who.emotions[m.emotion] || who.img)]) if (src && !loaded.has(src)) { loaded.add(src); new Image().src = src; }
      }
    }
  }
  /* 조작판. 대사가 끝나기 전이나 대답을 듣는 동안에는 비워 둔다. */
  function controls() {
    const n = node(), acts = $("#acts"), listening = !!state.reply;
    let html = "", wide = false;
    if (!listening) {
      if (n.type === "choice" && !state.typing) {
        const spots = n.choices.some((c) => c.doneEvidence);
        const list = n.choices.map((c, i) => isShown(c) ? `<button class="opt${isDone(c) || (spots && state.looked.includes(String(c.nextStep))) ? " done" : ""}${c.needsEvidence ? " exit" : ""}" data-a="choose" data-i="${i}">${esc(c.label)}</button>` : "").join("");
        html = spots ? `<div class="spots">${list}</div>` : list;
      } else if (n.type === "crossExamination") {
        html = `<div class="row"><button class="step" data-a="prev" aria-label="앞 증언">◀</button><span class="count">증언 ${state.step + 1} / ${n.statements.length}</span><button class="step" data-a="next" aria-label="다음 증언">▶</button></div>
          <div class="row"><button class="big" data-a="press">추궁한다</button>${n.noPresent ? "" : '<button class="big red" data-a="object">제시한다</button>'}</div>`;
      } else if (n.type === "debate") {
        html = `<div class="time"><i></i></div><div class="row"><button class="big red" data-a="object">이 말에 이의 있음</button></div>
          <div class="row"><button class="big plain" data-a="hold">${state.held ? "계속 듣기" : "잠깐 멈춤"}</button><button class="big plain" data-a="next">다음 말 ▶</button></div>`;
      } else if (n.type === "evidencePrompt" && !state.typing) {
        html = '<div class="row"><button class="big red" data-a="object">사건 수첩에서 고른다</button></div>';
      } else if (n.type === "logic" && !state.typing) {
        const words = state.picks.map((id) => n.pieces.find((p) => p.id === id).text);
        html = `<div class="pair">${[0, 1].map((i) => `<span class="${words[i] ? "on" : ""}">${esc(words[i] || "단서")}</span>`).join("<b>+</b>")}</div>
          <div class="clues">${n.pieces.map((p) => `<button class="opt${state.picks.includes(p.id) ? " on" : ""}" aria-pressed="${state.picks.includes(p.id)}" data-a="pick" data-id="${esc(p.id)}">${esc(p.text)}</button>`).join("")}</div>
          <div class="row"><button class="big red" data-a="link" ${words.length < 2 ? "disabled" : ""}>두 단서를 잇는다</button></div>`;
        wide = true;
      } else if (n.type === "pinpoint" && !state.typing) {
        const plan = PLANS[n.diagram], spot = n.regions.find((r) => r.id === state.spot);
        html = `<svg class="plan" viewBox="${plan.viewBox}">${plan.svg}${n.regions.map((r) => `<rect class="spot${r.id === state.spot ? " on" : ""}" data-a="aim" data-id="${esc(r.id)}" tabindex="0" role="button" aria-label="${esc(r.label)}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="1"/>`).join("")}</svg>
          <div class="row"><button class="big red" data-a="point" ${spot ? "" : "disabled"}>${spot ? `${esc(spot.label)}, 여기다` : "수상한 곳을 누른다"}</button></div>`;
        wide = true;
      } else if (n.gameOver && !state.typing) {
        html = '<div class="row"><button class="big red" data-a="retry">마지막 갈림길부터 다시</button></div>';
      }
    }
    const busy = !!html || (listening && n.type !== "dialogue") || (state.typing && ["choice", "evidencePrompt", "logic", "pinpoint"].includes(n.type));
    $("#app").classList.toggle("busy", busy); $("#app").classList.toggle("wide", wide);
    $("#talk").className = listening ? "hearing" : n.statements ? "statement" : "";
    const focused = document.activeElement?.closest?.("#acts [data-a]"), back = focused && `[data-a="${focused.dataset.a}"]${focused.dataset.id ? `[data-id="${focused.dataset.id}"]` : ""}`;
    acts.innerHTML = html; acts.hidden = !html;
    if (back) acts.querySelector(back)?.focus({ preventScroll: true });
  }

  /* ── 연출 ──────────────────────────────────────────── */
  function effect(html, ms) {
    const box = document.createElement("div");
    box.innerHTML = html; $("#fx").append(box.firstChild);
    const el = $("#fx").lastChild; setTimeout(() => el.remove(), ms);
  }
  function shake() {
    const el = $("#scene"); el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake");
  }
  function burst(then) {
    state.locked = true; SOUND.play("objection"); toggle("skip", false);
    effect('<div class="burst"><img alt="이의 있음!" src="Source/Img/Objection.png"></div>', 950);
    later(() => { state.locked = false; then(); }, 900);
  }
  function banner(n, then) {
    state.locked = true; SOUND.play("banner"); toggle("skip", false);
    $("#line").textContent = ""; $("#name").textContent = "";
    const title = String(n.title || "").replace(/^전원 토론\s*[—:-]\s*/, "");
    effect(`<div class="title">${n.type === "debate" ? "전원 토론" : "심문"}<small>${esc(title)}</small></div>`, 1350);
    later(() => { state.locked = false; then(); }, 1300);
  }
  /* 벽시계가 틀렸음을 밝히는 장면: 바늘이 진짜 시각까지 돌아간다. */
  function clockTurn([from, to], then) {
    state.locked = true;
    const start = from[0] * 60 + from[1], end = to[0] * 60 + to[1];
    $("#line").textContent = ""; $("#name").textContent = ""; $("#acts").innerHTML = "";
    effect(`<div class="turn">${clockFace(from)}<b>${end - start}분</b></div>`, 3400);
    const svg = $("#fx .turn svg"), began = performance.now(); let ticked = -1;
    (function sweep(now) {
      if (!svg.isConnected) return;
      const p = Math.max(0, Math.min(1, (now - began - 500) / 1500)), time = start + (end - start) * p;
      svg.querySelector(".hh").setAttribute("transform", `rotate(${time / 2} 27 39)`);
      svg.querySelector(".mm").setAttribute("transform", `rotate(${time * 6} 27 39)`);
      if (Math.floor(p * 10) !== ticked) { ticked = Math.floor(p * 10); SOUND.play(p === 1 ? "cuckoo" : "tick"); if (p === 1) svg.classList.add("call"); }
      if (p < 1) requestAnimationFrame(sweep);
    })(began);
    later(() => { state.locked = false; then(); }, 3350);
  }
  const quiet = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function snowfall(canvas, on) {
    cancelAnimationFrame(canvas.frame);
    const pen = canvas.getContext("2d");
    canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight;
    if (!on || !canvas.width) return;
    const flakes = Array.from({ length: Math.min(90, Math.round(canvas.width / 9)) }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.3, s: .05 + Math.random() * .08, w: Math.random() * 6 }));
    let before = performance.now();
    (function fall(now) {
      const pass = Math.min(60, now - before) / 1000; before = now;
      pen.clearRect(0, 0, canvas.width, canvas.height); pen.fillStyle = "#ffffffcc"; pen.beginPath();
      for (const f of flakes) {
        f.y += f.s * pass; f.x += Math.sin(now / 1400 + f.w) * pass * .012;
        if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); }
        pen.moveTo(f.x * canvas.width + f.r, f.y * canvas.height); pen.arc(f.x * canvas.width, f.y * canvas.height, f.r, 0, 7);
      }
      pen.fill();
      if (!quiet && canvas.isConnected) canvas.frame = requestAnimationFrame(fall);
    })(before);
  }
  let noteTimer;
  function note(text) {
    const el = $("#note"); el.textContent = text; el.classList.add("on");
    clearTimeout(noteTimer); noteTimer = setTimeout(() => el.classList.remove("on"), 2300);
  }

  /* 위에 다른 화면이 덮이면 아래 버튼은 탭 키로도 닿지 않게 한다. */
  function layer() {
    $("#panel").inert = !!(state.sheet || state.cover);
    $("#cover").inert = !!state.sheet;
  }

  /* ── 사건 수첩, 기록, 메뉴 ─────────────────────────── */
  let returnTo = null, keyboard = false;
  function openSheet(kind) {
    if (state.locked) return;
    clearTimeout(countdown);
    if (!state.sheet) returnTo = document.activeElement;
    state.sheet = kind;
    if (kind === "book" && !state.evidence.includes(state.proof)) state.proof = state.evidence.at(-1) || null;
    layer(); drawSheet(); SOUND.play("open");
    $("#sheet .shut").focus({ preventScroll: true });
  }
  function closeSheet(silent) {
    if (!state.sheet) return;
    state.sheet = null; state.presenting = false;
    const el = $("#sheet"); el.hidden = true; el.innerHTML = ""; layer();
    if (silent) return;
    SOUND.play("close"); returnTo?.focus?.({ preventScroll: true });
    pace();
  }
  const heading = (title) => `<header><h2>${title}</h2><button class="shut" data-a="close">닫기</button></header>`;
  function drawSheet() {
    const held = document.activeElement?.closest?.("#sheet [data-a]")?.dataset;
    const el = $("#sheet"), kind = state.sheet, shelfAt = $(".shelf")?.scrollLeft || 0;
    el.hidden = false; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", { ask: "처음부터 할까요?", log: "지나간 대화", menu: "메뉴" }[kind] || "사건 수첩");
    if (kind === "book" || kind === "people") {
      const tabs = state.presenting ? `<h2>무엇을 제시할까?</h2>${node().noPresent ? "" : `<span class="lamps" role="img" aria-label="남은 기회 ${state.lives}번">${lampHtml()}</span>`}` : `<h2>사건 수첩</h2><button class="tab" role="tab" aria-selected="${kind === "book"}" data-a="book">증거</button><button class="tab" role="tab" aria-selected="${kind === "people"}" data-a="people">인물</button>`;
      let body, below = "";
      if (kind === "people") {
        body = `<div class="people">${state.met.map((k) => `<div>${face(CAST[k])}<span><b>${esc(CAST[k].name)}</b><small>${esc(CAST[k].role)}</small></span></div>`).join("") || '<p class="empty">아직 만난 사람이 없다.</p>'}</div>`;
      } else if (!state.proof) body = '<p class="empty">아직 모은 증거가 없다.</p>';
      else {
        const e = PROOF[state.proof];
        body = `<div class="item"><div class="photo"><img alt="" src="Source/Evidence/${esc(e.id)}.png"><b>${esc(e.name)}</b></div><p class="text">${esc(e.description)}</p>${e.detail ? `<p class="fine">${esc(e.detail)}</p>` : ""}</div>`;
        below = `<div class="shelf">${state.evidence.map((id) => `<button aria-label="${esc(PROOF[id].name)}" aria-pressed="${id === state.proof}" data-a="proof" data-id="${esc(id)}"><img alt="" src="Source/Evidence/${esc(id)}.png"></button>`).join("")}</div>`;
        if (state.presenting) below += '<div class="foot"><button class="big red" data-a="present">이 증거를 제시한다</button></div>';
      }
      el.innerHTML = `<header>${tabs}<button class="shut" data-a="close">닫기</button></header><div class="body">${body}</div>${below}`;
      const shelf = $(".shelf"); if (shelf) { shelf.scrollLeft = shelfAt; shelf.querySelector("[aria-pressed=true]")?.scrollIntoView({ block: "nearest", inline: "nearest" }); }
    } else if (kind === "ask") {
      el.innerHTML = `${heading("처음부터 할까요?")}<div class="body"><p>이어서 하기의 기록이 새 게임으로 바뀝니다. 직접 저장한 칸은 그대로 남습니다.</p></div><div class="foot"><button class="big" data-a="close">그만두기</button><button class="big red" data-a="erase">처음부터 시작</button></div>`;
    } else if (kind === "log") {
      el.innerHTML = `${heading("지나간 대화")}<div class="body"><div class="past">${state.log.map((l) => `<p>${l.name ? `<b>${esc(l.name)}</b>` : ""}${esc(l.text)}</p>`).join("")}</div></div>`;
      const body = $("#sheet .body"); body.scrollTop = body.scrollHeight;
    } else {
      const choice = (title, name, list) => `<section class="set"><h3>${title}</h3><div class="pick">${list.map(([value, label]) => `<button data-a="set" data-name="${name}" data-value="${value}" aria-pressed="${config[name] === value}">${label}</button>`).join("")}</div></section>`;
      const playing = !state.cover, canSave = playing && !node().gameOver && state.lives > 0 && !String(state.id).startsWith("sys-");
      const slots = Array.from({ length: SLOTS }, (_, i) => {
        const data = store.get(`${SAVE}_s${i + 1}`), ok = usable(data);
        const label = ok ? `${partOf(data.currentId)}<br>${new Date(data.at).toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" })}` : `${i + 1}번 칸 비어 있음`;
        return `<div class="slot"><span>${label}</span><button data-a="save" data-i="${i + 1}" ${canSave ? "" : "disabled"}>저장</button><button data-a="load" data-i="${i + 1}" ${ok ? "" : "disabled"}>열기</button></div>`;
      }).join("");
      el.innerHTML = `${heading("메뉴")}<div class="body">${choice("글자 속도", "speed", [[1, "느리게"], [2, "보통"], [3, "한 번에"]])}${choice("배경음악", "bgm", [[true, "켬"], [false, "끔"]])}${choice("효과음", "fx", [[true, "켬"], [false, "끔"]])}
        <section class="set"><h3>저장. 지금 장면은 저절로 저장됩니다.</h3>${slots}</section>${playing ? '<section class="set"><button class="link" data-a="home">타이틀로 나가기</button></section>' : ""}</div>`;
    }
    if (held) el.querySelector(["id", "i", "name", "value"].reduce((q, k) => held[k] ? `${q}[data-${k}="${held[k]}"]` : q, `[data-a="${held.a}"]`))?.focus({ preventScroll: true });
  }
  const partOf = (id) => ({ p1: "제1부 설야", p2: "제2부 밀실", p3: "제3부 알리바이" })[String(id).split("-")[1]] || "제3부 알리바이";
  function toggle(name, on) {
    if (state[name] === on) return;
    state[name] = on;
    if (on) state[name === "auto" ? "skip" : "auto"] = false;
    for (const key of ["auto", "skip"]) $(`#bar [data-a=${key}]`).setAttribute("aria-pressed", state[key]);
  }

  /* ── 타이틀, 장 표지, 크레딧 ───────────────────────── */
  let coverAt = 0;
  function cover(kind, html) {
    clearTimeout(countdown); coverAt = performance.now();
    const el = $("#cover"); state.cover = kind;
    el.className = kind; el.hidden = false; el.innerHTML = html; layer();
    const canvas = el.querySelector("canvas"); if (canvas) snowfall(canvas, true);
    if (keyboard) el.querySelector("button")?.focus({ preventScroll: true });
  }
  function uncover() {
    const el = $("#cover"), canvas = el.querySelector("canvas");
    if (canvas) cancelAnimationFrame(canvas.frame);
    state.cover = null; el.hidden = true; el.innerHTML = ""; layer();
  }
  function home() {
    turn++; timers.forEach(clearTimeout); clearInterval(typer); closeSheet(true);
    toggle("auto", false); toggle("skip", false);
    const saved = usable(store.get(SAVE));
    SOUND.music("title");
    cover("home", `<div class="art" style="background-image:url('Source/Img/Title/chapter2-title.jpg')"></div><canvas></canvas><p class="kick">덕몽재판 두 번째 이야기</p><h1>역전의 <span>설야</span></h1>
      <div class="keys">${saved ? '<button data-a="resume">이어서 하기</button><button class="quiet" data-a="start">처음부터</button>' : '<button data-a="start">시작하기</button>'}<button class="quiet" data-a="menu">저장과 설정</button></div>`);
  }
  function partCover(n) {
    const [part, title] = n.text.split("\n");
    toggle("skip", false); SOUND.play("cuckoo");
    cover("part", `<canvas></canvas>${clockFace({ "c2-p1-001": [5, 50], "c2-p2-001": [8, 0], "c2-p3-001": [12, 10] }[n.id] || [12, 0])}<p class="kick">${esc(part)}</p><h1>${esc(title)}</h1><p class="tip">눌러서 시작</p>`);
  }
  function credits() {
    const title = window.SCENARIO_CREDITS_TITLE, block = (head, lines) => `<h3>${head}</h3>${lines.map((l) => `<p>${esc(l)}</p>`).join("")}`;
    SOUND.music("title");
    cover("roll", `<canvas></canvas><div class="list"><h2>${esc(title.main)}</h2><p>${esc(window.SCENARIO_CREDITS_NOTE)}</p>${block("개발", ["THEP0LLOCK"])}${block("등장인물", window.SCENARIO_CREDITS_CAST)}${block("베타 테스트", ["김유빈", "김준휘"])}${block("갈려나간 AI", ["클로드", "chatGPT", "Gemini"])}<h3>고마운 사람</h3><p>끝까지 진실을 의심해 준 당신</p></div><p class="tip">누르면 넘어갑니다</p>`);
    $("#cover .list").addEventListener("animationend", () => { if (state.cover === "roll") epilogue(0); });
  }
  let lastWord = 0;
  function epilogue(index) {
    lastWord = index;
    const line = LAST_WORDS[index];
    if (!line) { try { localStorage.removeItem(SAVE); } catch { /* 저장을 쓸 수 없는 곳 */ } home(); return; }
    SOUND.music("taegyeongTruth");
    cover("last", `<img alt="" src="${esc(line.img)}"><p>${esc(line.text)}</p>`);
  }
  function coverTap() {
    if (performance.now() - coverAt < 450) return; /* 연달아 눌러 크레딧이 날아가지 않게 */
    if (state.cover === "part") { const n = node(); uncover(); SOUND.play("tap"); go(n.nextStep); }
    else if (state.cover === "roll") epilogue(0);
    else if (state.cover === "last") { SOUND.play("tap"); epilogue(lastWord + 1); }
  }

  /* ── 입력 ──────────────────────────────────────────── */
  let ignoreUntil = 0;
  const actions = {
    menu: () => openSheet("menu"), log: () => openSheet("log"), people: () => openSheet("people"), close: () => closeSheet(),
    book: () => openSheet("book"),
    auto: () => { toggle("auto", !state.auto); pace(); },
    skip: () => {
      if (!state.skip && node().type === "dialogue" && !seen.has(String(node().nextStep))) { note("여기부터는 처음 보는 장면입니다."); return; }
      toggle("skip", !state.skip); if (state.typing) spoken(); else pace();
    },
    choose: (el) => choose(+el.dataset.i), pick: (el) => pick(el.dataset.id), link, aim: (el) => aim(el.dataset.id), point, press,
    prev: () => { SOUND.play("tap"); move(-1); }, next: () => { SOUND.play("tap"); move(1); },
    hold: () => { state.held = !state.held; controls(); if (state.held) clearTimeout(countdown); else pace(); },
    object: () => { if (state.locked || state.reply || node().noPresent) return; if (state.typing) spoken(); state.presenting = true; openSheet("book"); },
    proof: (el) => { state.proof = el.dataset.id; SOUND.play("tap"); drawSheet(); },
    present: () => { if (!state.proof) return; ignoreUntil = performance.now() + 300; present(state.proof); },
    set: (el) => {
      const { name, value } = el.dataset;
      config[name] = name === "speed" ? +value : value === "true";
      store.set(`${SAVE}_set`, config);
      if (name !== "speed") SOUND.set(name, config[name]);
      SOUND.play("tap"); drawSheet();
    },
    save: (el) => {
      if (usable(store.get(`${SAVE}_s${el.dataset.i}`)) && !el.dataset.sure) { el.dataset.sure = "1"; el.textContent = "덮어쓰기"; return; }
      const ok = store.set(`${SAVE}_s${el.dataset.i}`, snapshot()); note(ok ? "저장했습니다." : "이 브라우저에서는 저장할 수 없습니다."); drawSheet(); },
    load: (el) => restore(store.get(`${SAVE}_s${el.dataset.i}`), true),
    home, start: () => { if (usable(store.get(SAVE))) openSheet("ask"); else restart(); }, erase: () => { closeSheet(true); restart(); }, resume: () => restore(store.get(SAVE)), retry
  };
  document.addEventListener("pointerdown", () => { keyboard = false; });
  document.addEventListener("click", (e) => {
    SOUND.wake();
    if (performance.now() < ignoreUntil) return; /* 두 번 누른 손가락이 아래 버튼까지 누르지 않게 */
    const hit = e.target.closest("[data-a]");
    if (hit) { if (!hit.disabled) actions[hit.dataset.a]?.(hit); return; }
    if (state.sheet) return;
    if (state.cover) coverTap();
    else if (e.target.closest("#talk, #scene")) {
      const n = node();
      if (n.type === "debate" && !state.reply && !state.typing) return; /* 토론은 잘못 눌러도 넘어가지 않는다 */
      if (!state.typing && !state.locked) SOUND.play("tap");
      advance();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault();
    if (e.isComposing || (e.repeat && (e.key === "Enter" || e.key === " ")) || e.ctrlKey || e.metaKey || e.altKey) return;
    keyboard = true;
    const enter = e.key === "Enter" || e.key === " ";
    if (state.sheet) {
      if (e.key === "Escape") closeSheet();
      if (state.sheet === "book" && /^Arrow(Left|Right)$/.test(e.key) && state.evidence.length) {
        const at = state.evidence.indexOf(state.proof) + (e.key === "ArrowRight" ? 1 : -1);
        state.proof = state.evidence[(at + state.evidence.length) % state.evidence.length]; drawSheet();
      }
      if (e.key === "Tab") {
        const all = [...$("#sheet").querySelectorAll("button:not(:disabled)")], edge = e.shiftKey ? all[0] : all.at(-1);
        if (document.activeElement === edge || !$("#sheet").contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? all.at(-1) : all[0])?.focus(); }
      }
      return;
    }
    if (enter && e.target.closest?.("button")) return;
    if (enter && e.target.matches?.("rect[data-a]")) { e.preventDefault(); actions.aim(e.target); return; }
    if (state.cover) { if (enter) { e.preventDefault(); coverTap(); } return; }
    if (enter) { e.preventDefault(); if (!(node().type === "debate" && !state.reply && !state.typing)) advance(); return; }
    if (node().statements && e.key === "ArrowRight") move(1);
    if (node().statements && e.key === "ArrowLeft") move(-1);
    if (e.key === "c" || e.key === "C") openSheet("book");
    if (e.key === "l" || e.key === "L") openSheet("log");
    if (e.key === "Escape") openSheet("menu");
    const digit = +e.key; if (digit && !state.typing) $("#acts").querySelectorAll(".opt")[digit - 1]?.click();
  });
  addEventListener("resize", () => { snowfall($("#snow"), !!PLACES[node().background]?.snow); const c = $("#cover canvas"); if (c) snowfall(c, true); });

  SOUND.set("bgm", config.bgm); SOUND.set("fx", config.fx);
  window.GAME = { state, story, config, node, statement, go, advance, choose, press, present, pick, link, aim, point, move, spoken, restart, retry, isShown, isDone, openSheet, closeSheet };
  home();
})();
