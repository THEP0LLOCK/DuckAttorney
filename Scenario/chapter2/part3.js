/* 챕터2 제3부 「알리바이」. 사건의 규칙은 bible.md, 형식은 writing-guide.md 를 따른다.
   이름은 토큰으로 쓴다(치환은 finish.js). */
window.SCENARIO_STORY = window.SCENARIO_STORY || [];
(function () {
  "use strict";
  const story = window.SCENARIO_STORY;
  if (story.some((n) => String(n.id).startsWith("c2-p3-"))) return;

  let background = "livingMorning";
  const id = (name) => `c2-p3-${name}`;
  /* 대사 묶음: [인물, 표정, 글, 덧붙일 필드]. 첫 장면은 <이름>-01, 마지막은 next 로 이어진다. */
  const talk = (name, lines, next) => lines.forEach(([character, emotion, text, extra], i) => story.push({
    id: id(`${name}-${String(i + 1).padStart(2, "0")}`), type: "dialogue", character, background, emotion, text,
    nextStep: i + 1 < lines.length ? id(`${name}-${String(i + 2).padStart(2, "0")}`) : id(next), ...extra
  }));
  /* 플레이어가 푸는 장면. */
  const ask = (name, type, text, fields) => story.push({
    id: id(name), type, character: "hero", background, emotion: "determined", text, autosave: true, ...fields
  });

  /* ───────── 1. 거실 재판 ───────── */
  story.push({
    id: "c2-p3-001", type: "dialogue", character: "narrator", background: "black", emotion: "normal",
    dayBreak: true, autosave: true, bgm: null, text: "제3부\n알리바이", nextStep: id("open-01")
  });

  talk("open", [
    ["narrator", "normal", "정오. 눈은 그쳤지만 고갯길은 아직 막혀 있다. 거실 한가운데에 식탁 의자가 하나 놓인다.", { bgm: "courtOpen" }],
    ["soldier1", "dismissive", "의자가 낮군. 피고인석치고는 모욕적이다."],
    ["soldier2", "normal", "그거 제일 좋은 의자임다. 저는 바닥임다."],
    ["planner", "playful", "자자, 진행은 총무인 내가 할게. 공평하게 가자 ㅇㅅㅇ"],
    ["hero", "determined", "{soldier1!}, 저번 재판 때 네가 그랬지. 빠져나갈 구멍은 네가 막으라고."],
    ["hero", "determined", "이번엔 네가 구멍에 빠졌네. 꺼내 줄게."],
    ["soldier1", "dismissive", "……수임료는 기대하지 마라. 이등병 월급을 아나."],
    ["soldier2", "report", "수임료는 제가 냄다! 건빵 두 봉지!"],
    ["soldier1", "surprised", "서, 선임께서 왜 제 수임료를…!"],
    ["soldier2", "nervous", "이등병이 잡혀가면 제가 불침번을 두 번 섬다. …그리고 제 후임은, 안 그랬슴다."],
    ["narrator", "normal", "두 군인이 서로 반대쪽 벽을 본다. 귀가 둘 다 빨갛다."]
  ], "call-01");

  talk("call", [
    ["phone", "report", "여러분! 드디어 이장님과 연락이 됐슴다! 어젯밤 일을 시각까지 다 적어 두셨슴다!", { sound: "idea" }],
    ["phone", "report", "21시 30분 대설 방송. 22시 52분부터 55분까지 마두팔 씨와 통화. 본인 목소리였담다.", { evidenceGain: "c2CallLog" }],
    ["phone", "normal", "그리고 0시 30분에 눈이 그쳤슴다. 제설차 부르려고 적어 두셨담다."],
    ["soldier1", "point", "들었나. 내가 10시 10분에 돌아온 뒤에도, 그자는 살아서 전화를 했다."],
    ["planner", "playful", "오~ 다행이다. 근데 그다음에 또 갔을 수도 있잖아? ㅇㅅㅇ"],
    ["hero", "normal", "(아직 부족하다. 게다가 풀리지 않은 게 하나 있어. 그 장부.)"],
    ["hero", "normal", "{soldier1!}, 정말 열 시였어? 네 이불은 22시 30분 점검보다 아래 줄에 적혀 있었잖아."],
    ["soldier1", "point", "분명히 열 번 울었다! {soldier2} 선임도, {camera~}도 함께 들었다!", { effect: "shake" }],
    ["hero", "normal", "(뻐꾸기는 열 시. 장부는 22시 30분보다 뒤. 어느 한쪽이 틀렸다.)"]
  ], "doubt");

  ask("doubt", "choice", "변호인으로서, 무엇을 의심할까?", {
    bgm: "decision",
    choices: [
      { label: "{soldier1~}의 말", nextStep: id("doubt-man") },
      { label: "마두팔의 장부", nextStep: id("doubt-book") },
      { label: "'열 시'라는 시각", nextStep: id("clock-01") }
    ]
  });
  story.push(
    { id: id("doubt-man"), type: "dialogue", character: "soldier1", background, emotion: "dismissive", nextStep: id("doubt"),
      text: "의뢰인부터 의심하나. 자세는 좋다만, 셋이 한꺼번에 잘못 셌겠나." },
    { id: id("doubt-book"), type: "dialogue", character: "hero", background, emotion: "normal", nextStep: id("doubt"),
      text: "(게임 속 호텔까지 세는 사람이다. 매일 하는 점검의 시각을 대충 적을 리 없어.)" }
  );

  /* ───────── 2. 40분 ───────── */
  talk("clock", [
    ["hero", "determined", "{soldier1~}도 장부도 맞다면, 남는 건 하나야. 너희한테 열 시라고 알려 준 것."],
    ["narrator", "normal", "모두의 눈이 벽으로 향한다. 뻐꾸기시계가 태연하게 똑딱거린다."],
    ["planner", "playful", "에이, 저 시계? 지금 휴대폰이랑 딱 맞는데? ㅇㅅㅇ"],
    ["hero", "normal", "난 어젯밤을 묻는 거야. {soldier2!}, 네 점호 알람은 몇 시에 울려?"],
    ["soldier2", "report", "22시임다! 하루도 빼먹은 적 없슴다!"],
    ["hero", "determined", "(그 순간을 찍은 사진이 내 안주머니에 있다. 부적 옆에 넣고 잊고 있었어.)"]
  ], "photo");

  const photoRegions = [
    ["wallClock", "벽시계", 10, 7, 21, 28],
    ["wristWatch", "손목시계", 42, 35, 17, 14, "손목시계는 22:00. 점호 시각 그대로다. 이쪽은 어긋나지 않았어."],
    ["window", "창문", 66, 8, 27, 18, "눈은 밤새 내렸다. 몇 시인지는 알려 주지 않아."],
    ["sofa", "소파", 73, 28, 21, 15, "소파에서는 시간이 잘 가지만, 시각은 알 수 없다."],
    ["table", "탁자", 12, 42, 26, 12, "탁자 위의 컵은 죄가 없다. 시각을 알려 주는 걸 찾자."]
  ];
  ask("photo", "pinpoint", "22시 점호의 순간. 이 사진에서 '22시'와 어긋나는 것은?", {
    title: "점호 사진", diagram: "c2Photo", correctRegionId: "wallClock", successNextStep: id("watch-01"),
    regions: photoRegions.map(([rid, label, x, y, w, h, failText]) => ({ id: rid, label, x, y, w, h, failText })),
    regionFail: Object.fromEntries(photoRegions.filter((r) => r[6]).map((r) => [r[0], r[6]]))
  });

  talk("watch", [
    ["hero", "objection", "손목시계는 22시. 그런데 벽시계는 9시 20분이야!", { bgm: "crossExam" }],
    ["soldier2", "nervous", "벽시계랑 달라서, 제 시계가 훈련 때 고장 난 줄 알았슴다. 그래서 진술은 벽시계로 했슴다."],
    ["soldier2", "normal", "아침에 저절로 고쳐졌길래 보고도 드렸슴다. 다들 바빠 보였슴다."],
    ["phone", "report", "그 시계, 본관이 확인함다! 이번엔 한 명씩 읽는 검다! …초까지 똑같슴다. 정상임다!"],
    ["planner", "normal", "…근데 그런 사진도 있었어? 난 처음 보는데."],
    ["camera", "normal", "아… 너 장작 가지러 갔을 때 찍은 거라."],
    ["soldier1", "dismissive", "군사 기밀이라고 하지 않았나."],
    ["narrator", "normal", "“아~ 그랬구나.” {planner~}의 대답이 반 박자 늦었다."]
  ], "shift");

  ask("shift", "choice", "손목시계 22:00, 벽시계 9시 20분. 벽시계는 얼마나 느렸을까?", {
    bgm: "decision",
    choices: [
      { label: "20분", wrong: true, failText: "(9시 20분에 20분을 더하면 9시 40분. 22시까지는 아직 멀었다.)" },
      { label: "30분", wrong: true, failText: "(9시 20분에 30분을 더하면 9시 50분. 조금 모자라.)" },
      { label: "40분", nextStep: id("forty-01"), effect: "flash" },
      { label: "60분", wrong: true, failText: "(9시 20분에 한 시간을 더하면 10시 20분. 너무 갔어.)" }
    ]
  });

  talk("forty", [
    ["hero", "determined", "40분이야. 뻐꾸기가 열 번 울었을 때, 진짜 시각은 22시 40분이었어."],
    ["soldier1", "point", "22시 30분 점검보다 뒤로군. 들었나! 거짓말은 내가 아니라 시계가 했다!"],
    ["planner", "serious", "근데 {hero!}, 어제만 손목시계가 빨랐던 거면? 벽시계는 지금 멀쩡하잖아."],
    ["hero", "normal", "(손목시계 하나로는 부족하다. 어젯밤, 벽시계를 본 다른 순간….)"],
    ["hero", "normal", "(설거지를 마치고 귤을 깔 때, 마을방송이 나왔다. 벽시계는 8시 50분.)", { background: "living0850", grayscale: true }]
  ], "radio");

  ask("radio", "evidencePrompt", "마을방송 때 벽시계는 8시 50분. 그 방송의 진짜 시각을 보여 줄 증거는?", {
    correctEvidenceId: "c2CallLog", successNextStep: id("anchor-01"), successEffect: "objection",
    failText: "(방송을 한 사람이 직접 적어 둔 시각이 있었는데….)"
  });

  talk("anchor", [
    ["hero", "objection", "이장님 기록에는 21시 30분! 벽시계는 8시 50분! 여기서도 딱 40분이야!"],
    ["phone", "surprised", "손목시계랑 이장님이 한편임다! 벽시계가 2대 1로 졌슴다!"],
    ["planner", "playful", "알았어, 알았어. 초저녁엔 느렸나 보네."],
    ["planner", "normal", "그래도 우리 게임할 때쯤엔 돌아왔을 수도 있잖아? 지금 맞는 것처럼."],
    ["hero", "normal", "“눈 그쳤네. 12시 10분 전이야.”", { background: "living1150", grayscale: true }],
  ], "snow");

  ask("snow", "logic", "(게임을 하는 동안에도 벽시계는 느렸을까? 그걸 보여 줄 두 조각은?)", {
    title: "논리 연결 - 게임하던 밤의 시계", sound: "idea",
    pieces: [
      { id: "g1", text: "마을방송이 나온 진짜 시각은 21시 30분" },
      { id: "g2", text: "눈이 그쳤을 때, 거실 벽시계는 11시 50분" },
      { id: "g3", text: "지금 벽시계는 휴대폰과 딱 맞는다" },
      { id: "g4", text: "이장의 기록으로 눈이 그친 때는 0시 30분" }
    ],
    correctPair: ["g2", "g4"], successNextStep: id("during-01"),
    failText: "(게임 중에 일어난 일 하나를 골라, 벽시계와 이장님 기록을 비교하자.)"
  });

  talk("during", [
    ["hero", "determined", "눈이 그친 건 진짜 0시 30분. 벽시계는 11시 50분. 게임하는 동안에도 40분 느렸어."],
    ["hero", "surprised", "(게임을 하는 동안에도. …게임을, 하는 동안에도.)", { bgm: null }],
    ["phone", "normal", "그런데 이상함다. 40분이나 늦던 시계가, 밤사이 저절로 맞았단 말임까?"],
    ["soldier1", "normal", "…짚이는 게 있다. 어젯밤 뻐꾸기가 이상하게 울었지."],
    ["hero", "normal", "(정각엔 시각만큼, 30분엔 딱 한 번. 덤으로 울어 주는 법은 없는 뻐꾸기다.)"]
  ], "cross2");

  ask("cross2", "crossExamination", undefined, {
    character: "soldier1", emotion: "normal", bgm: "crossExam", title: "{soldier1~}의 증언: 밤중의 뻐꾸기",
    statements: [
      { id: "b1", text: "뻐꾸기가 열두 번 울었고, 나는 그 소리에 깼다.",
        pressText: "하나하나 셌다. 선임보다 늦게 일어날까 봐 생긴 버릇이다.",
        contradictFailText: "(증거로 깰 말이 아니다. 뻐꾸기가 언제, 몇 번 우는지 추궁하자.)" },
      { id: "b2", text: "나는 곧바로 일어나 화장실에 다녀왔다.",
        pressText: "5분이다. 이등병의 용변은 5분을 넘지 않는다. 넘을 수 없다.",
        contradictFailText: "(화장실까지 증거로 따지지는 말자. 뻐꾸기 쪽을 추궁하자.)" },
      { id: "b3", text: "그 짧은 사이에 뻐꾸기가 또 한 번 울었다.",
        pressNextStep: id("again-01"),
        contradictFailText: "(거짓말 같지는 않다. 증거 대신, 왜 또 울었는지 추궁하자.)" },
      { id: "b4", text: "그 뒤로는 아침까지 푹 잤다.",
        pressText: "꿈에 선임이 나왔다. …정정하지. 푹은 아니었다.",
        contradictFailText: "(자는 사람은 놔두자. 이상한 건 그 전에 울린 소리야.)" }
    ]
  });

  talk("again", [
    ["hero", "normal", "잠깐. 열두 번 울고, 겨우 5분 만에 또 한 번?"],
    ["phone", "report", "화장실에 30분 계셨던 거 아님까? 식이섬유가 부족하면 그럴 수 있슴다."],
    ["soldier1", "surprised", "5분이다! 이것만은 양보할 수 없다!", { effect: "shake" }]
  ], "cuckoo");

  ask("cuckoo", "choice", "열두 시가 지난 지 5분. 뻐꾸기가 또 한 번 운 이유는?", {
    bgm: "decision",
    choices: [
      { label: "뻐꾸기가 고장 났다", wrong: true, failText: "(밤새 정각마다 제대로 울었고 오늘도 멀쩡하다. 고장은 아니야.)" },
      { label: "그사이 30분이 지났다", wrong: true, failText: "(5분은 {soldier1~}의 명예가 걸린 증언이다. 진짜 30분이 지난 게 아니야.)" },
      { label: "누가 바늘을 앞으로 돌렸다", nextStep: id("hands-01"), effect: "flash" }
    ]
  });

  talk("hands", [
    ["hero", "determined", "누가 바늘을 앞으로 돌린 거야. 12시 30분을 지나는 순간, 뻐꾸기가 한 번 울었고."],
    ["soldier1", "point", "휴대폰도 없는 밤에 정확히 40분을. 얼마나 느린지 알던 자, 즉 처음에 늦춘 자다."],
    ["hero", "surprised", "(게임이 끝나고, 나는 먼저 자러 갔다. 거실의 불은 아직 켜져 있었다.)"],
    ["planner", "playful", "야, 왜 다들 나를 봐 ㅇㅅㅇ 시계가 어떻든 난 사람 안 죽였어."],
    ["planner", "playful", "11시 4분에 난 게임하고 있었잖아. 우리 {hero~}가 증인이고. 그치?"]
  ], "pivot-01");

  /* ───────── 3. 이의 있음 ───────── */
  talk("pivot", [
    ["hero", "normal", "(그래. 내가 증인이다. 그래서 {planner~}만은 아니라고 생각했다.)", { bgm: null }],
    ["hero", "normal", "(뻐꾸기가 열한 번 울었고, 게임을 시작했고, 사진도 찍었다. 내가 다 봤다.)"],
    ["soldier1", "normal", "변호인. 나를 변호하겠다면 누구의 말이든 의심해라. 검사의 말도, 친구의 말도."],
    ["soldier1", "dismissive", "예외를 하나 두면, 거기가 구멍이다."],
    ["planner", "normal", "{hero!}, 말해 줘. 너 그때 누구랑 있었어?"]
  ], "debate");

  ask("debate", "debate", undefined, {
    character: undefined, emotion: undefined, title: "전원 토론: 23시 4분", bgm: "crossExam", pauseMs: 3000,
    statements: [
      { character: "soldier1", emotion: "point", text: "그자는 22시 55분까지 살아 있었다. 이장이 들었다.", weakPoint: "22시 55분까지 살아 있었다",
        contradictFailText: "(이장님이 직접 목소리를 들었다. 이 말은 단단해.)" },
      { character: "phone", emotion: "report", text: "사망 시각은 23시 4분임다. 시계 오차는 없슴다!", weakPoint: "23시 4분",
        contradictFailText: "({phone~}가 직접 비교한 시계다. 이 시각은 진짜야.)" },
      { character: "soldier2", emotion: "nervous", text: "저희 셋은 라면을 먹고 방에 갔슴다. 진짬다.", weakPoint: "라면을 먹고",
        contradictFailText: "(셋이 라면을 먹은 건 사실이다. 이번엔 정말 진짜야.)" },
      { character: "camera", emotion: "fear", text: "내 게임 사진… 벽시계는 분명 11시 5분이었어.", weakPoint: "벽시계는 분명 11시 5분",
        contradictFailText: "(벽시계가 그렇게 '가리킨' 건 맞다. 그걸 진짜 시각으로 믿은 사람은?)" },
      { character: "planner", emotion: "playful", text: "내 증인은 {hero~}잖아. {hero~}는 거짓말 못 해.", weakPoint: "{hero~}는 거짓말 못 해",
        contradictFailText: "(거짓말은 아니다. 하지만 증인도 틀릴 수는 있다. 증인이 뭐라고 했지?)" },
      { character: "hero", emotion: "normal", text: "11시 4분에 나는 {planner~}랑 같이 있었어.", weakPoint: "11시 4분에",
        contradictEvidenceId: "c2PhotoRollcall", contradictSuccessNextStep: id("self-01"),
        contradictFailText: "(…이 말이다. 두 시계가 한 장에 찍힌 사진으로 깨야 해.)" }
    ]
  });

  talk("self", [
    ["hero", "objection", "이의 있음.", { bgm: null }],
    ["soldier2", "nervous", "지, 지금 누구한테 하신 검까?"],
    ["hero", "normal", "…내 증언에."],
    ["narrator", "normal", "아무도 웃지 않는다. {hero~}는 빈 의자를 끌어다 의뢰인 옆에 놓고, 스스로 앉는다."],
    ["hero", "determined", "증인 {hero.full}에게 묻겠습니다. 게임을 시작한 건 몇 시였습니까.", { bgm: "truth" }],
    ["hero", "normal", "11시요. 뻐꾸기가 열한 번 울었으니까요."],
    ["hero", "determined", "그 뻐꾸기시계는 정확했습니까."],
    ["hero", "surprised", "…아니요. 40분 느렸습니다."],
    ["camera", "fear", "{hero!}…."],
    ["hero", "determined", "두 사람이 함께 찍힌 이 사진. 벽시계는 11시 5분입니다. 진짜는 몇 시입니까."]
  ], "real");

  ask("real", "choice", "게임 사진이 찍힌 진짜 시각은?", {
    emotion: "normal",
    choices: [
      { label: "22시 25분", wrong: true, failText: "(벽시계는 진짜보다 느렸다. 빼는 게 아니라 더해야 해.)" },
      { label: "23시 5분", wrong: true, failText: "(그건 벽시계가 가리킨 그대로다. 그 시계는 40분 느렸어.)" },
      { label: "23시 45분", nextStep: id("swear-01") }
    ]
  });

  talk("swear", [
    ["hero", "normal", "…23시 45분입니다."],
    ["hero", "determined", "마두팔 씨가 죽고 41분 뒤입니다. 그럼 23시 4분에 증인은 무엇을 하고 있었습니까."],
    ["hero", "normal", "방에서 자고 있었습니다. 게임은, {planner~}가 깨워 준 다음이었습니다."],
    ["narrator", "normal", "다음 질문이 나오기까지 한참이 걸린다."],
    ["hero", "determined", "…23시 4분. {planner~}는 어디에 있었습니까."]
  ], "where");

  ask("where", "choice", "(나는 23시 4분의 {planner~}를, 정말로 보았나?)", {
    emotion: "normal",
    choices: [
      { label: "나랑 같이 있었습니다", nextStep: id("where-wish") },
      { label: "……모릅니다", nextStep: id("flip-01") }
    ]
  });
  story.push({ id: id("where-wish"), type: "dialogue", character: "hero", background, emotion: "surprised", nextStep: id("where"),
    text: "(그렇게 말하고 싶다. 하지만 나는 자고 있었다. 나는, 보지 못했다.)" });

  talk("flip", [
    ["hero", "normal", "……모릅니다."],
    ["hero", "normal", "저는 {planner~}의 증인이 될 수 없습니다. …이상입니다."],
    ["soldier1", "normal", "자기 증언을 스스로 깨는 변호사라. …이번 건, 삼겹살보다 훌륭했다."],
    ["camera", "guilt", "그럼 내 사진은… 내가 가짜를 찍은 거야?"],
    ["hero", "normal", "아니. 사진은 진짜야. 시계가 거짓말을 한 거야."],
    ["camera", "fear", "{planner!}… 네가 그랬잖아. '시계까지 나오게' 찍어 달라고."],
    ["planner", "normal", "……."],
    ["hero", "determined", "(내 증언은 무너졌다. 그럼 셋이 라면을 먹던 시각도 다시 봐야 해.)"]
  ], "ramen");

  ask("ramen", "logic", "(사망 시각 23시 4분, 라면을 먹은 셋은 어디 있었나? 그걸 밝힐 두 조각은?)", {
    title: "논리 연결 - 뒤집힌 알리바이", bgm: "decision", sound: "idea",
    pieces: [
      { id: "r1", text: "게임은 벽시계로 11시에 시작했다" },
      { id: "r2", text: "라면은 벽시계로 10시 15분부터 10시 45분까지" },
      { id: "r3", text: "주방에서는 현관이 보이지 않는다" },
      { id: "r4", text: "어젯밤 벽시계는 진짜보다 40분 느렸다" }
    ],
    correctPair: ["r2", "r4"], successNextStep: id("trio-01"),
    failText: "(라면을 먹은 시각을 '진짜 시각'으로 바꾸려면 무엇이 필요하지?)"
  });

  talk("trio", [
    ["hero", "objection", "라면은 진짜 22시 55분부터 23시 25분까지! 23시 4분에 셋은 함께 주방에 있었어!", { bgm: "objection" }],
    ["soldier1", "surprised", "……내 결백의 근거가, 라면이라니."],
    ["soldier2", "report", "라면은 배신하지 않슴다."],
    ["phone", "surprised", "그럼 그 시각에 증인이 없는 사람은… 자고 있던 {hero~} 변호사님과…."],
    ["hero", "normal", "시계를 돌린 사람을 찾으면 돼. 휴대폰을 걷은 뒤, 마을방송이 나오기 전에 늦춘 사람."],
    ["camera", "normal", "그사이에 거실이 빈 건… 다 같이 마당에서 고기 구울 때뿐이야."]
  ], "who");

  ask("who", "choice", "고기 구울 때 집에 들어갔고, 게임이 끝난 뒤 마지막까지 거실에 있던 사람은?", {
    emotion: "normal", bgm: null,
    choices: [
      { label: "{soldier1.full}", wrong: true, failText: "(게임이 끝날 때 {soldier1~}는 방에서 자다 깼다. 거실에 없었어.)" },
      { label: "{soldier2.full}", wrong: true, failText: "(게임하는 동안 {soldier2~}는 방에 있었다. 거실에 남을 수 없어.)" },
      { label: "{camera.full}", wrong: true, failText: "({camera~}는 사진만 찍고 방으로 갔다. 마지막까지 있지 않았어.)" },
      { label: "{hero.full}", wrong: true, failText: "(나는 내내 집게를 쥐고 있었다. 게임이 끝나자 먼저 자러 갔고.)" },
      { label: "{planner.full}", nextStep: id("smile-01") }
    ]
  });

  /* ───────── 4. 총무의 변명 ───────── */
  talk("smile", [
    ["hero", "normal", "김치를 가지러 간 사람. 뒷정리는 자기가 한다던 사람. …{planner!}, 너야."],
    ["soldier1", "point", "삼겹살 사건 때 증언이 나왔었지. 그때 집에 들어간 사람은 총무 하나뿐이라고."],
    ["planner", "playful", "와, 들켰네. 맞아, 시계는 내가 돌렸어 ㅇㅅㅇ", { bgm: "cornered" }],
    ["planner", "playful", "밤이 길면 좋잖아. 일찍 자지 말라고 장난 좀 친 건데?"],
    ["planner", "serious", "그렇다고 살인범이냐? 8시에 게임 빌려 온 뒤로는 관리동에 간 적도 없어."],
    ["hero", "determined", "날 깨웠을 때 네 신발이 흠뻑 젖어 있었어. 장작 보고 온 지 한 시간 반이나 지났는데."],
    ["planner", "playful", "신발이 좀 늦게 마르나 보지~ 게임은 진짜 8시에 빌렸다니까?"]
  ], "excuse1");

  ask("excuse1", "evidencePrompt", "'저녁 8시에 빌려 뒀다'는 말을 뒤집을 증거는?", {
    correctEvidenceId: "c2Ledger", successNextStep: id("ledger-01"), successEffect: "objection",
    failText: "(남은 물건도 빌려준 물건도, 숟가락 하나까지 적어 두는 사람이 있었지.)"
  });

  talk("ledger", [
    ["hero", "objection", "22시 30분 점검, '보드게임 1, 호텔 12개'! 그때 게임은 관리동에 있었어!"],
    ["hero", "determined", "빌려 갔다는 줄도 없어. 숟가락 하나까지 적는 사람인데."],
    ["planner", "normal", "……아, 맞다. 시간을 헷갈렸네."],
    ["soldier1", "dismissive", "헷갈렸다라. 시계를 돌린 사람이 할 말은 아니군."],
    ["planner", "serious", "점검 끝나고 갔어. 살아 있을 때 빌렸고, 주인이 깜빡하고 안 적었나 보지."],
    ["hero", "normal", "(살아 있을 때 빌려 갔다면, 그가 쓰러질 때 상자는 그 방에 없었어야 한다.)"]
  ], "excuse2");

  ask("excuse2", "evidencePrompt", "'살아 있을 때 빌렸다'는 말을 뒤집을 증거는?", {
    correctEvidenceId: "c2FloorMark", successNextStep: id("floor-01"), successEffect: "objection",
    failText: "(그가 쓰러진 '뒤에도' 상자가 그 방에 있었다는 흔적. 바닥이었나….)"
  });

  talk("floor", [
    ["hero", "objection", "난로 옆 핏자국은 한가운데가 네모나게 비어 있었어. 그 자리에 뭐가 있었을까?"],
    ["phone", "report", "영상으로 크기를 재 봤슴다. 탁자 위의 그 게임 상자와 딱 맞슴다!"],
    ["hero", "determined", "피가 번질 때 상자는 거기 있었어. 치워진 건, 그 사람이 죽은 뒤야."],
    ["planner", "shocked", "…….", { effect: "shake" }],
    ["narrator", "normal", "{planner~}의 입꼬리가 처음으로 내려갔다가, 천천히 다시 올라간다."],
    ["planner", "normal", "네모난 상자가 세상에 하나야? 그게 '이 게임'이라는 증거는?"],
    ["hero", "normal", "(이 게임에만 있는 것. …아니. 이 게임에, 없는 것.)", { bgm: null }],
    ["planner", "normal", "“호텔 다 나갔어.”", { background: "living1100", grayscale: true }],
    ["hero", "determined", "{soldier2!}. 그 상자에 든 호텔, 몇 개인지 세어 줘."],
    ["soldier2", "report", "하나! 둘! 셋! …열하나! 번호 끝!"],
    ["hero", "determined", "장부에는 12개였어. 하나가 없어."]
  ], "missing");

  ask("missing", "choice", "사라진 호텔 하나는 지금 어디에 있을까?", {
    bgm: "decision",
    choices: [
      { label: "거실 소파 밑", wrong: true, failText: "(거실에서 잃어버렸다면 상자가 관리동에 있었다는 증거가 안 돼.)" },
      { label: "{planner~}의 주머니", wrong: true, failText: "(갖고 있었다면 상자에 도로 넣었겠지. {planner~}도 손댈 수 없던 곳이다.)" },
      { label: "마두팔의 꽉 쥔 주먹", nextStep: id("fist-01"), effect: "flash" },
      { label: "마당의 눈 속", wrong: true, failText: "(그 넓은 눈밭에서? 아침부터 아무도 펴 보지 못한 곳이 하나 있어.)" }
    ]
  });

  talk("fist", [
    ["hero", "determined", "{phone!}. 감식 전에는 손대지 말라고 했던 그 주먹. 지금 펴 봐야 해."],
    ["phone", "sweating", "…감식반은 아직 고개 너머임다."],
    ["phone", "report", "하지만 본관이 책임지겠슴다. 영상을 켠 채로, 본관이 시키는 대로만 하십쇼."],
    ["narrator", "normal", "관리동. 아무도 농담을 하지 않는다.", { background: "annex" }],
    ["hero", "normal", "…실례하겠습니다.", { background: "annex" }],
    ["narrator", "normal", "굳은 손가락 사이에서, 작고 빨간 것이 나온다.", { background: "annex", evidenceGain: "c2HotelPiece" }],
    ["narrator", "normal", "거실로 돌아온다. {soldier2~}가 지키는 문 앞, {planner~}는 아까 그 자리에 앉아 있다."],
    ["planner", "normal", "……뭐 찾았어?"]
  ], "final");

  ask("final", "evidencePrompt", "그 방에 있던 상자가 바로 '이 게임'이라는 증거는?", {
    correctEvidenceId: "c2HotelPiece", successNextStep: id("hotel-01"), successEffect: "objection",
    failText: "(상자에는 열하나. 장부에는 열둘. 모자란 하나를 보여 주면 된다.)"
  });

  talk("hotel", [
    ["hero", "objection", "그 사람이 쥐고 있던 빨간 호텔. 상자에 열하나, 손안에 하나. 합쳐서 열둘.", { bgm: "objection" }],
    ["hero", "determined", "그 사람은 이 상자를 열어 보다가 죽었어. 넌 하나가 모자란 게임을 들고 날 깨웠고."],
    ["hero", "normal", "…그래서 어젯밤에, 내가 못 지은 거야.", { bgm: null }],
    ["hero", "normal", "네가 그랬잖아. 호텔, 다 나갔다고."],
    ["narrator", "normal", "{planner~}는 탁자 위의 빨간 조각을 오래 바라본다. 웃음이 사라진다."]
  ], "truth-01");

  /* ───────── 5. 진실 ───────── */
  talk("truth", [
    ["planner", "truth", "……열두 개였지.", { bgm: "taegyeongTruth" }],
    ["planner", "truth", "조각 좀 세어 달라고 했어. 고개를 숙이면 밀려고. …끝까지 세고 있었구나, 그 사람."],
    ["narrator", "normal", "장난기가 하나도 없는 목소리다. 그런데 이상하게, 이쪽이 더 편해 보인다."],
    ["planner", "truth", "상자에 피가 묻어서 두고 올 수가 없었어. 그래서 닦아서, 들고 나왔지."],
    ["hero", "surprised", "……그걸로, 나랑 게임을 한 거야?"],
    ["camera", "fear", "왜…. 왜 그랬어, {planner!}."],
    ["planner", "truth", "마두팔은 법정에서 {soldier1~}를 찌른 남자였지. 그날 방청석에 앉혀 둔 게 나야."],
    ["planner", "truth", "손진명이 살아 있는 걸, 나만 알고 있었어. 끌어내려면 재판이 필요했고."],
    ["hero", "surprised", "…그 익명의 편지. '반드시 {camera.full}의 무죄를 증명해 주세요.'"],
    ["planner", "truth2", "응. 내가 보냈어."],
    ["planner", "truth", "근데 {soldier1~}가 너무 빨리 눈치챘어. 재판이 거기서 끝나면 손진명은 안 나와."],
    ["planner", "truth", "그래서 미리 시켜 뒀지. 검사가 판을 일찍 접으려 하면, 막으라고."],
    ["soldier1", "dismissive", "막으라고 했을 뿐, 칼은 몰랐다는 건가."],
    ["planner", "truth", "어떻게 막을 거냐고 안 물어봤어. …안 물어본 것도, 내가 한 거야."],
    ["camera", "guilt", "그럼… 내가 그 의자에 앉게 될 것도 알고 있었어?"],
    ["planner", "truth", "알았어. 무죄가 될 것도. 변호사가 {hero~}였으니까."],
    ["camera", "denial", "나는 몰랐어."],
    ["camera", "guilt", "거기 앉아 있는 내내. 매일 밤. …나는, 몰랐어."],
    ["narrator", "normal", "{planner~}가 처음으로 먼저 눈을 피한다."],
    ["planner", "truth", "그 사람이 돈을 달라더라. 안 주면 다 말하겠다고. 그래서 여기로 MT를 잡았어."],
    ["planner", "truth", "사고로 끝나면 그걸로 됐어. 살인인 게 들키면, 이유가 있는 사람이 필요했고."],
    ["soldier1", "normal", "……'넌 꼭 와야 됐다'던 게, 그 뜻이었군."],
    ["planner", "truth2", "그 시계가 죽은 시각을 정확히 말해 줄 줄 알았지. 그래서 그 시각에 네가 필요했어."],
    ["hero", "normal", "'그냥 옆에 있어 주면 돼.' …그게 이런 뜻이었어?"],
    ["planner", "truth", "응. 넌 거짓말을 못 하니까. 네가 봤다고 하면 다들 믿으니까."],
    ["planner", "truth", "제일 좋은 증인이었어. 그 증인이 자기 증언을 깰 줄은, 몰랐지만."],
    ["hero", "normal", "맞아. 난 거짓말 못 해. 그래서 너랑 같이 있었다고 한 거야.", { bgm: null }],
    ["hero", "normal", "…그래서 틀렸다고도 한 거고."],
    ["hero", "normal", "어제 말이야. 졸렸는데 일어났어. 네가 신나 보여서."],
    ["hero", "normal", "하나만 물을게. 그 게임, 재밌었어?"],
    ["narrator", "normal", "모든 질문에 답을 준비해 둔 사람이, 답을 찾지 못한다."],
    ["planner", "truth", "……재밌었어.", { bgm: "truth" }],
    ["planner", "truth", "그건, 계획에 없었어."],
    ["hero", "normal", "네 변호는 못 맡아. 나는 증인이니까. 대신 증인석에는 설게."],
    ["hero", "determined", "본 것만 전부 말할게. 네가 한 일도, 어젯밤에 같이 웃은 것도."],
    ["planner", "truth", "…그건 유리한 증언이야, 불리한 증언이야?"],
    ["hero", "normal", "몰라. 그냥, 진짜 있었던 일이야."]
  ], "police-01");

  talk("police", [
    ["narrator", "normal", "멀리서 제설차 소리가 들린다. 이윽고 현관문이 쾅 하고 열린다.", { sound: "doorOpen", bgm: null, effect: "shake" }],
    ["phone", "sweating", "허윽… 허윽… 본관, 도착했슴다…! 제설차가 느려서 앞질러 뛰었슴다…!"],
    ["soldier2", "normal", "숨 쉬고 말하십쇼. 숨."],
    ["phone", "normal", "…{planner.full} 씨. 같이 가 주셔야겠슴다."],
    ["narrator", "normal", "{planner~}는 일어나며 하얀 봉투를 {camera~}에게 건넨다."],
    ["planner", "truth", "남은 회비야. 라면값은 될 거야. …총무니까."],
    ["planner", "truth2", "{hero!}. 그 편지, 아직 부적이라고 갖고 다녀?", { bgm: "taegyeongTruth" }],
    ["planner", "truth2", "봉투가 좀 두껍지 않냐고 했잖아, 내가. 그때."],
    ["planner", "truth2", "판을 짠 건 나지만, 판을 산 사람은 따로 있어."],
    ["narrator", "normal", "문이 닫힌다. 아침에는 하나도 없던 발자국이, 마당에 길게 이어진다.", { background: "yardMorning", bgm: null }]
  ], "meal-01");

  /* ───────── 6. 다섯 번째 그릇 ───────── */
  background = "kitchen";
  talk("meal", [
    ["narrator", "normal", "그날 오후. 주방에서 냄비가 끓는다.", { bgm: "prelude" }],
    ["soldier2", "report", "라면 다 됐슴다! 계란은 이번엔 공평하게 하나씩임다!"],
    ["narrator", "normal", "{camera~}가 그릇을 다섯 개 꺼내 놓고, 한참을 그대로 서 있다."],
    ["camera", "guilt", "……습관이 돼서."],
    ["hero", "normal", "그냥 두자."],
    ["narrator", "normal", "아무도 다섯 번째 그릇을 치우지 않는다."],
    ["hero", "normal", "{soldier1!}, 근데 내 변호비는?"],
    ["soldier1", "point", "변호인에게 해 줄 말은 하나뿐이다. …입대나 하십시오."],
    ["soldier2", "normal", "자리는 아직 비어 있슴다."],
    ["hero", "surprised", "(이등병 밑이면, 난 취사장 고양이한테도 경례해야 하잖아….)"]
  ], "leave-01");

  background = "yardMorning";
  talk("leave", [
    ["narrator", "normal", "복귀할 시간. 두 군인이 눈길을 내려간다. 말은 없는데 발은 딱딱 맞는다."],
    ["soldier1", "normal", "변호인! ……구멍, 잘 막았다."],
    ["camera", "normal", "저기… 한 장 찍을까? 이번엔, 시계 안 나오게."],
    ["narrator", "normal", "찰칵.", { effect: "flash" }]
  ], "letter-01");

  background = "room";
  talk("letter", [
    ["hero", "normal", "(짐을 싸다가 품 안의 봉투를 꺼냈다. 첫 의뢰 편지. 내 부적.)", { bgm: null }],
    ["hero", "normal", "(…두껍다. 종이 한 장치고는.)"],
    ["narrator", "normal", "봉투 안쪽에, 딱 달라붙은 종이가 한 장 더 있다.", { sound: "realization" }],
    ["narrator", "normal", "영수증이다. 품목란에는 이렇게 적혀 있다. '재판 1건'."],
    ["hero", "surprised", "(판을 산 사람…. 그 이름이, 여기에.)", { bgm: "intro" }],
    ["narrator", "normal", "벽 너머에서 뻐꾸기가 운다. 이번에는, 정확한 시각이다."]
  ], "to-ending");
  story[story.length - 1].nextStep = "c2-ending";

  story.push(
    { id: "c2-ending", type: "end", character: "narrator", background: "yardMorning", emotion: "normal", bgm: "title", autosave: true, credits: true,
      text: "[제3부 완료 — 역전의 설야]\n{soldier1.full}의 혐의는 풀렸다. 다섯 번째 그릇은 아직 식탁 위에 있다." },
    { id: "c2-bad-end", type: "end", gameOver: true, grayscale: true, character: "narrator", background: "livingMorning", emotion: "normal", bgm: null,
      text: "[BAD END]\n길이 열릴 때까지 진실은 나오지 않았다. 뻐꾸기만 제시간에 울었다." }
  );

  /* 크레딧 뒤, 검은 화면의 독백. */
  const { folder, emotions } = window.CHAPTER2_CAST.planner;
  const face = (emotion) => `Source/Character/${folder}/${emotions[emotion]}.png`;
  window.SCENARIO_EPILOGUE_LINES = [
    { img: face("truth"), text: "{hero!}. 네가 네 증언까지 깰 줄은, 정말 몰랐어." },
    { img: face("truth"), text: "내 계획에서 틀린 건 두 개야. 호텔 하나랑, 너." },
    { img: face("truth2"), text: "영수증은 읽었지? 그럼 이제 너도 아는 거네." },
    { img: face("truth2"), text: "조심해. 그 사람은, 아직 판을 접지 않았거든." }
  ];
})();
