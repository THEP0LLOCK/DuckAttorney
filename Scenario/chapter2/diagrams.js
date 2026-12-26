/* 챕터2 지목(pinpoint) 도면. 형식은 Scenario/diagrams.js 와 같다. 좌표는 viewBox 단위.
   추천 클릭 영역(regions)은 각 도면 위 주석에 적어 둔다. */
window.SCENARIO_DIAGRAMS = Object.assign({}, window.SCENARIO_DIAGRAMS, {

  /* 관리동 문을 안쪽에서 본 그림. 빗장이 세워진(열린) 상태.
     regions:
       hinge      경첩         x:9,  y:9,  w:15, h:14
       bar        세운 빗장     x:27, y:9,  w:15, h:21   (문짝의 작은 걸림턱 포함)
       pivot      빗장 축       x:27, y:31, w:15, h:11
       bracket    받침쇠       x:44, y:29, w:15, h:14
       gap        문 아래 틈    x:18, y:46, w:34, h:9
       window     쇠창살 창     x:80, y:9,  w:17, h:20
       thermostat 온도 조절기   x:62, y:11, w:16, h:15 */
  c2Latch: {
    viewBox: "0 0 100 60",
    svg: `
      <defs>
        <linearGradient id="c2lWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2740"/><stop offset="1" stop-color="#111c2e"/></linearGradient>
        <linearGradient id="c2lDoor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d4a34"/><stop offset="1" stop-color="#4a3826"/></linearGradient>
        <linearGradient id="c2lIron" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9c6da"/><stop offset="1" stop-color="#6d7c92"/></linearGradient>
        <linearGradient id="c2lSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3a68"/><stop offset="1" stop-color="#5b86b8"/></linearGradient>
      </defs>
      <rect x="0" y="0" width="100" height="60" fill="#0b1220"/>
      <rect x="2" y="6" width="96" height="47" fill="url(#c2lWall)" stroke="#4a5a72" stroke-width="0.4"/>
      <rect x="2" y="53" width="96" height="4" fill="#39424f" stroke="#6d747f" stroke-width="0.4"/>
      <path d="M12.5 53 V8 H50 V53 H46 V11.5 H16.5 V53 Z" fill="#3a2b1c" stroke="#8b6b46" stroke-width="0.4"/>
      <rect x="16.5" y="11.5" width="29.5" height="38" fill="url(#c2lDoor)" stroke="#8b6b46" stroke-width="0.5"/>
      <path d="M22.4 11.5V49.5 M28.3 11.5V49.5 M40.1 11.5V49.5" stroke="#2c2015" stroke-width="0.35"/>
      <rect x="16.5" y="49.5" width="29.5" height="3.5" fill="#050912"/>
      <path d="M17 51.3H45.6" stroke="#7fa8ff" stroke-width="0.3" stroke-dasharray="1.4 1"/>
      <path d="M31.2 47v2.1 M30.3 48.2l.9 1 .9-1 M31.2 55.6v-2.1 M30.3 54.4l.9-1 .9 1" stroke="#8fa2bd" stroke-width="0.35" fill="none"/>
      <g fill="#8fa2bd" stroke="#0b1220" stroke-width="0.25"><path d="M15 15h11l1.6 1.4-1.6 1.4H15z"/><path d="M15 41h11l1.6 1.4L26 43.8H15z"/><rect x="14.6" y="13.6" width="2.6" height="5.6" rx="0.6" fill="#b9c6da"/><rect x="14.6" y="39.6" width="2.6" height="5.6" rx="0.6" fill="#b9c6da"/></g>
      <g fill="#0b1220"><circle cx="20" cy="16.4" r="0.45"/><circle cx="24" cy="16.4" r="0.45"/><circle cx="20" cy="42.4" r="0.45"/><circle cx="24" cy="42.4" r="0.45"/></g>
      <rect x="31.2" y="31.6" width="6.8" height="9.4" rx="0.6" fill="#2b3648" stroke="#8fa2bd" stroke-width="0.35"/>
      <path d="M38.4 14.6 A21.6 21.6 0 0 1 54.6 33.4" stroke="#ffd76a" stroke-width="0.45" stroke-dasharray="1.6 1.2" fill="none"/><path d="M53.5 32.2l1.2 2 .9-2.2z" fill="#ffd76a"/>
      <rect x="33.1" y="14" width="3" height="22.4" rx="0.7" fill="url(#c2lIron)" stroke="#0b1220" stroke-width="0.35"/>
      <g stroke="#0b1220" stroke-width="0.3"><rect x="36.9" y="16.6" width="3.4" height="3.8" rx="0.4" fill="#2b3648" stroke="#8fa2bd"/><rect x="37.3" y="17.6" width="2.6" height="1.8" rx="0.4" fill="#b9c6da"/></g>
      <circle cx="34.6" cy="13.8" r="1.9" fill="#b9c6da" stroke="#0b1220" stroke-width="0.35"/>
      <circle cx="34.6" cy="36.4" r="2.7" fill="#8fa2bd" stroke="#0b1220" stroke-width="0.4"/><path d="M34.6 34.9l1.3.75v1.5l-1.3.75-1.3-.75v-1.5z" fill="#d6a94f" stroke="#5a3f12" stroke-width="0.25"/>
      <rect x="46.8" y="30.4" width="6.8" height="11.4" rx="0.6" fill="#2b3648" stroke="#8fa2bd" stroke-width="0.35"/>
      <path d="M48 32.4h1.7v5.2h1.5v-5.2h1.7v7.2H48z" fill="url(#c2lIron)" stroke="#0b1220" stroke-width="0.35"/>
      <rect x="64" y="17" width="12" height="7.6" rx="1" fill="#d7dccf" stroke="#4a5a72" stroke-width="0.4"/><rect x="65.2" y="18.4" width="7" height="4.6" rx="0.4" fill="#8fb58b"/><text x="68.7" y="22" fill="#10291a" font-size="3.2" font-weight="800" text-anchor="middle">35°</text><circle cx="74.2" cy="19.6" r="0.8" fill="#d8604a"/><circle cx="74.2" cy="22.2" r="0.8" fill="#4e86a8"/>
      <rect x="63" y="28" width="14" height="8" fill="#efe6cd" stroke="#8b6b46" stroke-width="0.3" transform="rotate(-2 70 32)"/><text x="70" y="31.4" fill="#b3261a" font-size="2.5" font-weight="800" text-anchor="middle">18도 고정</text><text x="70" y="34.6" fill="#222" font-size="2.2" font-weight="700" text-anchor="middle">손대면 벌금</text>
      <rect x="82" y="13.4" width="13" height="13.6" fill="url(#c2lSky)" stroke="#8b6b46" stroke-width="1"/><path d="M82.5 24.6q6.5-1.8 12 0v2H82.5z" fill="#dfe9f7"/>
      <path d="M84.6 13.6V26.8 M87.2 13.6V26.8 M89.8 13.6V26.8 M92.4 13.6V26.8 M82.4 20H94.6" stroke="#1a2230" stroke-width="0.8"/>
      <text x="50" y="4.4" fill="#8fa2bd" font-size="3" font-weight="700" text-anchor="middle">관리동 문 (안쪽에서 본 모습)</text>
    `
  },

  /* 점호 사진 도식.
     regions:
       wallClock  벽시계     x:10, y:7,  w:21, h:28
       wristWatch 손목시계   x:42, y:35, w:17, h:14
       window     창문       x:66, y:8,  w:27, h:18
       sofa       소파       x:73, y:28, w:21, h:15
       table      탁자       x:12, y:42, w:26, h:12 */
  c2Photo: {
    viewBox: "0 0 100 60",
    svg: `
      <defs>
        <linearGradient id="c2pWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4326"/><stop offset="1" stop-color="#8a5a33"/></linearGradient>
        <linearGradient id="c2pSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2145"/><stop offset="1" stop-color="#3e689a"/></linearGradient>
        <clipPath id="c2pClip"><rect x="6" y="4" width="88" height="50"/></clipPath>
      </defs>
      <rect x="0" y="0" width="100" height="60" fill="#0b1220"/>
      <rect x="4" y="2" width="92" height="57.4" rx="0.8" fill="#f1ebdc"/>
      <g clip-path="url(#c2pClip)">
        <rect x="6" y="4" width="88" height="50" fill="url(#c2pWall)"/>
        <path d="M6 10H94 M6 16H94 M6 22H94 M6 28H94 M6 34H94" stroke="#4a2c17" stroke-width="0.3"/>
        <path d="M6 40H94V54H6Z" fill="#4a2c18"/><path d="M6 40H94" stroke="#2c1a0e" stroke-width="0.8"/>
        <rect x="68.5" y="10" width="23" height="14.5" fill="url(#c2pSky)" stroke="#3a2213" stroke-width="1.1"/><path d="M69 21.5q11-2.4 22 0v2.6H69z" fill="#cfe0f5"/><path d="M80 10V24.5 M68.5 15H91.5" stroke="#3a2213" stroke-width="0.7"/><g fill="#fff"><circle cx="73" cy="13" r="0.4"/><circle cx="77" cy="18" r="0.5"/><circle cx="84" cy="13.4" r="0.5"/><circle cx="88" cy="18.6" r="0.4"/><circle cx="83" cy="19" r="0.35"/></g>
        <path d="M66.6 9.4h3.6q-1 8 .4 16h-4z M89.8 9.4h3.6v16h-4q1.4-8 .4-16z" fill="#8a3f2e" stroke="#4e2018" stroke-width="0.3"/>
        <g stroke="#26331f" stroke-width="0.4"><rect x="73" y="29.4" width="24" height="9" rx="1.6" fill="#5d7050"/><rect x="72" y="35" width="26" height="7.6" rx="1.6" fill="#6b8059"/><path d="M84.6 29.8V37" fill="none"/><rect x="75" y="31" width="6" height="5.6" rx="1" fill="#e8dcc0" stroke="#6e5a3a" transform="rotate(-9 78 34)"/></g>
        <path d="M52 4h12v2.6q-6 2-12 0z" fill="#e9dfc6" stroke="#3a2213" stroke-width="0.5"/><path d="M55 4v3.4 M58 4v3.7 M61 4v3.4" stroke="#3a2213" stroke-width="0.4"/>
        <circle cx="38.6" cy="26" r="9" fill="#ffc56a" opacity="0.28"/><path d="M38.6 29V46" stroke="#5a3a20" stroke-width="0.7"/><path d="M36.2 23h4.8l1.8 6.4h-8.4z" fill="#fff0cf" stroke="#5a3a20" stroke-width="0.4"/>
        <rect x="8" y="37.4" width="27" height="9" fill="#5a2f16" stroke="#24140a" stroke-width="0.4"/><rect x="7.4" y="36.6" width="28.2" height="1.3" fill="#6b3a1c" stroke="#24140a" stroke-width="0.3"/><path d="M17 38v8 M26 38v8" stroke="#24140a" stroke-width="0.35"/>
        <g stroke="#1c120a" stroke-width="0.25"><path d="M9 32.6h1.3v4H9z" fill="#2f5d62"/><path d="M10.4 32h1.3v4.6h-1.3z" fill="#44527a"/><path d="M11.8 32.8h1.3v3.8h-1.3z" fill="#c7913f"/><path d="M13.2 32.3h1.3v4.3h-1.3z" fill="#8b2f2a"/><rect x="26" y="33.4" width="6.6" height="3.2" rx="0.4" fill="#4b5d6c"/><rect x="28.7" y="34.2" width="1.3" height="1.4" rx="0.2" fill="#e2b34c"/></g>
        <path d="M10 14.6 20.5 6.4 31 14.6 29.6 16 20.5 9 11.4 16Z" fill="#8f3322" stroke="#2c1509" stroke-width="0.35"/><path d="M12.6 15.2 20.5 9 28.4 15.2V31H12.6Z" fill="#6b3a1c" stroke="#2c1509" stroke-width="0.4"/><rect x="18.7" y="10.6" width="3.6" height="3.5" fill="#1c0d07"/><path d="M19 10.9h1.4v2.9H19z M20.6 10.9H22v2.9h-1.4z" fill="#b23a26"/><circle cx="20.1" cy="12.4" r="0.2" fill="#d6a94f"/><circle cx="20.9" cy="12.4" r="0.2" fill="#d6a94f"/>
        <circle cx="20.5" cy="22" r="6.9" fill="#f7edd2" stroke="#d6a94f" stroke-width="0.9"/>
        <g fill="#2b170c" font-size="2.1" font-weight="800" text-anchor="middle"><text x="20.5" y="17.7">12</text><text x="25.8" y="22.75">3</text><text x="20.5" y="27.9">6</text><text x="15.3" y="22.75">9</text></g>
        <path d="M20.5 22 L16.8 21.35" stroke="#1a0f0a" stroke-width="1.15" stroke-linecap="round" transform="rotate(0)"/>
        <path d="M20.5 22 L25.35 24.8" stroke="#1a0f0a" stroke-width="0.7" stroke-linecap="round"/><circle cx="20.5" cy="22" r="0.7" fill="#d6a94f"/>
        <path d="M17.6 31v3.4 M20.5 31v5 M23.4 31v2.4" stroke="#d6a94f" stroke-width="0.25"/><circle cx="20.5" cy="36.4" r="1" fill="#d6a94f"/>
        <g stroke="#24140a" stroke-width="0.4"><path d="M12 44.6H34.6L38 48.6H8.6Z" fill="#a8673a"/><path d="M8.6 48.6H38V50.4H8.6Z" fill="#7a4524"/><path d="M11 50.4h2V55h-2z M33.6 50.4h2V55h-2z" fill="#5a2d13"/><path d="M17 43.4h3.2v3.2H17z" fill="#e9e2d2"/><path d="M26 43.6h3v3h-3z" fill="#7c9db5"/></g>
        <path d="M44.5 54 Q42.6 32 50.5 29.6 L62.5 29.6 Q71 32 69.6 54Z" fill="#4d5a3a" stroke="#1d2416" stroke-width="0.5"/><path d="M53 26h7.4v4.6l-3.7 3-3.7-3z" fill="#e0a578" stroke="#6b3f22" stroke-width="0.35"/>
        <path d="M50.8 19.4 Q50.4 28.6 56.7 29 Q63 28.6 62.6 19.4Z" fill="#f0b98c" stroke="#6b3f22" stroke-width="0.4"/><path d="M50.5 19.8 Q49.8 11.6 56.7 11.6 Q63.6 11.6 62.9 19.8 L62.2 16.6 Q56.7 14.4 51.2 16.6Z" fill="#1b1714"/><path d="M52.6 19.2h3 M57.9 19.2h3" stroke="#1b1714" stroke-width="0.55"/><circle cx="54.1" cy="21.2" r="0.5" fill="#1b1714"/><circle cx="59.4" cy="21.2" r="0.5" fill="#1b1714"/><g fill="#ffffff22" stroke="#dfe7ee" stroke-width="0.35"><rect x="52" y="20" width="4.2" height="2.7" rx="1.2"/><rect x="57.3" y="20" width="4.2" height="2.7" rx="1.2"/><path d="M56.2 21h1.1"/></g><path d="M55.4 25.4h2.8v1.2h-2.8z" fill="#7a2a22"/>
        <g fill="#39452a"><path d="M49 34l3 1.4-2 2.6z M54 48l4 1-2 3z M62 33l3 .6-1.4 2.6z M66 49l2.4 2-2.6 1.4z M47 50l3 1-2 2z"/></g><g fill="#7a6b4a"><path d="M59 35.6l2.4.6-1.6 1.6z M61 50.4l2.6.4-1.4 1.8z"/></g>
        <path d="M47.6 31 L40.6 34.2 Q38.4 33 40 30.4 L46.4 23.4 L49 25.6 L45.4 29.6 L50.6 29.8Z" fill="#4d5a3a" stroke="#1d2416" stroke-width="0.5"/><path d="M46.2 23.6 L50.6 18.4 Q52 17.8 51.8 19.2 L48.8 25.6Z" fill="#f0b98c" stroke="#6b3f22" stroke-width="0.4"/>
        <path d="M57 38.4 L78 40.4 Q80 44.4 77.6 48.4 L57 46.6Z" fill="#5a6845" stroke="#1d2416" stroke-width="0.5"/><path d="M63 40l3 2-2 3z M70 41l3 3-3 3z M74.6 42l2 1-1 3z" fill="#39452a"/>
        <path d="M57.4 39.2 L46 38.2 Q38.8 37.6 38.6 41.8 Q38.6 46.6 45 46.6 L57.4 46Z" fill="#f0b98c" stroke="#6b3f22" stroke-width="0.45"/><path d="M39 40.6h3.4 M38.8 42.6h3.6 M39.4 44.6h3.4" stroke="#6b3f22" stroke-width="0.35"/>
        <rect x="46.6" y="37" width="10" height="10.4" rx="1.6" fill="#1e2328" stroke="#0a0c0f" stroke-width="0.4"/><rect x="47.5" y="39.4" width="8.2" height="5.4" rx="0.4" fill="#c4d6ae"/><text x="51.6" y="43.2" fill="#141b12" font-size="3" font-weight="800" text-anchor="middle" font-family="monospace">22:00</text>
      </g>
      <rect x="6" y="4" width="88" height="50" fill="none" stroke="#2a2017" stroke-width="0.4"/>
      <text x="50" y="58.2" fill="#22252e" font-size="3.6" font-weight="800" text-anchor="middle">점호!</text>
    `
  }

});
