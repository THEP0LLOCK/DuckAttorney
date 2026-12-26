// 그릴 그림 목록
const BG = (id, scene, o = {}) => ({ id, scene, w: 1672, h: 941, out: `Source/Env/Chapter2/${id}.jpg`, ...o });
const C1 = [[-.2, 1.5, 2.75], [-.32, 1.3, -2.6], 50], C2 = [[-.85, 1.42, 2.75], [-.95, 1.36, -2.6], 45];
module.exports = [
  BG('pension-living-0920', 'living', { time: [9, 20] }),
  BG('pension-living-morning', 'living', { time: [8, 14], morning: true }),
  ...[['1100', 11, 0], ['1200', 12, 0], ['0850', 8, 50]].map(([n, h, m]) => BG('pension-living-' + n, 'living', { time: [h, m], ...(m ? {} : { game: true, cam: { p: [0, 1.05, 2.75], t: [0, 1.12, -2.6], fov: 43 } }) })),
  BG('pension-living-noon', 'living', { time: [12, 10], morning: true, noon: true, cam: { p: [0, 1.05, 2.75], t: [0, 1.12, -2.6], fov: 43 } }), BG('pension-living-noon-game', 'living', { time: [12, 10], morning: true, noon: true, game: 'closed', cam: { p: [0, 1.05, 2.75], t: [0, 1.12, -2.6], fov: 43 } }),
  BG('pension-living-1150', 'living', { time: [11, 50], sky: 'still', game: true, cam: { p: [0, 1.05, 2.75], t: [0, 1.12, -2.6], fov: 43 } }),
  BG('pension-living-day', 'living', { time: [6, 0], sky: 'dusk', cam: { p: [-1.15, 1.5, 2.55], t: [2.05, 1.45, -2.6], fov: 43 } }),
  BG('pension-kitchen-day', 'kitchen', { day: true }), BG('pension-room-day', 'bedroom', { day: true }), BG('pension-yard-tracks', 'exterior', { morning: true, tracks: true, cam: [[0, 8.2, 17], [0, -.35, -5], 44] }), BG('pension-exterior-dusk', 'exterior', { dusk: true }),
  BG('pension-kitchen', 'kitchen'), BG('pension-room', 'bedroom'), BG('annex-inside', 'annex'), BG('annex-found', 'annex', { found: true }), BG('pension-living-0800', 'living', { time: [8, 0], morning: true }),
  BG('pension-exterior-night', 'exterior'), BG('pension-yard-morning', 'exterior', { morning: true }),
  { id: 'palm', scene: 'palm', w: 900, h: 760 }, { id: 'wrist', scene: 'wrist', w: 1100, h: 600 }, { id: 'clock', scene: 'clockOnly', w: 700, h: 760, time: [11, 4] },
  { id: 'floor3d', scene: 'floorMark', w: 1066, h: 816 },
  { id: 'bar-up', scene: 'barShot', w: 380, h: 440, deg: 90 }, { id: 'bar-down', scene: 'barShot', w: 380, h: 440, deg: 0 },
  { id: 'room1', scene: 'living', w: 1040, h: 760, time: [9, 20], photo: true, table: true, tx: [-1.65, -.1], flash: true, cam: { p: C1[0], t: C1[1], fov: C1[2] } },
  { id: 'room2', scene: 'living', w: 1040, h: 760, time: [11, 5], photo: true, flash: true, cam: { p: C2[0], t: C2[1], fov: C2[2] } },
  { id: 'gametable', scene: 'gameTable', w: 1040, h: 760, cam3: C2 },
  { id: 'poster-bg', scene: 'exterior', w: 1000, h: 1500, portrait: true, cam: [[3.2, 2.6, 19], [1.6, 5.6, -5], 47] },
  { id: 'victim', scene: 'victim', w: 1024, h: 1536, alpha: true, out: 'Source/Character/Victim/마두팔/기본.png' },
];
const EV = (id, fn, name) => ({ id, html: 'evidence.js', fn, w: 900, h: 640, out: `Source/Evidence/${name}.png` });
module.exports.push(EV('ev-roll', 'rollcall', 'c2PhotoRollcall'), EV('ev-game', 'game', 'c2PhotoGame'), EV('ev-watch', 'watch', 'c2Smartwatch'), EV('ev-boiler', 'boiler', 'c2BoilerLog'), EV('ev-notice', 'notice', 'c2Notice'), EV('ev-ledger', 'ledger', 'c2Ledger'), EV('ev-bar', 'bar', 'c2DoorBar'), EV('ev-call', 'call', 'c2CallLog'), EV('ev-hotel', 'hotel', 'c2HotelPiece'), EV('ev-floor', 'floor', 'c2FloorMark'));
module.exports.push({ id: 'poster', html: 'evidence.js', fn: 'poster', w: 1000, h: 1500, max: 700e3, out: 'Source/Img/Poster/chapter2-poster.jpg' });
