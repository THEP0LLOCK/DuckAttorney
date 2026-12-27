/* 시나리오 그래프 무결성 검증기.
   실행: node tools/validate.js      (모든 챕터)
         node tools/validate.js 2    (챕터 하나만)
   - Scenario/chapters.js 에 적힌 순서대로 챕터의 파일을 로드해
     window.SCENARIO_STORY / window.SCENARIO_EVIDENCE 를 구성한 뒤 점검한다. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const sandbox = { window: {}, console };
sandbox.window.SCENARIO_EVIDENCE = {};
vm.createContext(sandbox);

function load(rel) {
  const code = fs.readFileSync(path.join(root, rel), "utf8");
  vm.runInContext(code, sandbox, { filename: rel });
}

load("Scenario/chapters.js");
const chapters = sandbox.window.GAME_CHAPTERS;
const chapterId = process.argv[2];

// 챕터 번호가 없으면 챕터마다 따로 실행한다(전역 변수가 섞이지 않게).
if (chapterId === undefined) {
  const saveKeys = Object.values(chapters).map((c) => c.saveKey);
  if (saveKeys.some((k) => !k) || new Set(saveKeys).size !== saveKeys.length) {
    console.log("✗ chapters.js: saveKey 가 없거나 챕터끼리 겹침");
    process.exitCode = 1;
  }
  for (const id of Object.keys(chapters)) {
    const run = spawnSync(process.execPath, [__filename, id], { stdio: "inherit" });
    if (run.status !== 0) process.exitCode = 1;
  }
  return;
}
if (!chapters[chapterId]) {
  console.log(`✗ chapters.js 에 챕터 "${chapterId}" 가 없음`);
  process.exitCode = 1;
  return;
}
console.log(`\n=== 챕터 ${chapterId}: ${chapters[chapterId].title} ===`);
chapters[chapterId].scripts.forEach(load);

const story = sandbox.window.SCENARIO_STORY;
const evidence = sandbox.window.SCENARIO_EVIDENCE;
const diagrams = sandbox.window.SCENARIO_DIAGRAMS || {};

const problems = [];
const warn = [];

// 1) id 수집 + 중복 검사
const byId = new Map();
story.forEach((n, i) => {
  const id = String(n.id);
  if (byId.has(id)) problems.push(`중복 id: "${id}" (인덱스 ${byId.get(id).__i} 와 ${i})`);
  n.__i = i;
  byId.set(id, n);
});

function targets(n) {
  const out = [];
  const push = (v) => { if (v !== undefined && v !== null) out.push(String(v)); };
  push(n.nextStep);
  push(n.successNextStep);
  push(n.incorrectNextStep);
  (n.choices || []).forEach((c) => push(c.nextStep));
  (n.statements || []).forEach((s) => { push(s.pressNextStep); push(s.contradictSuccessNextStep); });
  return out;
}

// 2) 끊긴 링크 + 증거 참조 검사
story.forEach((n) => {
  const id = String(n.id);
  targets(n).forEach((t) => {
    if (!byId.has(t)) problems.push(`끊긴 링크: 노드 "${id}" → 존재하지 않는 "${t}"`);
  });
  if (n.type === "evidencePrompt") {
    if (!n.correctEvidenceId) problems.push(`노드 "${id}": evidencePrompt 인데 correctEvidenceId 없음`);
    else if (!evidence[n.correctEvidenceId]) problems.push(`노드 "${id}": correctEvidenceId "${n.correctEvidenceId}" 가 증거 DB에 없음`);
  }
  if (n.type === "logic") {
    const pieceIds = (n.pieces || []).map((p) => String(p.id));
    if (pieceIds.length < 3) problems.push(`노드 "${id}": logic 인데 사고 조각이 ${pieceIds.length}개뿐 (오답 후보가 필요)`);
    const pair = n.correctPair || [];
    if (pair.length !== 2) problems.push(`노드 "${id}": logic 의 correctPair 는 2개여야 함 (현재 ${pair.length}개)`);
    pair.forEach((p) => { if (!pieceIds.includes(String(p))) problems.push(`노드 "${id}": correctPair "${p}" 가 pieces 에 없음`); });
    if (!n.successNextStep) problems.push(`노드 "${id}": logic 인데 successNextStep 없음`);
  }
  if (n.type === "pinpoint") {
    const regionIds = (n.regions || []).map((r) => String(r.id));
    if (!diagrams[n.diagram]) problems.push(`노드 "${id}": diagram "${n.diagram}" 가 SCENARIO_DIAGRAMS 에 없음`);
    if (regionIds.length < 3) problems.push(`노드 "${id}": pinpoint 인데 지목 영역이 ${regionIds.length}개뿐`);
    if (!regionIds.includes(String(n.correctRegionId))) problems.push(`노드 "${id}": correctRegionId "${n.correctRegionId}" 가 regions 에 없음`);
    if (!n.successNextStep) problems.push(`노드 "${id}": pinpoint 인데 successNextStep 없음`);
  }
  if (n.type === "debate") {
    const lines = n.statements || [];
    if (new Set(lines.map((s) => s.character)).size < 2) problems.push(`노드 "${id}": debate 인데 말하는 사람이 2명 미만`);
    if (!lines.some((s) => s.contradictEvidenceId && s.contradictSuccessNextStep)) problems.push(`노드 "${id}": debate 인데 증거로 반박할 수 있는 발언이 없음`);
    lines.forEach((s) => { if (!s.weakPoint || !String(s.text).includes(s.weakPoint)) problems.push(`노드 "${id}": 발언 "${s.text}" 의 weakPoint 가 비었거나 문장 안에 없음`); });
  }
  (n.statements || []).forEach((s) => {
    if (s.contradictEvidenceId && !evidence[s.contradictEvidenceId]) {
      problems.push(`노드 "${id}" 진술 "${s.id}": contradictEvidenceId "${s.contradictEvidenceId}" 가 증거 DB에 없음`);
    }
  });
  if (n.evidenceGain && !evidence[n.evidenceGain]) {
    problems.push(`노드 "${id}": evidenceGain "${n.evidenceGain}" 가 증거 DB에 없음`);
  }
  // 종단 노드가 아닌데 나갈 링크가 없으면 경고
  if (n.type !== "end") {
    const outs = targets(n);
    if (outs.length === 0) warn.push(`노드 "${id}" (${n.type}) 에 다음 단계가 없음(막다른 길일 수 있음)`);
  }
});

// 2a) 챕터2부터는 id 앞에 챕터 번호를 붙인다(예: c2-d1-001, c2SealPhoto). 챕터1과 그림·기록이 섞이지 않게 한다.
if (chapterId !== "1") {
  const prefix = `c${chapterId}`;
  [...byId.keys()].filter((id) => !id.startsWith(`${prefix}-`)).forEach((id) => problems.push(`장면 id "${id}" 가 "${prefix}-" 로 시작하지 않음`));
  Object.keys(evidence).filter((id) => !id.startsWith(prefix)).forEach((id) => problems.push(`증거 id "${id}" 가 "${prefix}" 로 시작하지 않음`));
}

// 2b) 저장 마이그레이션 afterNodeId 검사: 노드가 존재하고 실제로 그 증거를 지급하는지
const migrations = sandbox.window.SCENARIO_EVIDENCE_MIGRATIONS || [];
migrations.forEach((m) => {
  const mnode = byId.get(String(m.afterNodeId));
  if (!mnode) problems.push(`마이그레이션: afterNodeId "${m.afterNodeId}" (${m.evidenceId}) 노드가 없음`);
  else if (mnode.evidenceGain !== m.evidenceId) warn.push(`마이그레이션: "${m.afterNodeId}" 는 "${m.evidenceId}" 를 지급하지 않음(실제: ${mnode.evidenceGain || "없음"})`);
  if (!evidence[m.evidenceId]) problems.push(`마이그레이션: 증거 "${m.evidenceId}" 가 DB에 없음`);
});

// 3) 도달 가능성 (시작 노드부터 BFS)
const start = String(story[0].id);
const seen = new Set([start]);
const queue = [start];
// gameOver(유죄/BAD END) 노드는 정적 링크가 아니라 목숨 소진 시 런타임(GUILTY_NODE_ID)으로 진입하므로 도달 가능으로 간주한다.
story.forEach((n) => { if (n.gameOver) { const id = String(n.id); if (!seen.has(id)) { seen.add(id); queue.push(id); } } });
while (queue.length) {
  const cur = byId.get(queue.shift());
  if (!cur) continue;
  targets(cur).forEach((t) => { if (!seen.has(t) && byId.has(t)) { seen.add(t); queue.push(t); } });
}
const unreachable = [...byId.keys()].filter((id) => !seen.has(id));

// 4) 증거 획득 순서 vs 정답 증거 사용 (해당 증거를 얻기 전에 정답으로 요구하는지 대략 점검)
const gainOrder = new Map();
story.forEach((n, i) => { if (n.evidenceGain && !gainOrder.has(n.evidenceGain)) gainOrder.set(n.evidenceGain, i); });

console.log(`노드 수: ${story.length}, 증거 수: ${Object.keys(evidence).length}`);
console.log(`도달 가능 노드: ${seen.size} / ${byId.size}`);
console.log("");

if (unreachable.length) {
  console.log(`⚠ 도달 불가 노드 ${unreachable.length}개:`);
  unreachable.forEach((id) => console.log(`   - ${id}`));
  console.log("");
}
if (warn.length) {
  console.log(`⚠ 경고 ${warn.length}개:`);
  warn.forEach((w) => console.log(`   - ${w}`));
  console.log("");
}
if (problems.length) {
  console.log(`✗ 오류 ${problems.length}개:`);
  problems.forEach((p) => console.log(`   - ${p}`));
  process.exitCode = 1;
} else {
  console.log("✓ 치명적 오류 없음 (끊긴 링크/중복 id/미존재 증거 없음)");
}
