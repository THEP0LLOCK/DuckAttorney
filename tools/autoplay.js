/* 챕터를 정답 경로로 끝까지 자동 플레이하고, 장면마다 글 넘침과 오류를 확인한다.
   실행: node tools/autoplay.js [챕터=2] [가로=1280] [세로=720] [캡처 폴더]   (Playwright 필요) */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "..");
const [chapter = "2", width = 1280, height = 720, shots] = process.argv.slice(2);
const types = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".wav": "audio/wav" };
const server = http.createServer((q, r) => {
  const file = path.join(root, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  if (!file.startsWith(root) || !fs.existsSync(file)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(r);
});
server.listen(0, async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: +width, height: +height } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => { const u = decodeURIComponent(r.url()); if (r.status() >= 400 && !u.endsWith("favicon.ico")) errors.push(`${r.status()} ${u}`); });
  await page.addInitScript(() => { const st = window.setTimeout; window.setTimeout = (f, m, ...a) => st(f, Math.min(m || 0, 4), ...a); });
  await page.goto(`http://localhost:${server.address().port}/?chapter=${chapter}`);
  await page.evaluate(() => {
    skipSplash(); state.titleOpen = false; restart(); state.muted = true;
    const goal = [...STORY_BY_ID.values()].find((n) => n.type === "end" && n.credits).id, dist = new Map([[String(goal), 0]]);
    const T = (n) => [n.nextStep, n.successNextStep, ...(n.choices || []).map((c) => c.nextStep), ...(n.statements || []).flatMap((s) => [s.contradictSuccessNextStep, s.pressNextStep])].filter((x) => x != null).map(String);
    for (let ch = true; ch;) { ch = false; for (const [id, n] of STORY_BY_ID) for (const t of T(n)) if (dist.has(t) && dist.get(t) + 1 < (dist.get(id) ?? 1e9)) { dist.set(id, dist.get(t) + 1); ch = true; } }
    const D = (x) => dist.get(String(x)) ?? 1e9;
    window.__seen = {};
    window.__step = () => {
      if (state.transitioning) return "wait"; const n = node();
      if (!state.typingDone) { advance(); return "typed"; }
      const c = (__seen[n.id] = (__seen[n.id] || 0) + 1);
      if (n.type === "choice") {
        let list = n.choices.filter((o) => !o.wrong && choiceVisible(o));
        const todo = list.filter((o) => o.doneEvidence && !choiceDone(o)); if (todo.length) list = todo;
        list.sort((a, b) => D(a.nextStep) - D(b.nextStep)); choose(n.choices.indexOf(list[(c - 1) % list.length]));
      } else if (n.type === "logic") n.correctPair.forEach(pickPiece);
      else if (n.type === "pinpoint") pinpointRegion(n.correctRegionId);
      else if (n.type === "evidencePrompt") present(n.correctEvidenceId);
      else if (n.type === "debate") { state.selectedStatement = state.debateIndex = n.statements.findIndex((s) => s.contradictEvidenceId); present(n.statements[state.debateIndex].contradictEvidenceId); }
      else if (n.type === "crossExamination" && showingTestimonyList(n)) {
        const best = n.statements.map((s, i) => [Math.min(s.contradictEvidenceId ? D(s.contradictSuccessNextStep) : 1e9, D(s.pressNextStep)), i]).sort((a, b) => a[0] - b[0])[0][1], s = n.statements[best];
        state.selectedStatement = best; if (s.contradictEvidenceId) present(s.contradictEvidenceId); else pressStatement();
      } else if (n.type === "end") return "end"; else advance();
      return "ok";
    };
  });
  const overflow = new Map(), missing = new Set(); let last = null, end = null, steps = 0;
  for (; steps < 12000; steps++) {
    const r = await page.evaluate(() => { const r = __step(), d = document.querySelector("#dialogue"), n = node(), s = debateScene(n); return { r, id: n.id, type: n.type, done: state.typingDone, over: state.typingDone && d ? d.scrollHeight - d.clientHeight : 0, text: state.typed, lives: state.lives, gain: n.evidenceGain, has: state.evidenceIds.length }; });
    if (r.done && r.over > 2) overflow.set(r.id, `${r.over}px ${r.text}`);
    if (shots && r.id !== last && (steps % 12 === 0 || !["dialogue"].includes(r.type))) { await page.waitForTimeout(350); await page.screenshot({ path: path.join(shots, `${String(steps).padStart(5, "0")}-${r.id}.jpg`), type: "jpeg", quality: 60 }); }
    last = r.id; end = r;
    if (r.r === "end") break;
    if (r.r === "wait") await page.waitForTimeout(3);
  }
  const visited = await page.evaluate(() => [Object.keys(__seen).length, STORY_BY_ID.size]);
  console.log(`끝: ${end.id} (${end.type}), 체력 ${end.lives}, 증거 ${end.has}, 지나간 장면 ${visited[0]}/${visited[1]}, 단계 ${steps}`);
  overflow.forEach((v, k) => console.log(`넘침 ${k}: ${v}`));
  errors.forEach((e) => console.log(`오류 ${e}`));
  await browser.close(); server.close();
  process.exitCode = end.r === "end" && !errors.length ? 0 : 1;
});
