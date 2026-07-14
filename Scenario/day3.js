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
      description: "법원 엘리베이터는 최근 정기점검에서 하중 센서를 포함한 전 항목이 정상 판정을 받았다."
    },
    securityWeightLog: {
      id: "securityWeightLog",
      name: "보안검색 하중 기록",
      icon: "⚖️",
      description: "2일차 탑승자와 소지품의 총중량은 엘리베이터 제한 중량보다 충분히 낮았다."
    },
    elevatorOperationLog: {
      id: "elevatorOperationLog",
      name: "엘리베이터 호출·운행 기록",
      icon: "📈",
      description: "오전 9시 7분 1층 호출 직후, 최상층에서 하강하던 케이지에 비정상 충격이 기록되었다."
    },
    emergencyAutopsy: {
      id: "emergencyAutopsy",
      name: "송진규 긴급 검시 보고",
      icon: "🩺",
      description: "송진규는 사망 전 약물로 의식을 잃었고, 몸에는 줄 압박 흔적과 케이지 기름 자국이 남아 있다."
    },
    knotPhoto: {
      id: "knotPhoto",
      name: "현장 매듭 사진",
      icon: "🪢",
      img: "Source/Evidence/knotPhoto.png",
      description: "최상층 점검용 발판에서 촬영된 결속 매듭. 작업 끝과 교차 방향이 일반적인 오른손 매듭의 반대이다.",
      detail: "현장 감식 결과, 작업 끝이 왼쪽으로 빠지고 감김이 역방향으로 교차한다. 왼손으로 장력을 유지하며 묶을 때 자연스럽게 생기는 형태다."
    },
    keyLog: {
      id: "keyLog",
      name: "기계실 열쇠 관리 대장",
      icon: "🔑",
      description: "정식 기계실 열쇠 두 개는 모두 관리실에 있었으며 대출 기록은 없다."
    },
    witnessAttendance: {
      id: "witnessAttendance",
      name: "송진규 법원 출입 기록",
      icon: "📛",
      description: "송진규는 사건 당일 오전 8시 12분 법원에 들어왔다. 그러나 어떤 사건에도 증인·방문 등록은 남기지 않았다.",
      detail: "정식 절차 없이 들어왔다는 것은, 그가 법원에 온 목적을 아무도 알지 못했다는 뜻이다."
    },
    witnessRoomVideo: {
      id: "witnessRoomVideo",
      name: "법원 로비 CCTV 영상",
      icon: "📹",
      description: "오전 8시 12분, 송진규는 의식이 뚜렷한 채 혼자 법원에 들어와 누군가를 뒤쫓듯 발걸음을 옮긴다.",
      detail: "그의 시선이 향하는 앞쪽 인물은 화면 밖이라 잡히지 않는다."
    },
    preInterview: {
      id: "preInterview",
      name: "송진규의 추적 수첩",
      icon: "🗒️",
      description: "송진규가 계곡 사건 뒤 살아 있는 손진명을 추적하며 은신처와 오늘의 동선까지 적어둔 개인 수첩. 시신에서 회수됐다.",
      detail: "마지막 장에는 '오늘, 그가 법원에 간다'는 메모가 있다. 이 목적을 아는 사람은 손진규 본인과, 뒤쫓긴 당사자뿐이다."
    },
    duplicateKey: {
      id: "duplicateKey",
      name: "기계실 복제 열쇠",
      icon: "🗝️",
      description: "손진명의 안주머니에서 발견된 법원 기계실 복제 열쇠."
    },
    deathTimeReport: {
      id: "deathTimeReport",
      name: "사망 추정 시각 보고서",
      icon: "⏱️",
      description: "송진규의 사망 추정 시각은 오전 8시 55분부터 9시 15분 사이이다."
    },
    lockStructure: {
      id: "lockStructure",
      name: "상부 점검구 잠금 구조 도면",
      icon: "🔒",
      description: "기계실 상부 점검구는 걸쇠가 바깥쪽에만 달려 있다. 안으로 들어간 사람은 스스로 문을 잠글 수 없는 구조다.",
      detail: "점검구 문은 정비 안전 규정상 바깥에서만 잠기도록 설계된다. 발견 당시 이 문은 바깥에서 잠겨 있었다."
    },
    bodyTiedPhoto: {
      id: "bodyTiedPhoto",
      name: "시신 결속 흔적 현장감식 사진",
      icon: "📸",
      description: "송진규의 시신 몸통과 팔다리에 줄로 단단히 묶여 있던 압박·마찰 자국이 선명하게 남아 있다.",
      detail: "결박 자국의 방향과 폭은 승강로에서 회수된 줄과 일치한다. 죽기 전, 어딘가에 줄로 고정돼 있었다는 뜻이다."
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
    nextStep: "d3-pre-01"
  });
  delete bridge.gameOver;

  addSequence("d3-pre", [
    ["defense", "(첫 재판이… 어쩌다 이렇게까지 커진 거지.)", { background: "lobby", bgm: "prelude" }],
    ["assistant", "(낙서 중) 야, 너 긴장한 얼굴 개웃겨서 그리는 중임 ㅇㅅㅇ", { background: "lobby", emotion: "playful" }],
    ["defense", "이 와중에 낙서가 나오냐;;", { background: "lobby" }],
    ["defense", "명호한테 병문안 문자 보냈는데 안 읽어.", { background: "lobby" }],
    ["assistant", "뭐, 중요한가?", { background: "lobby", emotion: "playful" }],
    ["narrator", "정호연이 면회 대기석에서 고개를 든다.", { background: "lobby" }],
    ["defendant", "동우야. 나… 오늘은 그냥 인정할까 해.", { background: "lobby", emotion: "guilt" }],
    ["defense", "뭐?", { background: "lobby", emotion: "surprised" }],
    ["defendant", "어제 진규 형 얘기까지 나오고… 다 지쳤어. 상해 정도면 집행유예라며. 그거면 된 거 아니야?", { background: "lobby", emotion: "guilt" }],
    ["defense", "(…나에게 온 의뢰는 '정호연의 무죄를 증명해라'였다. 적당한 유죄가 아니라.)", { background: "lobby" }],
    ["defense", "안 돼. 오늘 하루만 나 믿어.", { background: "lobby", emotion: "determined" }],
    ["assistant", "근데 너 그 봉투는 뭐냐? 아까부터 품에 꼭 넣고 다니네.", { background: "lobby", emotion: "serious" }],
    ["defense", "첫 의뢰 편지. 부적 삼아 갖고 다니는 중.", { background: "lobby" }],
    ["assistant", "너 그런 감성 있는 애였냐;; 근데 그 봉투 좀 두껍지 않냐?", { background: "lobby", emotion: "playful" }],
    ["defense", "긴장해서 그렇게 보이는 거야. 들어가자.", { background: "lobby" }],
    ["police", "오늘부터 전원 소지품 검사임다!! 어제 같은 일은 두 번 없슴다!!!", { background: "lobby", emotion: "report", sound: "doorOpen" }],
    ["police", "아, 그리고 어제 엘리베이터 고장이랑 습격 건 때문에, 어제자 시설 점검표랑 보안검색 기록을 사건 자료로 같이 넘겨받았슴다. 일단 챙겨두십쇼.", { background: "lobby", emotion: "report" }],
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
  ], "d3-memory-choice");

  story.push(choice("d3-memory-choice", "defense", "송진규의 행방과 관련 있는 기억은?", [
    { label: "한승원의 갑작스러운 휴정", nextStep: "d3-memory-wrong1-01" },
    { label: "엘리베이터의 과적 경고", nextStep: "d3-memory-correct-01", effect: "objection" },
    { label: "이명호 검사의 습격", nextStep: "d3-memory-bad3-01" },
    { label: "계곡", nextStep: "d3-memory-bad4-01" },
    { label: "송진규는 자살했다", nextStep: "d3-memory-bad5-01" }
  ], { bgm: "decision" }));

  addSequence("d3-memory-wrong1", [
    ["defense", "재판장님이 자꾸 담배를 피우러 나간 건… 시체 냄새를 숨기기 위해서?! 범인은 한승원, 바로 당신이야!!!!", { emotion: "objection", enterEffect: "objection" }],
    ["judge", "변호인! 제 니코틴 의존을 살인사건으로 키우지 마십시오! 증거는 있습니까?", { emotion: "angry" }],
    ["assistant", "동우야, 저건 그냥 중독이야.", { emotion: "serious" }],
    ["defense", "이런! 다시 하겠습니다!", { emotion: "surprised" }]
  ], "d3-memory-choice");

  addSequence("d3-memory-bad3", [
    ["defense", "이명호 검사의 습격과 관련이 있던 것입니다!!!", { emotion: "determined" }],
    ["assistant", "근데 어떻게?", { emotion: "serious" }],
    ["prosecutorAlt", "뭐, 송진규가 습격이라도 하고 자살이라도 한 건가? 더 들을 가치도 없군요."],
    ["judge", "그렇다면 판결하겠습니다.", { emotion: "angry", sound: "impact" }]
  ], "d3-bad-end");

  addSequence("d3-memory-bad4", [
    ["defense", "바로 계곡, 즉 장소와 연관이 있었던 겁니다."],
    ["judge", "어디가 연관이 있죠?", { emotion: "think" }],
    ["defense", "풍경이 너무 아름다워서 자살한 것입니다!!!!", { emotion: "determined" }],
    ["prosecutorAlt", "그 발언과 함께 판결도 다이빙할 수 있겠군요.", { emotion: "dismissive" }]
  ], "d3-bad-end");

  addSequence("d3-memory-bad5", [
    ["defense", "바로 자살입니다."],
    ["assistant", "헉!!! 동우야, 드디어 미쳤구나!", { emotion: "shocked" }],
    ["prosecutorAlt", "네, 자살이라고요. 인정하니 편하네요."],
    ["judge", "그럼 판결하겠습니다.", { emotion: "angry", sound: "impact" }]
  ], "d3-bad-end");

  story.push({
    id: "d3-bad-end",
    type: "end",
    gameOver: true,
    grayscale: true,
    character: "narrator",
    background: "court",
    emotion: "normal",
    bgm: null,
    text: "[BAD END]\n진실을 밝혀내지 못했고, 정호연은 유죄 판결을 받았다."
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
    { label: "누군가 객실 밖에 둔 무거운 짐", nextStep: "d3-what-wrong1-01" },
    { label: "빠져나온 엘리베이터 균형추", nextStep: "d3-what-wrong2-01" }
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
    ["defendant", "진규 형이… 어째서…!!", { emotion: "fear", bgm: "trial" }],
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
    ["prosecutor", "의사가 겁이 많아서 그렇다.", { emotion: "dismissive", bgm: null }],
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
    ["victim", "살아 있는 사람한테 실례군, 형사님.", { bgm: "trial" }],
    ["narrator", "손진명은 방청석이 아니라 증인석으로 곧장 걸어간다.", { background: "witness", bgm: "trial" }],
    ["defense", "(숨길 생각이 없어. 스스로 이 법정에 모습을 드러냈다.)", { bgm: "trial" }],
    ["victim", "내 죽음을 둘러싼 재판이라면서? 당사자 진술은 들어야 공평하지 않겠어?", { bgm: "trial" }],
    ["judge", "우선 신원부터—", { bgm: "trial" }],
    ["police", "지문 확인됐슴다. 진짜 손진명 맞슴다!", { emotion: "report", bgm: "trial" }],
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
    ["police", "그런데 이상함다. 어떤 사건에도 증인·방문 등록이 없슴다. 뭐 하러 왔는지 기록이 통째로 없는 검다!", { emotion: "report" }],
    ["narrator", "[증거 획득 — 송진규 법원 출입 기록]", { sound: "evidenceGained", evidenceGain: "witnessAttendance" }],
    ["narrator", "[증거 획득 — 법원 로비 CCTV 영상]", { sound: "evidenceGained", evidenceGain: "witnessRoomVideo" }],
    ["narrator", "[증거 획득 — 송진규 긴급 검시 보고]", { sound: "evidenceGained", evidenceGain: "emergencyAutopsy" }],
    ["narrator", "[증거 획득 — 기계실 열쇠 관리 대장]", { sound: "evidenceGained", evidenceGain: "keyLog" }],
    ["police", "그리고 시신이 걸려 있던 상부 점검구, 그 잠금 구조 도면도 확보했슴다. 이거… 좀 특이함다.", { emotion: "report" }],
    ["narrator", "[증거 획득 — 상부 점검구 잠금 구조 도면]", { sound: "evidenceGained", evidenceGain: "lockStructure" }],
    ["defense", "(등록도 없이 제 발로 들어온 송진규 씨. 대체 무엇 때문에 이 법원에 온 걸까.)"],
    ["victim", "…나를 쫓아온 거다.", { emotion: "anger" }],
    ["defense", "당신을?", { emotion: "surprised" }],
    ["victim", "그 자식은 내가 살아 있다는 걸 눈치채고 계속 따라붙었어. 오늘도 날 미행해 이 법원까지 들어왔지.", { emotion: "anger" }],
    ["victim", "놈은 계곡에서 쓴 것과 같은 혼합 진정제를 갖고 있었고, 기계실 열쇠까지 복제해 뒀더군. 복도에서 날 협박하다가, 스스로 그 약을 마시고 승강로로 뛰어내린 거다.", { bgm: "trial" }],
    ["defense", "(약물도, 복제 열쇠도 전부 우리 쪽 증거인데 — 진명은 그 주인을 죽은 송진규로 바꿔버렸다.)", { bgm: "decision" }],
    ["defense", "(그리고 더 이상해. 송진규 씨가 왜 이 법원에 왔는지 아는 사람은, 이 법정에서 손진명 당신 하나뿐이야.)", { bgm: "decision" }],
    ["defense", "송진규 씨가 '스스로' 죽었다는 그 시나리오엔, 채워지지 않는 빈칸이 둘 있습니다. 그 빈칸을 증거로 메우겠습니다.", { emotion: "determined", bgm: "decision" }]
  ], "d3-proof1-prompt");

  story.push(evidencePrompt(
    "d3-proof1-prompt", "defense",
    "첫 번째 빈칸 — 송진규 씨가 사망 직전 스스로 움직일 수 없는 상태였음을 증명할 증거를 제시하라.",
    "emergencyAutopsy", "d3-proof1-correct-01",
    { failText: "이준성: \"…그게 뭘 증명한다는 거죠? 제 시간을요?\"", bgm: "decision" }
  ));

  addSequence("d3-proof1-correct", [
    ["defense", "긴급 검시 보고입니다!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "검시 결과, 송진규의 혈중에서는 계곡 물병과 똑같은 두 성분이 똑같은 4 대 1 비율로 검출됐습니다!", { bgm: "cornered" }],
    ["police", "송진규 씨가 마지막으로 목격된 복도 쓰레기통에서 그가 쓴 종이컵도 회수했슴다! 컵 가장자리의 타액 DNA가 일치함다!", { emotion: "report", bgm: "cornered" }],
    ["defense", "그 종이컵에서도 같은 두 성분이 4 대 1 비율로 검출됐습니다. 송진규 씨도 정호연과 마찬가지로 약물이 섞인 물을 마신 겁니다!", { bgm: "cornered" }],
    ["defense", "송진규는 사망하기 최소 10분 전부터 약물로 의식을 잃은 상태였습니다!", { emotion: "determined", bgm: "cornered" }],
    ["defense", "(의식이 없었던 사람이 어떻게 그 점검구 안에서 발견됐나. 남은 빈칸은 그 '문'이야.)", { bgm: "decision" }]
  ], "d3-proof2-prompt");

  story.push(evidencePrompt(
    "d3-proof2-prompt", "defense",
    "두 번째 빈칸 — 송진규 씨가 '스스로' 그 점검구에 갇혀 죽는 것이 불가능했음을 증명할 증거를 제시하라.",
    "lockStructure", "d3-proof2-correct-01",
    { failText: "손진명이 코웃음을 친다. \"그걸로 뭘 막겠다는 거지?\"", bgm: "decision" }
  ));

  addSequence("d3-proof2-correct", [
    ["defense", "상부 점검구 잠금 구조 도면입니다!", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "이 점검구는 걸쇠가 바깥쪽에만 달려 있습니다. 안으로 들어간 사람은 절대로 스스로 문을 잠글 수 없는 구조입니다.", { bgm: "cornered" }],
    ["defense", "그런데 시신이 발견됐을 때, 그 문은 '바깥에서' 잠겨 있었습니다.", { emotion: "determined", bgm: "cornered" }],
    ["narrator", "[논리 완성]\n긴급 검시 보고: 의식불명 → 자력 이동 불가능\n잠금 구조: 안에서는 잠글 수 없음 + 발견 당시 문은 바깥에서 잠겨 있었음\n→ 누군가 바깥에서 송진규 씨를 가두고 문을 잠갔다.", { bgm: "cornered", sound: "realization" }],
    ["defense", "의식을 잃은 사람이 스스로 걸어 들어가, 바깥에서만 잠기는 문을 안에서 잠그고 뛰어내린다? 절대 불가능합니다. 이건 자살이 아닙니다!", { emotion: "objection", bgm: "cornered" }],
    ["victim", "누군가 옮기고 잠갔겠지. 그게 나라는 증거는 없어.", { emotion: "anger", bgm: "cornered" }],
    ["defense", "바깥에서 그 문을 잠그려면 기계실 열쇠가 필요합니다. 그런데 정식 열쇠 두 개는 대출 기록도 없이 관리실에 그대로 있었죠.", { bgm: "cornered" }],
    ["defense", "즉 범인은 '복제 열쇠'를 가진 사람입니다. 그리고 오늘 송진규 씨가 이 법원에 온 것을 아는 유일한 사람 — 그를 미행 대상으로 삼았던 당신입니다!", { emotion: "determined", bgm: "cornered" }],
    ["victim", "…뒤따라온 것과, 문을 잠근 것과, 죽인 것은 전부 다른 얘기다.", { emotion: "anger", bgm: "cornered" }],
    ["defense", "(맞아. 아직 '복제 열쇠를 가진 사람'과 '손진명'을 직접 잇는 물증이 없어. 그건 반드시 손에 넣는다.)", { bgm: "decision" }],
    ["victim", "네가 가진 건 조각뿐이야. 조각을 아무리 많이 쌓아도 살인 장면이 되진 않아.", { bgm: "decision" }],
    ["defense", "그렇다면 당신이 직접 마지막 조각을 놓게 하겠습니다.", { emotion: "determined", bgm: "decision" }]
  ], "d3-t5-01");

  addSequence("d3-t5", [
    ["defense", "재판장님. 송진규 씨의 시신에서 나온 물건을 봐야겠습니다.", { bgm: "trial" }],
    ["police", "시신 안주머니에서 봉인된 수첩이 하나 나왔슴다! 검안하며 처음 꺼낸 거라, 아직 아무도 내용은 못 봤슴다!", { emotion: "report", bgm: "trial" }],
    ["defense", "봉인된 안주머니에서 방금 처음 나온 수첩입니다. 이 법정의 누구도 그 안에 뭐가 적혔는지 알 수 없죠. 손진명 씨, 당신도 마찬가지입니다.", { emotion: "determined", bgm: "cornered" }],
    ["victim", "당연하지. 난 그 자식 몸에 손끝 하나 안 댔어. 그 수첩 근처에도 안 갔다.", { emotion: "anger", bgm: "cornered" }],
    ["defense", "그렇습니까? 그럼 — 저 수첩엔 대체 뭐가 적혀 있을 것 같습니까?", { bgm: "cornered" }],
    ["victim", "흥, 뻔하지. 내 은신처랑, 오늘 내 동선이나 잔뜩 적혀 있겠지. 그딴 걸로 날 잡겠다고?", { emotion: "dismissive", bgm: "cornered" }],
    ["narrator", "법정이 순간, 얼어붙는다.", { bgm: null, sound: "realization" }],
    ["assistant", "(어… 방금, 뭔가 이상하지 않았어?)", { emotion: "serious", bgm: null }],
    ["defense", "(그래. 근처에도 안 갔다던 사람이 — 아무도 펼치지 않은 그 수첩의 '내용'을 방금 말했어.)", { emotion: "surprised", bgm: "decision" }]
  ], "d3-t5-slip");

  story.push(choice("d3-t5-slip", "defense", "손진명의 방금 그 말에서 드러난, 결정적인 모순은?", [
    { label: "'근처에도 안 갔다'면서, 개봉도 안 된 수첩의 내용을 알고 있다", nextStep: "d3-t5-slip-correct-01", effect: "objection" },
    { label: "자신에게 은신처가 있다는 걸 스스로 인정했다", nextStep: "d3-t5-slip-wrongA-01" },
    { label: "송진규가 자신을 추적했다는 걸 인정했다", nextStep: "d3-t5-slip-wrongB-01" }
  ], { bgm: "decision" }));

  addSequence("d3-t5-slip-wrongA", [
    ["assistant", "은신처가 있다는 건 아까 스스로 인정한 얘기잖아. 새로울 게 없어.", { emotion: "serious", bgm: "decision" }],
    ["defense", "(그거 말고, '방금 저 사람만 알 수 있었던 것'을 짚어야 해.)", { emotion: "surprised", bgm: "decision" }]
  ], "d3-t5-slip");

  addSequence("d3-t5-slip-wrongB", [
    ["assistant", "송진규가 쫓아왔다는 것도 이미 나온 얘기야. 그게 아니라 — 저 수첩 말이야.", { emotion: "serious", bgm: "decision" }]
  ], "d3-t5-slip");

  addSequence("d3-t5-slip-correct", [
    ["defense", "당신은 방금 '수첩 근처에도 안 갔다'고 했습니다. 그런데 그 안에 '은신처와 오늘의 동선'이 적혀 있다는 걸 알고 있죠.", { emotion: "objection", enterEffect: "objection", bgm: "cornered" }],
    ["defense", "봉인된 채, 방금 처음 개봉된 수첩입니다. 근처에도 안 간 사람이 그 내용을 알 방법은 — 단 하나뿐입니다.", { emotion: "determined", bgm: "cornered" }],
    ["victim", "그, 그건…", { emotion: "surprised", bgm: "cornered" }],
    ["police", "수첩 개봉했슴다! …진짜로 마지막 장에 '오늘, 그가 법원에 간다'라고 적혀 있슴다! 변호인 말이 정확함다!", { emotion: "report", sound: "realization", bgm: "cornered" }],
    ["narrator", "[증거 획득 — 송진규의 추적 수첩]", { sound: "evidenceGained", evidenceGain: "preInterview", bgm: "cornered" }],
    ["defense", "당신은 이 수첩을 직접 펼쳐 봤습니다. 약물로 의식을 잃은 송진규 씨의 몸을, 그 안주머니 봉인까지 뜯어 뒤진 겁니다!", { emotion: "objection", bgm: "cornered" }],
    ["gallery", "<대소란!!!!!>", { bgm: "cornered" }],
    ["victim", "…약에 취해 쓰러진 걸 확인하려다, 눈에 띄어서 봤을 뿐이다.", { bgm: "cornered" }],
    ["defense", "그렇다면 당신은, 약물로 의식을 잃은 송진규 씨와 단둘이 있었고 그의 몸까지 뒤졌다는 사실을 인정하는군요!", { bgm: "cornered" }],
    ["victim", "그래. 하지만 살아 있는 상태로 두고 나왔다.", { bgm: "cornered" }],
    ["defense", "(의식불명의 피해자와 마지막까지 있었고, 몸까지 뒤진 건 인정했다. 그런데도 죽인 건 아니라 선을 긋는다.)", { bgm: "decision" }],
    ["judge", "송진규 씨는 손진명 씨의 생존과 은신처를 알아낸 유일한 추적자였군요. …입을 막을 이유는 충분해 보입니다.", { emotion: "think", bgm: "decision" }],
    ["victim", "동기가 있다는 것과 죽였다는 건 달라. 죽은 사람 수첩이 내가 죽였다는 증거는 아니지.", { bgm: "decision" }],
    ["defense", "맞습니다. 그래서 살인 현장의 물증들과 하나로 연결하겠습니다.", { emotion: "determined", bgm: "decision" }]
  ], "d3-order-1");

  // 시간순 정렬이 아니라 '인과 사슬' — 각 칸은 바로 앞 칸이 성립해야만 가능하다.
  // 완성하면 '송진규는 의식을 잃은 뒤에야 옮겨졌다(=자살 불가)'는 진실이 드러난다.
  const orderItems = [
    ["A", "송진규는 오전 8시 12분, 제 발로 법원에 걸어 들어왔다 — 의식 또렷, 혼자"],
    ["C", "손진명이, 자신을 뒤쫓아 들어온 송진규와 복도에서 맞닥뜨렸다"],
    ["B", "송진규가 마신 물에서 계곡과 같은 4:1 약물이 나왔다 — 의식을 잃었다"],
    ["D", "의식을 잃은 송진규의 몸을 누군가 뒤졌다"],
    ["E", "그 몸이 바깥에서만 잠기는 점검구 안에 갇힌 채 발견됐다"]
  ];
  // 오답 시 단계별 '인과' 힌트(시간이 아니라, 앞 칸이 왜 먼저여야 하는지).
  const orderWrongHints = [
    "손진명: \"…시간이 거꾸로 흐르는 세계에서 왔나, 변호사 양반?\"",
    "이준성: \"원인과 결과가 뒤집혔는데요. 이거 그냥 소설 아닙니까?\"",
    "판사: \"변호인. 그 순서로는 아무 일도 일어나지 않습니다.\"",
    "손진명이 웃는다. \"조각은 많은데, 이을 줄을 모르는군.\""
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
      effect: item === correct ? "flash" : null
    })), { bgm: "decision" }));
    if (stage < orderItems.length) {
      addSequence(`d3-order-wrong-${stage}`, [
        ["assistant", orderWrongHints[index], { emotion: "serious", bgm: "decision" }]
      ], `d3-order-${stage}`);
    }
  });

  addSequence("d3-order-complete", [
    ["narrator", "[인과 사슬 완성]\n이 순서는 거꾸로도, 건너뛰어도 성립하지 않는다. 송진규는 의식을 잃은 뒤에야 수색·이송의 대상이 됐다 — 스스로 걸어가 뛰어내린 것이 아니다. 그리고 이 사슬을 처음부터 끝까지 이을 수 있었던 사람은 단 한 명뿐이다.", { sound: "realization", bgm: "cornered" }],
    ["defense", "송진규 씨는 오전 8시 12분, 멀쩡한 정신으로 제 발로 이 법원에 들어왔습니다.", { bgm: "cornered" }],
    ["defense", "그가 뒤쫓던 상대이자, 복도에서 그와 마주친 사람은 당신뿐입니다.", { bgm: "cornered" }],
    ["defense", "그 직후 송진규 씨가 마신 물의 종이컵에서는, 계곡 물병과 동일한 4 대 1 혼합 약물이 검출됐습니다.", { bgm: "cornered" }],
    ["defense", "정호연에게 했던 것과 같은 방식으로, 송진규 씨가 마실 물에도 몰래 약물을 섞은 겁니다!", { emotion: "objection", bgm: "cornered" }],
    ["defense", "그리고 당신은 그가 무엇을 알아내 어디까지 적어뒀는지 확인하려고, 의식 잃은 그의 몸과 수첩을 뒤졌습니다!", { bgm: "cornered" }],
    ["victim", "여전히 열쇠가 없어.", { bgm: "cornered" }],
    ["defense", "아니요. 당신이 가지고 있습니다.", { emotion: "determined", bgm: "cornered" }],
    ["victim", "증명해 봐.", { emotion: "anger", bgm: "cornered" }],
    ["defense", "김재연 형사님. 이 사람은 의식 잃은 피해자의 몸을 뒤졌고, 바깥에서만 잠기는 그 점검구를 잠근 자입니다. 긴급 소지품 검사를 요청합니다.", { bgm: "cornered" }],
    ["narrator", "김재연이 손진명을 제압한다. 안주머니에서 기계실 복제 열쇠가 떨어진다.", { sound: "impact", bgm: "cornered" }],
    ["gallery", "<대소란!!!>", { bgm: "cornered" }],
    ["police", "기계실 복제 열쇠 확인했슴다!!!", { emotion: "report", bgm: "cornered" }],
    ["narrator", "[증거 획득 — 기계실 복제 열쇠]", { sound: "evidenceGained", evidenceGain: "duplicateKey", bgm: "cornered" }],
    ["defense", "이제 당신이 송진규 씨를 승강로 안으로 옮길 수 있었다는 사실도 증명됐습니다!", { bgm: "cornered" }],
    ["victim", "옮길 수 있었다는 것과 죽였다는 건 다르지. 무엇보다 나는 송진규가 죽은 시각에 이 법원에 없었어.", { bgm: "cornered" }],
    ["narrator", "[증거 획득 — 사망 추정 시각 보고서]", { sound: "evidenceGained", evidenceGain: "deathTimeReport", bgm: "decision" }],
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
    { label: "기계실 열쇠 관리 대장", nextStep: "d3-record-wrong2-01" },
    { label: "증인 출석 기록", nextStep: "d3-record-wrong3-01" }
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
    "엘리베이터의 움직임이 곧 송진규 씨의 죽음이었음을 — 시신에 남은 흔적으로 증명할 증거를 제시하라.",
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
    { label: "오른손으로 급히 묶은 매듭이다", nextStep: "d3-knot-wrong1-01" },
    { label: "기계가 움직이며 저절로 꼬였다", nextStep: "d3-knot-wrong2-01" }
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
    ["narrator", "손진명이 웃음을 터뜨리다가 점점 표정이 무너진다.", { background: "witness", bgm: null, sound: "shock" }],
    ["victim", "그래. 내가 둘 다 섞었다.", { emotion: "fear", bgm: "trial" }],
    ["victim", "정호연은 날 밀지 않았어. 내가 그 애의 손을 가져다 댄 뒤 스스로 뛰어내렸다.", { emotion: "fear", bgm: "trial" }],
    ["victim", "송진규는 그걸 알아냈고… 그래서 같은 방법으로 입을 막았다.", { emotion: "fear", bgm: "trial" }],
    ["defense", "이제야 사건의 순서가 전부 맞는군요.", { bgm: "trial" }],
    ["narrator", "[사건 재구성]\n증인 출석 → 약물을 탄 물 → 의식불명 → 몸 수색 → 엘리베이터를 최상층으로 이동 → 왼손 매듭으로 점검 발판에 고정 → 알리바이 확보 → 아래층 호출 → 줄 해제 → 케이지 위 추락사", { sound: "realization", bgm: "trial" }],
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
    ["victim", "내가 모습을 드러내지 않았다면 넌 아무것도 증명하지 못했어.", { emotion: "anger", bgm: "trial" }],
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
    text: "[3일차 완료 — 역전의 계곡]\n정호연 무죄. 송진규 살인사건의 진실도 밝혀졌다."
  });

  window.SCENARIO_EVIDENCE_MIGRATIONS = (window.SCENARIO_EVIDENCE_MIGRATIONS || []).concat([
    { evidenceId: "elevatorInspection", afterNodeId: "d3-pre-18" },
    { evidenceId: "securityWeightLog", afterNodeId: "d3-pre-19" },
    { evidenceId: "witnessAttendance", afterNodeId: "d3-t4-03" },
    { evidenceId: "witnessRoomVideo", afterNodeId: "d3-t4-04" },
    { evidenceId: "emergencyAutopsy", afterNodeId: "d3-t4-05" },
    { evidenceId: "keyLog", afterNodeId: "d3-t4-06" },
    { evidenceId: "preInterview", afterNodeId: "d3-t5-slip-correct-05" },
    { evidenceId: "duplicateKey", afterNodeId: "d3-order-complete-14" },
    { evidenceId: "deathTimeReport", afterNodeId: "d3-order-complete-17" },
    { evidenceId: "elevatorOperationLog", afterNodeId: "d3-record-correct-02" },
    { evidenceId: "lockStructure", afterNodeId: "d3-t4-08" },
    { evidenceId: "bodyTiedPhoto", afterNodeId: "d3-t2-10" },
    { evidenceId: "knotPhoto", afterNodeId: "d3-t2-11" }
  ]);
})();
