/* 챕터2 1일차. 장면 id 는 "c2-d1-" 로 시작한다.
   이야기가 확정되기 전까지 쓰는 임시 장면이며, 챕터가 열리는지 확인하는 용도다. */
window.SCENARIO_STORY = [
  {
    id: "c2-d1-001",
    type: "dialogue",
    character: "narrator",
    background: "lobby",
    emotion: "normal",
    text: "[챕터 2 — 제작 중]",
    nextStep: "c2-d1-end"
  },
  {
    id: "c2-d1-end",
    type: "end",
    character: "narrator",
    background: "lobby",
    emotion: "normal",
    text: "아직 이야기가 준비되지 않았습니다."
  },
  {
    id: "c2-bad-end",
    type: "end",
    gameOver: true,
    character: "narrator",
    background: "court",
    emotion: "normal",
    text: "[BAD END] 피고인에게 유죄가 선고되었다."
  }
];
