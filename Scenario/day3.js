/* D_03.md 기반 3일차 시나리오.
   기존 2일차 종료 노드(198)를 3일차 시작점으로 바꾸고 이후 노드를 덧붙인다. */
(function () {
  "use strict";

  const story = window.SCENARIO_STORY;
  if (!Array.isArray(story) || story.some((node) => String(node.id).startsWith("d3-"))) return;

  window.SCENARIO_EVIDENCE = Object.assign(window.SCENARIO_EVIDENCE || {}, {
    elevatorInspection: {
      id: "elevatorInspection",
      name: "엘리베이터 정기점검표",
      icon: "🛗",
      description: "최근에 진행된 엘리베이터 정기점검표이다.",
      detail:"법원 엘리베이터는 3일전에, 정기점검에서 하중 센서를 포함한 전 항목이 정상 판정을 받았다."
    },
    securityWeightLog: {
      id: "securityWeightLog",
      name: "보안검색 하중 기록",
      icon: "⚖️",
      description: "법원의 엘리베이터의 작동 기록이다.",
      detail:"(생략)\n1일차 : 이명호와 한승원 / 1층->3층, 이명호와 한승원 / 3층->1층\n2일차 오전 : 김동우, 정호연, 이명호, 한승원 / 1층->3층, 김동우, 정호연, 이명호, 한승원 / 3층->1층, \n2일차 오후 : 김동우, 정호연, 이명호, 한승원 / 1층->3층<엘리베이터 고장발생>"
    },
    elevatorOperationLog: {
      id: "elevatorOperationLog",
      name: "엘리베이터 호출·운행 기록",
      icon: "📈",
      description: "엘리베이터의 호출 로그이다.",
      detail:"(생략)\n정상작동, 정상작동, 정상작동, 비정상 :: 오전 9:7분/1층/비정상적인 충격 감지..."
    },
    emergencyAutopsy: {
      id: "emergencyAutopsy",
      name: "송진규 긴급 검시 보고",
      icon: "🩺",
      description: "",
      detail:"송진규 사망 추정 시각 : 오전 8시 55분부터 9시 15분 사이.\n사망 전 약물로 의식을 잃었던 것으로 추정,\n몸에는 줄 압박 흔적과 원인을 모르는 케이지 기름 자국이 남아 있다."
    },
    knotPhoto: {
      id: "knotPhoto",
      name: "현장 매듭 사진",
      icon: "🪢",
      img: "Source/Evidence/knotPhoto.png",
      description: "최상층 점검용 발판에서 촬영된 매듭.",
      detail: "현장 감식 결과, 작업 끝이 왼쪽으로 빠지고 감김이 역방향으로 교차한다. 왼손으로 장력을 유지하며 묶었을 것으로 추정된다."
    },
    witnessRoomVideo: {
      id: "witnessRoomVideo",
      name: "법원 로비 CCTV 영상",
      icon: "📹",
      description: "오전 8시 12분, 송진규는 의식이 뚜렷한 채 혼자 법원에 들어와 누군가를 뒤쫓듯 발걸음을 옮긴다.",
      detail: "그의 시선이 향하는 앞쪽 인물은 화면 밖이라 잡히지 않는다."
    },
    duplicateKey: {
      id: "duplicateKey",
      name: "기계실 복제 열쇠",
      icon: "🗝️",
      description: "손진명의 안주머니에서 발견된 법원 기계실 복제 열쇠."
    },
    lockStructure: {
      id: "lockStructure",
      name: "상부 점검구 잠금 구조 도면",
      icon: "🔒",
      description: "상부 점검구 잠금 도면이다.",
      detail: "기계실 상부 점검구는 걸쇠가 바깥쪽에만 달려 있다. 안으로 들어간 사람은 스스로 문을 잠글 수 없는 구조다.\n점검구 문은 정비 안전 규정상 바깥에서만 잠기도록 설계된다. 발견 당시 이 문은 바깥에서 잠겨 있었다."
    },
    bodyTiedPhoto: {
      id: "bodyTiedPhoto",
      name: "시신 결속 흔적 현장감식 사진",
      icon: "📸",
      description: "송진규의 시신이다.",
      detail: "송진규의 시신 몸통과 팔다리에 줄로 단단히 묶여 있던 압박·마찰 자국이 선명하게 남아 있다.\n결박 자국의 방향과 폭은 승강로에서 회수된 줄과 일치한다. 죽기 전, 어딘가에 줄로 고정돼 있었다는 뜻이다."
    }
  });

  const defaultBackground = {
    narrator: "court", defense: "defense", assistant: "assistant", witness2: "assistant",
    judge: "judge", prosecutor: "prosecutor", prosecutorAlt: "prosecutor", police: "court",
    defendant: "court", suspect: "court", victim: "witness", victim1: "witness", gallery: "court"
  };

  const dialogue = (id, character, text, nextStep, extra) => Object.assign({
    id,
    type: "dialogue",
    character,
    background: defaultBackground[character] || "court",
    emotion: "normal",
    text,
    nextStep
  }, extra || {});

  const choice = (id, character, text, choices, extra) => Object.assign({
    id,
    type: "choice",
    character,
    background: defaultBackground[character] || "court",
    emotion: "normal",
    text,
    choices
  }, extra || {});

  const evidencePrompt = (id, character, text, correctEvidenceId, successNextStep, extra) => Object.assign({
    id,
    type: "evidencePrompt",
    character,
    background: defaultBackground[character] || "court",
    emotion: "determined",
    text,
    promptLabel: "법정 기록에서 증거 제시",
    correctEvidenceId,
    successNextStep,
    successEffect: "objection"
  }, extra || {});

  const addSequence = (prefix, entries, after) => {
    const ids = entries.map((_, index) => `${prefix}-${String(index + 1).padStart(2, "0")}`);
    entries.forEach((entry, index) => {
      const [character, text, extra] = entry;
      story.push(dialogue(ids[index], character, text, ids[index + 1] || after, extra));
    });
    return ids[0];
  };

  const bridge = story.find((node) => String(node.id) === "198");
  if (!bridge) return;
  Object.assign(bridge, {
    type: "dialogue",
    character: "narrator",
    background: "lobby",
    emotion: "normal",
    text: "[3일차]\n[2026년 7월 6일 오전 9시 45분 - 덕몽어스 제1 재판소 대기실]",
    bgm: "intro",
    autosave: true,
    dayBreak: true,
    nextStep: "d3-pre-01"
  });
  delete bridge.gameOver;

  addSequence("d3-pre", [
    ["defense", "(첫 재판이… 어쩌다 이렇게까지 커진 거지.)", { background: "lobby", bgm: "prelude" }],
    ["assistant", "야, 너 지금 긴장한 얼굴 개웃김 ㅇㅅㅇ 사진이라도 찍어둘까?", { background: "lobby", emotion: "playful" }],
    ["defense", "이 와중에 그게 나오냐;;", { background: "lobby" }],
    ["defense", "명호한테 병문안 문자 보냈는데 안 읽어.", { background: "lobby" }],
    ["assistant", "뭐, 중요한가?", { background: "lobby", emotion: "playful" }],
    ["narrator", "정호연이 면회 대기석에서 고개를 든다.", { background: "lobby" }],
    ["defendant", "동우야. 나… 오늘은 그냥 인정할까 해.", { background: "lobby", emotion: "guilt" }],
    ["defense", "뭐?", { background: "lobby", emotion: "surprised" }],
    ["defendant", "어제 진규 얘기까지 나오고… 다 지쳤어. 상해 정도면 집행유예라며. 그거면 된 거 아니야?", { background: "lobby", emotion: "guilt" }],
    ["defense", "(…나에게 온 의뢰는 '정호연의 무죄를 증명해라'였다. 적당한 유죄가 아니라.)", { background: "lobby" }],
    ["defense", "안 돼. 오늘 하루만 나 믿어.", { background: "lobby", emotion: "determined" }],
    ["assistant", "근데 너 그 봉투는 뭐냐? 아까부터 품에 꼭 넣고 다니네.", { background: "lobby", emotion: "serious" }],
    ["defense", "첫 의뢰 편지. 부적 삼아 갖고 다니는 중.", { background: "lobby" }],
    ["assistant", "너 그런 감성 있는 애였냐;; 근데 그 봉투 좀 두껍지 않냐?", { background: "lobby", emotion: "playful" }],
    ["defense", "긴장해서 그렇게 보이는 거야. 들어가자.", { background: "lobby" }],
    ["police", "오늘부터 전원 소지품 검사임다!! 어제 같은 일은 두 번 없슴다!!!", { background: "lobby", emotion: "report", sound: "doorOpen" }],
    ["police", "아, 그리고 어제 엘리베이터 고장이랑 습격 건이 이 사건과 엮이면서, 어제자 시설 점검표랑 보안검색 기록도 정식 증거로 편입됐슴다. 변호인도 법정에서 열람·제시할 수 있으니 챙겨두십쇼.", { background: "lobby", emotion: "report" }],
    ["narrator", "[증거 획득 — 엘리베이터 정기점검표]", { background: "lobby", sound: "evidenceGained", evidenceGain: "elevatorInspection" }],
    ["narrator", "[증거 획득 — 보안검색 하중 기록]", { background: "lobby", sound: "evidenceGained", evidenceGain: "securityWeightLog" }],
    ["assistant", "무슨 점검표를 이렇게까지… 뭐, 부적이나 하나 더 생겼다 치지 ㅇㅅㅇ", { background: "lobby", emotion: "playful" }]
  ], "d3-t1-01");

  addSequence("d3-t1", [
    ["gallery", "<웅성웅성>", { bgm: "courtOpen" }],
    ["judge", "조용, 조용. 정호연에 대한 공판을 재개합니다. 아시다시피 이명호 검사는 어제 사건으로 입원 중입니다."],
    ["judge", "오늘은 대체 검사가 출정합니다."],
    ["narrator", "검사석에는 이미 다리를 떨며 라이터를 딸깍거리는 남자가 앉아 있다.", { background: "prosecutor", sound: "select" }],
    ["prosecutorAlt", "대체 검사, 이준성입니다. 자~ 빨리빨리 합시다."],
    ["judge", "크흠. …오랜만이군요, 이 검사."],
    ["prosecutorAlt", "어, 한승원. 담타 ㄱ?", { emotion: "dismissive" }],
    ["judge", "재판 중에는 재판장님이라고 부르십시오!!!", { emotion: "angry", sound: "impact" }],
    ["prosecutorAlt", "아, 예. 여기서 피죠 뭐.", { emotion: "dismissive" }],
    ["defense", "(뭐지, 이 유착의 냄새는…)"],
    ["assistant", "담배 냄새인데?", { emotion: "playful" }],
    ["prosecutorAlt", "논고를 시작하겠습니다.", { emotion: "point" }],
    ["prosecutorAlt", "약물, 현장의 혈흔, 그리고 실종. 결론 — 계곡 사건은 사설탐정 송진규가 단독 설계한 자작극."],
    ["prosecutorAlt", "송진규는 사건 후 도주, 수사망이 좁혀오자 비관해 투신자살한 것으로 추정. 사건 종결을 권고합니다.", { emotion: "point" }],
    ["gallery", "<웅성웅성!!>"],
    ["prosecutorAlt", "피고인 정호연은 약물에 놀아난 도구일 뿐. 자백된 유형력에 대해서는 상해죄, 정상 참작해서 가볍게."],
    ["prosecutorAlt", "모두가 행복한… 특히 제가 행복한, 빨리 끝나서 좋은 결말입니다.", { emotion: "dismissive" }],
    ["prosecutorAlt", "제 30년 경험상 재판이 길어지면 건강에 해롭습니다. 주로 제 건강에."],
    ["assistant", "금연을 하는 게 더 이롭지 않을까?", { emotion: "playful" }],
    ["defendant", "…저, 그거 받아들이겠—", { emotion: "guilt" }],
    ["defense", "잠깐!!! 이의 있음!!!", { emotion: "objection", enterEffect: "objection" }],
    ["defense", "자살이라고요? 그럼 송진규의 시체는 어디 있습니까! 시체가 없습니다!!", { emotion: "determined" }],
    ["prosecutorAlt", "아~ 그 얘기. 들었습니다. 어제 흡연구역에서, 재판장님한테."],
    ["judge", "크흠!!! 저, 저는 계류 중인 사건 얘기를 한 적이…!", { emotion: "surprised" }],
    ["prosecutorAlt", "속기록에도 있던데요.", { emotion: "dismissive" }],
    ["narrator", "[속기록 - 이명호: '죽었다는 증거가 없지… 그건 확실히 살았다는 증거도 없다!']"],
    ["narrator", "[속기록 - 한승원: '……확실히, 일리가 있는 지적이군요.']"],
    ["prosecutorAlt", "이 법정이 이미 채택한 논리입니다. 변호인이 직접 개척한 길에 재판장님이 포장까지 해주셨죠."],
    ["judge", "…….", { emotion: "surprised" }],
    ["defense", "크윽…!! (내가 판 함정에 내가 빠졌다…! 2일차의 부메랑이 여기서…!)", { emotion: "surprised", sound: "shock" }],
    ["prosecutorAlt", "자, 그럼 판결 갑시다. 제가 5분 뒤에 약속이 있어서."],
    ["judge", "…어차피 술 약속이겠지만, 확실히 달리 증거가 없다면—", { emotion: "think" }],
    ["defense", "(시체가 없다. 그런데 정말, 아무 데도 없었던 건가?)", { bgm: "decision" }],
    ["narrator", "[추리 개시 — 시체가 남긴 흔적]", { bgm: "decision", sound: "idea" }],
    ["defense", "(시체를 직접 본 사람은 없다. 그렇다면 시체는 왜 보이지 않는 것일까.)", { bgm: "decision" }],
    ["defense", "(진짜 송진규는 자살한 것인가?)", { bgm: "decision" }],
    ["assistant", "자살할 거라면 몰래 자살할 이유가 없어.", { emotion: "serious", bgm: "decision" }],
    ["defense", "(그리고 자살했더라도 시체가 보이지 않는 건…)", { bgm: "decision" }],
    ["prosecutorAlt", "자, 슬슬 여기까지 합시다;; 반수 공부하러 가야 한다고;;", { bgm: "decision" }],
    ["defense", "여기서 반드시 밝혀내야만 해… 송진규의 죽음에 담긴 진실을!", { emotion: "determined", bgm: "decision" }]
  ], "d3-memory-correct-01");

  story.push({
    id: "d3-bad-end",
    type: "end",
    gameOver: true,
    grayscale: true,
    character: "narrator",
    background: "court",
    emotion: "normal",
    bgm: null,
    text: "[BAD END]\n변호인의 논리는 거기서 끊겼다.\n정호연에게는 유죄가 선고되었고 — 승강로의 진실을 다시 묻는 사람은, 아무도 없었다."
  });

  addSequence("d3-memory-correct", [
    ["narrator", "[플래시백 — 2일차 아침, 법원 엘리베이터. 정원 5명인데 네 번째 사람이 타는 순간 과적 경고음이 울렸다.]", { background: "elevator", bgm: "trial", sound: "realization" }],
    ["defense", "(그래. 분명 정원은 5명인데 네 번째 사람이 타자 경고가 울렸어.)", { background: "elevator", bgm: "trial" }],
    ["defense", "재판장님! 판결 전에 한 가지만 확인해 주십시오. 이 법원 엘리베이터의 정원이 몇 명입니까?", { emotion: "determined", bgm: "cornered" }],
    ["judge", "승강기 안에 붙어 있잖습니까. 정원 5명, 350킬로그램.", { bgm: "cornered" }],
    ["defense", "그런데 어제는 네 명째가 타자 과적 경고가 울렸습니다. 한 명이 내리고 세 명이 되어서야 움직였죠!", { emotion: "determined", bgm: "cornered" }],
    ["prosecutorAlt", "탑승자들 체중이 많이 나갔나 보죠. 사람 몸무게가 다 똑같습니까?", { bgm: "cornered" }],
    ["judge", "혹은 엘리베이터가 노후로 고장 났을 수도 있지요. 변호인, 그 둘부터 지우지 못하면 이건 그냥 고물 승강기 이야기입니다.", { emotion: "think", bgm: "cornered" }],
    ["defense", "(고장, 그리고 체중. 두 반론을 동시에 죽이는 조합이 이 안에 있다….)", { bgm: "decision" }]
  ], "d3-logic-weight");

  // 서류 심부름(=이름이 적힌 문서 고르기) 대신, 두 사실을 맞물려 '보이지 않는 무게'를 스스로 도출한다.
  story.push({
    id: "d3-logic-weight",
    type: "logic",
    character: "defense",
    background: "defense",
    emotion: "determined",
    bgm: "decision",
    sound: "idea",
    title: "논리 연결 - 사라진 한 사람분의 정원",
    text: "(센서 탓도, 사람 탓도 아니라면 — 남는 건 하나뿐이다. 그걸 증명하는 두 조각은?)",
    pieces: [
      { id: "w1", text: "엘리베이터 정기점검표 — 하중 센서 전 항목 정상 판정" },
      { id: "w2", text: "보안검색 하중 기록 — 그날 탑승자와 소지품의 총중량은 제한 이하" },
      { id: "w3", text: "엘리베이터 정원은 5명, 350킬로그램이다" },
      { id: "w4", text: "1일차에도 같은 인원으로 탔지만 아무 문제가 없었다" },
      { id: "w5", text: "경고음이 울리기 직전, 승강로에서 '쾅' 하는 소리가 났다" }
    ],
    correctPair: ["w1", "w2"],
    successNextStep: "d3-weight-correct-01",
    successEffect: "objection",
    failText: "이준성이 라이터를 딸깍인다. \"…그래서요? 그 두 개로 뭐가 증명됩니까?\""
  });

  addSequence("d3-weight-correct", [
    ["defense", "정기점검표 — 하중 센서는 전 항목 정상. 보안검색 기록 — 탑승자와 짐의 총중량은 제한 이하!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "고장도 아니고, 사람이 무거웠던 것도 아닙니다. 두 반론 모두 이 두 장으로 끝났습니다.", { emotion: "determined", bgm: "cornered" }],
    ["prosecutorAlt", "…그럼 그 센서가 대체 어디서 무게를 더 주워왔다는 겁니까?", { emotion: "surprised", bgm: "cornered" }],
    ["defense", "센서는 우리가 보지 못한 무게까지 정확히 재고 있었던 겁니다.", { emotion: "determined", bgm: "cornered" }],
    ["defense", "엘리베이터는 사람 수가 아니라 객실과 함께 움직이는 총중량을 잽니다.", { bgm: "cornered" }],
    ["defense", "정원이 딱 한 사람 줄어든 것처럼 보였다면 — 객실 밖에 성인 한 사람 몫의 무게가 계속 얹혀 있었다는 뜻입니다!", { emotion: "objection", bgm: "cornered" }],
    ["gallery", "<술렁술렁!!>", { bgm: "cornered" }],
    ["defense", "(어제부터 갑자기 생긴, 성인 한 사람 몫의 무게. 그리고 이 재판 내내 아무도 찾지 못한 사람이 하나 있지…)", { bgm: "decision" }]
  ], "d3-what-choice");

  story.push(choice("d3-what-choice", "defense", "어제부터 이 엘리베이터에 얹혀 있던, 성인 한 사람 몫의 무게 — 그 정체는?", [
    { label: "실종된 송진규의 시신", nextStep: "d3-what-correct-01", effect: "objection" },
    { label: "누군가 객실 밖에 둔 무거운 짐", nextStep: "d3-what-wrong1-01", wrong: true },
    { label: "빠져나온 엘리베이터 균형추", nextStep: "d3-what-wrong2-01", wrong: true }
  ], { bgm: "decision" }));

  addSequence("d3-what-wrong1", [
    ["prosecutorAlt", "짐이요? 어제부터 오늘까지 아무도 안 건드린 무거운 짐이, 하필 성인 한 사람 몫으로 승강로에 얹혀 있었다고요?", { emotion: "dismissive", bgm: "decision" }],
    ["defense", "(우연히 생긴 짐이 아니야. 하필 어제, 하필 사람 한 명 몫의 무게…)", { emotion: "surprised", bgm: "decision" }]
  ], "d3-what-choice");

  addSequence("d3-what-wrong2", [
    ["police", "균형추는 승강로 벽 레일에 단단히 물려 있슴다! 그게 빠지면 엘리베이터가 아예 안 움직임다!", { emotion: "report", bgm: "decision" }],
    ["defense", "(기계 부품이 아니야. 사람 한 명 몫의 무게라면, 떠오르는 건 하나뿐이야…)", { emotion: "surprised", bgm: "decision" }]
  ], "d3-what-choice");

  addSequence("d3-what-correct", [
    ["defense", "이 재판이 시작된 뒤로 어디에서도 나타나지 않은 사람 — 실종된 송진규 씨입니다!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "어제 아침 이 법원에서 자취를 감춘 그가, 성인 한 사람 몫의 무게가 되어 이 엘리베이터에 얹혀 있었던 겁니다!", { emotion: "determined", bgm: "cornered" }],
    ["gallery", "<대소란!!!>", { bgm: "cornered" }],
    ["prosecutorAlt", "…시신이 엘리베이터에? 그렇다 쳐도, 그게 객실과 '함께 움직이려면' 아무 데나 있어선 안 될 텐데요.", { emotion: "point", bgm: "cornered" }],
    ["defense", "(맞는 지적이야. 객실과 함께 움직이려면 — 그 시신이 놓일 수 있는 곳은 딱 한 군데뿐이다.)", { bgm: "decision" }]
  ], "d3-location-choice");

  // 위치는 '고르는' 게 아니라 도면에서 직접 '짚는다'. 오답 영역마다 물리적으로 왜 안 되는지가 돌아온다.
  story.push({
    id: "d3-location-choice",
    type: "pinpoint",
    character: "defense",
    background: "defense",
    emotion: "determined",
    bgm: "decision",
    title: "지목 - 법원 승강로 단면도",
    diagram: "elevatorShaft",
    text: "재판장님. 승강로 단면도를 띄워 주십시오. …객실과 '함께' 움직이는 무게. 그렇다면 그것이 있을 수 있는 곳은 단 한 군데뿐입니다.",
    regions: [
      { id: "machineRoom", label: "기계실", x: 24, y: 4, w: 52, h: 7 },
      { id: "topPlatform", label: "최상층 점검 발판", x: 26, y: 12, w: 18, h: 3.4 },
      { id: "cageTop", label: "케이지 위", x: 36, y: 15.4, w: 20, h: 2.6 },
      { id: "cabin", label: "객실 내부", x: 36, y: 18.4, w: 20, h: 12.6 },
      { id: "counterweight", label: "균형추", x: 67, y: 17.5, w: 7, h: 13 },
      { id: "pit", label: "승강로 바닥", x: 24, y: 50, w: 52, h: 6 }
    ],
    correctRegionId: "cageTop",
    successNextStep: "d3-location-correct-01",
    successEffect: "objection",
    regionFail: {
      machineRoom: "판사: \"기계실 바닥은 객실과 연결돼 있지 않습니다. 그 무게가 승강기에 실릴 리가 없지요.\"",
      topPlatform: "이준성: \"발판은 승강로 벽에 고정된 겁니다. 그게 왜 객실이랑 같이 움직입니까?\"",
      cabin: "이준성: \"객실 안이요? 그럼 어제 우리가 시체를 밟고 서 있었다는 겁니까? 하…\"",
      counterweight: "재연: \"균형추는 케이지랑 반대로 움직임다! 무게가 더해지는 게 아니라 상쇄됨다!\"",
      pit: "이준성: \"바닥에 있는 물체가 어떻게 엘리베이터와 같이 움직입니까?\""
    },
    failText: "그곳의 무게는 객실에 실리지 않는다."
  });

  addSequence("d3-location-correct", [
    ["defense", "송진규의 시체가 어디 있냐고요?", { emotion: "determined", bgm: "cornered" }],
    ["narrator", "동우가 법정 단면도의 승강기 상부를 내리찍는다.", { sound: "impact", bgm: "cornered" }],
    ["defense", "바로 이 법원의 엘리베이터 — 케이지 위입니다!!!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["gallery", "<대소란!!!!>", { bgm: "cornered" }],
    ["judge", "재연 형사! 즉시 확인하십시오!", { emotion: "angry" }],
    ["police", "ㅊ… 출발!!!!!!!!!!!!!!!!", { emotion: "surprised", sound: "siren" }],
    ["narrator", "재연이 무전기를 움켜쥐고 법정 밖으로 달려나간다."],
    ["judge", "현장 확인이 끝날 때까지 잠시 휴정합니다!", { sound: "impact" }]
  ], "d3-t2-01");

  addSequence("d3-t2", [
    ["narrator", "십여 분 뒤, 법정 문이 쾅 하고 열린다. 김재연이 서 있다. 언제나 같은 방식으로 문을 열었지만 얼굴은 전혀 다르다.", { sound: "doorOpen", bgm: null }],
    ["judge", "재연 형사, 또 추가 증거입니까. 이번엔 숨은 쉬고 말하—", { bgm: null }],
    ["police", "…변호인 말이 맞았슴다.", { emotion: "sweating", bgm: "trial" }],
    ["police", "송진규 씨임다. …이 법원 엘리베이터 케이지 위에서.", { emotion: "report", bgm: "trial" }],
    ["gallery", "<대소란!!!!>", { sound: "shock", bgm: "trial" }],
    ["defendant", "진규가… 어째서…!!", { emotion: "fear", bgm: "trial" }],
    ["defense", "(역시… 2일차의 그 '정원 초과'. 그때 이미 진규 씨는 우리 머리 위에 있었던 거야…!)", { emotion: "surprised", bgm: "trial" }],
    ["police", "시설팀이 확인했슴다. 시신은 케이지 상부 프레임에 걸쳐 있었고 케이지가 움직일 때마다 무게도 같이 실리고 있었슴다.", { emotion: "report", bgm: "trial" }],
    ["police", "그리고… 현장 감식반이 시신 상태도 넘겨왔슴다. 몸에 줄로 묶였던 자국이 선명하고, 상부 점검 발판에서 매듭 사진도 확보했슴다. 일단 기록에 넣어두겠슴다.", { emotion: "report", bgm: "trial" }],
    ["narrator", "[증거 획득 — 시신 결속 흔적 현장감식 사진]", { sound: "evidenceGained", evidenceGain: "bodyTiedPhoto", bgm: "trial" }],
    ["narrator", "[증거 획득 — 현장 매듭 사진]", { sound: "evidenceGained", evidenceGain: "knotPhoto", bgm: "trial" }],
    ["police", "…죄송함다. 오늘은 농담이 안 나옴다.", { emotion: "sweating", bgm: "trial" }],
    ["prosecutorAlt", "묶인 자국이야 떨어지면서 케이블에 감긴 거겠죠. 어쨌든 법원에서 시체가 나왔다 — 궁지에 몰린 범인이 뛰어내린 겁니다."],
    ["prosecutorAlt", "투신자살, 이걸로 입증 완료. 판결 갑시다. 이번엔 진짜로.", { emotion: "point" }],
    ["judge", "…인정하기 싫지만 앞뒤가 맞습니다.", { emotion: "think" }],
    ["defense", "(잠깐, 잠깐만. 뭔가 이상해. 하지만 뭐가…!)", { emotion: "surprised", bgm: "decision" }],
    ["judge", "피고인 정호연은—", { bgm: "decision" }],
    ["narrator", "결심 직전, 다시 한 번 법정 문이 쾅 하고 열린다.", { sound: "doorOpen", bgm: null }],
    ["judge", "오늘 대체 왜들 문을!!! 경첩 나갑니다!!!", { emotion: "angry", bgm: null }],
    ["narrator", "붕대를 감은 이명호가 검사석을 향해 걸어 들어온다.", { background: "prosecutor", bgm: "trial" }],
    ["prosecutor", "…재판장님. 어제 하다 만 말이 있습니다만.", { bgm: "trial" }],
    ["judge", "이명호 검사?! 입원 중이라고…!", { emotion: "surprised", bgm: "trial" }],
    ["prosecutor", "퇴원했나 보죠.", { emotion: "dismissive", bgm: "trial" }],
    ["police", "오! 그런가 봄다.", { emotion: "surprised", bgm: "trial" }],
    ["prosecutorAlt", "오~ 이 검사, 몸은 괜찮고? 그럼 뒷일은 부탁하네. 난 아주 급한 일이 있어서.", { bgm: "trial" }],
    ["prosecutor", "어디까지나 참고인으로 온 거다.", { bgm: "trial" }],
    ["prosecutorAlt", "아쉽네~", { emotion: "dismissive", bgm: "trial" }],
    ["prosecutor", "어제 나는 이렇게 말하려 했다.", { bgm: "trial" }],
    ["prosecutor", "— 이 사건은 처음부터 살인사건이 아니었다.", { emotion: "point", sound: "impact", bgm: "trial" }],
    ["gallery", "<술렁!!!>", { bgm: "trial" }],
    ["prosecutor", "어제 내가 받은 문자는 1일차에 변호인이 요청했던 물병의 감식 결과였다.", { bgm: "trial" }],
    ["prosecutor", "검출된 건 진정 성분과 근이완 성분. 비율은 정확히 4 대 1이다.", { bgm: "trial" }],
    ["prosecutor", "이런 조합으로 판매되는 약은 없다. 누군가 두 약을 직접 갈아서 섞은 거다.", { emotion: "point", bgm: "trial" }],
    ["narrator", "[증거 갱신 — 물병 감식 결과: 진정·근이완 성분 4 대 1]", { sound: "evidenceGained", evidenceGain: "bottleAnalysis", bgm: "trial" }],
    ["prosecutor", "그리고 그 문자를 읽은 직후 나는 칼에 찔렸지.", { bgm: "trial" }],
    ["prosecutor", "— 이 법원 안에 재판의 방향을 필사적으로 틀어막으려는 누군가가 있다는 뜻이다.", { emotion: "point", bgm: "trial" }],
    ["defense", "그 누군가가 송진규 씨를 죽였다는 겁니까?", { bgm: "trial" }],
    ["prosecutor", "그건 네가 증명해라.", { emotion: "dismissive", bgm: "trial" }],
    ["defense", "뭐?", { emotion: "surprised", bgm: "trial" }],
    ["prosecutor", "어차피 모든 진실은 밝혀지게 될 것이다. 약 한 시간 뒤 익명의 제보자가 말한 결정적 증거가 올 거다.", { bgm: "trial" }],
    ["prosecutor", "즉 한 시간 뒤에는 모든 진실이 밝혀지게 되어 있어.", { bgm: "trial" }],
    ["defense", "그렇다면?", { bgm: "trial" }],
    ["prosecutor", "내가 가져온 건 여기까지다. 그 뒤까지 떠먹여 줄 생각은 없어.", { emotion: "dismissive", bgm: "trial" }],
    ["narrator", "명호의 옆구리 붕대에 피가 번진다.", { background: "prosecutor", bgm: null }],
    ["police", "검사님, 이거 퇴원이 아니라 탈출 아님까?!", { emotion: "surprised", bgm: null }],
    ["prosecutor", "그렇다고 볼 수 있지.", { emotion: "dismissive", bgm: null }],
    ["narrator", "명호가 한 걸음 내딛다가 검사석을 짚는다.", { background: "prosecutor", bgm: null }],
    ["judge", "전혀 그렇게 안 보입니다! 법정 경위, 이 검사를 병원으로 돌려보내세요!", { emotion: "angry", bgm: null }],
    ["prosecutor", "김동우.", { bgm: null }],
    ["defense", "왜.", { bgm: null }],
    ["prosecutor", "물은 가져왔다. 빠져나갈 구멍은 네가 막아라.", { emotion: "point", bgm: "trial" }],
    ["narrator", "이명호는 경위의 부축을 받으며 퇴장한다.", { sound: "doorOpen", bgm: "trial" }],
    ["prosecutorAlt", "아니, 뒷일 맡긴다며?! 나 반수 인강 밀렸는데?!", { emotion: "surprised" }],
    ["judge", "이준성 검사. 검사석으로 돌아가십시오.", { emotion: "angry" }],
    ["prosecutorAlt", "쯧… 감식 결과만으론 부족합니다. 송진규가 조직을 조사했다면 그 약물을 직접 갖고 있었을 수도 있죠."],
    ["prosecutorAlt", "스스로 약물을 물에 섞어 마시고 승강로에 들어갔다는 가능성은 아직 남아 있습니다.", { emotion: "point" }],
    ["defense", "(명호가 가져온 건 물 한 병의 진실뿐이야. 그걸로 빠져나갈 구멍을 막는 건 내 몫이다.)", { bgm: "decision" }],
    ["narrator", "그때 법정 문이 열린다.", { sound: "doorOpen", bgm: null }],
    ["victim", "그 가능성, 내가 증명하지.", { emotion: "normal", bgm: "trial" }],
    ["narrator", "한 남자가 얼굴을 가리지도 않은 채 법정으로 들어온다.", { bgm: "trial" }],
    ["defendant", "……진명아?", { emotion: "fear", bgm: "trial" }],
    ["gallery", "<대소란!!!!!>", { sound: "shock", bgm: "trial" }],
    ["judge", "소, 손진명 씨?!", { emotion: "surprised", bgm: "trial" }],
    ["police", "유령이다아아악!!!", { emotion: "surprised", bgm: "trial" }],
    ["victim", "살아 있는 사람한테 실례군, 형사님.", { emotion: "lighting", bgm: "trial" }],
    ["narrator", "손진명은 방청석이 아니라 증인석으로 곧장 걸어간다.", { background: "witness", bgm: "trial" }],
    ["defense", "(숨길 생각이 없어. 스스로 이 법정에 모습을 드러냈다.)", { bgm: "trial" }],
    ["victim", "내 죽음을 둘러싼 재판이라면서? 당사자 진술은 들어야 공평하지 않겠어?", { emotion: "smoking", bgm: "trial" }],
    ["judge", "우선 신원부터—", { bgm: "trial" }],
    ["police", "지문 조회하겠슴다. 오른손 검지 대주십쇼… 어? 인식이 안 됨다?", { emotion: "report", bgm: "trial" }],
    ["police", "등록된 지문이랑 안 맞슴다. 이 사람… 진짜 손진명 맞슴까?", { emotion: "sweating", bgm: "trial" }],
    ["victim", "왼손이다. 난 왼손잡이라, 지문도 왼손으로 등록했지.", { emotion: "smoking", bgm: "trial" }],
    ["police", "아… 왼손 검지, 확인됐슴다! 진짜 손진명 맞슴다!", { emotion: "report", bgm: "trial" }],
    ["judge", "살아 계셨다면 왜 지금까지 나타나지 않은 겁니까?!", { emotion: "surprised", bgm: "trial" }],
    ["victim", "송진규가 날 죽이려 했으니까.", { emotion: "anger", bgm: "trial" }],
    ["gallery", "<술렁!!>", { bgm: "trial" }],
    ["victim", "계곡에서 날 민 건 정호연. 약을 먹여 그 애를 조종한 건 송진규.", { bgm: "trial" }],
    ["victim", "이제 송진규는 죽었고 나는 살아 있다. 남은 건 정호연의 살인미수뿐이지.", { emotion: "anger", bgm: "trial" }],
    ["defendant", "아니야… 난 정말 기억이….", { emotion: "denial", bgm: "trial" }],
    ["victim", "기억이 안 난다고 죄가 없어지는 건 아니잖아?", { bgm: "trial" }],
    ["assistant", "그러면 처음부터 정체를 드러내지 않은 이유는 뭘까?", { emotion: "serious", bgm: "trial" }],
    ["defense", "그러네! 왜 처음부터 정체를 드러내지 않았지?", { emotion: "determined", bgm: "trial" }],
    ["judge", "그 부분은 확실히 이상하네요.", { emotion: "think", bgm: "trial" }],
    ["victim", "그때는 송진규에게 기절당해 있었다.", { bgm: "trial" }],
    ["prosecutorAlt", "흠, 일리가 있군요. 다 괜찮으니까 어서 끝내자고…", { bgm: "trial" }],
    ["defense", "(…잠깐. 방금 그 말, 그냥 넘어갈 게 아니야.)", { emotion: "surprised", bgm: "trial" }],
    ["defense", "기절해 있었다고요? 그런데 당신은 방금, 송진규가 정호연에게 약을 먹이고 조종했다고 아주 자세히 말했습니다.", { emotion: "determined", bgm: "trial" }],
    ["defense", "의식을 잃고 쓰러져 있던 사람이, 정작 자기가 봤을 리 없는 그 장면들은 어떻게 그렇게 확신하죠?", { bgm: "trial" }],
    ["victim", "그, 그건… 정황상 그랬을 거라는….", { emotion: "surprised", bgm: "trial" }],
    ["defense", "손진명. 당신의 증언은 처음부터 끝까지 앞뒤가 맞지 않습니다.", { emotion: "determined", bgm: "trial" }],
    ["defense", "지금부터 그 증언을, 하나씩 증거로 무너뜨려 드리죠!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["victim", "…해 봐. 내가 거짓말하고 있다는 걸, 증거로 증명해 보라고.", { emotion: "anger", bgm: "cornered" }]
  ], "d3-t3-01");

  // 손진명 증언 — 낭독 구경 대신 실제 교차신문. 보유 증거 rockAnalysis(가짜 바위)로
  // '운 좋게 살아남았다'는 거짓을 플레이어가 직접 깨야 전진한다. 나머지 진술은 추궁으로 균열만 노출.
  story.push({
    id: "d3-t3-01",
    type: "crossExamination",
    character: "victim",
    background: "witness",
    emotion: "anger",
    bgm: "crossExam",
    title: "증인심문 - 손진명",
    intro: "손진명의 증언을 끝까지 들은 뒤, 수상한 대목은 '추궁'으로 캐묻고 — 증언과 정면으로 어긋나는 곳엔 '증거 제시'로 반박하자.",
    statements: [
      {
        id: "v1",
        text: "계곡에서 정호연은 분명 나를 밀었다. 나는 운 좋게 살아남았을 뿐이야.",
        pressText: "'운 좋게'? 그 높이에서 떨어진 사람 치고는, 흠집 하나 없이 멀쩡하군.",
        pressNextStep: "d3-t3-v1-press",
        contradictEvidenceId: "rockAnalysis",
        contradictSuccessNextStep: "d3-t3-hit-01",
        contradictFailText: "손진명이 비웃는다. \"그게 내 증언의 어디와 부딪힌다는 거지?\""
      },
      {
        id: "v2",
        text: "정호연이 그날을 기억 못 하는 건, 송진규가 그 애 물에 약을 탔기 때문이지.",
        pressText: "그 약을 송진규가 탔다는 걸, 당신은 대체 어떻게 알지?",
        pressNextStep: "d3-t3-v2-press"
      },
      {
        id: "v3",
        text: "나는 그놈이 다시 찾아올까 두려워, 여태 숨어 지냈다.",
        pressText: "숨어 지냈다는 사람이, 송진규가 죽은 경위는 어떻게 그리 소상히 아나?",
        pressNextStep: "d3-t3-v3-press"
      },
      {
        id: "v4",
        text: "오늘 법원에서 마주친 송진규는, 스스로 약을 마시고 승강로로 뛰어내렸다.",
        pressText: "직접 봤나? 아니면 '그랬을 것'이라는 당신의 상상인가?",
        pressNextStep: "d3-t3-v4-press"
      }
    ]
  });
  story.push(dialogue("d3-t3-v1-press", "victim", "떨어져 본 적 없는 놈은 몰라. 죽을 위기에 처하면 사람은 별짓을 다 하게 돼 있어.", "d3-t3-01", { emotion: "anger", bgm: "crossExam" }));
  story.push(dialogue("d3-t3-v2-press", "victim", "송진규는 흥신소 인간이야. 약이든 뭐든 다루는 놈이라고.", "d3-t3-v2-press-2", { bgm: "crossExam" }));
  story.push(dialogue("d3-t3-v2-press-2", "assistant", "(…다룰 줄 안다는 거지, 그 물에 탔다는 증거는 아니네.)", "d3-t3-01", { emotion: "serious", bgm: "crossExam" }));
  story.push(dialogue("d3-t3-v3-press", "victim", "…소, 소문이지. 이 바닥이 좁아서 말이야.", "d3-t3-v3-press-2", { emotion: "surprised", bgm: "crossExam" }));
  story.push(dialogue("d3-t3-v3-press-2", "defense", "(방금, 말문이 막혔다. 이 증언 어딘가에 균열이 있어.)", "d3-t3-01", { bgm: "crossExam" }));
  story.push(dialogue("d3-t3-v4-press", "judge", "증인. 지금 그건 목격입니까, 추정입니까?", "d3-t3-v4-press-2", { emotion: "think", bgm: "crossExam" }));
  story.push(dialogue("d3-t3-v4-press-2", "victim", "…정황이 그렇다는 거다.", "d3-t3-01", { bgm: "crossExam" }));

  addSequence("d3-t3-hit", [
    ["defense", "'운 좋게'가 아닙니다! 이 현장 바위 재질 감식을 보십시오.", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "그가 떨어졌다는 바위는 겉만 바위인 가짜 — 충격을 통째로 흡수하는 인공 구조물이었습니다!", { bgm: "cornered" }],
    ["defense", "떨어져도 죽지 않도록, 누군가 미리 그 자리에 '푹신한 바닥'을 깔아둔 겁니다. 이건 운이 아니라 설계입니다!", { emotion: "determined", bgm: "cornered" }],
    ["judge", "설계…?! 대체 누가 그런 것을…?", { emotion: "surprised", bgm: "cornered" }],
    ["victim", "…….", { emotion: "fear", bgm: null }],
    ["defendant", "아니… 난 정말, 아무것도 기억이 안 나…", { emotion: "denial", bgm: "trial" }],
    ["victim", "그래도 네가 날 민 건 사실이지. 나는 살인미수의 피해자다.", { emotion: "anger", bgm: "trial" }],
    ["judge", "그렇다면 손진명 씨에 대한 살인미수 혐의는 여전히 남는다는 주장이군요?", { bgm: "trial" }],
    ["defense", "(살아 돌아온 피해자의 증언. 이대로면 살인죄가 살인미수로 바뀔 뿐, 호연은 무죄가 안 돼.)", { bgm: "decision" }],
    ["victim", "김동우. 네가 뒤집어야 할 건 두 가지다. 송진규가 자살했다는 것, 그리고 정호연이 날 밀었다는 것.", { bgm: "decision" }],
    ["defense", "아니요. 결국 하나입니다.", { emotion: "determined", bgm: "decision" }],
    ["victim", "뭐?", { emotion: "surprised", bgm: "decision" }],
    ["defense", "계곡의 가짜 바위, 그리고 두 사건에 쓰인 약물 — 이걸 전부 준비한 '한 사람'을 밝히면, 계곡과 법원이 동시에 뒤집힙니다.", { emotion: "objection", bgm: "cornered" }],
    ["victim", "좋다. 그럼 찾아봐. 죽은 송진규 대신 네가 어디까지 설명할 수 있는지 보지.", { emotion: "anger", bgm: "cornered" }]
  ], "d3-t4-01");

  addSequence("d3-t4", [
    ["police", "송진규 씨 신원과 동선을 확인했슴다! 사건 당일 오전 8시 12분, 법원 정문으로 제 발로 걸어 들어왔슴다!", { emotion: "report" }],
    ["police", "로비 CCTV, 긴급 검시 보고, 그리고 시신이 걸려 있던 상부 점검구 잠금 구조 도면까지 한꺼번에 넘기겠슴다. 필요한 건 알아서 골라 쓰십쇼.", { emotion: "report" }],
    ["narrator", "[증거 획득 — 법원 로비 CCTV 영상]", { sound: "evidenceGained", evidenceGain: "witnessRoomVideo" }],
    ["narrator", "[증거 획득 — 송진규 긴급 검시 보고]", { sound: "evidenceGained", evidenceGain: "emergencyAutopsy" }],
    ["narrator", "[증거 획득 — 상부 점검구 잠금 구조 도면]", { sound: "evidenceGained", evidenceGain: "lockStructure" }],
    ["victim", "뭘 그리 뒤적이나. 답은 간단해.", { emotion: "dismissive" }],
    ["victim", "송진규는 계곡 때부터 날 노리고 따라붙던 놈이다. 오늘도 날 미행해 이 법원까지 기어들어왔지.", { emotion: "anger" }],
    ["victim", "복도에서 날 협박하다 겁을 먹었는지, 제 손으로 약을 털어넣고 승강로로 뛰어내렸다. 자업자득이야.", { bgm: "trial" }],
    ["prosecutorAlt", "거참 깔끔하네. 미행하던 놈이 제 발로 왔다가 제 손으로 죽었다 — 자살, 종결. 이견 있습니까?", { emotion: "point", bgm: "trial" }],
    ["defense", "(그럴듯하게 들린다. 하지만 저 '자살'이라는 그림은, 스스로는 버티지 못하는 대목에서 무너진다. 하나씩 들이민다.)", { emotion: "determined", bgm: "decision" }]
  ], "d3-t4-p1-prompt");

  // 떠먹여주기 제거: 프롬프트는 '무너뜨릴 손진명의 주장'만 지목하고, 정답 서류는 언급하지 않는다.
  // 증거 세 개를 한꺼번에 지급해 두고, 인벤토리에서 스스로 골라 손진명의 자살 시나리오를 무너뜨리게 한다.
  story.push(evidencePrompt(
    "d3-t4-p1-prompt", "defense",
    "'제 손으로 약을 털어넣고 뛰어내렸다'라. — 그 손이 정말 스스로 움직일 수 있는 상태였는지부터 답하시죠.",
    "emergencyAutopsy", "d3-t4-p1-correct-01",
    { failText: "이준성이 라이터를 딸깍인다. \"…그래서 그게 지금 무슨 상관인데요?\"", bgm: "decision" }
  ));

  addSequence("d3-t4-p1-correct", [
    ["defense", "긴급 검시 보고입니다!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "송진규 씨의 혈중에서, 계곡 물병과 똑같은 두 성분이 똑같은 4 대 1 비율로 검출됐습니다.", { bgm: "cornered" }],
    ["police", "복도 쓰레기통에서 회수한 종이컵, 타액 DNA가 송진규 씨와 일치함다! 그 컵에서도 같은 4 대 1이 나왔슴다!", { emotion: "report", bgm: "cornered" }],
    ["defense", "그는 사망 최소 10분 전부터 이 약물로 의식을 잃은 상태였습니다. 스스로 걸어가 뛰어내리기는커녕, 제 발로 서 있을 수조차 없었죠!", { emotion: "determined", bgm: "cornered" }],
    ["victim", "…누군가 옮겼다 치자. 그렇다고 자살이 아니라는 법은 없지.", { emotion: "anger", bgm: "cornered" }],
    ["defense", "(좋아. 그럼 그가 '발견된 상태' 그 자체를 들이민다.)", { bgm: "decision" }]
  ], "d3-t4-p2-prompt");

  story.push(evidencePrompt(
    "d3-t4-p2-prompt", "defense",
    "설령 제 발로 뛰어들었다 칩시다. 그렇다면 그가 '발견된 상태' 자체가 자살이라는 말과 정면으로 어긋납니다. 그 증거를 제시하시죠.",
    "lockStructure", "d3-t4-p2-correct-01",
    { failText: "손진명이 코웃음을 친다. \"어긋나긴 뭐가 어긋나. 말을 해야 알지.\"", bgm: "decision" }
  ));

  addSequence("d3-t4-p2-correct", [
    ["defense", "상부 점검구 잠금 구조 도면입니다!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "이 점검구는 걸쇠가 바깥쪽에만 달려 있습니다. 안으로 들어간 사람은 결코 스스로 문을 잠글 수 없죠.", { bgm: "cornered" }],
    ["defense", "그런데 시신이 발견됐을 때, 그 문은 '바깥에서' 잠겨 있었습니다.", { emotion: "determined", bgm: "cornered" }],
    ["gallery", "<웅성웅성>", { bgm: "cornered" }],
    ["defense", "의식을 잃은 사람이, 바깥에서만 잠기는 문 안에 스스로 걸어 들어가 스스로 잠근다? 자살로는 절대 설명되지 않습니다. 누군가 그를 넣고, 바깥에서 잠갔습니다!", { emotion: "objection", bgm: "cornered" }],
    ["victim", "그 '누군가'가 나라는 증거는 어디 있지.", { emotion: "anger", bgm: "cornered" }],
    ["defense", "그 사람은 적어도, 오늘 송진규 씨가 이 건물 안에 있다는 걸 알던 자여야 합니다.", { bgm: "cornered" }],
    ["defense", "(송진규 본인의 행적이, 그걸 알던 사람이 누구였는지 가리키고 있어.)", { bgm: "decision" }]
  ], "d3-t4-p3-prompt");

  story.push(evidencePrompt(
    "d3-t4-p3-prompt", "defense",
    "송진규 씨가 오늘 이 법원에 나타난 것이 결코 우연이 아니었음을 — 그 자신의 행적으로 증명하시죠.",
    "witnessRoomVideo", "d3-t4-p3-correct-01",
    { failText: "이준성: \"우연이 아니면 뭡니까. 그림이라도 그려 주시죠.\"", bgm: "decision" }
  ));

  addSequence("d3-t4-p3-correct", [
    ["defense", "법원 로비 CCTV 영상입니다!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "오전 8시 12분. 송진규 씨는 의식이 또렷한 채 혼자 들어와, 앞선 누군가를 뒤쫓듯 걸어갑니다. 시선이 향한 대상은 화면 밖이지만, 저건 분명한 미행입니다.", { bgm: "cornered" }],
    ["police", "그리고 이상함다. 어떤 사건에도 증인·방문 등록이 없슴다. 정식 절차 하나 없이, 오직 한 사람을 쫓으려고 몰래 들어온 검다.", { emotion: "report", bgm: "cornered" }],
    ["defense", "공식 목적도 없이 오직 한 사람을 뒤쫓아 들어왔다 — 그렇다면 오늘 송진규 씨가 이 건물에 있다는 걸 아는 사람은 단 하나. 그에게 미행당한 당신뿐입니다, 손진명!", { emotion: "determined", bgm: "cornered" }],
    ["victim", "…….", { emotion: "fear", bgm: "cornered" }],
    ["defense", "(자살은 무너졌다. 남은 건 '어떻게'야. 그 방법을, 이 사람 입으로 직접 잇게 만든다.)", { bgm: "decision" }]
  ], "d3-t5-01");

  addSequence("d3-t5", [
    ["defense", "재판장님. 바깥에서만 잠기는 그 점검구를 잠그려면, 기계실 열쇠가 필요합니다.", { bgm: "trial" }],
    ["defense", "손진명 씨. 나는 당신이 그 열쇠에 손댔다고 봅니다.", { emotion: "determined", bgm: "cornered" }],
    ["victim", "허, 억지도 정도껏 부려라. 정식 열쇠 두 개는 오늘 아침에도 둘 다 경비실에 얌전히 걸려 있었어. 하나도 자리를 뜬 적 없다.", { emotion: "dismissive", bgm: "cornered" }],
    ["defense", "…오늘 아침에도, 두 개 다 경비실에 그대로 있었다고요?", { bgm: "cornered" }],
    ["victim", "그래. 대출 기록조차 없지. 그러니 그 문을 정식 열쇠로 잠글 수 있었던 사람은 아무도 없다 — 나를 포함해서.", { emotion: "anger", bgm: "cornered" }],
    ["narrator", "법정이 순간, 얼어붙는다.", { bgm: null, sound: "realization" }],
    ["assistant", "(어… 방금, 뭔가 이상하지 않았어?)", { emotion: "serious", bgm: null }],
    ["defense", "(그래. 현장 근처에도 안 갔다던 사람이 — 오늘 아침 경비실 열쇠 두 개의 상태를, 제 눈으로 확인한 것처럼 말했어.)", { emotion: "surprised", bgm: "decision" }]
  ], "d3-t5-slip");

  story.push(choice("d3-t5-slip", "defense", "손진명의 방금 그 말에서 드러난, 결정적인 모순은?", [
    { label: "'근처에도 안 갔다'면서, 오늘 아침 경비실 열쇠 두 개의 상태를 직접 확인한 듯 말한다", nextStep: "d3-t5-slip-correct-01", effect: "objection" },
    { label: "송진규가 자신을 추적했다는 걸 인정했다", nextStep: "d3-t5-slip-wrongA-01", wrong: true },
    { label: "자신에게 은신처가 있다는 걸 스스로 인정했다", nextStep: "d3-t5-slip-wrongB-01", wrong: true }
  ], { bgm: "decision" }));

  addSequence("d3-t5-slip-wrongA", [
    ["assistant", "송진규가 쫓아왔다는 건 아까 저 사람이 스스로 한 얘기잖아. 새로울 게 없어.", { emotion: "serious", bgm: "decision" }],
    ["defense", "(그거 말고, '방금 저 사람만 알 수 있었던 것'을 짚어야 해.)", { emotion: "surprised", bgm: "decision" }]
  ], "d3-t5-slip");

  addSequence("d3-t5-slip-wrongB", [
    ["assistant", "은신처 얘기도 이미 나온 거야. 그게 아니라 — 방금 그 '열쇠' 말이야.", { emotion: "serious", bgm: "decision" }]
  ], "d3-t5-slip");

  addSequence("d3-t5-slip-correct", [
    ["defense", "당신은 방금 '오늘 아침에도 열쇠 두 개가 경비실에 그대로 있었다'고 단언했습니다.", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "현장 근처에도 가지 않았다던 사람이, 어떻게 오늘 아침 경비실 열쇠의 상태를 제 눈으로 본 것처럼 압니까?", { emotion: "determined", bgm: "cornered" }],
    ["victim", "그, 그건…", { emotion: "surprised", bgm: "cornered" }],
    ["defense", "직접 경비실에 가서 확인했기 때문입니다. 정식 열쇠 두 개가 제자리에 그대로 있는 걸, 두 눈으로 본 사람만 그렇게 말할 수 있죠.", { bgm: "cornered" }],
    ["police", "확인했슴다! 오늘 아침 경비실 출입 기록에, 손진명 씨 인상착의의 남자가 잠깐 들렀다 나간 게 찍혀 있슴다!", { emotion: "report", sound: "realization", bgm: "cornered" }],
    ["gallery", "<대소란!!!!!>", { bgm: "cornered" }],
    ["victim", "…열쇠를 구경한 게 죄인가.", { bgm: "cornered" }],
    ["defense", "구경만 한 게 아니죠. 정식 열쇠는 손대지 않고 그대로 둔 채 — 미리 떠둔 복제 열쇠가 원본과 맞는지 대조하러 간 겁니다!", { emotion: "objection", bgm: "cornered" }],
    ["victim", "물증도 없이 소설을 쓰는군.", { emotion: "anger", bgm: "cornered" }],
    ["defense", "(맞아. 아직 '복제 열쇠를 가진 사람'과 '손진명'을 직접 잇는 물증은 없어. 하지만 근처에도 안 갔다던 사람이 열쇠 보관실에 간 이유는, 이제 하나뿐이야.)", { bgm: "decision" }],
    ["judge", "현장엔 가지 않았다던 증인이, 사건 당일 아침 열쇠 보관실에 다녀왔다… 이건 그냥 넘길 수 없군요.", { emotion: "think", bgm: "decision" }],
    ["victim", "정황이 있다는 것과 죽였다는 건 달라.", { bgm: "decision" }],
    ["defense", "맞습니다. 그래서 살인 현장의 물증들과 하나로 연결하겠습니다.", { emotion: "determined", bgm: "decision" }]
  ], "d3-order-1");

  // 시간순 정렬이 아니라 '인과 사슬' — 각 칸은 바로 앞 칸이 성립해야만 가능하다.
  // 완성하면 '송진규는 의식을 잃은 뒤에야 옮겨졌다(=자살 불가)'는 진실이 드러난다.
  const orderItems = [
    ["A", "송진규는 오전 8시 12분, 제 발로 법원에 걸어 들어왔다 — 의식 또렷, 혼자"],
    ["C", "손진명이, 자신을 뒤쫓아 들어온 송진규와 복도에서 맞닥뜨렸다"],
    ["B", "송진규가 마신 물에서 계곡과 같은 4:1 약물이 나왔다 — 의식을 잃었다"],
    ["D", "의식을 잃은 송진규를 누군가 승강로 점검구 안으로 옮겼다"],
    ["E", "그 몸이 바깥에서만 잠기는 점검구 안에 갇힌 채 발견됐다"]
  ];
  // 오답 시 단계별 '인과' 힌트(시간이 아니라, 앞 칸이 왜 먼저여야 하는지).
  // [화자, 대사, 감정] — 화자를 명시해 스프라이트가 대사와 일치하게 한다(이태경 오출력 버그 방지).
  const orderWrongHints = [
    ["victim", "…시간이 거꾸로 흐르는 세계에서 왔나, 변호사 양반?", "anger"],
    ["prosecutorAlt", "원인과 결과가 뒤집혔는데요. 이거 그냥 소설 아닙니까?", "dismissive"],
    ["judge", "변호인. 그 순서로는 아무 일도 일어나지 않습니다.", "think"],
    ["victim", "조각은 많은데, 이을 줄을 모르는군. (피식.)", "normal"]
  ];
  orderItems.forEach((correct, index) => {
    const stage = index + 1;
    const remaining = orderItems.slice(index);
    // 정답이 늘 첫 번째로 나오면 그냥 맨 위만 누르면 되므로, 단계마다 정답 위치를 옮긴다.
    const others = remaining.filter((it) => it !== correct);
    const insertPos = remaining.length > 1 ? ((stage % remaining.length) || 1) : 0;
    const display = [...others.slice(0, insertPos), correct, ...others.slice(insertPos)];
    story.push(choice(`d3-order-${stage}`, "defense", `범행의 인과 사슬 재구성 ${stage}/5 — 바로 앞 칸이 있어야만 가능한 조각은?`, display.map((item) => ({
      label: item[1],
      nextStep: item === correct ? (stage === 5 ? "d3-order-complete-01" : `d3-order-${stage + 1}`) : `d3-order-wrong-${stage}-01`,
      effect: item === correct ? "flash" : null,
      wrong: item !== correct
    })), { bgm: "decision" }));
    if (stage < orderItems.length) {
      const [hintSpeaker, hintText, hintEmotion] = orderWrongHints[index];
      addSequence(`d3-order-wrong-${stage}`, [
        [hintSpeaker, hintText, { emotion: hintEmotion, bgm: "decision" }]
      ], `d3-order-${stage}`);
    }
  });

  addSequence("d3-order-complete", [
    ["gallery", "<웅성웅성>", { bgm: "cornered" }],
    ["defense", "송진규 씨는 오전 8시 12분, 멀쩡한 정신으로 제 발로 이 법원에 들어왔습니다.", { bgm: "cornered" }],
    ["defense", "그가 뒤쫓던 상대이자, 복도에서 그와 마주친 사람은 당신뿐입니다.", { bgm: "cornered" }],
    ["defense", "그 직후 송진규 씨가 마신 물의 종이컵에서는, 계곡 물병과 동일한 4 대 1 혼합 약물이 검출됐습니다.", { bgm: "cornered" }],
    ["defense", "정호연에게 했던 것과 같은 방식으로, 송진규 씨가 마실 물에도 몰래 약물을 섞은 겁니다!", { emotion: "objection", bgm: "cornered" }],
    ["defense", "그리고 당신은 의식을 잃은 그를 승강로로 옮긴 뒤, 미리 복제해 둔 열쇠로 그 점검구를 바깥에서 잠갔습니다!", { emotion: "objection", bgm: "cornered" }],
    ["victim", "여전히 열쇠가 없어.", { bgm: "cornered" }],
    ["defense", "아니요. 당신이 가지고 있습니다.", { emotion: "determined", bgm: "cornered" }],
    ["victim", "증명해 봐.", { emotion: "anger", bgm: "cornered" }],
    ["defense", "김재연 형사님. 이 사람은 오늘 아침 열쇠 보관실에 다녀갔고, 바깥에서만 잠기는 그 점검구를 잠근 자입니다. 긴급 소지품 검사를 요청합니다.", { bgm: "cornered" }],
    ["narrator", "김재연이 손진명을 제압한다. 안주머니에서 기계실 복제 열쇠가 떨어진다.", { sound: "impact", bgm: "cornered" }],
    ["gallery", "<대소란!!!>", { bgm: "cornered" }],
    ["police", "기계실 복제 열쇠 확인했슴다!!!", { emotion: "report", bgm: "cornered" }],
    ["narrator", "[증거 획득 — 기계실 복제 열쇠]", { sound: "evidenceGained", evidenceGain: "duplicateKey", bgm: "cornered" }],
    ["defense", "이제 당신이 송진규 씨를 승강로 안으로 옮길 수 있었다는 사실도 증명됐습니다!", { bgm: "cornered" }],
    ["victim", "옮길 수 있었다는 것과 죽였다는 건 다르지. 무엇보다 나는 송진규가 죽은 시각에 이 법원에 없었어.", { bgm: "cornered" }],
    ["narrator", "[긴급 검시 보고 — 사망 추정 시각 확인]", { sound: "evidenceGained", bgm: "decision" }],
    ["police", "체온과 시반, 위 내용물 상태를 종합한 사망 추정 시각은 오전 8시 55분에서 9시 15분 사이임다!", { emotion: "report", bgm: "decision" }],
    ["victim", "오전 8시 50분부터 9시 20분까지 나는 법원에서 차로 20분 떨어진 셀프 세차장에 있었다.", { bgm: "decision" }],
    ["narrator", "법정 스크린에 손진명이 계속 찍힌 세차장 CCTV와 전광 시계가 함께 나타난다.", { bgm: "decision" }],
    ["prosecutorAlt", "영상에 끊긴 구간도 없고 이동 시간상 왕복도 불가능합니다. 알리바이 성립입니다.", { bgm: "decision" }],
    ["judge", "그럼 손진명 씨가 송진규 씨를 죽인 것은 물리적으로 불가능하지 않습니까?!", { emotion: "surprised", bgm: "decision" }],
    ["victim", "네 조각에는 항상 하나가 부족해, 김동우.", { bgm: "decision" }],
    ["defense", "(사망 추정 구간 전체에 알리바이가 있어. 그렇다면 진명은 현장에 없는 상태로 송진규 씨를 죽인 거야.)", { bgm: "decision" }],
    ["defense", "(오전 8시 55분에서 9시 15분 사이. 그 시간에 법원에서 일어난 이상 현상은….)", { bgm: "decision" }],
    ["narrator", "[플래시백 — 2일차 아침. 엘리베이터 호출 버튼에 불이 들어오고 승강로 안에서 '쾅' 소리가 울린다.]", { background: "elevator", sound: "realization", bgm: "trial" }],
    ["defense", "(설마… 그 소리가.)", { background: "lobby", emotion: "surprised", bgm: "decision" }]
  ], "d3-record-choice");

  story.push(choice("d3-record-choice", "defense", "사망 추정 구간 안에 발생한 비정상적인 사건은?", [
    { label: "엘리베이터 호출·운행 기록", nextStep: "d3-record-correct-01", effect: "objection" },
    { label: "기계실 열쇠 관리 대장", nextStep: "d3-record-wrong2-01", wrong: true },
    { label: "증인 출석 기록", nextStep: "d3-record-wrong3-01", wrong: true }
  ], { bgm: "decision" }));

  addSequence("d3-record-wrong2", [
    ["victim", "열쇠 대장은 누가 들어갔는지는 말해도 언제 죽었는지는 말하지 않아."],
    ["defense", "(사망 추정 구간에 직접 발생한 사건을 찾아야 해.)", { emotion: "surprised" }]
  ], "d3-record-choice");

  addSequence("d3-record-wrong3", [
    ["defense", "송진규 씨가 출석한 건 8시 12분. 사망 추정 구간보다 앞이야…!", { emotion: "surprised" }]
  ], "d3-record-choice");

  addSequence("d3-record-correct", [
    ["defense", "엘리베이터 호출·운행 기록입니다!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["narrator", "[증거 획득 — 엘리베이터 호출·운행 기록]", { sound: "evidenceGained", evidenceGain: "elevatorOperationLog", bgm: "cornered" }],
    ["defense", "오전 9시 7분, 1층 호출 버튼이 눌렸습니다. 최상층의 케이지가 아래로 움직이기 시작했고 잠시 뒤 비정상 충격이 기록됐습니다!", { bgm: "cornered" }],
    ["assistant", "그때 들린 '쾅' 소리….", { emotion: "shocked", bgm: "cornered" }],
    ["defense", "오전 9시 7분은 검시가 가리키는 사망 추정 구간 안입니다!", { emotion: "determined", bgm: "cornered" }],
    ["gallery", "<대소란!!!!!>", { bgm: "cornered" }],
    ["victim", "엘리베이터가 움직인 것과 사람이 죽은 게 무슨 관계지?", { bgm: "cornered" }]
  ], "d3-record-tied-prompt");

  story.push(evidencePrompt(
    "d3-record-tied-prompt", "defense",
    "케이지가 내려간 그 순간이 곧 살해의 순간이었다. 엘리베이터의 움직임과 송진규 씨의 죽음이 같은 사건임을, 물증으로 이어 붙여 보시죠.",
    "bodyTiedPhoto", "d3-record-tied-correct-01",
    { failText: "손진명: \"…그래서? 그 종이가 내 손이라도 잡아 끌던가?\"", bgm: "cornered" }
  ));

  addSequence("d3-record-tied-correct", [
    ["defense", "시신 결속 흔적 현장감식 사진입니다!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "송진규 씨의 몸에는 사망 전에 줄로 단단히 고정됐던 압박 자국이 선명합니다. 승강로에서 회수된 줄의 섬유와도 일치하죠.", { bgm: "cornered" }],
    ["defense", "즉 그는 죽기 전, 어딘가에 줄로 묶여 고정돼 있었습니다. 그리고 그 줄의 반대쪽 끝은 케이지와 연결돼 있었습니다.", { bgm: "cornered" }],
    ["defense", "9시 7분, 케이지가 내려가며 줄이 당겨졌고 — 고정이 풀린 순간, 송진규 씨는 케이지 위로 추락해 사망한 겁니다!", { emotion: "determined", bgm: "cornered" }],
    ["defense", "등에 남은 평평한 기름 자국이 케이지 상부와 정확히 일치합니다. 엘리베이터의 움직임, 그 자체가 살해 장치였습니다!", { emotion: "objection", bgm: "cornered" }]
  ], "d3-knot-photo-01");

  addSequence("d3-knot-photo", [
    ["defense", "그리고 그 줄을 '묶은 방식'. 시신 발견 때 확보해 둔 최상층 발판의 매듭 사진을 다시 봅시다.", { emotion: "determined", bgm: "cornered" }],
    ["defense", "(작업 끝이 왼쪽으로 빠져 있고, 매듭의 교차 방향도 보통과 반대야. 이 형태가 뜻하는 건….)", { bgm: "decision" }],
    ["judge", "변호인, 그 매듭에서 무엇을 알아낸 겁니까?", { emotion: "think", bgm: "decision" }]
  ], "d3-knot-choice");

  story.push(choice("d3-knot-choice", "defense", "현장 사진의 매듭 방향이 가리키는 사실은?", [
    { label: "왼손으로 묶은 매듭이다", nextStep: "d3-knot-correct-01", effect: "objection" },
    { label: "오른손으로 급히 묶은 매듭이다", nextStep: "d3-knot-wrong1-01", wrong: true },
    { label: "기계가 움직이며 저절로 꼬였다", nextStep: "d3-knot-wrong2-01", wrong: true }
  ], { bgm: "decision" }));

  addSequence("d3-knot-wrong1", [
    ["police", "감식반 소견이랑 정반대임다!! 변호인 지금 사진은 보고 말하는 검까?!", { emotion: "surprised", bgm: "decision" }]
  ], "d3-knot-choice");

  addSequence("d3-knot-wrong2", [
    ["police", "기계가 움직인 뒤 생긴 꼬임이 아님다! 사람이 손으로 완성한 결속 매듭임다!", { emotion: "report", bgm: "decision" }]
  ], "d3-knot-choice");

  addSequence("d3-knot-correct", [
    ["defense", "이 매듭은 왼손으로 묶였습니다!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "작업 끝이 왼쪽으로 빠지고 감김과 교차가 오른손 매듭의 반대 방향입니다. 왼손으로 장력을 유지하며 묶을 때 생기는 형태입니다!", { bgm: "cornered" }],
    ["victim", "매듭 하나로 나를 지목하겠다는 건가?", { emotion: "anger", bgm: "cornered" }],
    ["police", "손진명 씨는 신원기록상 왼손잡이임다. 오늘 지문 확인서에도 왼손으로 서명했슴다!", { emotion: "report", bgm: "cornered" }],
    ["defense", "의식을 잃은 송진규 씨를 발판에 묶은 사람은 왼손잡이. 그리고 그 발판에 접근할 복제 열쇠를 가진 왼손잡이는 당신뿐입니다, 손진명!", { emotion: "determined", bgm: "cornered" }],
    ["victim", "…그건 내가 줄을 묶을 수 있었다는 정황일 뿐이야. 어떻게 죽였는지는 설명하지 못해.", { emotion: "fear", bgm: "cornered" }],
    ["defense", "그렇다면 매듭과 엘리베이터가 어떻게 연결됐는지 재구성하겠습니다.", { emotion: "determined", bgm: "decision" }]
  ], "d3-placement-choice");

  // 같은 도면을 두 번째로 쓴다. 이번엔 '떨어진 곳'이 아니라 '떨어지기 전에 묶여 있던 곳'.
  story.push({
    id: "d3-placement-choice",
    type: "pinpoint",
    character: "defense",
    background: "defense",
    emotion: "determined",
    bgm: "decision",
    title: "지목 - 송진규가 묶여 있던 곳",
    diagram: "elevatorShaft",
    text: "(시신은 케이지 위에서 나왔다. 하지만 '쾅' 소리는 호출 버튼을 누른 뒤에 났다. 그렇다면 그 전까지 그는 어디에 매달려 있었나.)",
    regions: [
      { id: "machineRoom", label: "기계실", x: 24, y: 4, w: 52, h: 7 },
      { id: "topPlatform", label: "최상층 점검 발판", x: 26, y: 12, w: 18, h: 3.4 },
      { id: "cageTop", label: "케이지 위", x: 36, y: 15.4, w: 20, h: 2.6 },
      { id: "cabin", label: "객실 내부", x: 36, y: 18.4, w: 20, h: 12.6 },
      { id: "counterweight", label: "균형추", x: 67, y: 17.5, w: 7, h: 13 },
      { id: "pit", label: "승강로 바닥", x: 24, y: 50, w: 52, h: 6 }
    ],
    correctRegionId: "topPlatform",
    successNextStep: "d3-placement-correct-01",
    successEffect: "objection",
    regionFail: {
      cageTop: "이준성: \"처음부터 케이지 위였다면, 버튼을 누르기 전부터 무게가 늘어 있었겠죠. 그 '쾅' 소리는 뭡니까?\"",
      pit: "이준성: \"바닥에 있던 사람이 케이지 위로 떨어질 수는 없습니다. 중력을 다시 배우고 오시죠.\"",
      cabin: "재연: \"객실 안이면 어제 우리가 봤겠죠!! 저 눈 좋슴다!\"",
      counterweight: "재연: \"균형추 쪽엔 사람이 매달릴 발판 자체가 없슴다!\"",
      machineRoom: "판사: \"기계실에 있던 사람이 어떻게 케이지 위로 떨어집니까. 층이 다릅니다.\""
    },
    failText: "거기서는 케이지 위로 떨어질 수 없다."
  });

  addSequence("d3-placement-correct", [
    ["defense", "당신은 먼저 엘리베이터를 최상층으로 올려뒀습니다.", { emotion: "determined", bgm: "cornered" }],
    ["defense", "그리고 약으로 의식을 잃은 송진규 씨를 최상층 점검용 발판에 줄로 고정하고 해제용 끝줄을 케이지 상부에 묶었습니다.", { bgm: "cornered" }],
    ["defense", "복제 열쇠로 점검구를 잠근 뒤 송진규 씨가 아직 살아 있는 동안 법원을 떠났습니다.", { bgm: "cornered" }],
    ["defense", "이후 누군가 아래층에서 호출 버튼을 누르자 케이지가 내려갔고, 연결된 줄이 당겨지면서 발판의 결속이 풀렸습니다!", { bgm: "cornered" }],
    ["defense", "송진규 씨는 내려가는 케이지 위로 추락해 사망했습니다!", { emotion: "objection", bgm: "cornered" }],
    ["defense", "시신은 충격과 함께 케이지 위로 떨어졌고 그 순간부터 엘리베이터의 실질 정원이 한 명 줄어든 겁니다!", { bgm: "cornered" }],
    ["assistant", "그럼… 그 버튼을 누른 사람이….", { emotion: "shocked", bgm: "cornered" }],
    ["defense", "아닙니다. 버튼은 평범한 엘리베이터 호출이었습니다. 살인을 일으키도록 상황을 만들어둔 사람이 범인입니다.", { bgm: "cornered" }],
    ["defense", "손진명은 자신이 없는 시간에 이용자가 호출 버튼을 누르면 살인이 완성되도록 설계한 겁니다!", { emotion: "determined", bgm: "cornered" }],
    ["victim", "그래서 알리바이까지 가짜였다고 할 셈인가?", { bgm: "cornered" }],
    ["defense", "아니요. 당신의 알리바이는 진짜입니다.", { bgm: "cornered" }],
    ["defense", "하지만 그 알리바이가 너무 정확했기 때문에 — 사망 장치가 미리 준비됐다는 사실이 드러났습니다!", { emotion: "objection", bgm: "cornered" }],
    ["defense", "이제 마지막입니다. 계곡과 법원, 두 현장을 같은 사람의 손으로 묶는 단 하나의 물증.", { bgm: "decision" }]
  ], "d3-final-link-prompt");

  story.push(evidencePrompt(
    "d3-final-link-prompt", "defense",
    "계곡 사건과 법원 사건 — 두 현장을 하나의 수법으로 잇는 증거를 제시하라.",
    "bottleAnalysis", "d3-confession-01",
    { failText: "손진명: \"두 사건을 잇겠다더니, 고작 그건가.\"", bgm: "cornered" }
  ));

  addSequence("d3-confession", [
    ["defense", "정호연의 물병과 송진규 씨의 종이컵. 두 곳에서 시판되지 않는 두 성분이 정확히 4 대 1 비율로 검출됐습니다!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "송진규 씨에게 약물을 먹이고 의식을 잃은 몸을 승강로에 옮긴 사람은 당신입니다.", { bgm: "cornered" }],
    ["defense", "그렇다면 계곡에서 정호연의 물에 같은 약물을 섞은 사람도 송진규 씨가 아니라 — 당신입니다, 손진명!", { emotion: "objection", bgm: "cornered" }],
    ["victim", "송진규가 같은 배합을 알고 있었을 수도 있지.", { emotion: "anger", bgm: "cornered" }],
    ["defense", "송진규 씨는 그 배합으로 살해당한 피해자입니다. 자신을 죽일 수법을 먼저 정호연에게 시험했다는 주장이 더 말이 안 됩니다!", { bgm: "cornered" }],
    ["defense", "당신은 정호연의 기억을 흐린 뒤 손을 자기 몸에 닿게 만들고 스스로 추락해 죽음을 위장했습니다!", { bgm: "cornered" }],
    ["victim", "…….", { emotion: "fear", bgm: null }],
    ["defense", "그리고 그 사실을 증언하려던 송진규 씨에게 똑같은 약물을 먹여 살해했습니다!", { emotion: "determined", bgm: "cornered" }],
    ["victim", "하… 하하하하!", { emotion: "laugh", bgm: null, sound: "shock" }],
    ["victim", "그래. 내가 둘 다 섞었다.", { emotion: "fear", bgm: "trial" }],
    ["victim", "정호연은 날 밀지 않았어. 내가 그 애의 손을 가져다 댄 뒤 스스로 뛰어내렸다.", { emotion: "fear", bgm: "trial" }],
    ["victim", "송진규는 그걸 알아냈고… 그래서 같은 방법으로 입을 막았다.", { emotion: "fear", bgm: "trial" }],
    ["defense", "이제야 사건의 순서가 전부 맞는군요.", { bgm: "trial" }],
    ["narrator", "손진명의 눈이 잠시 감긴다. 그의 기억이, 그날 아침의 승강로를 다시 훑는다.", { background: "witness", sound: "realization", bgm: null }],
    ["victim", "(약을 탄 물. 송진규는 몇 모금 만에 눈이 풀렸지.)", { background: "elevator", emotion: "anger", bgm: "trial" }],
    ["victim", "(의식을 잃은 그를 끌어다, 엘리베이터를 최상층까지 올렸다.)", { background: "elevator", bgm: "trial" }],
    ["victim", "(왼손으로 줄을 당겨 그를 점검 발판에 묶고, 끝줄은 케이지 위에 걸어뒀다.)", { background: "elevator", emotion: "anger", bgm: "trial" }],
    ["victim", "(복제 열쇠로 점검구를 잠그고, 나는 알리바이를 만들러 법원을 떠났다.)", { background: "elevator", bgm: "trial" }],
    ["victim", "(누군가 1층에서 버튼을 누르는 순간 — 줄이 풀리고, 그는 내려가는 케이지 위로 떨어졌다.)", { background: "elevator", emotion: "anger", bgm: "trial" }],
    ["victim", "…죽은 사람은 죄를 지을 수 없어.", { emotion: "anger", bgm: "trial" }],
    ["defense", "그래서 당신은 오늘 가장 큰 실수를 했습니다.", { emotion: "determined", bgm: "trial" }],
    ["victim", "뭐지?", { bgm: "trial" }],
    ["defense", "살아서 이 법정에 들어온 것.", { emotion: "objection", bgm: "cornered" }],
    ["victim", "…그럼 들어오지 말았어야 했다는 건가?", { emotion: "fear", bgm: "cornered" }],
    ["defense", "아니요. 당신은 선택의 여지가 없었습니다.", { bgm: "cornered" }],
    ["defense", "시신이 발견된 순간 증인지원실 기록 조회는 시간문제였습니다. 그 기록은 당신이 살아 있다는 사실과 송진규 씨가 당신을 목격했다는 사실을 동시에 가리킵니다.", { bgm: "cornered" }],
    ["defense", "기록이 당신을 지목하기 전에 당신 입으로 먼저 그 이야기를 선점해야 했던 겁니다.", { bgm: "cornered" }],
    ["defense", "그래서 당신은 '피해자'로 걸어 들어왔습니다. 지목당하기 전에 지목하는 쪽에 서기 위해서.", { emotion: "determined", bgm: "cornered" }],
    ["narrator", "손진명은 처음으로 대답하지 못한다.", { background: "witness", bgm: null }]
  ], "d3-verdict-01");

  addSequence("d3-verdict", [
    ["judge", "사건을 정리하겠습니다.", { bgm: "courtOpen" }],
    ["judge", "손진명은 계곡에서 자신의 죽음을 사전에 준비하고 약물에 취한 피고인의 손을 이용해 추락을 연출했습니다."],
    ["judge", "피고인의 손이 닿은 것은 사실이나 추락은 손진명 자신의 의지였습니다."],
    ["judge", "따라서 피고인 정호연에게 살인의 고의도, 살인미수의 실행도 인정할 수 없습니다.", { emotion: "think" }],
    ["judge", "피고인 정호연 — 무죄!!", { emotion: "angry", sound: "impact", enterEffect: "flash", bgm: "cornered" }],
    ["narrator", "땅! 땅! 땅!", { sound: "impact", bgm: "cornered" }],
    ["judge", "송진규 씨 사망 사건은 별도의 살인사건으로 전환하고 손진명을 긴급 체포하도록 명합니다.", { bgm: "cornered" }],
    ["narrator", "손진명이 연행되며 동우를 돌아본다.", { bgm: "trial" }],
    ["victim", "내가 모습을 드러내지 않았다면 넌 아무것도 증명하지 못했어.", { emotion: "sneer", bgm: "trial" }],
    ["defense", "맞습니다.", { bgm: "trial" }],
    ["victim", "…인정하는 건가?", { emotion: "surprised", bgm: "trial" }],
    ["narrator", "그때 이명호가 문을 열며 다시 등장한다.", { sound: "doorOpen", bgm: "trial" }],
    ["prosecutor", "하지만 너는 등장했다.", { emotion: "point", bgm: "trial" }],
    ["police", "검사님!!!", { emotion: "surprised", bgm: "trial" }],
    ["victim", "하나 물어보지, 검사. 어차피 결정적인 증거가 한 시간 후에 온다고 하지 않았나?", { bgm: "trial" }],
    ["prosecutor", "그렇다.", { bgm: "trial" }],
    ["victim", "그렇다면 굳이 이렇게 할 게 아니라 휴정시키고 재판을 미뤘으면 무고를 쉽게 밝힐 수 있었던 것 아닌가?", { bgm: "trial" }],
    ["prosecutor", "그거 완전히 거짓말이거든.", { emotion: "dismissive", bgm: "trial" }],
    ["defense", "그래서 손진명이 반드시 들어오게 될 법정을 만들었다?", { emotion: "surprised", bgm: "trial" }],
    ["victim", "당했네.", { emotion: "fear", bgm: "trial" }],
    ["prosecutor", "긴급한 상황에 처하면 실수할 것이라고 생각했다. 나의 검사 인생을 건 최대의 블러핑이었지.", { emotion: "point", bgm: "trial" }],
    ["narrator", "손진명은 잠시 검사를 노려보다 연행된다.", { sound: "doorOpen", bgm: "trial" }],
    ["judge", "자자… 이제 다시 선언하겠습니다.", { bgm: "courtOpen" }],
    ["judge", "피고 정호연.", { bgm: "courtOpen" }],
    ["judge", "무죄.", { emotion: "angry", sound: "impact", bgm: "cornered" }],
    ["defendant", "……!", { emotion: "guilt", bgm: "cornered" }],
    ["narrator", "정호연이 울음을 터뜨린다.", { bgm: "cornered" }],
    ["assistant", "정말 다행이야.", { emotion: "serious", bgm: "title" }],
    ["defense", "그러게… 우동이나 먹으러 가자.", { bgm: "title" }]
  ], "d3-ending");

  story.push({
    id: "d3-ending",
    type: "end",
    character: "narrator",
    background: "court",
    emotion: "normal",
    bgm: "title",
    autosave: true,
    credits: true,
    text: "[3일차 완료 — 역전의 계곡]\n정호연 무죄. 송진규 살인사건의 진실도 밝혀졌다."
  });

  window.SCENARIO_EVIDENCE_MIGRATIONS = (window.SCENARIO_EVIDENCE_MIGRATIONS || []).concat([
    { evidenceId: "elevatorInspection", afterNodeId: "d3-pre-18" },
    { evidenceId: "securityWeightLog", afterNodeId: "d3-pre-19" },
    { evidenceId: "witnessRoomVideo", afterNodeId: "d3-t4-03" },
    { evidenceId: "emergencyAutopsy", afterNodeId: "d3-t4-04" },
    { evidenceId: "lockStructure", afterNodeId: "d3-t4-05" },
    { evidenceId: "duplicateKey", afterNodeId: "d3-order-complete-14" },
    { evidenceId: "elevatorOperationLog", afterNodeId: "d3-record-correct-02" },
    { evidenceId: "bodyTiedPhoto", afterNodeId: "d3-t2-10" },
    { evidenceId: "knotPhoto", afterNodeId: "d3-t2-11" }
  ]);
})();
