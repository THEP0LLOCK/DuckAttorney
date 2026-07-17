window.SCENARIO_AUDIO = window.SCENARIO_AUDIO || {};

window.SCENARIO_BACKGROUNDS = Object.assign({}, window.SCENARIO_BACKGROUNDS, {
  elevator: { name: "법원 엘리베이터", img: "Source/Env/엘리베이터.png" },
  meetingRoom: { name: "법정 면회실", img: "Source/Env/면회실.png" }
});

/* ---- BGM 설정: 여기서 트랙과 배경별 매핑을 직접 조정하세요 ----
   SCENARIO_BGM_TRACKS: 트랙 키 -> {src, volume}
   SCENARIO_BACKGROUND_BGM: 배경(background) 키 -> 트랙 키. 노드에 "bgm" 필드를 직접 넣으면 그 노드에서는 이 매핑 대신 그 값을 사용합니다(null이면 무음). */
window.SCENARIO_BGM_TRACKS = {
  title: { src: "Source/Sound/Bgm/타이틀화면.mp3", volume: 0.46, fadeIn: 700, fadeOut: 400 },
  intro: { src: "Source/Sound/Bgm/인트로.mp3", volume: 0.44, fadeIn: 300, fadeOut: 260 },
  prelude: { src: "Source/Sound/Bgm/시작의서곡.mp3", volume: 0.4, fadeIn: 550, fadeOut: 320 },
  trial: { src: "Source/Sound/Bgm/사실은이랬던거지.mp3", volume: 0.41, fadeIn: 480, fadeOut: 300 },
  courtOpen: { src: "Source/Sound/Bgm/개정.mp3", volume: 0.4, fadeIn: 450, fadeOut: 260 },
  crossExam: { src: "Source/Sound/Bgm/신문.mp3", volume: 0.42, fadeIn: 350, fadeOut: 220 },
  decision: { src: "Source/Sound/Bgm/선택의순간.mp3", volume: 0.44, fadeIn: 420, fadeOut: 240 },
  objection: { src: "Source/Sound/Bgm/이의있소.mp3", volume: 0.46, fadeIn: 170, fadeOut: 180 },
  cornered: { src: "Source/Sound/Bgm/궁지에몰았다.mp3", volume: 0.47, fadeIn: 260, fadeOut: 220 },
  truth: { src: "Source/Sound/Bgm/사실은이랬던거지.mp3", volume: 0.41, fadeIn: 520, fadeOut: 320 },
  /* 엔딩 에필로그: 이태경 진실 테마 (loop 미지정 = 무한반복) */
  taegyeongTruth: { src: "Source/Sound/Bgm/이태경진실.mp3", volume: 0.5, fadeIn: 700, fadeOut: 500 }
};
/* 배경은 재판 중 매 줄 바뀌므로 법정 계열은 '개정', 대기실은 '시작의 서곡'을 기본값으로 둔다.
   증인심문/추리/이의 제기/궁지/진상 공개는 story의 해당 노드에서 직접 전환한다. */
window.SCENARIO_BACKGROUND_BGM = {
  lobby: "prelude",
  meetingRoom: "prelude",
  elevator: "truth",
  court: "courtOpen",
  defense: "courtOpen",
  prosecutor: "courtOpen",
  judge: "courtOpen",
  witness: "courtOpen",
  assistant: "courtOpen"
};

/* ---- 추가 증거 정의 (기본 엔진의 EVIDENCE_DB에 병합됩니다) ---- */
window.SCENARIO_EVIDENCE = {
  forensicReport: { id: "forensicReport", name: "혈흔 감식 결과서", icon: "📋", description: "계곡 바위에 묻은 혈흔의 감식 결과. 손진명의 혈액형과 일치한다." },
  confession: { id: "confession", name: "정호연의 자백 내역서", icon: "✍️", description: "정호연이 진술한 자백 기록. \"비틀비틀 거렸다\"는 표현이 남아 있다.", detail:"절대 진명이를 죽이려거나.. 혹은 해를 끼칠려는 생각은 없었어요...\n목이 조금 말라서 물을 조금 마시고, 조금 지나서 였나?\n그 이후에 갑자기 심하게 어지러워 지기 시작했어요....\n그저 너무 어지러워서,, 기댔을 뿐인데...."},
  songJingyuBag: { id: "songJingyuBag", name: "송진규의 가방", icon: "🎒", description: "사건 현장에서 회수된 송진규 명의의 가방. 안쪽에서 마개가 열린 물병이 발견되었다.", detail:"안쪽에는 별 물건은 없고, 탐정이라면 들고다닐 용품과 아메 굿즈 그리고 수상한 물병하나가 발견되었다." },
  bottleAnalysis: { id: "bottleAnalysis", name: "물병 성분 감식 결과", icon: "🧪", description: "송진규의 가방 속 물병 잔류액에서 진정·수면 계열 약물 성분이 검출되었다.", detail:"정확히 어떤 물질이고, 어떤 비율이며, 누가 탔는지는 정밀 감식이 필요해 보인다."},
  rockAnalysis: { id: "rockAnalysis", name: "현장 바위 재질 감식 결과", icon: "🪨", description: "피해자가 추락했다고 추정된 바위는 실제 암석이 아니라, 겉만 바위로 위장한 인공 구조물이었다. 재질이 무르고 충격을 강하게 흡수한다.", detail:"왜 이런 물건이 있는지는 모르겠다. 주로 영화세트장 같은 곳에서 사용할만한 물건이다.\n어째서 여기에 왔는지는 모르겠다.\n30m정도의 충격은 흠수할 수 있을거 같다."},
  medicalOpinion: { id: "medicalOpinion", name: "혈흔량 소견서", icon: "🩺", description: "현장 혈흔의 양만 보면 즉사 가능성이 높다는 검찰 측 소견서. 시신의 검안 결과는 아니다.",detail:"다만, 어디까지나 혈흔량에 관한 소견서이다." },
  detectiveOfficePhoto: { id: "detectiveOfficePhoto", name: "송진규 탐정 사무소 사진", icon: "🏚️", description: "압수수색 당시 촬영된 탐정 사무소 내부 사진." },
  investigationNote: { id: "investigationNote", name: "송진규의 조사 노트", icon: "📓", description: "\"사설탐정 송진규의 노트이다.",detail:"익명의 제보 – 송파구에 성매매 조직 유입. 조사 개시.\"라고 적혀 있다." },
  mysteryNote: { id: "mysteryNote", name: "수상한 인물의 노트", icon: "📒", description: "탐정 사무소에서 함께 발견된, 필적을 알 수 없는 노트.", detail:"정황상 익명의 누군가가 남기고 간 모양이다."},
  sitephoto: { id: "sitephoto", name: "현장 사진 (계곡 바위)", icon: "📷", description: "사건 현장의 바위를 촬영한 사진.",detail:"무언가 인위적이다. 엄청난 양의 피가 묻어 있지만 바위 표면은 이상할 정도로 말끔하다.\n마치 어떠한 충격도 받지 않은것 같다." }
};

/* 구버전 저장 파일에서 새 공통 증거가 빠진 경우, 해당 지급 장면 이후의 진행도에만 복구합니다. */
window.SCENARIO_EVIDENCE_MIGRATIONS = [
  { evidenceId: "songJingyuBag", afterNodeId: "37-evidence-register" },
  { evidenceId: "bottleAnalysis", afterNodeId: "73-analysis-result" }
];

