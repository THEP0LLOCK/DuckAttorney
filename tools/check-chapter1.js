/* 챕터1 보존 검사기.
   실행: node tools/check-chapter1.js
   - tools/chapter1.lock.json 에 적힌 챕터1 파일이 사라지거나 바뀌었는지 확인한다.
   - 챕터1을 일부러 고쳤다면 node tools/check-chapter1.js --update 로 기록을 갱신한다.
     (이미 목록에 있는 파일만 갱신하므로 챕터2 파일이 섞여 들어가지 않는다) */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.resolve(__dirname, "..");
const lockPath = path.join(__dirname, "chapter1.lock.json");
const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));

function hash(rel) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) return null;
  let data = fs.readFileSync(file);
  // 윈도우에서 줄바꿈이 CRLF로 바뀌어도 같은 내용으로 본다
  if (/\.(js|svg|txt|md)$/i.test(rel)) data = data.toString("utf8").replace(/\r\n/g, "\n");
  return crypto.createHash("sha256").update(data).digest("hex");
}

const missing = [];
const changed = [];
const current = {};
for (const [rel, expected] of Object.entries(lock)) {
  const actual = hash(rel);
  if (actual === null) { missing.push(rel); continue; }
  current[rel] = actual;
  if (actual !== expected) changed.push(rel);
}

if (process.argv.includes("--update")) {
  fs.writeFileSync(lockPath, JSON.stringify(current, null, 2) + "\n");
  console.log(`챕터1 기록 갱신: 변경 ${changed.length}개, 삭제 ${missing.length}개`);
} else if (missing.length || changed.length) {
  console.log("✗ 챕터1 파일이 달라졌습니다:");
  missing.forEach((f) => console.log(`   - 없어짐: ${f}`));
  changed.forEach((f) => console.log(`   - 바뀜: ${f}`));
  console.log("일부러 고친 것이라면 node tools/check-chapter1.js --update 를 실행해 함께 커밋하세요.");
  process.exitCode = 1;
} else {
  console.log(`✓ 챕터1 파일 ${Object.keys(lock).length}개가 그대로입니다`);
}
