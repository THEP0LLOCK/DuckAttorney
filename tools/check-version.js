/* 버전 검사기.
   실행: node tools/check-version.js
   - VERSION 형식이 맞는지, CHANGELOG.md 에 그 버전의 설명이 있는지 확인한다.
   - node tools/check-version.js --notes 는 그 버전의 설명만 출력한다(릴리스 본문으로 사용). */
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const version = fs.readFileSync(path.join(root, "VERSION"), "utf8").trim();
const changelog = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8").replace(/\r\n/g, "\n");

function fail(message) {
  console.error(`✗ ${message}`);
  process.exit(1);
}

if (!/^\d+\.\d+\.\d+(-(alpha|beta)\.\d+)?$/.test(version)) {
  fail(`VERSION "${version}" 형식이 잘못됨 (예: 1.0.1, 2.0.0-alpha.1)`);
}

// "## 1.0.0 (2026-07-18)" 같은 제목부터 다음 "## " 제목 전까지가 그 버전의 설명이다
const section = changelog.split(/^## /m).slice(1).find((s) => s.split(/\s/, 1)[0] === version);
if (!section) fail(`CHANGELOG.md 에 "## ${version}" 항목이 없음`);
const notes = section.slice(section.indexOf("\n") + 1).trim();
if (!notes) fail(`CHANGELOG.md 의 "## ${version}" 항목이 비어 있음`);

console.log(process.argv.includes("--notes") ? notes : `✓ 버전 ${version}`);
