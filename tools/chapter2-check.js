/* 챕터2 대본 검사기. 실행: node tools/chapter2-check.js [part1|part2|part3|all]
   validate.js 가 보지 않는 것(글자 수, 배경·표정·음악 키, 이름 토큰)을 검사한다. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const root = path.resolve(__dirname, "..");
const which = process.argv[2] || "all";
const parts = which === "all" ? ["part1", "part2", "part3"] : [which];
const sandbox = { window: {}, console };
vm.createContext(sandbox);
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(root, "Scenario/chapter2", rel), "utf8"), sandbox, { filename: rel });
["cast.js", "config.js", "diagrams.js", "evidence.js"].forEach(load);
sandbox.window.SCENARIO_STORY = [];
parts.forEach((p) => load(`${p}.js`));
load("finish.js");

const w = sandbox.window;
const cast = w.CHAPTER2_CAST;
const story = w.SCENARIO_STORY;
const ids = new Set(story.map((n) => String(n.id)));
const issues = [];
const say = (n, text) => issues.push(`${n.id}: ${text}`);
const backgrounds = new Set([...Object.keys(w.SCENARIO_BACKGROUNDS), "black"]);
const names = Object.values(cast).filter((c) => c.given !== "마두팔").map((c) => c.given);
const source = parts.map((p) => fs.readFileSync(path.join(root, "Scenario/chapter2", `${p}.js`), "utf8")).join("\n").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
names.forEach((name) => { if (source.includes(name)) issues.push(`본문에 이름 "${name}" 을 직접 씀. 토큰을 쓸 것`); });

const line = (n, text, max, what) => {
  if (!text) return;
  if ([...text].length > max) say(n, `${what} ${[...text].length}자(최대 ${max}): ${text}`);
  if (/\{\w+/.test(text)) say(n, `바뀌지 않은 토큰: ${text}`);
};
const actor = (n, character, emotion) => {
  if (!character || character === "narrator" || character === "gallery") return;
  if (!cast[character]) say(n, `없는 인물 "${character}"`);
  else if (emotion && !cast[character].emotions[emotion]) say(n, `"${character}" 에게 없는 표정 "${emotion}"`);
};
const link = (n, id) => {
  if (id === undefined || id === null || ids.has(String(id))) return;
  const other = String(id).match(/^c2-(p[123])-001$/);
  if (which !== "all" && other) return;
  say(n, `없는 장면으로 연결됨 "${id}"`);
};
for (const n of story) {
  if (!backgrounds.has(n.background)) say(n, `없는 배경 "${n.background}"`);
  if (n.bgm && !w.SCENARIO_BGM_TRACKS[n.bgm]) say(n, `없는 음악 "${n.bgm}"`);
  if (n.type !== "debate") actor(n, n.character, n.emotion);
  line(n, n.text, 75, "글");
  [n.nextStep, n.successNextStep, n.incorrectNextStep].forEach((id) => link(n, id));
  (n.choices || []).forEach((c) => {
    link(n, c.nextStep); line(n, c.label, 40, "선택지");
    if (c.nextStep === undefined && !c.wrong) say(n, `선택지 "${c.label}" 에 nextStep 이 없음`);
    [...(c.needsEvidence || []), c.doneEvidence].filter(Boolean).forEach((e) => { if (!w.SCENARIO_EVIDENCE[e]) say(n, `없는 증거 "${e}"`); });
  });
  (n.statements || []).forEach((s) => {
    link(n, s.pressNextStep); link(n, s.contradictSuccessNextStep);
    line(n, s.text, n.type === "debate" ? 58 : 55, "발언"); line(n, s.pressText, 75, "추궁 대답");
    if (n.type === "debate") actor(n, s.character, s.emotion);
  });
}
console.log(`장면 ${story.length}개, 글자 ${story.reduce((sum, n) => sum + (n.text || "").length, 0)}자`);
issues.forEach((i) => console.log(` - ${i}`));
console.log(issues.length ? `✗ 고칠 것 ${issues.length}개` : "✓ 문제 없음");
process.exitCode = issues.length ? 1 : 0;
