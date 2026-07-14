/* =====================================================================
   지목(pinpoint) 노드용 도면 정의.

   window.SCENARIO_DIAGRAMS[키] = { viewBox, svg }
     - viewBox : SVG viewBox 문자열
     - svg     : 배경 그림(도형)만. 클릭 영역(region)은 노드 쪽 regions에서 정의한다.

   시나리오 노드 예시:
     { id:"...", type:"pinpoint", text:"...", diagram:"elevatorShaft",
       regions:[{ id:"cageTop", label:"케이지 위", x:34, y:31, w:24, h:4 }, ...],
       correctRegionId:"cageTop", successNextStep:"...",
       regionFail:{ pit:"승강로 바닥은 케이지와 함께 움직이지 않는다." },
       failText:"그곳의 무게는 객실에 실리지 않는다." }
   좌표는 viewBox 단위(퍼센트가 아님)를 그대로 쓴다.
===================================================================== */
window.SCENARIO_DIAGRAMS = Object.assign({}, window.SCENARIO_DIAGRAMS, {

  /* 계곡 단면 — 다리 / 절벽 / 혈흔이 남은 바위 / 강 / 자갈밭 */
  valley: {
    viewBox: "0 0 100 60",
    svg: `
      <defs>
        <linearGradient id="vSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#16233b"/><stop offset="1" stop-color="#0b1220"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="100" height="60" fill="url(#vSky)"/>
      <path d="M0 18 L20 18 L26 30 L26 60 L0 60 Z" fill="#2a3444" stroke="#4a5a72" stroke-width="0.4"/>
      <path d="M100 16 L78 16 L72 29 L72 60 L100 60 Z" fill="#2a3444" stroke="#4a5a72" stroke-width="0.4"/>
      <rect x="20" y="15" width="60" height="2.4" fill="#5d4a34" stroke="#8b6b46" stroke-width="0.3"/>
      <line x1="20" y1="15" x2="20" y2="10" stroke="#8b6b46" stroke-width="0.5"/>
      <line x1="80" y1="15" x2="80" y2="10" stroke="#8b6b46" stroke-width="0.5"/>
      <line x1="20" y1="10" x2="80" y2="10" stroke="#8b6b46" stroke-width="0.4"/>
      <path d="M26 52 Q50 47 72 52 L72 60 L26 60 Z" fill="#16324d" stroke="#2d5b86" stroke-width="0.4"/>
      <path d="M30 51 Q40 49 50 51" stroke="#3f7cb0" stroke-width="0.3" fill="none"/>
      <path d="M55 52 Q64 50 70 52" stroke="#3f7cb0" stroke-width="0.3" fill="none"/>
      <ellipse cx="46" cy="44" rx="11" ry="5.5" fill="#4a4f57" stroke="#6d747f" stroke-width="0.4"/>
      <path d="M40 41 q3 1.5 6 0.4 q2 2 5 0.6" stroke="#8d2020" stroke-width="1.1" fill="none" stroke-linecap="round"/>
      <ellipse cx="43" cy="43.6" rx="1.5" ry="0.7" fill="#8d2020"/>
      <path d="M60 47 l4 0 l1.5 2 l-6 0 Z" fill="#3d434c"/>
      <path d="M31 46 l5 0 l1.6 2.2 l-7.5 0 Z" fill="#3d434c"/>
      <text x="50" y="8" fill="#8fa2bd" font-size="3" font-weight="700" text-anchor="middle">계곡 현장 단면도</text>
    `
  },

  /* 승강로 단면 — 기계실 / 최상층 점검 발판 / 케이지(객실) / 케이지 위 / 균형추 / 승강로 바닥 */
  elevatorShaft: {
    viewBox: "0 0 100 60",
    svg: `
      <rect x="0" y="0" width="100" height="60" fill="#0b1220"/>
      <rect x="24" y="4" width="52" height="52" fill="#111c2e" stroke="#4a5a72" stroke-width="0.5"/>
      <rect x="24" y="4" width="52" height="7" fill="#1b2740" stroke="#4a5a72" stroke-width="0.4"/>
      <circle cx="36" cy="7.5" r="1.8" fill="none" stroke="#8fa2bd" stroke-width="0.5"/>
      <circle cx="36" cy="7.5" r="0.5" fill="#8fa2bd"/>
      <rect x="42" y="6" width="10" height="3" fill="#2b3a55" stroke="#8fa2bd" stroke-width="0.3"/>
      <line x1="36" y1="9.3" x2="36" y2="16" stroke="#8fa2bd" stroke-width="0.4"/>
      <line x1="36" y1="16" x2="46" y2="16" stroke="#8fa2bd" stroke-width="0.4"/>
      <rect x="26" y="13" width="18" height="1.4" fill="#3c4a5f" stroke="#6d7c92" stroke-width="0.3"/>
      <rect x="36" y="16" width="20" height="1.2" fill="#5b6980"/>
      <rect x="36" y="17.2" width="20" height="14" fill="#1d2c44" stroke="#7fa8ff" stroke-width="0.5"/>
      <rect x="44" y="22" width="4" height="9" fill="#0d1626" stroke="#7fa8ff" stroke-width="0.3"/>
      <rect x="68" y="18" width="5" height="12" fill="#39424f" stroke="#6d747f" stroke-width="0.4"/>
      <line x1="70.5" y1="11" x2="70.5" y2="18" stroke="#8fa2bd" stroke-width="0.4"/>
      <rect x="24" y="50" width="52" height="6" fill="#1a2233" stroke="#4a5a72" stroke-width="0.4"/>
      <line x1="26" y1="53" x2="74" y2="53" stroke="#39424f" stroke-width="0.4" stroke-dasharray="2 2"/>
      <text x="50" y="59" fill="#8fa2bd" font-size="2.6" font-weight="700" text-anchor="middle">법원 승강로 단면도</text>
      <text x="79" y="8.6" fill="#7f8ea6" font-size="2.4" font-weight="700">기계실</text>
      <text x="79" y="24" fill="#7f8ea6" font-size="2.4" font-weight="700">균형추</text>
    `
  }

});
