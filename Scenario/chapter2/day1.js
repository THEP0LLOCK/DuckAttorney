/* 챕터2 1일차. 장면 id 는 "c2-d1-" 로 시작한다.
   이야기가 확정되기 전까지 쓰는 임시 장면이다. 챕터가 열리는지, 토론 기능이 되는지 확인하는 용도.

   토론(debate) 장면 쓰는 법
   - statements 가 순서대로 자동 재생되고 끝나면 처음부터 반복된다.
   - weakPoint  : 문장 안에서 플레이어가 누를 수 있는 문구. 모든 발언에 넣는다.
   - contradictEvidenceId + contradictSuccessNextStep : 정답 발언에만 넣는다.
   - contradictFailText : 틀린 증거를 냈을 때 나오는 말.
   - pauseMs    : 한 발언이 끝나고 다음 발언까지 기다리는 시간(기본 2600). */
window.SCENARIO_STORY = [
  {
    id: "c2-d1-001",
    type: "dialogue",
    character: "narrator",
    background: "court",
    emotion: "normal",
    text: "[챕터 2 — 제작 중]\n토론 기능을 확인하는 임시 장면입니다.",
    evidenceGain: "c2SampleReceipt",
    nextStep: "c2-d1-002"
  },
  {
    id: "c2-d1-002",
    type: "dialogue",
    character: "defense",
    background: "defense",
    emotion: "normal",
    text: "(누가 내 푸딩을 먹었지? 다들 한꺼번에 떠드는데… 수상한 말을 눌러서 증거를 들이대자.)",
    evidenceGain: "c2SamplePhoto",
    nextStep: "c2-d1-debate"
  },
  {
    id: "c2-d1-debate",
    type: "debate",
    title: "푸딩은 누가 먹었나",
    background: "court",
    bgm: "crossExam",
    statements: [
      {
        character: "defendant",
        emotion: "denial",
        text: "나는 하루 종일 면회실에 있었어. 냉장고는 구경도 못 했다고.",
        weakPoint: "하루 종일 면회실에 있었어",
        contradictFailText: "호연이의 말과는 맞는 이야기다. 다른 사람을 의심해 보자."
      },
      {
        character: "police",
        emotion: "report",
        text: "본관이 오후 4시에 봤을 때는 이미 냉장고가 비어 있었슴다!",
        weakPoint: "이미 냉장고가 비어 있었슴다",
        contradictFailText: "사진과 일치하는 증언이다. 모순이 아니다."
      },
      {
        character: "assistant",
        emotion: "playful",
        text: "에이~ 난 오늘 푸딩은 본 적도 없는데? ㅇㅅㅇ",
        weakPoint: "푸딩은 본 적도 없는데",
        contradictEvidenceId: "c2SampleReceipt",
        contradictSuccessNextStep: "c2-d1-003",
        contradictFailText: "수상하긴 한데, 이 증거로는 거짓말이라고 할 수 없다."
      }
    ]
  },
  {
    id: "c2-d1-003",
    type: "dialogue",
    character: "assistant",
    background: "assistant",
    emotion: "shocked",
    text: "으악! 영수증을 버렸어야 했는데!",
    nextStep: "c2-d1-end"
  },
  {
    id: "c2-d1-end",
    type: "end",
    character: "narrator",
    background: "lobby",
    emotion: "normal",
    text: "임시 장면은 여기까지입니다."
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
