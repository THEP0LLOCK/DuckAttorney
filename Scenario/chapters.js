/* =====================================================================
   챕터 목록 — 챕터마다 어떤 시나리오 파일을 불러올지 정하는 곳.
   index.html 과 tools/validate.js 가 이 파일을 함께 읽는다.

   - scripts   : 위에서 아래 순서대로 불러온다. 다른 챕터의 파일은 불러오지 않는다.
   - saveKey   : 저장 칸 이름. 챕터끼리 절대 겹치면 안 된다.
                 공개한 뒤에는 바꾸지 않는다(플레이어의 저장이 사라짐).
   - page      : 이 챕터만의 화면 파일. 없으면 index.html 의 엔진을 쓴다.
                 주소 뒤에 ?chapter=2 를 붙여도 이 파일로 넘어간다.
   - published : true 면 에피소드 선택 화면에 나온다.
                 false 여도 주소 뒤에 ?chapter=2 를 붙이면 개발용으로 열 수 있다.
===================================================================== */
window.GAME_CHAPTERS = {
  1: {
    title: "역전의 계곡",
    poster: "Source/Img/Poster/역전의_계곡_포스터.png",
    saveKey: "duckAttorney_save_v2",
    published: true,
    scripts: [
      "Scenario/diagrams.js",
      "Scenario/story.js",
      "Scenario/evidence.js",
      "Scenario/day3.js"
    ]
  },
  2: {
    title: "역전의 설야",
    page: "chapter2.html",
    poster: "Source/Img/Poster/chapter2-poster.jpg",
    cover: "Source/Img/Title/chapter2-title.jpg",
    saveKey: "duckAttorney_ch2_save_v1",
    published: false,
    scripts: [
      "Scenario/chapter2/cast.js",
      "Scenario/chapter2/config.js",
      "Scenario/chapter2/diagrams.js",
      "Scenario/chapter2/evidence.js",
      "Scenario/chapter2/part1.js",
      "Scenario/chapter2/part2.js",
      "Scenario/chapter2/part3.js",
      "Scenario/chapter2/finish.js"
    ]
  }
};
