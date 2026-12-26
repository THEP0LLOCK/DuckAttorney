/* 챕터2 제2부 「밀실」: c2-p2-001 에서 시작해 c2-p3-001 로 이어진다.
   증언 속 시각은 모두 거실 벽시계 기준, 기기 기록(23:04, 23:07)은 실제 시각이다. */
window.SCENARIO_STORY = window.SCENARIO_STORY || [];
(function () {
  "use strict";
  const story = window.SCENARIO_STORY;

  /* 이어지는 대사 묶음. rows: [인물, 표정, 글, 추가 필드]. 첫 장면 id 는 묶음 id 그대로,
     다음은 -2, -3 … (id 가 숫자로 끝나면 숫자를 하나씩 올린다). */
  const scene = (id, background, nextStep, rows) => {
    const base = id.match(/^(.*-)(\d{3})$/);
    const idAt = (i) => base ? base[1] + String(Number(base[2]) + i).padStart(3, "0") : (i ? `${id}-${i + 1}` : id);
    rows.forEach(([character, emotion, text, extra], i) => story.push(Object.assign({
      id: idAt(i), type: "dialogue", character, background, emotion, text,
      nextStep: i + 1 < rows.length ? idAt(i + 1) : nextStep
    }, extra)));
  };
  const N = "narrator";

  /* ---------- 1. 아침, 발견 ---------- */
  scene("c2-p2-001", "livingMorning", "c2-p2-101", [
    [N, "normal", "제2부\n밀실", { dayBreak: true, autosave: true, bgm: "prelude" }],
    [N, "normal", "아침 여덟 시. 뻐꾸기가 여덟 번 운다."],
    ["hero", "normal", "(잘 잤다. …꿈에서도 호텔은 못 지었지만.)"],
    ["soldier2", "report", "기상! 기상! 아침 점호 10분 전… 아, 휴가지 말입니다."],
    ["planner", "playful", "주인아저씨 아직 안 나왔냐? 해 떴는데 벌금 매기러 안 오네 ㅇㅅㅇ"]
  ]);
  scene("c2-p2-101", "yardMorning", "c2-p2-201", [
    [N, "normal", "마당의 눈은 새하얗다. 관리동까지 발자국이 하나도 없다."],
    ["hero", "normal", "(눈이 그친 뒤로는 아무도 여길 지나지 않았나 보네.)"],
    ["camera", "fear", "저기… 창문이 뿌예. 안에서 김이 서린 것 같아…"],
    ["soldier2", "report", "사장님! 기상 시간임다! …사장님?"],
    ["soldier1", "normal", "대답이 없군. 밀면 쇳소리가 난다. 안쪽에 빗장이 걸려 있다."],
    ["hero", "determined", "안에서 못 나오시는 걸지도 몰라. 부수자."],
    ["soldier2", "report", "비키십쇼. …하나, 둘, 셋!", { bgm: null }]
  ]);
  scene("c2-p2-201", "annex", "c2-p2-301", [
    [N, "normal", "빗장이 걸린 채 받침쇠가 뜯겨 나간다. 찜질방 같은 열기가 쏟아진다.", { enterEffect: "shake", sound: "impact" }],
    [N, "normal", "넘어진 의자. 반쯤 돌려 끼운 전구. 그 아래에 마두팔이 쓰러져 있다."],
    ["camera", "fear", "…아저씨? 왜… 왜 안 일어나…?"],
    [N, "normal", "{soldier2~}가 무릎을 꿇고 맥을 짚는다. 한참 뒤, 고개를 젓는다."],
    ["soldier2", "normal", "…돌아가셨슴다."],
    [N, "normal", "아무도 말하지 않는다. 보일러 도는 소리만 들린다."],
    ["planner", "shocked", "전구 갈다가… 떨어진 거야…?"],
    ["hero", "determined", "다들 아무것도 만지지 마. {planner!}, 휴대폰 상자 열어 줘. 지금."]
  ]);
  scene("c2-p2-301", "livingMorning", "c2-p2-401", [
    [N, "normal", "{planner~}가 열쇠를 돌린다. 밤새 갇혀 있던 휴대폰이 하나씩 켜진다.", { bgm: "intro" }],
    ["hero", "normal", "(8시 14분. 벽시계도 8시 14분. …신고부터 하자.)"],
    ["soldier2", "nervous", "어? 제 손목시계, 저절로 고쳐졌슴다. 어제는 영 이상했는데 말임다."],
    ["hero", "normal", "시계도 휴가가 필요했나 보지. …지금은 전화가 먼저야."],
    ["phone", "normal", "여보세요~ 본관 지금 팽이 밥 주는 중임다. MT는 재밌슴까?"],
    ["hero", "determined", "{phone!}. 사람이 죽었어."],
    ["phone", "report", "…지금부턴 경찰로서 듣겠슴다. 길이 막혀 못 올라가니 영상통화로 돕겠슴다."],
    ["phone", "report", "이장님도 정오는 돼야 연락이 됨다. 통화 기록이랑 날씨는 그 뒤에 알 수 있슴다."],
    ["phone", "report", "그때까지 변호사님이 본관의 눈임다. 현장도, 어젯밤 각자의 행적도 봐 주십쇼."],
    ["hero", "normal", "(어젯밤이라면 게임을 했지. 자러 갈 때까지 {planner~}랑 한 탁자에서.)"],
    ["hero", "determined", "({planner~}만은 아니야. 내가 증인이니까.)"]
  ]);

  /* ---------- 2. 관리동 조사 ---------- */
  scene("c2-p2-401", "annex", "c2-p2-hub", [
    ["phone", "report", "먼저 하나만. 꽉 쥔 주먹은 건드리지 마십쇼. 감식 전 접촉 금지임다.", { bgm: "courtOpen", autosave: true }],
    ["planner", "serious", "…주먹? 뭘 쥐고 있는데?"],
    ["hero", "normal", "몰라. 펴 보면 안 된대."],
    ["planner", "normal", "그래. …시키는 대로 하자."]
  ]);
  const clues = ["c2Smartwatch", "c2BoilerLog", "c2DoorBar", "c2Notice", "c2Ledger", "c2FloorMark"];
  story.push({
    id: "c2-p2-hub", type: "choice", character: "hero", background: "annex", emotion: "normal",
    text: "(어디를 살펴볼까? 여섯 가지를 다 확인하고 나가자.)",
    choices: [
      { label: "손목의 스마트워치", nextStep: "c2-p2-watch", doneEvidence: "c2Smartwatch" },
      { label: "벽의 보일러 조절기", nextStep: "c2-p2-boiler", doneEvidence: "c2BoilerLog" },
      { label: "문 안쪽의 빗장", nextStep: "c2-p2-bar", doneEvidence: "c2DoorBar" },
      { label: "빗장 아래의 안내문", nextStep: "c2-p2-notice", doneEvidence: "c2Notice" },
      { label: "펼쳐진 장부", nextStep: "c2-p2-ledger", doneEvidence: "c2Ledger" },
      { label: "난로와 그 옆 바닥", nextStep: "c2-p2-floor", doneEvidence: "c2FloorMark" },
      { label: "꽉 쥔 주먹", nextStep: "c2-p2-fist" },
      { label: "조사를 마치고 나간다", nextStep: "c2-p2-leave", needsEvidence: clues }
    ]
  });
  scene("c2-p2-watch", "annex", "c2-p2-hub", [
    ["hero", "surprised", "기록이 남아 있어. 23시 4분, 강한 충격 감지. 바로 이어서… 심박 없음."],
    ["phone", "report", "시계가 맞아야 의미가 있슴다. 셋 하면 지금 시각을 읽는 검다. 하나, 둘, 셋!"],
    [N, "normal", "둘이 동시에 외친다. 아무도 못 들었다."],
    ["phone", "report", "…한 명씩 하겠슴다. 음, 초까지 똑같슴다. 오차 없음! 믿어도 되는 기록임다.", { evidenceGain: "c2Smartwatch" }]
  ]);
  scene("c2-p2-boiler", "annex", "c2-p2-hub", [
    ["hero", "normal", "조절기 옆에 쪽지가 있네. '18도 고정. 손대면 벌금.'"],
    ["hero", "surprised", "그런데 지금은 35도야. 바뀐 시각은 23시 7분."],
    ["soldier2", "nervous", "이등병이 사단장실 보일러를 올리는 격임다. 간이 부은 검다."],
    ["soldier1", "dismissive", "…왜 저를 보면서 말씀하시는 겁니까."],
    ["phone", "report", "벽의 단추를 손으로 직접 눌러야 바뀌는 검다. 시각도 본관 것과 오차 없슴다.", { evidenceGain: "c2BoilerLog" }]
  ]);
  scene("c2-p2-bar", "annex", "c2-p2-hub", [
    ["hero", "normal", "문짝에 달린 쇠막대야. 아래쪽 끝은 축에 박혀 있고, 위에는 작은 걸림턱이 있어."],
    ["hero", "normal", "끝까지 젖히면 걸림턱에 기대서 서 있고, 덜 젖히면… 뚝. 바로 떨어지네."],
    ["phone", "report", "끝까지 세워 둔 채로 문을 쾅 닫아 보십쇼. 충격에 떨어지는지 봐야 함다."],
    ["soldier2", "report", "제가 하겠슴다. 하나! 둘! 셋!", { effect: "shake", sound: "impact" }],
    ["hero", "normal", "빗장은 꼼짝도 안 해. 우연히 떨어져서 잠긴 건 아니네. 밖에서는 손도 안 닿고.", { evidenceGain: "c2DoorBar" }]
  ]);
  scene("c2-p2-notice", "annex", "c2-p2-hub", [
    [N, "normal", "'숙박 안내. 숨 쉬는 공기는 무료. 단, 한숨은 협의.'"],
    ["hero", "surprised", "종이가 쭈글쭈글해. 위에서 아래로 물이 흘러내린 자국이야."],
    ["soldier2", "normal", "신발에 묻은 눈이 튄 거 아님까?"],
    ["hero", "normal", "신발에서 튀었으면 아래쪽이 젖지. 이건 종이 맨 위에서부터 흘렀어."],
    ["camera", "normal", "…저기, 종이 위쪽 걸림턱에 솔잎이 하나 붙어 있어…"],
    ["hero", "normal", "솔잎이라면 마당 소나무 거겠지? 그게 왜 문 안쪽, 저 높은 데에….", { evidenceGain: "c2Notice" }]
  ]);
  scene("c2-p2-ledger", "annex", "c2-p2-hub", [
    ["hero", "normal", "비품 장부다. '22:30 점검. 이불 6, 장작 12, 보드게임 1(호텔 12개). 이상 무.'"],
    ["hero", "surprised", "게임 속 호텔까지 세? 이 정도면 구두쇠가 아니라 장인인데."],
    ["hero", "normal", "그 아래 마지막 줄. '이불 1 대여, 검사복 입은 군인.'"],
    ["phone", "normal", "검사복 입은 군인… 세상에 둘은 없을 것 같슴다."],
    ["soldier1", "dismissive", "…군대는 넓다."],
    ["hero", "normal", "(눈을 피했어. 이건 나중에 따로 물어보자.)", { evidenceGain: "c2Ledger" }]
  ]);
  scene("c2-p2-floor", "annex", "c2-p2-hub", [
    [N, "normal", "난로는 차갑다. 땔감이 아깝다며 늘 꺼 두던 난로다. 열기는 여기서 나온 게 아니다."],
    [N, "normal", "난로 옆 바닥에 핏자국이 번져 있다. {camera~}가 고개를 돌린다."],
    ["hero", "surprised", "…이상해. 핏자국 한가운데가 반듯한 네모로 비어 있어."],
    ["phone", "report", "피가 번질 때 뭔가 놓여 있었단 뜻임다. 지금 그 물건은 어디 있슴까?"],
    ["hero", "normal", "없어. 방 안에 저 자리에 맞는 물건이 없어. …나중에 치워진 거야.", { evidenceGain: "c2FloorMark" }]
  ]);
  scene("c2-p2-fist", "annex", "c2-p2-hub", [
    ["phone", "surprised", "눈으로만 봐 주십쇼! 감식 전 접촉 금지! 본관이 다 보고 있슴다!"]
  ]);
  scene("c2-p2-leave", "annex", "c2-p2-acc", [
    ["phone", "report", "신원 조회도 해 보겠슴다. 얼굴이랑 손등 흉터를 찍어 보내 주십쇼."],
    [N, "normal", "왼쪽 손등의 초승달 모양 흉터. {soldier1~}가 그 손을 한참 바라본다."],
    ["soldier1", "normal", "…먼저 나가 있겠다."]
  ]);

  /* ---------- 3. 사고인가 ---------- */
  scene("c2-p2-acc", "livingMorning", "c2-p2-murder", [
    ["camera", "denial", "사고지…? 전구 갈다가 떨어진 거잖아. 문도 안에서 잠겨 있었고….", { autosave: true, bgm: "decision" }]
  ]);
  story.push({
    id: "c2-p2-murder", type: "logic", character: "hero", background: "livingMorning", emotion: "determined",
    title: "사고인가, 사건인가", text: "(나도 사고였으면 좋겠어. 그런데 기록 두 개의 앞뒤가 이상해. 이어 보자.)",
    pieces: [
      { id: "bulb", text: "전구가 반쯤 갈려 있었다" },
      { id: "watch", text: "23:04, 심장이 멈췄다" },
      { id: "bar", text: "빗장이 안에서 걸려 있었다" },
      { id: "boiler", text: "23:07, 조절기 단추가 눌렸다" }
    ],
    correctPair: ["watch", "boiler"], successNextStep: "c2-p2-mur",
    failText: "그 둘은 사고였더라도 말이 돼. 시각이 찍힌 기록끼리 앞뒤를 맞춰 보자."
  });
  scene("c2-p2-mur", "livingMorning", "c2-p2-s2", [
    ["hero", "objection", "23시 4분에 심장이 멈춘 사람이, 23시 7분에 보일러를 올렸어!", { bgm: "courtOpen" }],
    ["hero", "determined", "죽은 사람은 단추를 못 눌러. 그 방에 누가 더 있었던 거야."],
    ["phone", "surprised", "네모난 자리의 물건도 그 사람이 들고 나간 검다! …이건 살인 사건임다."],
    ["camera", "fear", "하지만 문은 안에서 잠겼는데… 그 사람은 어떻게 나갔어…?"],
    ["planner", "serious", "어젯밤에 고갯길도 막혔었잖아. …여긴 우리밖에 없었다는 거네."],
    ["hero", "normal", "(23시 4분. 그 시각에 나는 {planner~}랑 게임을 하고 있었다. 이건 확실해.)"],
    ["hero", "determined", "문은 나중에 풀자. 먼저 한 명씩 얘기를 들을게. …미안하지만, 전부."]
  ]);

  /* ---------- 4. 한 명씩 심문 ---------- */
  scene("c2-p2-s2", "livingMorning", "c2-p2-s2-exam", [
    ["soldier2", "report", "준비됐슴다! 어떤 고문에도 굴하지 않겠슴다!", { autosave: true, bgm: "crossExam" }],
    ["hero", "normal", "고문 안 해. 어젯밤 얘기만 해 줘."]
  ]);
  story.push({
    id: "c2-p2-s2-exam", type: "crossExamination", character: "soldier2", background: "livingMorning", emotion: "report",
    title: "{soldier2.full}의 진술 — 어젯밤",
    statements: [
      { id: "s2-a", text: "어제는 점호 사진까지 찍혔슴다. 모범 군인임다.",
        pressText: "휴가인데 몸이 먼저 움직였슴다. 밤마다 저절로 차려 자세가 됨다. …좀 슬픔다.",
        contradictFailText: "점호를 한 건 사진 그대로야. {soldier1~} 얘기를 할 때 목소리가 커지던데…." },
      { id: "s2-b", text: "열 시 넘어서는 {soldier1~}가 제 옆에 쭉 있었슴다!",
        pressNextStep: "c2-p2-s2-press", contradictEvidenceId: "c2Ledger", contradictSuccessNextStep: "c2-p2-s2-ledger",
        contradictFailText: "수상한 말이긴 해. {soldier1~}가 관리동에 간 흔적이 있었나? 아니면 그냥 추궁해 보자." },
      { id: "s2-c", text: "라면도 셋이 먹었슴다. 10시 15분부터 45분까지임다.",
        pressText: "거실 벽시계 기준임다! 모두가 보는 시계가 공식 시각임다! 그것이 군대임다!",
        contradictFailText: "라면 얘기와 부딪히는 증거는 없어. '쭉 있었다'는 말이 더 수상해." },
      { id: "s2-d", text: "먹고 나서는 방에서 취침했슴다. {soldier1~}가 보증함다.",
        pressText: "{soldier1~}는 제가 보증함다. 서로 보증하는 검다. …다른 증인은 없슴다.",
        contradictFailText: "보증이 허술하긴 한데, 이 증거로는 못 깨. '쭉 있었다'는 말부터 보자." }
    ]
  });
  scene("c2-p2-s2-press", "livingMorning", "c2-p2-s2-end", [
    ["hero", "normal", "쭉? 화장실도 같이 가? 그럼 장부에 적힌 '검사복 입은 군인'은 누구야?"]
  ]);
  scene("c2-p2-s2-ledger", "livingMorning", "c2-p2-s2-end", [
    ["hero", "objection", "그럼 이 장부는 뭐야! '검사복 입은 군인'이 이불을 빌려 갔잖아!"]
  ]);
  scene("c2-p2-s2-end", "livingMorning", "c2-p2-cam", [
    ["soldier2", "nervous", "그, 그건 초저녁에 빌린 검다! 분명히 초저녁이었슴다!"],
    ["hero", "normal", "(대여 줄에는 시각이 안 적혀 있었지. 장부를 다시 봐야겠는데.)"],
    ["soldier2", "breakdown", "이, 이상! 보고 끝!"],
    [N, "normal", "{soldier2~}가 각 잡고 돌아서다가 문틀에 이마를 찧는다.", { sound: "hit" }]
  ]);

  scene("c2-p2-cam", "livingMorning", "c2-p2-cam-exam", [
    ["hero", "normal", "{camera!}, 편하게 말해. 취조하는 거 아니야.", { autosave: true, bgm: "crossExam" }],
    ["camera", "fear", "…그 말, 취조실에서도 들었어…."],
    ["hero", "normal", "(피고인석에 앉아 본 사람이다. 천천히 듣자.)"]
  ]);
  story.push({
    id: "c2-p2-cam-exam", type: "crossExamination", character: "camera", background: "livingMorning", emotion: "normal",
    title: "{camera.full}의 진술 — 라면과 사진",
    statements: [
      { id: "cam-a", text: "라면은 10시 15분부터 45분까지… 군인 둘이랑 셋이서….",
        pressText: "주방엔 시계가 없어서… 들어갈 때랑 나올 때 거실 벽시계를 봤어….",
        contradictFailText: "라면 시간은 {soldier2~} 말과 똑같아. 억지로 흔들 필요는 없어." },
      { id: "cam-b", text: "먹고 나서 바로 잠들었어… 둘이 방에 있었는지는 몰라….",
        pressText: "불이 꺼져 있었거든… 이불이 볼록하긴 했는데, 사람인지 이불인지는….",
        contradictFailText: "모르는 걸 모른다고 했을 뿐이야. 거짓말이라고 할 수는 없어." },
      { id: "cam-c", text: "목말라서 나왔다가, 11시 5분에 게임 사진을 찍었어….",
        pressText: "{planner~}가 시계까지 나오게 찍어 달랬어… 기념사진은 그래야 한대….",
        contradictFailText: "사진 속 벽시계도 11시 5분이야. {camera~} 말이 맞아." },
      { id: "cam-d", text: "내가 아는 건… 이게 다야. 정말이야….",
        pressNextStep: "c2-p2-cam-press",
        contradictFailText: "증거로 누르면 더 움츠러들 거야. 증거는 넣어 두고, 그냥 물어보자." }
    ]
  });
  scene("c2-p2-cam-press", "livingMorning", "c2-p2-pl", [
    ["hero", "normal", "{camera!}. '정말이야' 할 때 방문 쪽을 봤지?"],
    ["camera", "guilt", "…사실은, 말 안 한 게 있어."],
    ["camera", "guilt", "근데 내가 말하면 누가 억울하게 몰릴지도 몰라…. 나처럼…."],
    ["camera", "denial", "거짓말은 안 했어. …그건 본인이 직접 말하게 해 줘. 부탁이야…."],
    ["hero", "normal", "(본인이라. 방문 너머에 있는 두 군인 중 하나겠지.)"]
  ]);

  scene("c2-p2-pl", "livingMorning", "c2-p2-pl-exam", [
    ["planner", "playful", "드디어 내 차례냐? 변호사님~ 살살 부탁드려요 ㅇㅅㅇ", { autosave: true, bgm: "crossExam" }],
    ["planner", "normal", "…농담이야. 그래도 한 명은 웃어야지. 다들 얼굴이 말이 아니잖아."]
  ]);
  story.push({
    id: "c2-p2-pl-exam", type: "crossExamination", character: "planner", background: "livingMorning", emotion: "normal",
    title: "{planner.full}의 진술 — 총무의 밤",
    statements: [
      { id: "pl-a", text: "총무가 별거냐? 휴대폰 걷고, 장작 나르고. 노예지 ㅇㅅㅇ",
        pressText: "그래도 다들 웃었잖아. 그거 보려고 총무 하는 거지, 뭐.",
        contradictFailText: "고생한 건 사실이야. 총무를 노예라고 부른 죄는… 증거로 다툴 일이 아니고." },
      { id: "pl-b", text: "라면은 구경도 못 했어. 나만 빼고 셋이 먹다니 배신이냐?",
        pressText: "냄새는 솔솔 나더라. 그런데 총무를 챙겨 주는 사람은 없더라 ㅇㅅㅇ",
        contradictFailText: "라면을 먹은 건 셋이 맞아. 서운함은 증거로 못 달래." },
      { id: "pl-c", text: "그러다 자는 널 깨웠지. 아직 11시도 안 됐을 때.",
        pressText: "네가 '5분만'을 세 번 했잖아. 그래서 세 번 깨웠지 ㅇㅅㅇ",
        contradictFailText: "나를 깨운 건 맞아. 그다음, 11시 얘기를 다시 들어 보자." },
      { id: "pl-d", text: "11시 넘어서? 글쎄, 난 혼자 있었나? 기억이 영~",
        pressText: "누가 같이 있었던 것 같기도 하고~ 남아 있는 거라도 있으면 좋을 텐데 ㅇㅅㅇ",
        contradictEvidenceId: "c2PhotoGame", contradictSuccessNextStep: "c2-p2-pl-photo",
        contradictFailText: "혼자였을 리가 없어. 11시 넘어서 누구랑 있었는지 찍힌 게 있잖아." }
    ]
  });
  scene("c2-p2-pl-photo", "livingMorning", "c2-p2-s1", [
    ["hero", "objection", "혼자는 무슨! 11시 5분에 나랑 게임하는 사진이 있잖아!"],
    ["planner", "playful", "아, 맞다! 그럼 나 결백한 거네? 역시 변호사 친구가 최고야 ㅇㅅㅇ"],
    ["hero", "normal", "(자기 알리바이를 나보고 찾게 하냐. …그래도 다행이다.)"],
    ["hero", "normal", "근데 덕루마블은 언제 빌렸어? 그 구두쇠가 순순히 내줬을 리가."],
    ["planner", "normal", "저녁 8시에 미리 빌려 뒀지. 총무는 준비성이 생명이거든."],
    ["hero", "normal", "(준비성 하나는 인정. …이제 제일 입이 무거운 사람 차례다.)"]
  ]);

  scene("c2-p2-s1", "livingMorning", "c2-p2-s1-exam", [
    ["soldier1", "dismissive", "심문은 내 전공이다. 받는 쪽은 처음이지만.", { autosave: true, bgm: "crossExam" }],
    ["hero", "normal", "그럼 잘 알겠네. 말을 피하면 더 수상해 보인다는 거."]
  ]);
  story.push({
    id: "c2-p2-s1-exam", type: "crossExamination", character: "soldier1", background: "livingMorning", emotion: "normal",
    title: "{soldier1.full}의 진술 — 불리한 기억",
    statements: [
      { id: "s1-a", text: "10시 15분부터 45분까지 라면을 먹었다. 셋이 함께였지.",
        pressText: "내 면만 불어 있었다. 이등병의 라면은 원래 그런 거라더군. …인정할 수 없다.",
        contradictFailText: "세 사람 말이 전부 같아. 라면은 사실이야. 그 앞이 궁금한데." },
      { id: "s1-b", text: "그 뒤로는 방에 있었다. 증인은 {soldier2} 선임뿐이다.",
        pressText: "불 끄고 누워 있었다. 증명할 방법은 없지. …불리한 진술이군.",
        contradictFailText: "의심스럽지만 이걸 뒤집을 증거는 없어. 라면을 먹기 전 얘기를 파 보자." },
      { id: "s1-c", text: "라면을 먹기 전? …방에 있었겠지. 기억이 안 난다.",
        pressNextStep: "c2-p2-s1-press", contradictEvidenceId: "c2Ledger", contradictSuccessNextStep: "c2-p2-s1-ledger",
        contradictFailText: "그걸로는 부족해. {soldier1~}가 방 밖에 있었다는 기록이 없었나?" },
      { id: "s1-d", text: "주인과는 아는 사이가 아니다. 이제 됐나?",
        pressText: "이름도 어제 처음 들었다. …그 이상은 묻지 마라.",
        contradictFailText: "뭔가 숨기지만 아직 증거가 없어. '기억이 안 난다'는 말부터 노리자." }
    ]
  });
  scene("c2-p2-s1-press", "livingMorning", "c2-p2-s1-end", [
    ["hero", "determined", "검사였던 사람이 '있었겠지'? 남이 그랬으면 물어뜯었을 거면서."]
  ]);
  scene("c2-p2-s1-ledger", "livingMorning", "c2-p2-s1-end", [
    ["hero", "objection", "장부에 이불을 빌려 간 '검사복 입은 군인'이 있어. 너잖아!"],
    ["soldier1", "surprised", "…이불이 따뜻했다는 것까지는 인정하지. 언제인지는 말할 수 없다."]
  ]);
  scene("c2-p2-s1-end", "livingMorning", "c2-p2-meet", [
    ["soldier1", "dismissive", "지금부터 묵비권을 행사하겠다."],
    ["hero", "normal", "{soldier1!}. 아까 주인 손은 왜 그렇게 쳐다봤어?"],
    [N, "normal", "{soldier1~}의 손이 옆구리로 간다. 법정에서 칼에 찔렸던 자리다."],
    ["hero", "normal", "(대답은 안 하네. …안 되겠다. 다 같이 모여서 맞춰 보자.)"]
  ]);

  /* ---------- 5. 토론 1 ---------- */
  scene("c2-p2-meet", "livingMorning", "c2-p2-debate", [
    [N, "normal", "다섯 명이 탁자에 둘러앉는다. {phone~}가 뜬 휴대폰은 컵에 기대 세운다.", { autosave: true, bgm: "courtOpen" }],
    ["phone", "sweating", "본관 화면에 지금 천장만 보임다! 각도 좀 부탁드림다!"],
    ["hero", "determined", "라면을 먹기 전 얘기를 다시 해 보자. 장부랑 안 맞는 말이 있어."]
  ]);
  story.push({
    id: "c2-p2-debate", type: "debate", background: "livingMorning", bgm: "cornered",
    title: "전원 토론 — 이불은 언제 빌렸나",
    statements: [
      { character: "camera", emotion: "guilt", text: "누가 나갔는지는… 내가 말할 일이 아니야…", weakPoint: "내가 말할 일이 아니야",
        contradictFailText: "{camera~}는 숨길 뿐이지 거짓말은 안 했어. 틀린 말을 하는 사람을 찾자." },
      { character: "soldier2", emotion: "nervous", text: "이불은 초저녁에 빌린 검다! {soldier1~}는 열 시 뒤로 안 나갔슴다!", weakPoint: "이불은 초저녁에 빌린 검다",
        contradictEvidenceId: "c2Ledger", contradictSuccessNextStep: "c2-p2-deb",
        contradictFailText: "수상한 말은 맞아! 그런데 물건을 빌린 순서가 남는 증거는 따로 있어." },
      { character: "planner", emotion: "normal", text: "나는 11시 넘어서까지 {hero~}랑 게임했어. 사진 봤지?", weakPoint: "{hero~}랑 게임했어",
        contradictFailText: "그 게임은 내가 직접 했어. 11시 5분 사진도 있고. 다른 발언을 보자." },
      { character: "soldier1", emotion: "dismissive", text: "묵비권을 행사 중이다. …이불은 따뜻했다.", weakPoint: "묵비권을 행사 중이다",
        contradictFailText: "말을 안 하는 건 모순이 아니야. 대신 우겨 주는 사람이 있는데…." },
      { character: "phone", emotion: "report", text: "외부인은 없다고 봄다. 고갯길은 밤새 막혀 있었슴다!", weakPoint: "외부인은 없다고 봄다",
        contradictFailText: "길이 막혔던 건 우리도 방송으로 들었어. 이불 얘기를 하는 사람을 노리자." }
    ]
  });
  scene("c2-p2-deb", "livingMorning", "c2-p2-lock", [
    ["hero", "objection", "초저녁일 리가 없어! 장부에 적힌 순서를 봐!", { bgm: "objection" }],
    ["hero", "determined", "이불 대여는 22시 30분 점검 줄 '아래'에 있어. 점검 때는 이불 6, 이상 무."],
    ["hero", "determined", "초저녁에 빌려 갔으면 점검 때 여섯 채가 다 있을 수가 없지."],
    ["soldier2", "breakdown", "으아아… 죄송함다! 나갔슴다! 열 시에 딱 10분 나갔다 왔슴다!"],
    ["soldier1", "surprised", "그만하십시오! …제가 말하겠습니다."],
    ["camera", "guilt", "…나도 봤어. 말 못 해서 미안해, {hero!}…."],
    ["soldier1", "normal", "뻐꾸기가 열 번 울 때 방을 나왔다. 이불을 빌리러 관리동에 갔지.", { bgm: "truth" }],
    ["soldier1", "normal", "주인의 왼쪽 손등에 초승달 흉터가 있더군. 법정에서 나를 찌른 손이다."],
    ["camera", "fear", "그 코트 입은 남자…? 그 사람이 여기 주인이라고…?"],
    ["soldier1", "normal", "따졌더니 이불값이나 내라더군. 10분쯤 다투다 나왔다. 그때 그자는 살아 있었다."],
    ["soldier1", "dismissive", "숨긴 이유? 내가 다툰 남자가 그날 밤 죽었다. 검사라면 누구부터 의심하지?"],
    ["soldier2", "normal", "거짓말은 제가 했슴다. 후임 하나 못 지키면 선임이 아니지 말입니다."],
    ["hero", "normal", "(잠깐. 열 시에 빌렸는데 왜 22시 30분 점검 줄보다 아래에 있지?)"],
    ["soldier1", "normal", "점검 줄은 내가 갔을 때 이미 적혀 있었다. 주인은 그 밑에 적었고."],
    ["planner", "normal", "귀찮으니까 점검을 미리 해치우고 시각만 적어 둔 거 아니냐?"],
    ["hero", "normal", "(호텔까지 세는 사람이? …좀 이상한데, 지금은 설명이 안 돼.)"]
  ]);

  /* ---------- 6. 밀실 ---------- */
  scene("c2-p2-lock", "livingMorning", "c2-p2-trace", [
    ["soldier1", "normal", "어쨌든 문제는 남는다. 범인은 어떻게 안쪽 빗장을 걸고 나갔지?", { autosave: true, bgm: "decision" }],
    ["phone", "report", "세워 둔 빗장은 문을 세게 닫아도 안 떨어졌슴다. 밖에선 손도 못 댐다."],
    ["hero", "normal", "(문 안쪽에 있을 이유가 없는 흔적이 두 개 있었어. 그걸 이어 보자.)"]
  ]);
  story.push({
    id: "c2-p2-trace", type: "logic", character: "hero", background: "annex", emotion: "determined",
    title: "빗장 곁의 흔적", text: "(빗장 바로 곁에 무언가가 있었다. 그걸 보여 주는 두 흔적은?)",
    pieces: [
      { id: "ledger", text: "장부 맨 아래의 이불 대여" },
      { id: "stain", text: "안내문 위에서부터 흐른 물 자국" },
      { id: "stove", text: "차갑게 식어 있는 난로" },
      { id: "needle", text: "걸림턱에 붙은 솔잎" }
    ],
    correctPair: ["stain", "needle"], successNextStep: "c2-p2-tra",
    failText: "문에 남은 흔적끼리 이어 보자. 하나는 젖었다 말랐고, 하나는 마당에서 왔어."
  });
  scene("c2-p2-tra", "annex", "c2-p2-pin", [
    ["hero", "objection", "물은 걸림턱에서 흘러내렸고, 바로 그 자리에 마당의 솔잎이 남았어!"],
    ["hero", "determined", "마당에서 가져온 젖은 무언가가 걸림턱에 끼워져 있었던 거야."]
  ]);
  const regions = [
    { id: "hinge", label: "경첩", x: 9, y: 9, w: 15, h: 14, failText: "경첩은 걸림턱에서 멀어. 물 자국과 솔잎이 있던 자리 옆을 보자." },
    { id: "bar", label: "세운 빗장", x: 27, y: 9, w: 15, h: 21, failText: "" },
    { id: "pivot", label: "빗장 축", x: 27, y: 31, w: 15, h: 11, failText: "축은 원래 문에 박혀 있어서 붙들 필요가 없어. 축에 달려 움직이는 걸 보자." },
    { id: "bracket", label: "받침쇠", x: 44, y: 29, w: 15, h: 14, failText: "받침쇠는 문틀에 붙어 움직이지 않아. 거기로 떨어지는 게 뭐였지?" },
    { id: "gap", label: "문 아래 틈", x: 18, y: 46, w: 34, h: 9, failText: "물은 위에서 흘러내렸어. 끼워 둔 자리는 문 아래가 아니야." },
    { id: "thermostat", label: "온도 조절기", x: 62, y: 11, w: 16, h: 15, failText: "조절기는 벽에 있어. 지금은 문 위의 걸림턱이 붙들던 걸 찾자." }
  ];
  story.push({
    id: "c2-p2-pin", type: "pinpoint", character: "hero", background: "annex", emotion: "determined",
    title: "붙들려 있던 것", text: "(걸림턱에 끼운 물건이 떨어지지 않게 붙들고 있던 것은?)",
    diagram: "c2Latch", regions, correctRegionId: "bar", successNextStep: "c2-p2-pinned",
    /* 엔진은 영역별 오답 문구를 regionFail 에서 읽는다. */
    regionFail: Object.fromEntries(regions.filter((r) => r.failText).map((r) => [r.id, r.failText])),
    failText: "걸림턱 가까이에 있고, 놓으면 제 무게로 떨어지는 것을 찾자."
  });
  scene("c2-p2-pinned", "annex", "c2-p2-what", [
    ["hero", "objection", "세워 둔 빗장이야! 사이에 뭘 끼우면 빗장이 끝까지 젖혀지지 않아."],
    ["hero", "normal", "끼운 게 버티는 동안은 서 있고, 그게 없어지면… 뚝. 제 무게로 떨어져."],
    ["phone", "surprised", "그럼 나가서 문만 닫으면, 나중에 저절로 잠기는 검다!"],
    ["camera", "fear", "그런데 우리가 들어갔을 때… 걸림턱엔 솔잎 말고 아무것도 없었어….", { autosave: true, bgm: "decision" }]
  ]);
  story.push({
    id: "c2-p2-what", type: "choice", character: "hero", background: "annex", emotion: "determined",
    text: "(물 자국과 솔잎만 남기고 사라졌다. 걸림턱에 끼워 둔 것의 정체는?)",
    choices: [
      { label: "장작 조각", wrong: true, failText: "장작이라면 방 안에 그대로 남았을 거야. 저절로 없어지는 거여야 해." },
      { label: "솔방울", wrong: true, failText: "솔잎에 너무 끌려갔다. 솔방울은 사라지지도, 물 자국을 남기지도 않아." },
      { label: "꽉 뭉친 눈", nextStep: "c2-p2-snow", effect: "objection" },
      { label: "젖은 수건", wrong: true, failText: "수건은 물을 흘려도 그 자리에 남아. 물만 남기고 사라져야 해." }
    ]
  });
  scene("c2-p2-snow", "annex", "c2-p2-heat", [
    ["hero", "objection", "눈이야! 어제 눈싸움 때 맞아 봐서 알아. 꽉 뭉친 눈은 돌덩이라고!"],
    ["soldier2", "normal", "맞아 본 사람만 아는 진실임다."],
    ["hero", "determined", "눈에 섞인 솔잎은 걸림턱에 남고, 녹은 물은 안내문을 타고 흘렀어."],
    ["soldier1", "point", "눈이 언제 녹을 줄 알고? 아침까지 버티면 문은 열린 채다."]
  ]);
  story.push({
    id: "c2-p2-heat", type: "evidencePrompt", character: "hero", background: "annex", emotion: "determined",
    text: "(범인은 눈이 빨리 녹게 손을 써 뒀어. 그걸 보여 주는 증거는?)",
    correctEvidenceId: "c2BoilerLog", successNextStep: "c2-p2-hot", successEffect: "objection",
    failText: "문을 부쉈을 때 찜질방 같았지. 방이 왜 그렇게 뜨거웠는지 떠올려 보자."
  });
  scene("c2-p2-hot", "livingMorning", "c2-p2-flip", [
    ["hero", "objection", "23시 7분, 35도! 눈을 녹여서 빗장을 떨어뜨리려고 보일러를 올린 거야!", { bgm: "truth" }],
    ["phone", "report", "살인범이 난방비까지 떠넘긴 검다! …어쨌든 앞뒤가 다 맞슴다!"],
    ["soldier1", "normal", "제법이군. 특별한 도구도 필요 없다. 누구든 할 수 있었다는 뜻이다. …나도."]
  ]);

  /* ---------- 7. 뒤집힌 동기 ---------- */
  scene("c2-p2-flip", "livingMorning", "c2-p2-who", [
    ["phone", "sweating", "…저기, 신원 조회 결과가 왔슴다. 좋은 소식은 아님다.", { autosave: true, bgm: "intro" }],
    ["phone", "report", "피해자는 수배범임다. 법정에서 {soldier1} 검사님을 찌른 남자임다. 흉터까지 일치함다."],
    ["planner", "serious", "…그럼 이유가 있는 사람이 생긴 거네."],
    ["camera", "denial", "{planner!}… 그런 말 하지 마…."],
    ["planner", "normal", "나도 싫어. 그래도 누군가는 정리해야 하잖아. 천천히 짚어 보자."],
    ["planner", "serious", "죽은 시각은 23시 4분. 그때 나는 {hero~}랑 이 탁자에서 게임하고 있었어.", { bgm: "cornered" }],
    ["planner", "serious", "{camera~}는 23시 5분에 여기서 사진을 찍었지. 23시 7분에 조절기를 누를 순 없어."],
    ["planner", "serious", "라면은 10시 45분에 끝났어. 그 뒤로 두 사람은 서로의 말밖에 없고."],
    ["planner", "normal", "그리고 {soldier2~}는 이미 한 번 거짓말을 했어. …미안하다, 얘들아.", { autosave: true, bgm: "cornered" }]
  ]);
  story.push({
    id: "c2-p2-who", type: "choice", character: "hero", background: "livingMorning", emotion: "normal",
    text: "(23시 4분에 어디 있었는지 증명할 수 없는 사람은…?)",
    choices: [
      { label: "{planner.full}", nextStep: "c2-p2-who-pl" },
      { label: "{camera.full}", nextStep: "c2-p2-who-cam" },
      { label: "{hero.full}", nextStep: "c2-p2-who-hero" },
      { label: "{soldier1.full|과} {soldier2.full}", nextStep: "c2-p2-end" }
    ]
  });
  scene("c2-p2-who-pl", "livingMorning", "c2-p2-who", [
    ["hero", "normal", "(아니야. 그 시각 {planner~} 맞은편에는 내가 앉아 있었어. 사진도 있고.)"]
  ]);
  scene("c2-p2-who-cam", "livingMorning", "c2-p2-who", [
    ["hero", "normal", "(아니야. 23시 5분에 거실에서 셔터를 눌렀어. 2분 뒤 관리동은 무리야.)"]
  ]);
  scene("c2-p2-who-hero", "livingMorning", "c2-p2-who", [
    ["hero", "surprised", "(나? 나는 {planner~}랑 게임 중이었지. …긴장해서 자수할 뻔했다.)"]
  ]);
  scene("c2-p2-end", "livingMorning", "c2-p3-001", [
    ["hero", "surprised", "(…{soldier1~}랑 {soldier2~}. 둘밖에 남지 않아.)"],
    ["soldier2", "breakdown", "저희는 방에 있었슴다! 진짜임다! 이번엔 진짜임다!"],
    [N, "normal", "아무도 대답하지 않는다. 한 번의 거짓말이 다음 말을 전부 삼켜 버린다."],
    ["soldier1", "normal", "동기, 기회, 거짓말. …내가 검사였다면 지금 당장 기소한다.", { bgm: null }],
    ["hero", "normal", "(내 증언이 한 친구를 지키고, 다른 두 친구를 몰아넣고 있어….)"],
    [N, "normal", "{soldier1~}가 구겨진 검사복 깃을 세운다. 그리고 {hero~} 앞에 마주 앉는다."],
    ["soldier1", "point", "…그렇다면 나를 변호해라, {hero!}.", { bgm: "courtOpen", sound: "realization" }]
  ]);
})();
