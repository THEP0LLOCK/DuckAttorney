/* =====================================================================
   챕터2 엔진. 챕터1은 index.html 안의 엔진을 쓰고, 여기와 코드를 나누지 않는다.

   대본(Scenario/chapter2)은 장면(node)의 목록이다. 엔진은 지금 장면 하나를 그리고
   플레이어의 입력을 받아 다음 장면으로 옮긴다.
     #scene 배경과 인물   #top 추궁, 체력, 법정기록   #acts 선택지와 도면   #talk 대사창
   화면의 모든 크기는 rem 이고, rem 은 화면 크기를 따라간다(chapter2.css 맨 위).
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
    presenting: false, auto: false, skip: false, cover: "home", sheet: null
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
    $("#fx .got")?.remove(); $("#app").classList.remove("cut", "shout");
    Object.assign(state, { id, step: 0, reply: null, picks: [], spot: null, presenting: false, held: false, locked: false, typing: false });
    $("#talk").classList.remove("ready");
    const n = node();
    if ("bgm" in n) state.bgm = n.bgm;
    SOUND.music(state.bgm);
    keep(n);
    if (n.type === "dialogue" && state.skip && !seen.has(String(n.id))) toggle("skip", false);
    if (n.dayBreak) { partCover(n); return; }
    draw();
    if (n.enterEffect === "objection") return burst(begin);
    if (n.enterEffect === "shake") { shake(); SOUND.play("hit"); }
    if (n.enterEffect === "flash") effect('<div class="flash"></div>', 420);
    if (n.type === "crossExamination" || n.type === "debate") return banner(n, () => { if (n.sound) SOUND.play(n.sound); if (n.title) titleLine(n); else say(); });
    begin();
  }
  function begin() {
    const n = node();
    if (n.sound) SOUND.play(n.sound);
    say();
  }
  /* 심문 첫머리에 가운데로 뜨는 증언 제목 */
  function titleLine(n) {
    const title = n.title.replace(/^(전원 토론|논리 연결)\s*[—:-]\s*/, "").replace(/\s*[—-]\s*/g, ", ");
    state.reply = { character: n.character || n.statements[0].character, emotion: n.emotion, text: `─ ${title} ─`, style: "title" };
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
      return { character: s.character || n.character, emotion: s.emotion || n.emotion, text: s.text, weak: s.weakPoint, testimony: true };
    }
    return n;
  }
  function say() {
    const line = current(), name = !line.style && line.character && line.character !== "narrator" ? CAST[line.character]?.name || "" : "";
    draw();
    const last = state.log.at(-1);
    if (last?.text !== line.text) { state.log.push({ name, text: line.text }); if (state.log.length > 300) state.log.shift(); }
    const chars = [...line.text], el = $("#line");
    el.className = line.style || (line.testimony ? "testimony" : /^\(/.test(line.text) ? "thought" : "");
    const paint = (count) => { el.innerHTML = `${esc(chars.slice(0, count).join(""))}<span class="rest">${esc(chars.slice(count).join(""))}</span>`; };
    clearInterval(typer);
    const pace = [0, 46, 27, 0][config.speed];
    if (!pace || state.skip) { spoken(); return; }
    let count = 0;
    state.typing = true; $("#talk").classList.remove("ready"); paint(0); controls();
    typer = setInterval(() => {
      count++; paint(count);
      if (count % 3 === 1 && chars[count - 1].trim()) SOUND.play("type");
      if (count >= chars.length) spoken();
    }, pace);
  }
  function spoken() {
    clearInterval(typer); state.typing = false;
    const n = node(), line = current(), el = $("#line"), at = line.weak ? line.text.indexOf(line.weak) : -1;
    el.innerHTML = n.gameOver ? `<b class="over">${esc(n.title || "유죄")}</b>${esc(line.text.replace(/^\[BAD END\]\s*/, ""))}` : at < 0 ? esc(line.text) : `${esc(line.text.slice(0, at))}<mark>${esc(line.weak)}</mark>${esc(line.text.slice(at + line.weak.length))}`;
    $("#talk").classList.add("ready"); $("#voice").textContent = $("#name").textContent + " " + line.text;
    if (n.evidenceGain && !state.evidence.includes(n.evidenceGain)) {
      state.evidence.push(n.evidenceGain); keep(n); SOUND.play("gain");
      const got = PROOF[n.evidenceGain], card = document.createElement("div");
      card.className = "got";
      card.innerHTML = `<img alt="" src="Source/Evidence/${esc(got.id)}.png"><div><h3>${esc(got.name)}</h3><p>${esc(got.description)}</p></div>`;
      $("#fx").append(card);
      toggle("skip", false);
    }
    if (n.type === "dialogue" && !seen.has(String(n.id))) { seen.add(String(n.id)); store.set(`${SAVE}_seen`, [...seen]); }
    controls();
    pace();
  }
  /* 자동과 넘기기 */
  function pace() {
    clearTimeout(countdown);
    if (state.sheet || state.cover || state.typing || (node().type !== "dialogue" && !state.reply)) return;
    if (state.skip) countdown = setTimeout(advance, 60);
    else if (state.auto) countdown = setTimeout(advance, 1100 + current().text.length * 62);
  }
  function advance() {
    if (state.locked || state.sheet || state.cover) return;
    if (state.typing) { spoken(); return; }
    const n = node();
    if (state.reply) { const after = state.reply.after; state.reply = null; if (after) after(); else say(); return; }
    if (n.type === "dialogue") leave(n.nextStep, n.effect);
    else if (n.type === "end" && n.credits) credits();
    else if (n.statements) move(1);
  }
  function reply(character, text, after, emotion) {
    toggle("skip", false);
    state.reply = { character, text, emotion: emotion || (character === "hero" ? "surprised" : node().emotion), after };
    say();
  }
  function move(by) {
    const n = node();
    if (!n.statements || state.reply || state.locked) return;
    clearTimeout(countdown);
    state.step = (state.step + by + n.statements.length) % n.statements.length;
    say();
  }

  /* ── 추리: 맞으면 넘어가고, 틀리면 체력이 준다 ── */
  function fail(text, next) {
    state.locked = true; state.lives--; state.presenting = false;
    SOUND.play("wrong"); shake(); effect('<div class="hurt"></div>', 500);
    draw(); $("#gauge").classList.add("hurt");
    later(() => {
      $("#gauge").classList.remove("hurt"); state.locked = false;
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
    if (!s || n.type !== "crossExamination" || state.locked || state.reply) return;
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
  const tense = (n) => !["dialogue", "end"].includes(n.type) && !n.noPresent && !(n.type === "choice" && !n.choices.some((c) => c.wrong));
  const gauge = () => `<i style="width:${state.lives / LIVES * 100}%"></i>${state.lives ? `<u style="left:${(state.lives - 1) / LIVES * 100}%;width:${100 / LIVES}%"></u>` : ""}`;
  function drawTop() {
    const n = node(), free = !state.reply, asks = free && ((n.statements && !n.noPresent) || n.type === "evidencePrompt");
    $("#press").hidden = !(free && n.type === "crossExamination");
    const right = $("#record");
    right.dataset.a = asks ? "object" : "book"; right.classList.toggle("red", asks);
    right.innerHTML = asks ? '제시한다<kbd>E</kbd>' : '법정기록<kbd>R</kbd>';
    right.hidden = !!n.gameOver;
    const bar = $("#gauge");
    bar.hidden = !tense(n) && !state.locked; bar.setAttribute("aria-label", `남은 체력 ${state.lives}/${LIVES}`);
    bar.innerHTML = gauge();
    $("#talk").classList.toggle("statement", !!(free && n.statements));
    for (const id of ["prev", "next"]) $(`#${id}`).hidden = !(free && n.statements);
    $("#count").textContent = free && n.statements ? `${state.step + 1} / ${n.statements.length}` : "";
  }
  function draw() {
    const n = node(), line = current(), place = PLACES[n.background];
    $("#app").classList.toggle("gray", !!n.grayscale);
    $("#app").classList.toggle("over", !!n.gameOver);
    drawTop();
    const src = place?.img || "";
    if (src !== shownPlace) {
      const bg = $("#bg"), layer = document.createElement("div");
      if (src) layer.style.backgroundImage = `url("${encodeURI(src)}")`;
      bg.append(layer); shownPlace = src;
      setTimeout(() => { while (bg.children.length > 1 && bg.firstChild !== layer) bg.firstChild.remove(); }, 400);
      snowfall($("#snow"), !!place?.snow);
    }
    const speaker = CAST[line.character], sprite = (who, emotion) => who.emotions[emotion] || who.img;
    /* 토론에서는 말하는 사람들이 나란히 서고, 지금 말하는 사람만 밝다. */
    const crowd = n.type === "debate" ? [...new Set(n.statements.map((s) => s.character))] : null, calling = !!speaker?.remote && !n.inPerson;
    const key = crowd ? `crowd ${n.id}` : speaker ? `${line.character}${calling}` : "", cast = $("#cast");
    if (key !== shownWho) {
      cast.className = crowd ? "crowd" : "";
      cast.innerHTML = crowd ? crowd.map((k) => `<div class="who" data-who="${k}"><img alt="" src="${esc(CAST[k].img)}"></div>`).join("") : speaker ? `<div class="who${calling ? " call" : ""}"><img alt=""></div>` : "";
      shownWho = key;
    }
    if (crowd) for (const el of cast.children) {
      const on = el.dataset.who === line.character; el.classList.toggle("on", on);
      if (on) el.firstChild.src = sprite(speaker, line.emotion);
    } else if (speaker) { const img = cast.querySelector("img"), next = sprite(speaker, line.emotion); if (img.getAttribute("src") !== next) img.src = next; }
    if (speaker && !state.met.includes(line.character)) state.met.push(line.character);
    $("#name").textContent = line.style === "title" ? "" : speaker?.name || "";
    /* 생각하며 고르는 동안에는 주인공을 비워 현장이 보이게 한다. */
    cast.hidden = !state.reply && ["choice", "logic", "pinpoint"].includes(n.type) && line.character === "hero";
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
  /* 가운데 고르는 곳. 대사가 끝나기 전이나 대답을 듣는 동안에는 비워 둔다. */
  function controls() {
    drawTop();
    $("#talk").classList.toggle("wait", !state.reply && !["dialogue", "end"].includes(node().type));
    const n = node(), acts = $("#acts");
    let html = "", kind = "";
    if (!state.reply && !state.typing) {
      if (n.type === "choice") {
        const many = n.choices.length > 5;
        kind = many ? "many" : "list";
        html = n.choices.map((c, i) => isShown(c) ? `<button class="plate${isDone(c) || (many && state.looked.includes(String(c.nextStep))) ? " done" : ""}" data-a="choose" data-i="${i}">${esc(c.label)}</button>` : "").join("");
      } else if (n.type === "logic") {
        kind = "board";
        html = `<h3>${esc(n.title || "")}</h3><div class="clues">${n.pieces.map((p) => `<button class="plate" aria-pressed="${state.picks.includes(p.id)}" data-a="pick" data-id="${esc(p.id)}">${esc(p.text)}</button>`).join("")}</div><button class="plate red" data-a="link" ${state.picks.length < 2 ? "disabled" : ""}>두 가지를 연결한다</button>`;
      } else if (n.type === "pinpoint") {
        const plan = PLANS[n.diagram], spot = n.regions.find((r) => r.id === state.spot);
        kind = "board";
        html = `<h3>${esc(n.title || "")}</h3><svg class="plan" data-a="near" viewBox="${plan.viewBox}">${plan.svg}${n.regions.map((r) => `<rect class="spot${r.id === state.spot ? " on" : ""}" data-a="aim" data-id="${esc(r.id)}" tabindex="0" role="button" aria-label="${esc(r.label)}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/>`).join("")}</svg><button class="plate red" data-a="point" ${spot ? "" : "disabled"}>${spot ? `${esc(spot.label)}, 여기다` : "이상한 곳을 고른다"}</button>`;
      } else if (n.gameOver) { kind = "list"; html = '<button class="plate" data-a="retry">다시 도전한다</button><button class="plate" data-a="home">타이틀로 돌아간다</button>'; }
    }
    const focused = document.activeElement?.closest?.("#acts [data-a]"), back = focused && `[data-a="${focused.dataset.a}"]${focused.dataset.id ? `[data-id="${focused.dataset.id}"]` : ""}`;
    acts.className = kind; acts.innerHTML = html; acts.hidden = !html;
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
    state.locked = true; toggle("skip", false); $("#app").classList.add("cut", "shout");
    $("#acts").hidden = true;
    effect('<div class="flash"></div>', 420);
    effect('<div class="burst"><img alt="이의 있음!" src="Source/Img/Objection.png"></div>', 1050);
    SOUND.play("objection"); shake();
    later(() => { state.locked = false; $("#app").classList.remove("cut", "shout"); then(); }, 1050);
  }
  /* 두 낱말이 양옆에서 날아와 부딪친다: 심문 개시, 토론 개시 */
  function banner(n, then) {
    state.locked = true; toggle("skip", false); $("#app").classList.add("cut");
    $("#line").textContent = ""; $("#name").textContent = ""; $("#acts").hidden = true;
    effect(`<div class="open"><b>${n.type === "debate" ? "토론" : "심문"}</b><b>개시</b></div>`, 1900);
    later(() => { SOUND.play("hit"); effect('<div class="flash"></div>', 420); }, 330);
    later(() => { state.locked = false; $("#app").classList.remove("cut"); then(); }, 1850);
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
    for (const el of [$("#top"), $("#acts"), $("#talk")]) el.inert = !!(state.sheet || state.cover);
    $("#cover").inert = !!state.sheet;
  }

  /* ── 법정기록, 지나간 대사, 메뉴 ───────────────────── */
  const PAGE = 10;
  let returnTo = null, keyboard = false, person = null;
  function openSheet(kind) {
    if (state.locked) return;
    clearTimeout(countdown);
    if (!state.sheet) returnTo = document.activeElement;
    state.sheet = kind;
    if (kind === "people" && !state.met.includes(person)) person = state.met[0] || null;
    if (kind === "book" && !state.evidence.includes(state.proof)) state.proof = state.evidence.at(-1) || null;
    layer(); drawSheet(); SOUND.play("open");
    $("#sheet [data-a=close]").focus({ preventScroll: true });
  }
  function closeSheet(silent) {
    if (!state.sheet) return;
    state.sheet = null; state.presenting = false;
    const el = $("#sheet"); el.hidden = true; el.innerHTML = ""; layer();
    if (silent) return;
    SOUND.play("close"); returnTo?.focus?.({ preventScroll: true });
    pace();
  }
  const frame = (title, body, foot) => `<div class="binder"><header><h2>${title}</h2>${state.presenting ? `<span class="gauge" role="img" aria-label="남은 체력 ${state.lives}/${LIVES}">${gauge()}</span>` : ""}</header><div class="body">${body}</div><footer><button class="plate" data-a="close">돌아간다<kbd>Esc</kbd></button>${foot || ""}</footer></div>`;
  function drawSheet() {
    const held = document.activeElement?.closest?.("#sheet [data-a]")?.dataset;
    const el = $("#sheet"), kind = state.sheet;
    el.hidden = false; el.className = kind; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", { ask: "처음부터", log: "지나간 대사", menu: "메뉴" }[kind] || "법정기록");
    if (kind === "book" || kind === "people") {
      const people = kind === "people", list = people ? state.met : state.evidence, now = people ? person : state.proof;
      const item = now && (people ? { name: CAST[now].name, text: CAST[now].profile || CAST[now].role } : { name: PROOF[now].name, text: PROOF[now].description, more: PROOF[now].detail });
      const page = Math.floor(Math.max(0, list.indexOf(now)) / PAGE), pages = Math.ceil(list.length / PAGE), act = people ? "person" : "proof";
      const thumb = (id) => people ? face(CAST[id]) : `<img alt="" src="Source/Evidence/${esc(id)}.png">`;
      const slots = Array.from({ length: PAGE }, (_, i) => list[page * PAGE + i]).map((id) => id ? `<button data-a="${act}" data-id="${esc(id)}" aria-label="${esc(people ? CAST[id].name : PROOF[id].name)}" aria-pressed="${id === now}">${thumb(id)}</button>` : "<span></span>").join("");
      const detail = item ? `<div class="photo${people ? " person" : ""}">${thumb(now)}</div><div class="about"><h3>${esc(item.name)}</h3><p>${esc(item.text)}</p>${item.more ? `<p>${esc(item.more)}</p>` : ""}</div>` : `<p class="empty">${people ? "아직 만난 사람이 없다." : "아직 증거품이 없다."}</p>`;
      const step = (by, label, sign) => pages > 1 ? `<button class="turn" data-a="page" data-i="${by}" aria-label="${label}">${sign}</button>` : "";
      el.innerHTML = frame(people ? "인물 파일" : "증거품", `<div class="detail">${detail}</div><div class="slots">${step(-1, "앞 장", "◀")}<div>${slots}</div>${step(1, "다음 장", "▶")}</div>`,
        state.presenting ? (item ? '<button class="plate red" data-a="present">제시한다<kbd>E</kbd></button>' : "") : people ? '<button class="plate" data-a="book">증거품</button>' : '<button class="plate" data-a="people">인물 파일</button>');
    } else if (kind === "ask") {
      el.innerHTML = frame("처음부터", "<p>이어서 하던 곳이 지워집니다. 따로 저장한 것은 남습니다.</p>", '<button class="plate red" data-a="erase">처음부터 한다</button>');
    } else if (kind === "log") {
      el.innerHTML = frame("지나간 대사", state.log.map((l) => `<p>${l.name ? `<b>${esc(l.name)}</b>` : "<b></b>"}<span>${esc(l.text)}</span></p>`).join(""));
      const body = $("#sheet .body"); body.scrollTop = body.scrollHeight;
    } else {
      const choice = (title, name, list) => `<div class="set"><h3>${title}</h3>${list.map(([value, label]) => `<button class="plate" data-a="set" data-name="${name}" data-value="${value}" aria-pressed="${config[name] === value}">${label}</button>`).join("")}</div>`;
      const playing = !state.cover, canSave = playing && !node().gameOver && state.lives > 0 && !String(state.id).startsWith("sys-");
      const slots = Array.from({ length: SLOTS }, (_, i) => {
        const data = store.get(`${SAVE}_s${i + 1}`), ok = usable(data);
        const label = ok ? `${esc(partOf(data.currentId))}<br>${new Date(data.at).toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" })}` : "비어 있음";
        return `<div class="set"><h3>저장 ${i + 1}</h3><span>${label}</span><button class="plate" data-a="save" data-i="${i + 1}" ${canSave ? "" : "disabled"}>저장</button><button class="plate" data-a="load" data-i="${i + 1}" ${ok ? "" : "disabled"}>불러오기</button></div>`;
      }).join("");
      el.innerHTML = frame("메뉴", `${slots}${choice("글자 속도", "speed", [[1, "느림"], [2, "보통"], [3, "빠름"]])}${choice("음악", "bgm", [[true, "켬"], [false, "끔"]])}${choice("효과음", "fx", [[true, "켬"], [false, "끔"]])}`, playing ? '<button class="plate" data-a="home">타이틀로</button>' : "");
    }
    if (held) el.querySelector(["id", "i", "name", "value"].reduce((q, k) => held[k] ? `${q}[data-${k}="${held[k]}"]` : q, `[data-a="${held.a}"]`))?.focus({ preventScroll: true });
  }
  /* 저장 칸에 적을 이름: 그 장면이 들어 있는 부의 제목. 부는 dayBreak 장면에서 시작한다. */
  const partOf = (id) => {
    let name = CHAPTER.title;
    for (const n of window.SCENARIO_STORY) { if (n.dayBreak) name = n.text.replace("\n", " "); if (String(n.id) === String(id)) break; }
    return name;
  };
  function toggle(name, on) {
    if (state[name] === on) return;
    state[name] = on;
    if (on) state[name === "auto" ? "skip" : "auto"] = false;
    for (const key of ["auto", "skip"]) $(`#tabs [data-a=${key}]`).setAttribute("aria-pressed", state[key]);
  }

  /* ── 타이틀, 장 표지, 크레딧 ───────────────────────── */
  let coverAt = 0;
  function cover(kind, html) {
    clearTimeout(countdown); coverAt = performance.now();
    const el = $("#cover"); state.cover = kind;
    el.className = kind; el.hidden = false; el.innerHTML = html; layer();
    if (keyboard) el.querySelector("button")?.focus({ preventScroll: true });
  }
  function uncover() {
    const el = $("#cover");
    state.cover = null; el.hidden = true; el.innerHTML = ""; layer();
  }
  function home() {
    turn++; timers.forEach(clearTimeout); clearInterval(typer); closeSheet(true);
    toggle("auto", false); toggle("skip", false);
    const saved = usable(store.get(SAVE));
    SOUND.music("title");
    cover("home", `<div class="back" style="background-image:url('${encodeURI(CHAPTER.poster)}')"></div>
      <div class="poster"><img alt="" src="${esc(CHAPTER.cover)}"><p>제 2 화</p><h1>${esc(CHAPTER.title)}</h1></div>
      <div class="keys">${saved ? '<button class="plate" data-a="resume">이어서</button>' : ""}<button class="plate" data-a="start">처음부터</button><button class="plate" data-a="menu">불러오기와 설정</button><button class="plate" data-a="leave">돌아간다</button></div>`);
  }
  function partCover(n) {
    const [part, title = ""] = n.text.split("\n");
    toggle("skip", false);
    cover("part", `<p>${esc(part)}</p><h1>${esc(title)}</h1>`);
  }
  function credits() {
    const title = window.SCENARIO_CREDITS_TITLE, block = (head, lines) => `<h3>${head}</h3>${lines.map((l) => `<p>${esc(l)}</p>`).join("")}`;
    SOUND.music("title");
    cover("roll", `<div class="list"><h2>${esc(title.main)}</h2><p>${esc(window.SCENARIO_CREDITS_NOTE)}</p>${block("개발", ["THEP0LLOCK"])}${block("등장인물", window.SCENARIO_CREDITS_CAST)}${block("베타 테스트", ["김유빈", "김준휘"])}${block("갈려나간 AI", ["클로드", "chatGPT", "Gemini"])}<h3>고마운 사람</h3><p>끝까지 진실을 의심해 준 당신</p></div>`);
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
  function turnPage(by) {
    const people = state.sheet === "people", list = people ? state.met : state.evidence, pages = Math.ceil(list.length / PAGE);
    const page = (Math.floor(list.indexOf(people ? person : state.proof) / PAGE) + by + pages) % pages;
    if (people) person = list[page * PAGE]; else state.proof = list[page * PAGE];
    SOUND.play("tap"); drawSheet();
  }
  const actions = {
    menu: () => openSheet("menu"), log: () => openSheet("log"), people: () => openSheet("people"), close: () => closeSheet(),
    book: () => openSheet("book"),
    auto: () => { toggle("auto", !state.auto); pace(); },
    skip: () => {
      if (!state.skip && node().type === "dialogue" && !seen.has(String(node().nextStep))) { note("여기부터는 처음 보는 장면입니다."); return; }
      toggle("skip", !state.skip); if (state.typing) spoken(); else pace();
    },
    choose: (el) => choose(+el.dataset.i), pick: (el) => pick(el.dataset.id), link, aim: (el) => aim(el.dataset.id), point, press,
    near: (el, e) => { /* 물건에서 조금 빗나가게 눌러도 가장 가까운 곳을 고른다 */
      const at = new DOMPoint(e.clientX, e.clientY).matrixTransform(el.getScreenCTM().inverse());
      const far = (q) => Math.hypot(Math.max(q.x - at.x, 0, at.x - q.x - q.w), Math.max(q.y - at.y, 0, at.y - q.y - q.h));
      aim([...node().regions].sort((a, b) => far(a) - far(b))[0].id);
    },
    prev: () => { SOUND.play("tap"); move(-1); }, next: () => { SOUND.play("tap"); move(1); },
    object: () => { if (state.locked || state.reply || node().noPresent) return; if (state.typing) spoken(); state.presenting = true; openSheet("book"); },
    person: (el) => { person = el.dataset.id; SOUND.play("tap"); drawSheet(); },
    page: (el) => turnPage(+el.dataset.i),
    leave: () => { location.href = "index.html#episodes"; },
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
    if (hit) { if (!hit.disabled) actions[hit.dataset.a]?.(hit, e); return; }
    if (state.sheet) return;
    if (state.cover) coverTap();
    else if (e.target.closest("#talk, #scene")) {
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
      if (e.code === "KeyE" && state.presenting) $("#sheet [data-a=present]")?.click();
      if (e.key === "Tab") {
        const all = [...$("#sheet").querySelectorAll("button:not(:disabled)")], edge = e.shiftKey ? all[0] : all.at(-1);
        if (document.activeElement === edge || !$("#sheet").contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? all.at(-1) : all[0])?.focus(); }
      }
      return;
    }
    if (enter && e.target.closest?.("button")) return;
    if (enter && e.target.matches?.("rect[data-a]")) { e.preventDefault(); actions.aim(e.target); return; }
    if (state.cover) { if (enter) { e.preventDefault(); coverTap(); } return; }
    if (enter) { e.preventDefault(); advance(); return; }
    if (node().statements && e.key === "ArrowRight") move(1);
    if (node().statements && e.key === "ArrowLeft") move(-1);
    if (e.code === "KeyR") $("#record").click();
    if (e.code === "KeyQ" && !$("#press").hidden) $("#press").click();
    if (e.code === "KeyE" && $("#record").dataset.a === "object") $("#record").click();
    if (e.code === "KeyL") openSheet("log");
    if (e.key === "Escape") openSheet("menu");
    const digit = +e.key; if (digit && !state.typing) $("#acts").querySelectorAll(".plate")[digit - 1]?.click();
  });
  addEventListener("resize", () => { snowfall($("#snow"), !!PLACES[node().background]?.snow); });

  SOUND.set("bgm", config.bgm); SOUND.set("fx", config.fx);
  window.GAME = { state, story, config, node, statement, go, advance, choose, press, present, pick, link, aim, point, move, spoken, restart, retry, isShown, isDone, openSheet, closeSheet };
  home();
})();
