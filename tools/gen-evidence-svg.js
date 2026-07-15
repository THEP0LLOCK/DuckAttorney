/* 증거 플레이스홀더 SVG 생성기.
   실제 아트가 준비되면 Source/Evidence/<id>.png 를 넣고
   Scenario/evidence.js 의 img 필드만 바꾸면 된다.
   실행: node tools/gen-evidence-svg.js */
"use strict";
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "Source", "Evidence");

/* type: report(감식/공문서) | photo(현장 사진) | note(수첩) | diagram(도면) | object(압수물) */
const ITEMS = {
  forensicReport: { type: "report", icon: "🩸", title: "혈흔 감식 결과서", org: "덕몽어스 경찰청 감식과" },
  confession: { type: "report", icon: "📄", title: "자백 내역서", org: "덕몽어스 지방검찰청" },
  songJingyuBag: { type: "object", icon: "🎒", title: "송진규의 가방", org: "압수물 No.7" },
  bottleAnalysis: { type: "report", icon: "🧪", title: "물병 성분 감식 결과", org: "국립과학수사연구원" },
  rockAnalysis: { type: "report", icon: "🪨", title: "현장 바위 재질 감식", org: "국립과학수사연구원" },
  medicalOpinion: { type: "report", icon: "🩺", title: "혈흔량 소견서", org: "덕몽어스 의료원" },
  detectiveOfficePhoto: { type: "photo", icon: "🕵️", title: "송진규 탐정 사무소", org: "수사 자료 사진" },
  investigationNote: { type: "note", icon: "📓", title: "송진규의 조사 노트", org: "증거 압수 No.12" },
  mysteryNote: { type: "note", icon: "📔", title: "수상한 인물의 노트", org: "증거 압수 No.13" },
  sitephoto: { type: "photo", icon: "⛰️", title: "현장 사진 — 계곡 바위", org: "현장 감식반 촬영" },
  elevatorInspection: { type: "report", icon: "🛗", title: "엘리베이터 정기점검표", org: "법원 시설관리팀" },
  securityWeightLog: { type: "report", icon: "⚖️", title: "보안검색 하중 기록", org: "법원 보안과" },
  elevatorOperationLog: { type: "report", icon: "📈", title: "호출·운행 기록", org: "승강기 관제 시스템" },
  emergencyAutopsy: { type: "report", icon: "🩺", title: "긴급 검시 보고", org: "덕몽어스 검시소" },
  duplicateKey: { type: "object", icon: "🗝️", title: "기계실 복제 열쇠", org: "압수물 No.21" },
  deathTimeReport: { type: "report", icon: "⏱️", title: "사망 추정 시각 보고서", org: "덕몽어스 검시소" },
  lockStructure: { type: "diagram", icon: "🔒", title: "상부 점검구 잠금 구조", org: "승강기 설계 도면" },
  bodyTiedPhoto: { type: "photo", icon: "📸", title: "시신 결속 흔적", org: "현장 감식반 촬영" },
  witnessRoomVideo: { type: "photo", icon: "📹", title: "법원 로비 CCTV", org: "08:12:04 — CAM 03" }
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const ruled = (x, y, w, n, gap, color) =>
  Array.from({ length: n }, (_, i) =>
    `<rect x="${x}" y="${y + i * gap}" width="${w - (i % 3) * 40}" height="7" rx="3.5" fill="${color}"/>`).join("");

function report({ icon, title, org }) {
  return `
  <rect x="90" y="46" width="620" height="512" rx="8" fill="#efe8d6" stroke="#b9ac8d" stroke-width="3"/>
  <rect x="90" y="46" width="620" height="74" rx="8" fill="#2c3e5d"/>
  <rect x="90" y="104" width="620" height="16" fill="#c8931f"/>
  <text x="126" y="96" font-size="30" font-weight="800" fill="#f4ead0" font-family="sans-serif">${esc(org)}</text>
  <text x="128" y="188" font-size="44" font-weight="900" fill="#25314a" font-family="sans-serif">${esc(title)}</text>
  <line x1="126" y1="212" x2="672" y2="212" stroke="#b9ac8d" stroke-width="3"/>
  ${ruled(128, 248, 544, 7, 38, "#c9bfa4")}
  <circle cx="618" cy="470" r="52" fill="none" stroke="#c0392b" stroke-width="5" opacity=".85"/>
  <text x="618" y="484" font-size="34" font-weight="900" fill="#c0392b" text-anchor="middle" font-family="serif" opacity=".85">確認</text>
  <text x="626" y="560" font-size="110" text-anchor="middle" font-family="sans-serif">${icon}</text>`;
}

function photo({ icon, title, org }) {
  return `
  <rect x="96" y="40" width="608" height="524" rx="6" fill="#f2efe6" stroke="#cfc8b4" stroke-width="3"/>
  <rect x="128" y="72" width="544" height="380" fill="#182233"/>
  <rect x="128" y="72" width="544" height="380" fill="url(#scan)"/>
  <text x="400" y="300" font-size="150" text-anchor="middle" font-family="sans-serif">${icon}</text>
  <rect x="140" y="84" width="180" height="34" fill="#000a"/>
  <text x="150" y="109" font-size="22" font-weight="800" fill="#7fe07f" font-family="monospace">● REC</text>
  <text x="400" y="502" font-size="36" font-weight="900" fill="#31405c" text-anchor="middle" font-family="sans-serif">${esc(title)}</text>
  <text x="400" y="540" font-size="24" font-weight="700" fill="#8a8467" text-anchor="middle" font-family="sans-serif">${esc(org)}</text>`;
}

function note({ icon, title, org }) {
  return `
  <rect x="150" y="44" width="500" height="516" rx="14" fill="#4c3a28" stroke="#2e2216" stroke-width="4"/>
  <rect x="150" y="44" width="70" height="516" rx="14" fill="#382a1c"/>
  ${Array.from({ length: 9 }, (_, i) => `<circle cx="185" cy="${92 + i * 54}" r="9" fill="#141414" stroke="#907b5c" stroke-width="3"/>`).join("")}
  <rect x="252" y="120" width="360" height="120" rx="6" fill="#e8dfc8"/>
  <text x="432" y="172" font-size="34" font-weight="900" fill="#3d3022" text-anchor="middle" font-family="sans-serif">${esc(title)}</text>
  <text x="432" y="212" font-size="22" font-weight="700" fill="#77694d" text-anchor="middle" font-family="sans-serif">${esc(org)}</text>
  ${ruled(252, 292, 360, 5, 42, "#00000030")}
  <text x="560" y="540" font-size="96" text-anchor="middle" font-family="sans-serif">${icon}</text>`;
}

function diagram({ icon, title, org }) {
  return `
  <rect x="80" y="40" width="640" height="524" rx="8" fill="#0f2a4d" stroke="#3f6da8" stroke-width="3"/>
  <g stroke="#ffffff14" stroke-width="1">${Array.from({ length: 15 }, (_, i) => `<line x1="${120 + i * 40}" y1="60" x2="${120 + i * 40}" y2="544"/>`).join("")}
  ${Array.from({ length: 12 }, (_, i) => `<line x1="100" y1="${80 + i * 40}" x2="700" y2="${80 + i * 40}"/>`).join("")}</g>
  <rect x="300" y="140" width="200" height="280" fill="none" stroke="#9fd0ff" stroke-width="4"/>
  <rect x="330" y="120" width="140" height="20" fill="none" stroke="#ffd873" stroke-width="4"/>
  <path d="M470 130 h64 v18" fill="none" stroke="#ff8080" stroke-width="5"/>
  <circle cx="534" cy="158" r="10" fill="none" stroke="#ff8080" stroke-width="5"/>
  <text x="400" y="490" font-size="34" font-weight="900" fill="#cfe6ff" text-anchor="middle" font-family="sans-serif">${esc(title)}</text>
  <text x="400" y="528" font-size="22" font-weight="700" fill="#7fa8d8" text-anchor="middle" font-family="sans-serif">${esc(org)}</text>
  <text x="160" y="120" font-size="64" font-family="sans-serif">${icon}</text>`;
}

function object({ icon, title, org }) {
  return `
  <rect x="170" y="60" width="460" height="490" rx="10" fill="#233043cc" stroke="#8fa5c4" stroke-width="4"/>
  <rect x="170" y="60" width="460" height="46" rx="10" fill="#31445f"/>
  <text x="400" y="94" font-size="26" font-weight="900" fill="#ffd873" text-anchor="middle" font-family="sans-serif" letter-spacing="6">EVIDENCE</text>
  <line x1="200" y1="130" x2="600" y2="130" stroke="#8fa5c4" stroke-width="3" stroke-dasharray="14 8"/>
  <text x="400" y="330" font-size="170" text-anchor="middle" font-family="sans-serif">${icon}</text>
  <rect x="230" y="420" width="340" height="92" rx="6" fill="#e8dfc8"/>
  <text x="400" y="460" font-size="30" font-weight="900" fill="#33290f" text-anchor="middle" font-family="sans-serif">${esc(title)}</text>
  <text x="400" y="496" font-size="20" font-weight="700" fill="#77694d" text-anchor="middle" font-family="sans-serif">${esc(org)}</text>`;
}

const BODY = { report, photo, note, diagram, object };

let count = 0;
for (const [id, item] of Object.entries(ITEMS)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 604">
<defs>
 <linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1b2740"/><stop offset="1" stop-color="#0a1020"/>
 </linearGradient>
 <pattern id="scan" width="6" height="6" patternUnits="userSpaceOnUse">
  <rect width="6" height="6" fill="none"/><rect y="4" width="6" height="2" fill="#ffffff0a"/>
 </pattern>
</defs>
<rect width="800" height="604" fill="url(#bgG)"/>
${BODY[item.type](item)}
<text x="784" y="592" font-size="16" font-weight="700" fill="#5d6f8c" text-anchor="end" font-family="monospace">DUCK ATTORNEY — ${esc(id)}</text>
</svg>`;
  fs.writeFileSync(path.join(OUT, `${id}.svg`), svg, "utf8");
  count++;
}
console.log(`generated ${count} svg -> ${OUT}`);