window.SCENARIO_STORY = [
  {
    "id": "1",
    "type": "dialogue",
    "character": "narrator",
    "background": "black",
    "emotion": "normal",
    "text": "[사건 당일 : 회상]",
    "bgm": "intro",
    "grayscale": true,
    "nextStep": "1-atmosphere"
  },
  {
    "id": "1-atmosphere",
    "type": "dialogue",
    "character": "narrator",
    "background": "eventCliff",
    "emotion": "normal",
    "text": "빗소리 사이로 다급한 숨소리가 겹친다. 흔들리는 시야 끝, 절벽 가장자리의 세 사람은 서로의 표정조차 제대로 보지 못했다.",
    "bgm": "intro",
    "grayscale": true,
    "nextStep": "1-gravel"
  },
  {
    "id": "1-gravel",
    "type": "dialogue",
    "character": "narrator",
    "background": "eventCliff",
    "emotion": "normal",
    "text": "그 순간, 발밑에서 자갈이 무너지는 소리가 났다.",
    "sound": "realization",
    "bgm": "intro",
    "grayscale": true,
    "nextStep": "2"
  },
  {
    "id": "2",
    "type": "dialogue",
    "character": "narrator",
    "background": "eventCliff",
    "emotion": "normal",
    "text": "<정호연이 손진명을 밀친다.>",
    "sound": "hit",
    "bgm": "intro",
    "grayscale": true,
    "nextStep": "3"
  },
  {
    "id": "3",
    "type": "dialogue",
    "character": "victim",
    "background": "black",
    "emotion": "fear",
    "text": "으아아아악",
    "sound": "shock",
    "bgm": "intro",
    "grayscale": true,
    "nextStep": "4"
  },
  {
    "id": "4",
    "type": "dialogue",
    "character": "defendant",
    "background": "black",
    "emotion": "fear",
    "text": "이게 무슨 일이지… 일이 이렇게….",
    "bgm": "intro",
    "grayscale": true,
    "nextStep": "5"
  },
  {
    "id": "5",
    "type": "dialogue",
    "character": "narrator",
    "background": "black",
    "emotion": "normal",
    "text": "<경찰차 소리가 들린다.>",
    "sound": "siren",
    "bgm": "intro",
    "grayscale": true,
    "nextStep": "6"
  },
  {
    "id": "6",
    "type": "dialogue",
    "character": "narrator",
    "background": "lobby",
    "emotion": "normal",
    "text": "[법정 시작전]\n[2026년 7월 2일 오전 9시45분 - 덕몽어스 제1 재판소 대기실]",
    "bgm": "prelude",
    "nextStep": "7"
  },
  {
    "id": "7",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "normal",
    "text": "(오늘은 나의 첫번째 재판이다, 긴장되는구만. ㅇㅅㅇ)",
    "nextStep": "8"
  },
  {
    "id": "8",
    "type": "dialogue",
    "character": "assistant",
    "background": "lobby",
    "emotion": "playful",
    "text": "동우야!! 왜이렇게 떨고있어??",
    "nextStep": "9"
  },
  {
    "id": "9",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "normal",
    "text": "아니;; 태경아 그야 오늘은 내 첫번째 재판이니깐 그러지;;;",
    "nextStep": "10"
  },
  {
    "id": "10",
    "type": "dialogue",
    "character": "assistant",
    "background": "lobby",
    "emotion": "playful",
    "text": "아니; 이해가 안되네? 이기면 되는거 아님?",
    "nextStep": "11"
  },
  {
    "id": "11",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "normal",
    "text": "(이 친구는 내 고등학교 동창 태경이이다.)",
    "nextStep": "12"
  },
  {
    "id": "12",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "normal",
    "text": "(착한 친구이지만… 조금 띨빵하다.)",
    "nextStep": "13"
  },
  {
    "id": "13",
    "type": "dialogue",
    "character": "assistant",
    "background": "lobby",
    "emotion": "shocked",
    "text": "뭐여 진명이랑 호연이 이름이 왜 여기에???",
    "nextStep": "14"
  },
  {
    "id": "14",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "surprised",
    "text": "<놀란다>, 그…게 무슨소리야…?",
    "sound": "shock",
    "effect": "shake",
    "nextStep": "15"
  },
  {
    "id": "15",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "surprised",
    "text": "고등학교때 그 친구들???",
    "nextStep": "16"
  },
  {
    "id": "16",
    "type": "dialogue",
    "character": "assistant",
    "background": "lobby",
    "emotion": "playful",
    "text": "너 변호사 맞냐??? 의뢰를 받았으면 얼굴을 봤을꺼 아니야;;",
    "nextStep": "17"
  },
  {
    "id": "17",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "normal",
    "text": "어느날 내 변호사 사무소에 익명의 편지가 와있더라고… 그래서 얼굴도 못봤어",
    "nextStep": "18"
  },
  {
    "id": "18",
    "type": "dialogue",
    "character": "assistant",
    "background": "lobby",
    "emotion": "shocked",
    "text": "아니? 그걸 맡았다고? 저 재정신이야?",
    "nextStep": "19"
  },
  {
    "id": "19",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "normal",
    "text": "그래도 첫 사건이니깐 (에헷표정)",
    "sound": "idea",
    "nextStep": "19-prep-choice"
  },
  {
    "id": "19-prep-choice",
    "type": "choice",
    "character": "defense",
    "background": "lobby",
    "emotion": "normal",
    "text": "재판정에 들어가기 전, 마지막으로 무엇을 확인할까?",
    "choices": [
      {
        "label": "익명의 편지를 다시 읽는다",
        "nextStep": "19-prep-letter"
      },
      {
        "label": "태경의 생각을 묻는다",
        "nextStep": "19-prep-assistant"
      },
      {
        "label": "마음을 다잡고 입정한다",
        "nextStep": "20"
      }
    ]
  },
  {
    "id": "19-prep-letter",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "normal",
    "text": "(편지에는 사건 번호와 함께 단 한 줄만 적혀 있었다. '반드시 정호연의 무죄를 증명해 주세요.' 대체 누가 보낸 거지?)",
    "nextStep": "19-prep-choice"
  },
  {
    "id": "19-prep-assistant",
    "type": "dialogue",
    "character": "assistant",
    "background": "lobby",
    "emotion": "serious",
    "text": "난 호연이가 일부러 그랬다고는 생각 안 해. 하지만 법정에선 느낌이 아니라 증거로 말해야겠지.",
    "nextStep": "19-prep-resolve"
  },
  {
    "id": "19-prep-resolve",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "determined",
    "text": "(그래. 첫 재판이어도 내가 해야 할 일은 같다. 기록을 듣고, 모순을 찾는 것.)",
    "nextStep": "19-prep-choice"
  },
  {
    "id": "20",
    "type": "dialogue",
    "character": "defense",
    "background": "lobby",
    "emotion": "normal",
    "text": "검사가 누군지는 모르겠지만, 이 재판 이겨주겠어.",
    "sound": "doorOpen",
    "nextStep": "21"
  },
  {
    "id": "21",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "[2026년 7월 2일 오전 10시 - 덕몽어스 제1 재판소]",
    "bgm": "courtOpen",
    "nextStep": "22"
  },
  {
    "id": "22",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "관객들 : <웅성웅성>",
    "sound": "testimonyScroll",
    "nextStep": "23"
  },
  {
    "id": "23",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "조용 조용, 자 지금부터 정호연에 손진명 살인건에 대한 법정을 개시합니다.",
    "sound": "impact",
    "nextStep": "24"
  },
  {
    "id": "24",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "검사측 준비 완료되었습니다.",
    "nextStep": "25"
  },
  {
    "id": "25",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "….",
    "nextStep": "26"
  },
  {
    "id": "26",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "변호인… 준비 완료 되셨습니까?",
    "nextStep": "27"
  },
  {
    "id": "27",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "surprised",
    "text": "앗…! 준비 완료 되었습니다.!!!",
    "sound": "realization",
    "effect": "shake",
    "nextStep": "28"
  },
  {
    "id": "28",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(이런것도 말해줘야 아는구나…)",
    "nextStep": "29"
  },
  {
    "id": "29",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "검사... 어딘가 익숙한데?",
    "nextStep": "30"
  },
  {
    "id": "30",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "고등학교때, 그 친구인가?",
    "nextStep": "31"
  },
  {
    "id": "31",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "크흠… 일단 재판 시작하겠습니다..",
    "nextStep": "32"
  },
  {
    "id": "32",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "먼저 사건에 관해서 설명해 주싶시오 명츠루기 검사.",
    "nextStep": "33"
  },
  {
    "id": "33",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "알겠다. 재판관.",
    "nextStep": "34"
  },
  {
    "id": "34",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "사건의 개요를 설명해보지.",
    "nextStep": "34-date"
  },
  {
    "id": "34-date",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "2026년 6월 22일, 인적 드문 계곡에서 피해자 '손진명'이 사망한 채 발견…",
    "nextStep": "34-correction"
  },
  {
    "id": "34-correction",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "아니, 정확히는 실종되었다. 현장에는 피해자의 대량의 혈흔과 피 묻은 바위가 남겨져 있다고 한다.",
    "nextStep": "34-accusation"
  },
  {
    "id": "34-accusation",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "우선 사건 현장 사진을 제출한다. 계곡 바위에는 다량의 혈흔이 남았고, 그날 이후 피해자는 행방이 확인되지 않았다더군...",
    "evidenceGain": "sitephoto",
    "nextStep": "34-prosecution-claim"
  },
  {
    "id": "34-prosecution-claim",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "검찰은 피고인 정호연이 피해자를 절벽 아래로 밀었다고 주장한다. 그 근거는 피고인의 자백과 현장 담당자의 증언으로 입증하겠다!",
    "nextStep": "35"
  },
  {
    "id": "35",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "surprised",
    "text": "(맙소사… 호연이가 진짜 진명이를 죽였다고? 아니야, 분명 뭔가 착오가 있을 거야!)",
    "sound": "shock",
    "effect": "shake",
    "nextStep": "36"
  },
  {
    "id": "36",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "흠… 시체가 발견되지 않았는데 살인죄를 적용하는 겝니까?",
    "nextStep": "37"
  },
  {
    "id": "37",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "그렇다. 현장에 남겨진 혈흔의 양은 즉사 수준!",
    "nextStep": "37-confession"
  },
  {
    "id": "37-confession",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "피고인 역시 자신이 피해자를 밀쳤다는 사실을 순순히 자백했다. 아마 시체는 아마 산짐승 같은게 물어갔겠지.",
    "nextStep": "37-summon"
  },
  {
    "id": "37-summon",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "그럼, 현장을 조사한 담당 형사를 증인석에 세우겠다.",
    "nextStep": "37-police-intro"
  },
  {
    "id": "37-police-intro",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "안녕하심까. 경찰 김재연 임다.",
    "sound": "doorOpen",
    "nextStep": "37-prosecutor-prompt"
  },
  {
    "id": "37-prosecutor-prompt",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "사건에 관해 증언을 시작하도록.",
    "nextStep": "37-police-ready"
  },
  {
    "id": "37-police-ready",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "report",
    "text": "알겠슴다.",
    "nextStep": "37-evidence-register"
  },
  {
    "id": "37-evidence-register",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "report",
    "text": "증언 전에 현장 압수품도 제출하겠슴다. 송진규 명의의 가방이고, 안쪽에서 여러 물건이 발견됐슴다.",
    "evidenceGain": "songJingyuBag",
    "nextStep": "38"
  },
  {
    "id": "38",
    "bgm": "crossExam",
    "type": "crossExamination",
    "character": "police",
    "background": "witness",
    "title": "증인심문 - 재연 경위",
    "intro": "재연 경위의 증언을 잘 듣고, 모순되는 부분을 추궁하거나 증거를 제시하십시오.",
    "statements": [
      {
        "id": "a1",
        "text": "본관은 현장을 최초로 조사한 재연 경위임다. 사건 당일, 계곡 바위에는 끔찍할 정도로 많은 피가 묻어 있었슴다.",
        "pressText": "그 혈흔에 대한 감식 결과는 나왔습니까?",
        "pressNextStep": "39"
      },
      {
        "id": "a2",
        "text": "피고인 정호연은 넋이 나간 채로 계곡을 내려다보고 있었고,",
        "pressText": "왜 정호연은 넋이 나간채로 계곡을 바라보고 있었죠???",
        "pressNextStep": "40"
      },
      {
        "id": "a3",
        "text": "고의로 밀쳤다는 자백까지 했으니 빼박캔트 범인임다!",
        "pressText": "자백을 했다고요???",
        "pressNextStep": "44",
        "contradictEvidenceId": "confession",
        "contradictSuccessNextStep": "51",
        "contradictFailText": "재연 경위가 눈을 껌뻑인다. \"그게… 뭔 상관임까?\""
      }
    ]
  },
  {
    "id": "39",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "아, 그거? 쯧, 보나 마나 손진명 씨의 피일 텐데 뭣 하러 귀찮게… 아, 여기 감식 결과서가 있긴 함다.",
    "evidenceGain": "forensicReport",
    "nextStep": "38"
  },
  {
    "id": "40",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "… 그걸 내가 어케 암까?",
    "nextStep": "41"
  },
  {
    "id": "41",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(삐질) 아하하하 그렇네요.",
    "nextStep": "42"
  },
  {
    "id": "42",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "(한심하다는 눈빛으로) 제가 다 넋이 나갈것 같군요 이런 질문은 삼가 해 주싶쇼 변호인.",
    "nextStep": "43"
  },
  {
    "id": "43",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "아;; 죄송합니다. ㅎ;;;",
    "nextStep": "38"
  },
  {
    "id": "44",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "sweating",
    "text": "이걸 깜빡하고 안드렸군요! 자백한 내역을 드리겠습니다.!",
    "evidenceGain": "confession",
    "nextStep": "45"
  },
  {
    "id": "45",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "angry",
    "text": "이런건 재판 전에 제출해 주싶시오!",
    "nextStep": "46"
  },
  {
    "id": "46",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "김재연 넌 다음달 월급 감봉이다.",
    "nextStep": "47"
  },
  {
    "id": "47",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "sweating",
    "text": "안돼요 팽이 밥줘야 한담 말임다!!!",
    "nextStep": "48"
  },
  {
    "id": "48",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "어쨋든 감봉이다.",
    "nextStep": "49"
  },
  {
    "id": "49",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "하....",
    "nextStep": "50"
  },
  {
    "id": "50",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "팽이야 미안하다 한달만 츄르참자",
    "nextStep": "50-focus"
  },
  {
    "id": "50-focus",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "angry",
    "text": "농담은 거기까지 하십시오. 아직 제출하지 않은 압수품이 있다면 지금 모두 법정 기록에 올리세요.",
    "nextStep": "50-bag-submit"
  },
  {
    "id": "50-bag-submit",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "sweating",
    "text": "모두 제출하였습니다 ㅠㅠ 죄송합니다 ㅠㅠ",
    "nextStep": "50-record-guide"
  },
  {
    "id": "50-record-guide",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "serious",
    "text": "흠... 뭔가 이상해... 얻은 증거를 잘 확인해 봐...",
    "nextStep": "50-record-note"
  },
  {
    "id": "50-record-note",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(잊고 있었다, 증거를 얻었었지. 오른쪽 위의 '법정 기록'에서 언제든 확인할 수 있다.)",
    "nextStep": "38"
  },
  {
    "id": "51",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "하하하… 이거보세요…",
    "nextStep": "52"
  },
  {
    "id": "52",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "뭘 말임까?",
    "nextStep": "53"
  },
  {
    "id": "53",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "비틀비틀 거렸다… 이건 '고의'라고 보렵기는 어렵죠 아마?",
    "nextStep": "54"
  },
  {
    "id": "54",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "surprised",
    "text": "(뜨헉!!!)",
    "sound": "shock",
    "nextStep": "55"
  },
  {
    "id": "55",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "그러면 고의가 아니라는 증거라도 있습니까?",
    "nextStep": "56"
  },
  {
    "id": "56",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "surprised",
    "text": "ㅁ..맞아요.!!! 증거 있습니까????",
    "nextStep": "56-present-bag"
  },
  {
    "id": "56-present-bag",
    "bgm": "decision",
    "type": "evidencePrompt",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "정호연이 밀친건 사실이다. 그럼 어째서 비틀 거렸지? 무엇이 정호연을 그렇게 만들었지?",
    "promptLabel": "법정 기록에서 증거 제시",
    "correctEvidenceId": "songJingyuBag",
    "successNextStep": "57",
    "failText": "법정이 조용해진다. 아무도 그게 무슨 뜻인지 모른다. 나조차도."
  },
  {
    "id": "57",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "송진규의 가방을 제시한다.",
    "nextStep": "58"
  },
  {
    "id": "58",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "가방안을 자세히 보면 물병이 있습니다.!!!!",
    "nextStep": "59"
  },
  {
    "id": "59",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "surprised",
    "text": "오!!!! wow!@!!!!",
    "nextStep": "60"
  },
  {
    "id": "60",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "음… 그 물병에 약이라도 탔다는 증거가 있나?",
    "nextStep": "61"
  },
  {
    "id": "61",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "아 후훗! 역시 아…… 예????",
    "nextStep": "62"
  },
  {
    "id": "62",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "변호인 프세카 하다가 귀가 멀어버렸나보군",
    "nextStep": "63"
  },
  {
    "id": "63",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "그 물병에 약이 타져있다는 증거라도 있냐는 말이다;;",
    "nextStep": "64"
  },
  {
    "id": "64",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "앗…. 음,… 어,,,,,",
    "nextStep": "65"
  },
  {
    "id": "65",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(잘 선택하자….)",
    "nextStep": "66"
  },
  {
    "id": "66",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "당연히 있죠!!!",
    "nextStep": "67"
  },
  {
    "id": "67",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "호오? 그게 뭐지?",
    "nextStep": "67-witness-choice"
  },
  {
    "id": "67-witness-choice",
    "bgm": "decision",
    "type": "choice",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "물병의 약을 어떻게 증명해야 할까?",
    "choices": [
      {
        "label": "정호연을 증인으로 세운다.",
        "nextStep": "68"
      },
      {
        "label": "송진규를 증인으로 부른다.",
        "nextStep": "67-witness-song"
      },
      {
        "label": "증인은 없다. 증거를 제시한다.",
        "nextStep": "67-witness-none"
      }
    ]
  },
  {
    "id": "67-witness-song",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "사설탐정 송진규를 증인으로 신청합니다! 물을 직접 건넨 사람에게 물어보면 됩니다.",
    "nextStep": "67-witness-song-police"
  },
  {
    "id": "67-witness-song-police",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "sweating",
    "text": "그, 그게 말임다… 송진규 씨는 오늘 법정에 출석하지 않았슴다. 지금 즉시 증언대에 세울 수는 없슴다.",
    "nextStep": "67-witness-song-judge"
  },
  {
    "id": "67-witness-song-judge",
    "bgm": "decision",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "출석하지 않은 사람을 부를 수는 없습니다.",
    "nextStep": "67-witness-choice"
  },
  {
    "id": "67-witness-none",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "…증인 신청은 철회하겠습니다. 자백서와 가방만으로 물병 감식을 요청하겠습니다.",
    "nextStep": "67-witness-none-prosecutor"
  },
  {
    "id": "67-witness-none-prosecutor",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "그 물을 누가 마셨는지조차 진술되지 않았다. 물병이 있다는 사실만으로는 감식을 명할 근거가 부족해.",
    "nextStep": "67-witness-none-judge"
  },
  {
    "id": "67-witness-none-judge",
    "bgm": "decision",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "검사의 지적이 타당합니다.",
    "nextStep": "67-witness-none-volunteer"
  },
  {
    "id": "67-witness-none-volunteer",
    "type": "dialogue",
    "character": "defendant",
    "background": "court",
    "emotion": "fear",
    "text": "동우야.....",
    "nextStep": "67-witness-none-defense"
  },
  {
    "id": "67-witness-none-defense",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "그렇다면 남은 방법은....",
    "nextStep": "67-witness-choice"
  },
  {
    "id": "68",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "바로…! 피고인 정호연 본인입니다!!!",
    "nextStep": "69"
  },
  {
    "id": "69",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "……그건 증인이 아니라 그냥 피고인 신문이잖아!!",
    "nextStep": "70"
  },
  {
    "id": "70",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "크흠… 뭐, 좋습니다. 피고인, 사건 당일의 일을 직접 증언해 주싶시오.",
    "nextStep": "71"
  },
  {
    "id": "71",
    "bgm": "crossExam",
    "type": "crossExamination",
    "character": "defendant",
    "background": "witness",
    "emotion": "fear",
    "title": "피고인 심문 - 정호연",
    "intro": "정호연의 증언을 듣고, 궁금한 대목은 '추궁'으로 캐묻고 — 뒷받침할 물증이 있는 대목엔 '증거 제시'로 파고들자.",
    "statements": [
      {
        "id": "b1",
        "text": "그날 저는 진명이, 진규와 셋이서 계곡에 갔습니다.",
        "pressText": "셋이서 그 계곡에 간 이유가 있었습니까?",
        "pressNextStep": "71-b1-press"
      },
      {
        "id": "b2",
        "text": "도착해서 진규 배낭의 물을 마셨는데… 그때부터 세상이 빙글빙글 돌기 시작했어요.",
        "pressText": "그 물을 누가 준비했는지는 기억납니까?",
        "pressNextStep": "71-b2-press",
        "contradictEvidenceId": "songJingyuBag",
        "contradictSuccessNextStep": "71-analysis-request",
        "contradictFailText": "명츠루기가 코웃음을 친다. \"그게 이 진술의 어디와 부딪힌다는 거지?\""
      },
      {
        "id": "b3",
        "text": "어지러워서 옆에 있던 진명이에게 기대려고 손을 뻗었는데… 진명이가 그대로 절벽 아래로…",
        "pressText": "밀어야겠다는 생각이 조금이라도 있었습니까?",
        "pressNextStep": "71-b3-press"
      }
    ]
  },
  {
    "id": "71-b1-press",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defendant",
    "background": "witness",
    "emotion": "fear",
    "text": "진규가… 좋은 곳을 안다며 데려갔어요. 그땐 아무 의심도 안 했는데, 지금 생각하면 왜 하필 그날 셋이서였을까….",
    "nextStep": "71"
  },
  {
    "id": "71-b2-press",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defendant",
    "background": "witness",
    "emotion": "guilt",
    "text": "진규가 배낭에서 꺼내 직접 건넸어요. 그런데 누가 그 물을 준비했는지는… 저도 모르겠어요.",
    "nextStep": "71"
  },
  {
    "id": "71-b3-press",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defendant",
    "background": "witness",
    "emotion": "denial",
    "text": "밀 생각은 정말 없었어요. 기대려고 손을 뻗은 게 다예요… 그 뒤는 전부 하얘요.",
    "nextStep": "71"
  },
  {
    "id": "71-analysis-request",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "재판장님! 정호연이 마셨다는 그 물 — 바로 이 가방 속 물병입니다. 지금 즉시 성분 감식을 요청합니다!",
    "nextStep": "72"
  },
  {
    "id": "72",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "흐음… 인정합니다. 재연 형사, 송진규의 가방에서 발견된 물병을 지금 당장 긴급 감식에 보내 주싶시오.",
    "nextStep": "73"
  },
  {
    "id": "73",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "넵ㅂㅂ!! 지금 당장 출발하겠습니다!!!",
    "nextStep": "73-analysis-wait"
  },
  {
    "id": "73-analysis-wait",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "[긴급 감식을 위한 짧은 휴정 후]",
    "bgm": null,
    "nextStep": "73-analysis-result"
  },
  {
    "id": "73-analysis-result",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "report",
    "text": "감식 결과가 나왔슴다! 물병에 남은 물에서 진정·수면 계열 약물 성분이 검출됐슴다.",
    "bgm": "truth",
    "sound": "evidenceGained",
    "evidenceGain": "bottleAnalysis",
    "nextStep": "73-analysis-link"
  },
  {
    "id": "73-analysis-link",
    "bgm": "decision",
    "type": "logic",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "title": "논리 연결 - 이 물병이 증명하는 것",
    "text": "(약이 나왔다. 하지만 '약이 있었다'만으로는 아무것도 아니다. 이걸 호연이의 무죄로 잇는 두 조각은…)",
    "pieces": [
      { "id": "l1a", "text": "정호연 진술 — 물을 마신 직후부터 세상이 빙글빙글 돌기 시작했다" },
      { "id": "l1b", "text": "물병 성분 감식 — 잔류액에서 진정·수면 계열 약물 검출" },
      { "id": "l1c", "text": "혈흔 감식 결과서 — 바위의 피는 손진명의 혈액형과 일치" },
      { "id": "l1d", "text": "증거 — 물은 송진규의 가방속에 있었다." },
      { "id": "l1e", "text": "손진명의 시체는 아직 발견되지 않았다" }
    ],
    "correctPair": ["l1a", "l1b"],
    "successNextStep": "74",
    "successEffect": "objection",
    "failText": "생각하고 움직여라, 변호인.",
    "sound": "idea"
  },
  {
    "id": "74",
    "bgm": "objection",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "objection",
    "text": "검사의 질문에 답하겠습니다. 여기 증거가 있습니다! 피고인의 진술과 감식 결과가 일치합니다. 피고인은 약물이 든 물을 마신 상태였습니다!",
    "enterEffect": "objection",
    "nextStep": "75"
  },
  {
    "id": "75",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "즉, 피고인이 피해자를 밀었다 해도 그것은 고의가 아닌, 약에 취해 몸을 가누지 못한 것 뿐입니다!",
    "nextStep": "76"
  },
  {
    "id": "76",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "surprised",
    "text": "크윽…! 하지만 그렇다면, 대체 누가 약을 탔다는 거지?",
    "nextStep": "77"
  },
  {
    "id": "77",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "그야 당연히…",
    "nextStep": "79"
  },
  {
    "id": "79",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "그날 계곡에 있던 사람은 셋. 피해자 손진명, 피고인 정호연, 그리고 사설탐정 송진규. 자, 이 중 누구지? 근거와 함께 말해라.",
    "nextStep": "79-logic-who"
  },
  {
    "id": "79-logic-who",
    "bgm": "decision",
    "type": "logic",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "title": "논리 연결 - 약을 탈 수 있었던 사람",
    "text": "(셋 중 누구나 약을 탈 수 있었던 게 아니다. 그 물병에 손댈 수 있었던 건 애초에….)",
    "pieces": [
      { "id": "l2a", "text": "그 물병은 송진규의 가방 속에서 발견됐다" },
      { "id": "l2b", "text": "3명의 인원을 모은것은 송진규 이다." },
      { "id": "l2c", "text": "정호연은 송진규의 가방에서 나온 물을 받아 마셨다." },
      { "id": "l2d", "text": "그날 계곡에 있던 사람은 세 명뿐이다" },
      { "id": "l2e", "text": "정호연은 손진명을 밀쳤다는 사실 자체는 자백했다" }
    ],
    "correctPair": ["l2a", "l2c"],
    "successNextStep": "80",
    "successEffect": "objection",
    "failText": "명츠루기가 손가락을 튕긴다. \"그래서? 그 둘로 누가 지목되지?\"",
    "sound": "idea"
  },
  {
    "id": "80",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "약을 탈 수 있었던 사람은 송진규가 유력합니다!! 당장 송진규를 소환해주십시오!!!!",
    "effect": "shake",
    "sound": "impact",
    "nextStep": "81"
  },
  {
    "id": "81",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "sweating",
    "text": "그, 그게 말임다… 송진규는 사건 당일 이후로 행방불명임다…",
    "nextStep": "82"
  },
  {
    "id": "82",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "관객들 : <웅성웅성!!!!!>",
    "sound": "testimonyScroll",
    "nextStep": "83"
  },
  {
    "id": "83",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "이제 어쩔꺼지?",
    "nextStep": "84"
  },
  {
    "id": "84",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "정리하겠습니다. 피고인은 약에 취해 고의성이 의심되고, 새로운 용의자 송진규는 실종이라니…",
    "nextStep": "85"
  },
  {
    "id": "85",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "이래서는 판결을 내릴 수 없습니다! 본 재판은 경찰의 재수사를 조건으로 내일 모레까지 연기합니다! 땅! 땅! 땅!",
    "sound": "impact",
    "nextStep": "86"
  },
  {
    "id": "86",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(좋아… 일단 호연이의 '고의'는 부정했다. 하지만 진규가 범인이라고…?)",
    "nextStep": "87"
  },
  {
    "id": "87",
    "type": "dialogue",
    "character": "narrator",
    "background": "meetingRoom",
    "emotion": "normal",
    "text": "<김동우가 정호연을 면회하러 간다.>",
    "sound": "doorOpen",
    "nextStep": "88"
  },
  {
    "id": "88",
    "type": "dialogue",
    "character": "defense",
    "background": "meetingRoom",
    "emotion": "normal",
    "text": "호연아… 괜찮아?",
    "nextStep": "89"
  },
  {
    "id": "89",
    "type": "dialogue",
    "character": "defendant",
    "background": "meetingRoom",
    "emotion": "denial",
    "text": "동우야… 나 정말 일부러 민 거 아니야. 그건 믿어줘…",
    "nextStep": "90"
  },
  {
    "id": "90",
    "type": "dialogue",
    "character": "defense",
    "background": "meetingRoom",
    "emotion": "normal",
    "text": "알아. 오늘 법정에서 절반은 밝혀졌잖아. 너무 걱정하지 마.",
    "nextStep": "91"
  },
  {
    "id": "91",
    "type": "dialogue",
    "character": "defendant",
    "background": "meetingRoom",
    "emotion": "guilt",
    "text": "…근데 있잖아. 나 아직도 그날이 잊혀지지를 않아.",
    "nextStep": "92"
  },
  {
    "id": "92",
    "type": "dialogue",
    "character": "defense",
    "background": "meetingRoom",
    "emotion": "normal",
    "text": "괜찮아, 너가 일부로 민것도 아니였잖아…",
    "nextStep": "93"
  },
  {
    "id": "93",
    "type": "dialogue",
    "character": "defendant",
    "background": "meetingRoom",
    "emotion": "guilt",
    "text": "잘 모르겠어… 그래도 내가 밀기는 밀었던건 나도 기억나….",
    "nextStep": "94"
  },
  {
    "id": "94",
    "type": "dialogue",
    "character": "defendant",
    "background": "meetingRoom",
    "emotion": "guilt",
    "text": "내가 왜 그랬는지 모르겠어 ㅠㅠ",
    "nextStep": "94-followup-choice"
  },
  {
    "id": "94-followup-choice",
    "type": "choice",
    "character": "defense",
    "background": "meetingRoom",
    "emotion": "normal",
    "text": "면회를 마치기 전, 무엇을 더 확인할까?",
    "choices": [
      {
        "label": "물병을 다시 떠올리게 한다",
        "nextStep": "94-followup-water"
      },
      {
        "label": "마지막 순간을 확인한다",
        "nextStep": "94-followup-moment"
      },
      {
        "label": "오늘은 더 묻지 않는다",
        "nextStep": "95"
      }
    ]
  },
  {
    "id": "94-followup-water",
    "type": "dialogue",
    "character": "defendant",
    "background": "meetingRoom",
    "emotion": "guilt",
    "text": "진규가 배낭에서 꺼내 직접 건넨 건 확실해. 하지만 누가 그 물을 준비했는지는 나도 모르겠어.",
    "nextStep": "94-followup-close"
  },
  {
    "id": "94-followup-moment",
    "type": "dialogue",
    "character": "defendant",
    "background": "meetingRoom",
    "emotion": "fear",
    "text": "진명이에게 기대려고 손을 뻗은 것까진 기억나. 그 뒤는 전부 끊겼어. 밀어야겠다는 생각은 정말 없었어.",
    "nextStep": "94-followup-close"
  },
  {
    "id": "94-followup-close",
    "type": "dialogue",
    "character": "defense",
    "background": "meetingRoom",
    "emotion": "normal",
    "text": "알겠어. 걱정하지마 내가 해결해줄게.",
    "nextStep": "94-followup-choice"
  },
  {
    "id": "95",
    "type": "dialogue",
    "character": "defense",
    "background": "meetingRoom",
    "emotion": "normal",
    "text": "(더 이상 말해봤자 죄책감만 깊어질것 같다.)",
    "nextStep": "96"
  },
  {
    "id": "96",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "[2일차 재판]\n[2026년 7월 4일 오전 10시 - 덕몽어스 제1 재판소]",
    "bgm": "courtOpen",
    "autosave": true,
    "dayBreak": true,
    "nextStep": "97"
  },
  {
    "id": "97",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "관객들 : <웅성웅성>",
    "nextStep": "98"
  },
  {
    "id": "98",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "조용! 조용!, 자 지금부터 정호연에 손진명 살인건에 대한 법정을 개시합니다.",
    "sound": "impact",
    "nextStep": "99"
  },
  {
    "id": "99",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "검사측 준비 완료되었다.",
    "nextStep": "100"
  },
  {
    "id": "100",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "변호측 준비 완료되었습니다!",
    "nextStep": "101"
  },
  {
    "id": "101",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "모두들 추가로 배부된 증거들은 읽어 보셨죠?",
    "nextStep": "102"
  },
  {
    "id": "102",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "넵!",
    "nextStep": "103"
  },
  {
    "id": "103",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "읽어봤다.",
    "nextStep": "104"
  },
  {
    "id": "104",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "자, 이틀간 재수사 기간을 가졌습니다. 오늘은 그 결과를 듣는 것으로 재판을 재개하겠습니다.",
    "nextStep": "105"
  },
  {
    "id": "105",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "report",
    "text": "(거수경례) 옙!! 이번엔 진짜 열심히 했슴다!! PT 절대 안 갔슴다!!",
    "nextStep": "106"
  },
  {
    "id": "106",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "(한숨) …아무도 안 물어봤습니다. 보고나 하십시오.",
    "nextStep": "107"
  },
  {
    "id": "107",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "report",
    "text": "넵!! 먼저, 실종된 송진규의 탐정 사무소를 압수수색했슴다!",
    "nextStep": "108"
  },
  {
    "id": "108",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "먼저 송진규의 탐정사무소의 사진을 찍어왔습니다.",
    "nextStep": "108-mystery-note"
  },
  {
    "id": "108-mystery-note",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "report",
    "text": "그리고 책상에 있던 모든 자료들을 가져왔습니다.",
    "nextStep": "109"
  },
  {
    "id": "109",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "(탐정 사무소에서 찍은 사진을 제출한다.)",
    "evidenceGain": "detectiveOfficePhoto",
    "sound": "evidenceGained",
    "nextStep": "110"
  },
  {
    "id": "110",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "(송진규의 조사 노트를 제출한다.)",
    "evidenceGain": "investigationNote",
    "sound": "evidenceGained",
    "nextStep": "111"
  },
  {
    "id": "111",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "(수상한 인물이 남긴 노트를 제출한다.)",
    "evidenceGain": "mysteryNote",
    "sound": "evidenceGained",
    "nextStep": "111-review-choice"
  },
  {
    "id": "111-review-choice",
    "type": "choice",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "검찰의 주장이 시작되기 전, 어느 기록부터 짚어볼까?",
    "choices": [
      {
        "label": "탐정 사무소 사진",
        "nextStep": "111-review-photo"
      },
      {
        "label": "송진규의 조사 노트",
        "nextStep": "111-review-investigation"
      },
      {
        "label": "수상한 인물의 노트",
        "nextStep": "111-review-mystery"
      },
      {
        "label": "검찰측의 주장을 듣는다.",
        "nextStep": "112"
      }
    ]
  },
  {
    "id": "111-review-photo",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(압수수색 당시의 사무소 사진이다. 송진규가 계획적으로 도주했는지, 갑자기 사라졌는지는 아직 이 사진만으로 단정할 수 없다.)",
    "nextStep": "111-review-choice"
  },
  {
    "id": "111-review-investigation",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(송진규는 익명의 제보를 받고 성매매 조직을 조사하고 있었던것으로 추정된다.)",
    "nextStep": "111-review-choice"
  },
  {
    "id": "111-review-mystery",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "(작성자를 알 수 없는 노트다. 누구지?)",
    "nextStep": "111-review-choice"
  },
  {
    "id": "112",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "자 검사측 먼저 시작해 보세요!",
    "nextStep": "113"
  },
  {
    "id": "113",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "바로 시작하지.",
    "nextStep": "114"
  },
  {
    "id": "114",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "먼저 검사측은 당연히 정호연이 범인이다라는 입장이다.",
    "nextStep": "115"
  },
  {
    "id": "115",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "물병에서 약물이 검출된 사실은 인정한다. \n하지만, 본인의 의사와 무관하게 복용했는지는 아직 증명되지 않았다.",
    "nextStep": "115-conclusion"
  },
  {
    "id": "115-conclusion",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "피고인이 피해자를 밀었다고 인정한 이상, \n고의성이 전혀 없었다는 변호 측 결론까지 입증된 것은 아니다.",
    "nextStep": "116"
  },
  {
    "id": "116",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "또한 송진규의 입장에서도, 살인을 저질를 것이였다면, 굳이 정호연을 불러서 목격자를 만들 이유가 없다!",
    "nextStep": "117"
  },
  {
    "id": "117",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "하지만 그것만으로는 정호연이 범인이라고 단정할수는 없습니다!",
    "nextStep": "118"
  },
  {
    "id": "118",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "그 입장도 뒤집어 주지",
    "nextStep": "119"
  },
  {
    "id": "119",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "그에 관한 증인을 요청한다.",
    "nextStep": "120"
  },
  {
    "id": "120",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "증인 신청을 허락합니다. 증인 들어오세요",
    "sound": "doorOpen",
    "nextStep": "121"
  },
  {
    "id": "121",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "nervous",
    "text": "안녕하세요… 이석희 입니다. 현재는 군인 입니다.",
    "nextStep": "122"
  },
  {
    "id": "122",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "무엇을 언제 어디서 봤지?",
    "nextStep": "123-testimony-c1"
  },
  {
    "id": "123-testimony-c1",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "normal",
    "text": "사건 당일, 인근 초소 주변을 순찰하고 있었습니다.",
    "nextStep": "192"
  },
  {
    "id": "123",
    "bgm": "crossExam",
    "type": "crossExamination",
    "testimonyPreplayed": true,
    "character": "witness",
    "background": "witness",
    "title": "증인심문 - 이석희",
    "intro": "증언을 듣고, 수상한 부분은 '추궁'으로 캐묻고 — 증언과 정면으로 어긋나는 대목에는 '증거 제시'로 반박하자.",
    "statements": [
      {
        "id": "c1",
        "text": "사건 당일 밤, 인근 초소 주변을 순찰하고 있었습니다.",
        "pressText": "순찰 중 들은 소리를 빠짐없이 말해 주십시오.",
        "pressNextStep": "123-c1-press"
      },
      {
        "id": "c2",
        "text": "제가 순찰할 때 쯤이니깐 오후 9시죠.",
        "pressNextStep": "123-c2-press"
      },
      {
        "id": "c3",
        "text": "다리에 저 사람, 정호연 씨가 서 있는 걸 봤어요.",
        "pressNextStep": "123-c3-press"
      },
      {
        "id": "c4",
        "text": "그 후에는 소리치는 소리를 듣고 무서워서 바로 부대로 복귀했습니다.",
        "pressNextStep": "123-c4-press"
      },
      {
        "id": "c5",
        "text": "그러니 손진명 씨는 그때 저 다리 아래로 떨어진게 분명합니다.",
        "pressText": "그렇게 단정하는 근거가 '떨어지는 걸 봤다'는 겁니까?",
        "pressNextStep": "123-c5-press",
        "contradictEvidenceId": "sitephoto",
        "contradictSuccessNextStep": "137",
        "contradictFailText": "이석희가 안경을 고쳐 쓴다. \"…그래서 그게 뭐 어쨌다는 거예영?\""
      }
    ]
  },
  {
    "id": "123-c1-press",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "이런 부분을 추궁하다니, 뭘 확인하려는 거지?",
    "nextStep": "123-c1-focus"
  },
  {
    "id": "123-c1-focus",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "증인, 비명과 고함 외에 다른 소리는 없었습니까? \n특히 무언가가 아래에 부딪히는 소리는요?",
    "nextStep": "124"
  },
  {
    "id": "123-c2-press",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "이런 거에 추궁을 하다니 뭐지?",
    "nextStep": "123-c2-defense"
  },
  {
    "id": "123-c2-defense",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "오후 9시가 아니었던 거야!!!",
    "nextStep": "123-c2-witness"
  },
  {
    "id": "123-c2-witness",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "normal",
    "text": "맞는데여.",
    "nextStep": "123-c2-judge"
  },
  {
    "id": "123-c2-judge",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "이 상황에서 증인이 시간을 거짓말할 이유는 없어 보입니다만?",
    "nextStep": "123-c2-warning"
  },
  {
    "id": "123-c2-warning",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "nervous",
    "text": "맞을래여?",
    "nextStep": "123-c2-sorry"
  },
  {
    "id": "123-c2-sorry",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "죄송합니다 ㅜㅜ",
    "nextStep": "123"
  },
  {
    "id": "123-c3-press",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "그건 정호연이 아니었던 거야!!!",
    "nextStep": "123-c3-witness"
  },
  {
    "id": "123-c3-witness",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "normal",
    "text": "맞는데여. 저 눈 좋아요, 안경 써서영.",
    "nextStep": "123-c3-judge"
  },
  {
    "id": "123-c3-judge",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "이 상황에서 증인이 사람을 바꿔 말할 이유는 없어 보입니다.",
    "nextStep": "123-c3-warning"
  },
  {
    "id": "123-c3-warning",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "nervous",
    "text": "맞을래여?",
    "nextStep": "123-c3-sorry"
  },
  {
    "id": "123-c3-sorry",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "죄송합니다 ㅜㅜ",
    "nextStep": "123-c3-assistant"
  },
  {
    "id": "123-c3-assistant",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "playful",
    "text": "좋?은 접? 근? 이였?어…",
    "nextStep": "123"
  },
  {
    "id": "123-c4-press",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "surprised",
    "text": "크윽, 눈치챈 건가.",
    "nextStep": "123-c4-defense"
  },
  {
    "id": "123-c4-defense",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "부대에 바로 복귀하지 않았던 거야!",
    "nextStep": "123-c4-witness"
  },
  {
    "id": "123-c4-witness",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "nervous",
    "text": "……. 너 미필이지.",
    "nextStep": "123-c4-judge"
  },
  {
    "id": "123-c4-judge",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "흠, 입대나 하십시오.",
    "nextStep": "123-c4-witness-2"
  },
  {
    "id": "123-c4-witness-2",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "normal",
    "text": "후임으로 와라.",
    "nextStep": "123-c4-assistant"
  },
  {
    "id": "123-c4-assistant",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "playful",
    "text": "동우야… 군대… 가고 싶구나…",
    "nextStep": "123-c4-defense-2"
  },
  {
    "id": "123-c4-defense-2",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(같은 부대 걸리면 큰일 날 것 같다.)",
    "nextStep": "123"
  },
  {
    "id": "124",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "normal",
    "text": "아뇨 딱히 다른 소리는 없습니다.",
    "nextStep": "125"
  },
  {
    "id": "125",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "정말로 없나요?",
    "nextStep": "126"
  },
  {
    "id": "126",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "nervous",
    "text": "없슴다! 제 메이플 계정을 걸고 맹새함다.!!!",
    "nextStep": "127"
  },
  {
    "id": "127",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "그렇게 믿고 싶나 보군.",
    "nextStep": "128"
  },
  {
    "id": "128",
    "bgm": "crossExam",
    "type": "choice",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(증인은 무언가 아래에 부딪히는 소리를 듣지 못했다고 했다. 추락사한 시신이 있었다면 — 이건 문제가 될까, 안 될까?)",
    "choices": [
      { "label": "문제가 된다", "nextStep": "129" },
      { "label": "문제가 안 된다", "nextStep": "128-wrong", "wrong": true }
    ]
  },
  {
    "id": "128-wrong",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "문제가 없다? …그럼 변호인은 스스로 변론을 접겠다는 건가?",
    "nextStep": "128"
  },
  {
    "id": "129",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "근본적으로 떨어지는 소리를 못들은게 말이 안되거든요!",
    "effect": "shake",
    "sound": "impact",
    "nextStep": "130"
  },
  {
    "id": "130",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "surprised",
    "text": "!!!!!!",
    "nextStep": "131"
  },
  {
    "id": "131",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "… 그건 그저 못들은거 뿐이겠지, 맞지 증인?",
    "nextStep": "132"
  },
  {
    "id": "132",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "breakdown",
    "text": "아뇨!! 정말로 떨어지는 소리는 안들렸습니다.!!!",
    "nextStep": "133"
  },
  {
    "id": "133",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "그럼…!! 강에 빠졌나 보지!!!!",
    "nextStep": "134"
  },
  {
    "id": "134",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "그것도 말이 안됩니다!!! 물에 떨어지더라도 소리는 들리거든요.",
    "nextStep": "135"
  },
  {
    "id": "135",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "그래서 어쨌다는 거지??? 뭐 피해자가 날기라도 했단 말인가???",
    "nextStep": "123-return-hint"
  },
  {
    "id": "123-return-hint",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "playful",
    "text": "동우야, 입으로 이기는 재판 아니야. 말은 그만하고 뭐라도 꺼내 봐.\n\ …꺼낼 게 있긴 하나?",
    "nextStep": "123"
  },
  {
    "id": "123-c5-press",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "그래, 봤으니 서 있었겠지. 떨어지는 순간을 직접 본 건 아니지만… 목격자의 결론이다. 말로 뒤집어 보든가.",
    "nextStep": "123-c5-press-2"
  },
  {
    "id": "123-c5-press-2",
    "bgm": "crossExam",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(추궁만으론 안 돼. '이 자리에서 떨어져 죽었다'는 전제 자체를, 현장 증거로 무너뜨려야 한다…!)",
    "nextStep": "123"
  },
  {
    "id": "137",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "이게 뭐라고… 어쩌라는 거지?",
    "nextStep": "137-pinpoint"
  },
  {
    "id": "137-pinpoint",
    "bgm": "decision",
    "type": "pinpoint",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "title": "지목 - 현장 사진 (계곡 바위)",
    "diagram": "valley",
    "text": "(증인은 떨어지는 소리를 듣지 못했다. 그런데 피는 남았다. 이 현장에서 검찰의 '추락사'와 정면으로 부딪히는 지점… 어디를 짚어야 하지?)",
    "regions": [
      { "id": "bridge", "label": "다리 위", "x": 20, "y": 8.5, "w": 60, "h": 9.5 },
      { "id": "cliff", "label": "절벽면", "x": 0, "y": 18, "w": 20, "h": 30 },
      { "id": "bloodRock", "label": "혈흔이 묻은 바위", "x": 35, "y": 38, "w": 22, "h": 11 },
      { "id": "river", "label": "계곡물", "x": 27, "y": 50, "w": 45, "h": 8 },
      { "id": "gravel", "label": "강가 자갈밭", "x": 58, "y": 43.5, "w": 14, "h": 5.5 }
    ],
    "correctRegionId": "bloodRock",
    "successNextStep": "138",
    "successEffect": "objection",
    "regionFail": {
      "bridge": "명츠루기: \"다리 위에 뭐가 있다는 거지? 피고인이 서 있었다는 건 우리도 인정한 사실인데.\"",
      "cliff": "이석희: \"…그냥 돌인데영.\"",
      "river": "명츠루기: \"물을 가리키다니. 그래, 물은 흔적을 남기지 않지. 그래서 뭐?\"",
      "gravel": "판사: \"…변호인. 생각할줄 모릅니까??\""
    },
    "failText": "그곳에는 어떤 모순도 없다."
  },
  {
    "id": "138",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "objection",
    "text": "바위가 너무 깨끗합니다!!!",
    "nextStep": "139"
  },
  {
    "id": "139",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "바위는 깨끗하면 안되나요??",
    "nextStep": "140"
  },
  {
    "id": "140",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "추락후 소리가 없었고, 바위는 꺠끗하지만 피는 묻었다…",
    "nextStep": "141"
  },
  {
    "id": "141",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "이것은 바위에 추락하지 않았다는 사실로 이어집니다!!!!",
    "nextStep": "142"
  },
  {
    "id": "142",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "surprised",
    "text": "오오!!!!!",
    "nextStep": "143"
  },
  {
    "id": "143",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "하…..",
    "nextStep": "144"
  },
  {
    "id": "144",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "그렇다고 해도, 정호연이 손진명을 밀친것에는 어떠한 변화도 없다.",
    "nextStep": "144-argument-choice"
  },
  {
    "id": "144-argument-choice",
    "bgm": "decision",
    "type": "choice",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "검찰 주장의 어느 전제를 파고들까?",
    "choices": [
      {
        "label": "살인이라는 전제.",
        "nextStep": "145"
      },
      {
        "label": "송진규가 범인이 아니라는 전제",
        "nextStep": "144-argument-song"
      },
      {
        "label": "정호연이 밀었다는 전제",
        "nextStep": "144-argument-push"
      }
    ]
  },
  {
    "id": "144-argument-song",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "그렇다면 범인은 실종된 송진규입니다!",
    "nextStep": "144-argument-song-rebuttal"
  },
  {
    "id": "144-argument-song-rebuttal",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "어떻게 증명할거지? \n실종된 사람을 찾아내기라도 할껀가?",
    "nextStep": "144-argument-rethink"
  },
  {
    "id": "144-argument-push",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "정호연이 손진명을 밀었다는 사실부터 확실하지 않습니다!",
    "nextStep": "144-argument-push-rebuttal"
  },
  {
    "id": "144-argument-push-rebuttal",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "그 부분은 피고인의 자백과 법정 진술이 일치한다. 자백을 번복하는건가?",
    "nextStep": "144-argument-rethink"
  },
  {
    "id": "144-argument-rethink",
    "bgm": "decision",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "serious",
    "text": "동우야, 아무거나 던지지 마. 저쪽은 다 받아치잖아.",
    "nextStep": "144-argument-choice"
  },
  {
    "id": "145",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "검사는 무엇에 대한 범인이라는 것이죠?",
    "nextStep": "146"
  },
  {
    "id": "146",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "당연히 정호연이 손진명을 살해 했다는 것에 관한…",
    "nextStep": "147"
  },
  {
    "id": "147",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "후훗…. 살해했나요?",
    "nextStep": "148"
  },
  {
    "id": "148",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "무슨 소리지 당연히, 손진명을 정호연이 밀쳤으니….",
    "nextStep": "149"
  },
  {
    "id": "149",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "그러니깐 손진명이 죽었다는 증거 있나요??",
    "nextStep": "150"
  },
  {
    "id": "150",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "objection",
    "text": "변호사 측은 손진명의 죽음을 부정합니다!!!",
    "enterEffect": "objection",
    "nextStep": "151"
  },
  {
    "id": "151",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "이렇게 나온다?",
    "nextStep": "152"
  },
  {
    "id": "152",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "그럼 발견된 혈흔은 뭐지?",
    "nextStep": "153"
  },
  {
    "id": "153",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "다친상태로 살아있었을 수도 있는겁니다!",
    "nextStep": "154"
  },
  {
    "id": "154",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "지금의 쟁점은 '손진명이 죽었다/살았다.'.. ",
    "nextStep": "155"
  },
  {
    "id": "155",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "만약 죽지 않았다면, 살인죄는 성립될수 없겠지요!",
    "nextStep": "156"
  },
  {
    "id": "156",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "검사는 사람이 죽지 않았는데 살인죄를 씌우려 하고있습니다!",
    "nextStep": "157"
  },
  {
    "id": "157",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "큭!",
    "nextStep": "158"
  },
  {
    "id": "158",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "angry",
    "text": "일리가 있군요....",
    "nextStep": "159"
  },
  {
    "id": "159",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "손진명의 사망이 확실하기 전까지는 살인을 전제로 사건을 수사하여서는 안됩니다!",
    "nextStep": "160"
  },
  {
    "id": "160",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "아직 손진명이 사망했다는 명백한 증거는 없기 때문입니다!",
    "nextStep": "160-conclusion"
  },
  {
    "id": "160-conclusion",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "그렇지요? 검사님? (좋아 한방 먹였겠군!)",
    "nextStep": "161"
  },
  {
    "id": "161",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "그렇다면 너의 주장은 손진명이 죽지 않고 살았다 이것이군.",
    "nextStep": "162"
  },
  {
    "id": "162",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "그렇습니다.",
    "nextStep": "163"
  },
  {
    "id": "163",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "너의 전제 조건에는 오점이 하나 있다.",
    "nextStep": "164"
  },
  {
    "id": "164",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "죽었다는 증거가 없지… 그건 확실히 살았다는 증거도 없다!",
    "effect": "shake",
    "sound": "impact",
    "nextStep": "165"
  },
  {
    "id": "165",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "헉!!! 그렇네!!!",
    "nextStep": "166"
  },
  {
    "id": "166",
    "bgm": "decision",
    "type": "dialogue",
    "character": "assistant",
    "background": "court",
    "emotion": "playful",
    "text": "둘중 어느것도 확실하지 않아",
    "nextStep": "167"
  },
  {
    "id": "167",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "실종 신고도, 목격자도, 생존을 알리는 연락 하나도 없다. \n그런데도 너는 \"죽지 않았을 가능성\"만 붙잡고 마치 그게 확정된 사실인 양 이야기하고 있어.",
    "nextStep": "168"
  },
  {
    "id": "168",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "손진명은 기본적으로 실종이기에, 죽었다고 보는것에 더 가깝다.",
    "nextStep": "169"
  },
  {
    "id": "169",
    "bgm": "decision",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "……확실히, 일리가 있는 지적이군요.",
    "nextStep": "170"
  },
  {
    "id": "170",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "크윽…! (당했다… 내 논리를 그대로 돌려받았어…!)",
    "nextStep": "171"
  },
  {
    "id": "171",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "너가 주장했듯이, 정호연 본인이 손진명을 밀쳤다는 사실 자체는 이미 자백으로 인정된 부분이다.",
    "nextStep": "172"
  },
  {
    "id": "172",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "사망 여부와 무관하게, 그 행위 자체만으로도 상해 내지 살인미수 혐의는 충분히 성립한다.",
    "nextStep": "173"
  },
  {
    "id": "173",
    "bgm": "decision",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "흠… 검찰 측 주장이 타당해 보입니다.",
    "nextStep": "174"
  },
  {
    "id": "174",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(…밀린다. 이대로는 안 돼. 뭔가, 뭔가 반격할 거리가 필요해.)",
    "nextStep": "175"
  },
  {
    "id": "175",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "<그때, 김재연이 문을 쾅! 열며 등장한다.>",
    "sound": "doorOpen",
    "effect": "shake",
    "nextStep": "176"
  },
  {
    "id": "176",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "추가 증거가 생겼습니다.!",
    "nextStep": "177"
  },
  {
    "id": "177",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(이번에는 무슨 추가 감식 결과가 나온 거지…?!!)",
    "nextStep": "177-clarify"
  },
  {
    "id": "177-clarify",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "sweating",
    "text": "물병 결과서는 지난 공판에 제출했고요! 이번에는 현장 바위의 재질을 따로 분석한 결과임다!",
    "nextStep": "178"
  },
  {
    "id": "178",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "피해자가 추락한 돌맹이…",
    "nextStep": "179"
  },
  {
    "id": "179",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "sweating",
    "text": "허윽… 허윽",
    "nextStep": "180"
  },
  {
    "id": "180",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "증인… 숨 쉬고 이야기 하세요 숨… 쉬고…",
    "nextStep": "181"
  },
  {
    "id": "181",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "허윽… 괜찮슴다 저 이래봐도 \"헬-스맨\" 이걸랑여",
    "nextStep": "182"
  },
  {
    "id": "182",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "report",
    "text": "피해자가 추락한 그 돌맹이… 분석해보니 진짜 암석이 아님다! 겉만 바위처럼 칠했지, 속은 푹신푹신한 인공 재질이었슴다. 감식반도 이런 건 처음 본담서 갸우뚱하고 있슴다!",
    "enterEffect": "shake",
    "sound": "realization",
    "evidenceGain": "rockAnalysis",
    "nextStep": "183"
  },
  {
    "id": "183",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "surprised",
    "text": "큭!!!!!!!!!!!!!!!",
    "nextStep": "184"
  },
  {
    "id": "184",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "surprised",
    "text": "오호라!! 재밌어 지는군요!!",
    "nextStep": "185"
  },
  {
    "id": "185",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "바위가 가짜라고...?",
    "nextStep": "186"
  },
  {
    "id": "186",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "police",
    "background": "witness",
    "emotion": "normal",
    "text": "그리고 익명의 제보자가 남긴 노트의 필적 조회를 마쳤습니다.",
    "nextStep": "187"
  },
  {
    "id": "187",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "누구죠?",
    "nextStep": "188"
  },
  {
    "id": "188",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "assistant",
    "background": "court",
    "emotion": "serious",
    "text": "(앞으로 걸어 나간다) 접니다!!!",
    "effect": "shake",
    "sound": "realization",
    "nextStep": "189"
  },
  {
    "id": "189",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "????????????????????",
    "nextStep": "189-question"
  },
  {
    "id": "189-question",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "이태경 씨, 왜 그 노트를 송진규 씨의 사무소에 남겼는지부터 설명하십시오.",
    "nextStep": "189-explain-tip"
  },
  {
    "id": "189-explain-tip",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "serious",
    "text": "성매매 조직이 들어왔다는 말을 우연히 들었습니다. 그래서 한명의 시민으로써 제보했죠.",
    "nextStep": "189-question-link"
  },
  {
    "id": "189-question-link",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "그렇군, 그럼 사건과 관계가 거의 없군, 그저 제보자일뿐이니.",
    "nextStep": "189-explain-link"
  },
  {
    "id": "189-explain-link",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "serious",
    "text": "그건 아닙니다! 제가 설명할 수 있습니다.",
    "nextStep": "189-defense-realize"
  },
  {
    "id": "189-defense-realize",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "surprised",
    "text": "(그렇다면, 셋이서 간건. 태경이가 제보한, 비밀을 밝히기 위해서군.)",
    "nextStep": "189-foreshadow"
  },
  {
    "id": "189-foreshadow",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "그때 방청석 맨 뒷줄, 두꺼운 코트를 걸친 남자가 '조직'이라는 단어에 미세하게 몸을 굳힌다.",
    "sound": "select",
    "nextStep": "190"
  },
  {
    "id": "190",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "흠… 담배좀 피게 5분만 휴정하죠",
    "nextStep": "191"
  },
  {
    "id": "191",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "--휴정--",
    "nextStep": "break-01"
  },
  {
    "id": "break-01",
    "type": "dialogue",
    "character": "narrator",
    "background": "elevator",
    "emotion": "normal",
    "text": "[2일차 재판중 휴정] 호연과 승원, 명호 그리고 동우가 엘리베이터에 탑승한다.",
    "bgm": "truth",
    "nextStep": "crack-01"
  },
  {
    "id": "crack-01",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "elevator",
    "emotion": "dismissive",
    "text": "오랫만에 보니 반갑네 김동우",
    "nextStep": "crack-02"
  },
  {
    "id": "crack-02",
    "type": "dialogue",
    "character": "defense",
    "background": "elevator",
    "emotion": "dismissive",
    "text": "흠 오랫만이네...(역시나 맞았군)",
    "nextStep": "crack-03"
  },
  {
    "id": "crack-03",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "elevator",
    "emotion": "dismissive",
    "text": "이번사건 포기해라.",
    "nextStep": "crack-04"
  },
  {
    "id": "crack-04",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "elevator",
    "emotion": "dismissive",
    "text": "무언가 큰 조직이 연관되어있어.",
    "nextStep": "crack-05"
  },
  {
    "id": "crack-05",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "elevator",
    "emotion": "dismissive",
    "text": "(하지만 난 포기할수 없는걸...)",
    "nextStep": "crack-06"
  },
  {
    "id": "crack-06",
    "type": "dialogue",
    "character": "narrator",
    "background": "elevator",
    "emotion": "normal",
    "text": "쿵!!!!!!! 그때 둔탁한 소리가 났다!",
    "sound": "shock",
    "enterEffect": "shake",
    "nextStep": "crack-07"
  },
  {
    "id": "crack-07",
    "type": "dialogue",
    "character": "narrator",
    "background": "elevator",
    "emotion": "normal",
    "text": "'삐삑... 정원 초과입니다. 내려주세요.'",
    "sound": "shock",
    "enterEffect": "shake",
    "nextStep": "break-02"
  },
  {
    "id": "break-02",
    "type": "dialogue",
    "character": "narrator",
    "background": "elevator",
    "emotion": "normal",
    "text": "하지만, 엘리베이터 최대정원은 네 명, 눈에 보이는 탑승자도 정확히 네 명이었다.",
    "sound": "shock",
    "enterEffect": "shake",
    "nextStep": "break-03"
  },
  {
    "id": "break-03",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "elevator",
    "emotion": "dismissive",
    "text": "살 좀 빼라고 했지, 정호연. 하, 진짜.",
    "nextStep": "break-04"
  },
  {
    "id": "break-04",
    "type": "dialogue",
    "character": "defendant",
    "background": "elevator",
    "emotion": "denial",
    "text": "뻐큐 뻐큐. 장난칠 기분 아니다.",
    "nextStep": "break-05"
  },
  {
    "id": "break-05",
    "type": "dialogue",
    "character": "defendant",
    "background": "elevator",
    "emotion": "guilt",
    "text": "친구가 죽었다. 이명호, 엄숙해지도록.",
    "nextStep": "break-06"
  },
  {
    "id": "break-06",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "elevator",
    "emotion": "normal",
    "text": "너가 죽인거 아니야?.",
    "nextStep": "break-07"
  },
  {
    "id": "break-07",
    "type": "dialogue",
    "character": "defense",
    "background": "elevator",
    "emotion": "determined",
    "text": "어허, 이 사람이 생사람을 잡네.",
    "nextStep": "break-08"
  },
  {
    "id": "break-08",
    "type": "dialogue",
    "character": "judge",
    "background": "elevator",
    "emotion": "think",
    "text": "일단 제가 나중에 따라가겠습니다. 먼저들 올라가시지요.",
    "nextStep": "break-09"
  },
  {
    "id": "break-09",
    "type": "dialogue",
    "character": "defense",
    "background": "elevator",
    "emotion": "normal",
    "text": "(갑자기 엘리베이터가 정원 초과라니, 이상하네.)",
    "nextStep": "break-10"
  },
  {
    "id": "break-10",
    "type": "dialogue",
    "character": "defense",
    "background": "elevator",
    "emotion": "normal",
    "text": "(정말 호연이가 갑자기 무거워지기라도 한 건가? 아니면 고장이라도 났나…?)",
    "nextStep": "trial3-00"
  },
  {
    "id": "trial3-00",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "[휴정 종료 - 덕몽어스 제1 재판소]",
    "bgm": "courtOpen",
    "sound": "doorOpen",
    "nextStep": "trial3-01"
  },
  {
    "id": "trial3-01",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "쓰읍, 쌈배 역씨 맛깔나군요.",
    "nextStep": "trial3-02"
  },
  {
    "id": "trial3-02",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "다시 재판을 시작해 봅시다.",
    "sound": "impact",
    "nextStep": "trial3-03"
  },
  {
    "id": "trial3-03",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "증인을 신청합니다.",
    "nextStep": "trial3-04"
  },
  {
    "id": "trial3-04",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "surprised",
    "text": "오!",
    "nextStep": "trial3-05"
  },
  {
    "id": "trial3-05",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "기각합니다!",
    "sound": "impact",
    "nextStep": "trial3-06"
  },
  {
    "id": "trial3-06",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "surprised",
    "text": "오!!!!!",
    "nextStep": "trial3-07"
  },
  {
    "id": "trial3-07",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "surprised",
    "text": "??!!!!",
    "nextStep": "trial3-08"
  },
  {
    "id": "trial3-08",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "사전에 신청하지 않은 증인은 현장에서 채택 절차를 밟아야 한다.",
    "nextStep": "trial3-09"
  },
  {
    "id": "trial3-09",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "serious",
    "text": "하지만 선택권은 판사에게 있습니다.",
    "nextStep": "trial3-10"
  },
  {
    "id": "trial3-10",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "normal",
    "text": "맞습니다. 검사 측 판단은 본 판사가 합니다.",
    "nextStep": "trial3-11"
  },
  {
    "id": "trial3-11",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "칫.",
    "nextStep": "trial3-12"
  },
  {
    "id": "trial3-12",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "휴.",
    "nextStep": "trial3-13"
  },
  {
    "id": "trial3-13",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "증인, 근데, 왜 이렇게 중요한 사실을 정식 진술로 미리 신청하지 않았나요?",
    "nextStep": "trial3-14"
  },
  {
    "id": "trial3-14",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "playful",
    "text": "흠… 멋있잖아요!",
    "nextStep": "trial3-14-1"
  },
  {
    "id": "trial3-14-1",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "playful",
    "text": "패배중인 재판의 비밀카드, 멋있잖아요!!!",
    "nextStep": "trial3-15"
  },
  {
    "id": "trial3-15",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "surprised",
    "text": "앗차차! 너무 믿고 있었나?",
    "nextStep": "trial3-16"
  },
  {
    "id": "trial3-16",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "angry",
    "text": "흠… 증인, 기각하겠습니다. 넌 나가라.",
    "nextStep": "trial3-17"
  },
  {
    "id": "trial3-17",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "shocked",
    "text": "으앙 ㅇㅅㅇ 너무해!",
    "nextStep": "trial3-18"
  },
  {
    "id": "trial3-18",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(큰일 났다… 비상이다. 비상…)",
    "nextStep": "trial3-19"
  },
  {
    "id": "trial3-19",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "후훗… 이러면 끝난 것 같군요.",
    "nextStep": "trial3-20"
  },
  {
    "id": "trial3-20",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "더 이상의 말이 필요하나?",
    "nextStep": "trial3-21"
  },
  {
    "id": "trial3-21",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(그렇지만 손진명이 즉사하지 않았을 가능성이 생긴 이상황에서…)",
    "nextStep": "trial3-22"
  },
  {
    "id": "trial3-22",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "(아직 사건은 끝나지 않았어!)",
    "nextStep": "trial3-23"
  },
  {
    "id": "trial3-23",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "변호 측은 손진명이 즉사하지 않았다고 주장합니다!",
    "nextStep": "trial3-24"
  },
  {
    "id": "trial3-24",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "에휴… 자백 내역서를 봐라.",
    "nextStep": "trial3-25"
  },
  {
    "id": "trial3-25",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "'몇 차례나 진명이를 불렀는데 움직이지 않고 계속 쓰러져 있었어요.'",
    "nextStep": "trial3-26"
  },
  {
    "id": "trial3-26",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "surprised",
    "text": "뜨헉! 그럼 위… 위…",
    "nextStep": "trial3-27"
  },
  {
    "id": "trial3-27",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "위증이 되는것이겠지!",
    "sound": "impact",
    "nextStep": "trial3-28"
  },
  {
    "id": "trial3-28",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "위증이라니요!!!!!",
    "nextStep": "trial3-29"
  },
  {
    "id": "trial3-29",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(호연이의 주장과 양립할 수 있는 단 하나의 가능성...!)",
    "nextStep": "trial3-choice"
  },
  {
    "id": "trial3-choice",
    "bgm": "cornered",
    "type": "evidencePrompt",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "(손진명이... 살아있을려면...!)",
    "promptLabel": "법정 기록에서 증거 제시",
    "correctEvidenceId": "rockAnalysis",
    "successNextStep": "trial3-correct-01",
    "successEffect": "objection",
    "failText": "판사가 안경을 벗는다. \"…변호인. 지금 뭘 하고 계신 겁니까?\""
  },
  {
    "id": "trial3-correct-01",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "objection",
    "text": "이 바위는 스펀지처럼 충격을 흡수합니다. 추락이 치명상이 아니었다면 — 손진명은 쓰러진 채 연기를 하고 있었던 겁니다!",
    "enterEffect": "objection",
    "nextStep": "trial3-correct-02"
  },
  {
    "id": "trial3-correct-02",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "surprised",
    "text": "크헉!!!!",
    "nextStep": "trial3-correct-03"
  },
  {
    "id": "trial3-correct-03",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "surprised",
    "text": "그러면… 그러면 손진명은 살아 있다는 건가요???",
    "nextStep": "trial3-correct-04"
  },
  {
    "id": "trial3-correct-04",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "dismissive",
    "text": "흠, 그건 틀렸다.",
    "nextStep": "trial3-correct-05"
  },
  {
    "id": "trial3-correct-05",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "위 소견서를 봐라.",
    "sound": "evidenceGained",
    "evidenceGain": "medicalOpinion",
    "nextStep": "trial3-correct-06"
  },
  {
    "id": "trial3-correct-06",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "소견서를 보면 알겠듯이 즉사할 정도의 혈액이었다.\n한번에 이정도 출혈이라면, 분명히 즉사했을 것이야.",
    "nextStep": "trial3-rebut-setup"
  },
  {
    "id": "trial3-rebut-setup",
    "bgm": "decision",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "normal",
    "text": "(확실히 이정도피를 한번에 흘렸다면 즉사였을꺼야.... \n하지만!!!)",
    "nextStep": "trial3-rebut-choice"
  },
  {
    "id": "trial3-rebut-choice",
    "bgm": "decision",
    "type": "logic",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "title": "논리 연결 - 이 소견서가 말하지 못하는 것",
    "text": "(이 종이는 무엇을 근거로 삼았고, 정작 무엇을 하지 못했나. 그 두 조각이 맞물리는 순간 '즉사'는 무너진다.)",
    "pieces": [
      { "id": "l3a", "text": "피가 묻은 바위는 충격을 흡수하는 인공 구조물이었다" },
      { "id": "l3b", "text": "시신이 존재하지 않기에, 정확한 혈액양을 유추할 수 없다." },
      { "id": "l3c", "text": "현장의 혈흔은 손진명의 혈액형과 일치한다" },
      { "id": "l3d", "text": "이 소견서는 '현장 혈흔의 양'만을 근거로 한 추정이다" },
      { "id": "l3e", "text": "정호연은 몇 번을 불러도 손진명이 움직이지 않았다고 자백했다" }


    ],
    "correctPair": ["l3d", "l3b"],
    "successNextStep": "trial3-rebut-correct-01",
    "successEffect": "objection",
    "failText": "명츠루기: \"…그 두 개를 붙이면 뭐가 되지? 나는 아무것도 모르겠는데?\"",
    "sound": "idea"
  },
  {
    "id": "trial3-rebut-correct-01",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "objection",
    "text": "이 소견서는 '현장 혈흔의 양'을 근거로 한 추정일 뿐입니다 시신을 검안한 결과가 아닙니다!",
    "enterEffect": "objection",
    "nextStep": "trial3-rebut-correct-02"
  },
  {
    "id": "trial3-rebut-correct-02",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "determined",
    "text": "애초에 시신이 없어 검안조차 못 했으니까요. 피가 많이 발견 되었다는 것과, 그 자리에서 즉사했다는 것은 전혀 다른 이야기입니다!",
    "nextStep": "trial3-rebut-correct-03"
  },
  {
    "id": "trial3-rebut-correct-03",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "point",
    "text": "게다가 그 피가 흐른 바위는, 충격을 흡수하는 가짜였습니다. 치명상의 근거였던 '추락'부터가 성립하지 않습니다!",
    "nextStep": "trial3-rebut-correct-04"
  },
  {
    "id": "trial3-rebut-correct-04",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "think",
    "text": "……일리가 있습니다. 검안도 없이, 혈흔의 양만으로 즉사를 단정할 수는 없겠군요.",
    "nextStep": "trial3-rebut-correct-05"
  },
  {
    "id": "trial3-rebut-correct-05",
    "bgm": "cornered",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "surprised",
    "text": "크윽…! 이런....!",
    "nextStep": "trial3-correct-09"
  },
  {
    "id": "trial3-correct-09",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "흠, 문자군. 잠시만 실례하겠다....",
    "sound": "select",
    "nextStep": "trial3-correct-10"
  },
  {
    "id": "trial3-correct-10",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "surprised",
    "text": "!!!!!!!!!",
    "sound": "shock",
    "nextStep": "trial3-correct-11"
  },
  {
    "id": "trial3-correct-11",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "surprised",
    "text": "말을 바꾸겠다. 이 사건은….",
    "nextStep": "trial3-message-reveal"
  },
  {
    "id": "trial3-message-reveal",
    "bgm": "decision",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "point",
    "text": "이 사건은…!!!!!!",
    "nextStep": "trial3-gallery-movement"
  },
  {
    "id": "trial3-gallery-movement",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "그 순간, 아까부터 뒷줄에 앉아 있던 그 코트 차림의 남자가 벌떡 일어선다. 코트 안쪽에서 짧은 빛이 번뜩였다.",
    "bgm": null,
    "sound": "realization",
    "nextStep": "trial3-elevator-realize"
  },
  {
    "id": "trial3-elevator-realize",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "surprised",
    "text": "(갑자기 누구지? 저사람은?)",
    "bgm": null,
    "nextStep": "trial3-warning-judge"
  },
  {
    "id": "trial3-warning-judge",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "surprised",
    "text": "누구죠? 착석해 주시길 바랍니다!",
    "nextStep": "trial3-attack"
  }, 
  {
    "id": "trial3-attack",
    "type": "dialogue",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "(푸슉) 의문의 테러리스트가 이명호 검사를 찌른다.",
    "bgm": null,
    "sound": "shock",
    "enterEffect": "flash",
    "nextStep": "trial3-shock-judge"
  },
  {
    "id": "trial3-shock-judge",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "surprised",
    "text": "!!!!!!!!!!",
    "nextStep": "trial3-shock-defendant"
  },
  {
    "id": "trial3-shock-defendant",
    "type": "dialogue",
    "character": "defendant",
    "background": "court",
    "emotion": "fear",
    "text": "뜨헉???!!!!",
    "nextStep": "trial3-shock-defense"
  },
  {
    "id": "trial3-shock-defense",
    "type": "dialogue",
    "character": "defense",
    "background": "defense",
    "emotion": "surprised",
    "text": "아 예???!!!!",
    "nextStep": "trial3-shock-assistant"
  },
  {
    "id": "trial3-shock-assistant",
    "type": "dialogue",
    "character": "assistant",
    "background": "assistant",
    "emotion": "shocked",
    "text": "헉",
    "nextStep": "trial3-chase"
  },
  {
    "id": "trial3-chase",
    "type": "dialogue",
    "character": "police",
    "background": "court",
    "emotion": "report",
    "text": "으아아아아악ㄱㄱ!!! 사건이다 거기서라!!!!!!",
    "sound": "siren",
    "nextStep": "trial3-close"
  },
  {
    "id": "trial3-close",
    "type": "dialogue",
    "character": "judge",
    "background": "judge",
    "emotion": "angry",
    "text": "이런!!!, 119 부르고 오늘은 여기서 폐정입니다!!!!",
    "sound": "impact",
    "nextStep": "198"
  },
  {
    "id": "192",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "언제 쯤이였죠?",
    "nextStep": "193"
  },
  {
    "id": "193",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "normal",
    "text": "제가 순찰할 때 쯤이니깐 오후 9시죠",
    "nextStep": "194"
  },
  {
    "id": "194",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "순찰을 할때, 특이한 점은 없었나?",
    "nextStep": "195"
  },
  {
    "id": "195",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "normal",
    "text": "다리에 저 사람(정호연을 가리키며)이 서있는거를 봤어요.",
    "nextStep": "196"
  },
  {
    "id": "196",
    "type": "dialogue",
    "character": "witness",
    "background": "witness",
    "emotion": "normal",
    "text": "그후에는 소리치는소리 듣고 무서워서 바로 부대복귀 했습니다.",
    "nextStep": "197"
  },
  {
    "id": "197",
    "type": "dialogue",
    "character": "prosecutor",
    "background": "prosecutor",
    "emotion": "normal",
    "text": "이상이다. 이로써 손진명이 정호연과 있을때 떨어졌다는 것에는 이견이 없다고 본다.",
    "nextStep": "123"
  },
  {
    "id": "198",
    "type": "end",
    "character": "narrator",
    "background": "court",
    "emotion": "normal",
    "text": "[재판은 다음 공판으로 이어집니다 - 다음 업데이트에서 계속됩니다]"
  }
];
