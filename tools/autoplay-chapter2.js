/* tools/autoplay.js 가 챕터2를 플레이할 때 쓰는 부분. 직접 실행하지 않는다.
   화면의 버튼이 부르는 것과 같은 함수(window.GAME)로 정답만 골라 엔딩까지 간다. */
"use strict";
const path = require("path");
module.exports = async function (page, { errors, shots }) {
  await page.waitForFunction(() => window.GAME);
  await page.evaluate(() => {
    const G = window.GAME, dist = new Map(), next = (n) => [n.nextStep, n.successNextStep, ...(n.choices || []).map((c) => c.nextStep), ...(n.statements || []).flatMap((s) => [s.contradictSuccessNextStep, s.pressNextStep])].filter((x) => x != null).map(String);
    dist.set(String([...G.story.values()].find((n) => n.type === "end" && n.credits).id), 0);
    for (let again = true; again;) { again = false; for (const [id, n] of G.story) for (const t of next(n)) if (dist.has(t) && dist.get(t) + 1 < (dist.get(id) ?? 1e9)) { dist.set(id, dist.get(t) + 1); again = true; } }
    const far = (id) => dist.get(String(id)) ?? 1e9, visits = window.__visits = {};
    G.config.speed = 3; G.restart();
    window.__step = () => {
      const s = G.state, n = G.node();
      if (s.cover === "part") { document.querySelector("#cover").click(); return s.cover ? "wait" : "ok"; }
      if (s.locked) return "wait";
      if (s.typing || s.reply) { G.advance(); return "ok"; }
      const count = visits[n.id] = (visits[n.id] || 0) + 1;
      if (n.type === "choice") {
        let list = n.choices.filter((c) => !c.wrong && G.isShown(c));
        const todo = list.filter((c) => c.doneEvidence && !G.isDone(c)); if (todo.length) list = todo;
        list.sort((a, b) => far(a.nextStep) - far(b.nextStep)); G.choose(n.choices.indexOf(list[(count - 1) % list.length]));
      } else if (n.type === "logic") { n.correctPair.forEach(G.pick); G.link(); }
      else if (n.type === "pinpoint") { G.aim(n.correctRegionId); G.point(); }
      else if (n.type === "evidencePrompt") G.present(n.correctEvidenceId);
      else if (n.statements) {
        const best = n.statements.map((x, i) => [Math.min(x.contradictEvidenceId ? far(x.contradictSuccessNextStep) : 1e9, far(x.pressNextStep)), i]).sort((a, b) => a[0] - b[0])[0][1], x = n.statements[best];
        if (s.step !== best) G.move(1); else if (x.contradictEvidenceId) G.present(x.contradictEvidenceId); else G.press();
      } else if (n.type === "end") return "end"; else G.advance();
      return "ok";
    };
  });
  const spill = new Map(); let last = null, now, steps = 0;
  for (; steps < 12000; steps++) {
    /* 화면을 먼저 재고(글 넘침, 가로 넘침) 그다음 한 걸음 나아간다. */
    now = await page.evaluate(() => {
      const s = GAME.state, n = GAME.node(), box = (q) => document.querySelector(q), talk = box("#talk"), acts = box("#acts"), bar = box("#bar").getBoundingClientRect();
      const over = s.cover || s.locked ? 0 : Math.round(Math.max(box("#line").getBoundingClientRect().bottom - talk.getBoundingClientRect().bottom, bar.bottom - innerHeight, bar.right - innerWidth));
      return { id: n.id, type: n.type, step: s.step, reply: !!s.reply, locked: s.locked, over, scroll: s.locked || acts.hidden ? 0 : acts.scrollHeight - acts.clientHeight, lives: s.lives, has: s.evidence.length };
    });
    const key = `${now.id}-${now.step}-${now.reply}`;
    if (now.over > 1) spill.set(key, `넘침 ${now.over}px`);
    if (now.scroll > 4) spill.set(key, `조작판 스크롤 ${now.scroll}px`);
    if (shots && key !== last && !now.locked && (steps % 12 === 0 || now.type !== "dialogue")) { await page.waitForTimeout(300); await page.screenshot({ path: path.join(shots, `${String(steps).padStart(5, "0")}-${key}.jpg`), type: "jpeg", quality: 60 }); }
    last = key;
    now.result = await page.evaluate(() => __step());
    if (now.result === "end") break;
    if (now.result === "wait") await page.waitForTimeout(3);
  }
  const visited = await page.evaluate(() => [Object.keys(__visits).length, GAME.story.size]);
  console.log(`끝: ${now.id} (${now.type}), 남은 기회 ${now.lives}, 증거 ${now.has}, 지나간 장면 ${visited[0]}/${visited[1]}, 단계 ${steps}`);
  spill.forEach((text, key) => console.log(`${key}: ${text}`));
  errors.forEach((e) => console.log(`오류 ${e}`));
  process.exitCode = now.result === "end" && !errors.length ? 0 : 1;
};
