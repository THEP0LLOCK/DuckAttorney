/* 챕터2 공통 설정: 음악, 배경, 인물, 화면 문구, 크레딧.
   음원과 인물 그림은 챕터1과 함께 쓰지만, 설정은 여기서 따로 정한다. */
window.SCENARIO_BGM_TRACKS = {
  title: { src: "Source/Sound/Bgm/타이틀화면.mp3", volume: 0.46, fadeIn: 700, fadeOut: 400 },
  intro: { src: "Source/Sound/Bgm/인트로.mp3", volume: 0.44, fadeIn: 300, fadeOut: 260 },
  prelude: { src: "Source/Sound/Bgm/시작의서곡.mp3", volume: 0.4, fadeIn: 550, fadeOut: 320 },
  courtOpen: { src: "Source/Sound/Bgm/개정.mp3", volume: 0.4, fadeIn: 450, fadeOut: 260 },
  crossExam: { src: "Source/Sound/Bgm/신문.mp3", volume: 0.42, fadeIn: 350, fadeOut: 220 },
  decision: { src: "Source/Sound/Bgm/선택의순간.mp3", volume: 0.44, fadeIn: 420, fadeOut: 240 },
  objection: { src: "Source/Sound/Bgm/이의있소.mp3", volume: 0.46, fadeIn: 170, fadeOut: 180 },
  cornered: { src: "Source/Sound/Bgm/궁지에몰았다.mp3", volume: 0.47, fadeIn: 260, fadeOut: 220 },
  truth: { src: "Source/Sound/Bgm/사실은이랬던거지.mp3", volume: 0.41, fadeIn: 520, fadeOut: 320 },
  taegyeongTruth: { src: "Source/Sound/Bgm/이태경진실.mp3", volume: 0.5, fadeIn: 700, fadeOut: 500 }
};

/* 음악은 대본의 bgm 필드로만 바꾼다(배경이 바뀌어도 이어진다). */
window.SCENARIO_BACKGROUND_BGM = {};

(function () {
  const dir = "Source/Env/Chapter2/";
  const living = (file) => ({ name: "설야 펜션 거실", img: `${dir}${file}.jpg` });
  window.SCENARIO_BACKGROUNDS = {
    exteriorDusk: { name: "설야 펜션 마당", img: `${dir}pension-exterior-dusk.jpg` },
    yardTracks: { name: "설야 펜션 마당", img: `${dir}pension-yard-tracks.jpg` },
    yardNight: { name: "설야 펜션 마당", img: `${dir}pension-exterior-night.jpg` },
    yardMorning: { name: "설야 펜션 마당", img: `${dir}pension-yard-morning.jpg` },
    livingDay: living("pension-living-day"),
    living0850: living("pension-living-0850"),
    living0920: living("pension-living-0920"),
    living1150: living("pension-living-1150"),
    living1100: living("pension-living-1100"),
    living1200: living("pension-living-1200"),
    livingMorning: living("pension-living-morning"),
    living0800: living("pension-living-0800"),
    livingNoon: living("pension-living-noon"),
    livingNoonGame: living("pension-living-noon-game"),
    kitchenDay: { name: "설야 펜션 주방", img: `${dir}pension-kitchen-day.jpg` },
    roomDay: { name: "설야 펜션 방", img: `${dir}pension-room-day.jpg` },
    kitchen: { name: "설야 펜션 주방", img: `${dir}pension-kitchen.jpg` },
    room: { name: "설야 펜션 방", img: `${dir}pension-room.jpg` },
    annexFound: { name: "관리동", img: `${dir}annex-found.jpg` },
    annex: { name: "관리동", img: `${dir}annex-inside.jpg` }
  };

  /* 배역표(cast.js)를 게임의 인물 형식으로 바꾼다. */
  window.SCENARIO_CHARACTERS = {};
  for (const [key, who] of Object.entries(window.CHAPTER2_CAST)) {
    const file = (name) => `Source/Character/${who.folder}/${name}.png`;
    window.SCENARIO_CHARACTERS[key] = {
      name: who.full,
      role: who.role,
      emoji: "🧑",
      remote: !!who.remote, // 영상통화로 나오는 인물. 대본에 inPerson: true 를 적으면 직접 나온다.
      img: file(who.emotions.normal),
      emotions: Object.fromEntries(Object.entries(who.emotions).map(([emotion, name]) => [emotion, file(name)]))
    };
  }
})();

window.SCENARIO_LAYOUT = 2;
window.SCENARIO_CREDITS_NOTE = "이 이야기의 사건과 동기는 모두 지어낸 것입니다. 현실의 총무는 무죄입니다.";
window.SCENARIO_LABELS = { record: "사건 수첩", testimony: "심문 시작", debate: "전원 토론", guilty: "오 답", retry: "마지막 저장부터" };
window.SCENARIO_RETRY_FROM_SAVE = true;

/* 체력이 다했을 때 나오는 두 장면. 뒤이어 c2-bad-end 로 간다. */
window.SCENARIO_GUILTY = [
  { character: "soldier1", background: "livingNoon", emotion: "dismissive", text: "…그만하자, {hero!}. 더 떠들어 봐야 서로 의심만 깊어진다." },
  { character: "narrator", background: "livingNoon", emotion: "normal", text: "거실에 모인 다섯 명은 더 이상 서로의 말을 믿지 않았다." }
];

window.SCENARIO_CREDITS_TITLE = { sub: "DUCK ATTORNEY : Snowbound", main: "덕몽재판 : 역전의 설야" };
window.SCENARIO_CREDITS_CAST = Object.values(window.CHAPTER2_CAST).map((who) => `${who.role} — ${who.full}`);

/* 크레딧 뒤의 에필로그 [{img, text}]. */
window.SCENARIO_EPILOGUE_LINES = [];
