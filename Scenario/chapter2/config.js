/* 챕터2 공통 설정: 음악, 배경, 인물, 크레딧, 에필로그.
   음원과 그림 파일은 챕터1과 함께 쓰지만, 설정은 여기서 따로 정한다. */
window.SCENARIO_BGM_TRACKS = {
  title: { src: "Source/Sound/Bgm/타이틀화면.mp3", volume: 0.46, fadeIn: 700, fadeOut: 400 },
  intro: { src: "Source/Sound/Bgm/인트로.mp3", volume: 0.44, fadeIn: 300, fadeOut: 260 },
  prelude: { src: "Source/Sound/Bgm/시작의서곡.mp3", volume: 0.4, fadeIn: 550, fadeOut: 320 },
  courtOpen: { src: "Source/Sound/Bgm/개정.mp3", volume: 0.4, fadeIn: 450, fadeOut: 260 },
  crossExam: { src: "Source/Sound/Bgm/신문.mp3", volume: 0.42, fadeIn: 350, fadeOut: 220 },
  decision: { src: "Source/Sound/Bgm/선택의순간.mp3", volume: 0.44, fadeIn: 420, fadeOut: 240 },
  objection: { src: "Source/Sound/Bgm/이의있소.mp3", volume: 0.46, fadeIn: 170, fadeOut: 180 },
  cornered: { src: "Source/Sound/Bgm/궁지에몰았다.mp3", volume: 0.47, fadeIn: 260, fadeOut: 220 },
  truth: { src: "Source/Sound/Bgm/사실은이랬던거지.mp3", volume: 0.41, fadeIn: 520, fadeOut: 320 }
};

window.SCENARIO_BACKGROUND_BGM = {
  lobby: "prelude",
  meetingRoom: "prelude",
  court: "courtOpen",
  defense: "courtOpen",
  prosecutor: "courtOpen",
  judge: "courtOpen",
  witness: "courtOpen",
  assistant: "courtOpen"
};

window.SCENARIO_BACKGROUNDS = {
  elevator: { name: "법원 엘리베이터", img: "Source/Env/엘리베이터.png" },
  meetingRoom: { name: "법정 면회실", img: "Source/Env/면회실.png" }
};

/* 챕터2에서 새로 나오거나 역할이 바뀌는 인물. 같은 키를 쓰면 챕터2에서만 바뀐다. */
window.SCENARIO_CHARACTERS = {};

/* 크레딧의 제목 줄. */
window.SCENARIO_CREDITS_TITLE = { sub: "DUCK ATTORNEY : Chapter 2", main: "덕몽재판 : 챕터 2" };

/* 크레딧 뒤의 에필로그 [{img, text}]. 비어 있으면 바로 타이틀로 돌아간다. */
window.SCENARIO_EPILOGUE_LINES = [];
