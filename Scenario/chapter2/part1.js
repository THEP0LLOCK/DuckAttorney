/* 챕터2 제1부 「설야」: 도착에서 취침까지.
   복선은 전부 농담으로만 보여 주고, 아무도 짚어 말하지 않는다. */
window.SCENARIO_STORY = window.SCENARIO_STORY || [];
(function () {
  "use strict";

  const story = window.SCENARIO_STORY;
  const id = (name) => `c2-p1-${name}`;

  /* 이어지는 대사 묶음. 한 줄은 [인물, 표정, 글, 추가 필드]. id 는 <장면>-01 부터 붙고, 끝나면 next 로 간다. */
  const seq = (scene, background, lines, next) => {
    lines.forEach(([character, emotion, text, extra], i) => {
      story.push(Object.assign({
        id: id(`${scene}-${String(i + 1).padStart(2, "0")}`),
        type: "dialogue", character, background, emotion, text,
        nextStep: i + 1 < lines.length ? id(`${scene}-${String(i + 2).padStart(2, "0")}`) : next
      }, extra));
    });
  };
  const N = "narrator";

  /* ── 제목 ─────────────────────────────────────────── */
  story.push({
    id: id("001"), type: "dialogue", character: N, background: "exteriorDusk", emotion: "normal",
    text: "제1부\n설야", dayBreak: true, autosave: true, bgm: "prelude", nextStep: id("arrive-01")
  });

  /* ── 도착 ─────────────────────────────────────────── */
  seq("arrive", "exteriorDusk", [
    [N, "normal", "1월의 어느 저녁. 눈이 펑펑 쏟아지는 산골, '설야 펜션'.", { bgm: "prelude" }],
    ["planner", "playful", "도착!! 재판 끝나고 처음으로 다 같이 노는 날이다 ㅇㅅㅇ"],
    ["camera", "normal", "산에 다시 올 수 있을 줄 몰랐어…. 근데 여기, 엘리베이터는… 없지?"],
    ["hero", "normal", "없어. 계단뿐이야. 계곡도 없는 산으로 골랐대. 안심해."],
    [N, "normal", "그때 눈보라를 뚫고 군인 둘이 걸어온다. 정확히는 군인 하나와, 검사 하나."],
    ["soldier2", "report", "충성! {soldier2.full} 외 1명, 휴가 나왔슴다!"],
    ["hero", "surprised", "잠깐, '외 1명'이 {soldier1~}야?! 군인이 왜 검사복을 입고 있어?!"],
    ["soldier1", "dismissive", "입대하던 날 입고 간 옷이다. 사복은 이것뿐이지. 구두로 눈길을 걸은 건 실수였다."]
  ], id("greet"));

  story.push({
    id: id("greet"), type: "choice", character: "hero", background: "exteriorDusk", emotion: "normal",
    text: "(법정에서 칼에 찔렸던 녀석이 멀쩡히 서 있다. 무슨 말부터 할까?)",
    choices: [
      { label: "옆구리는 이제 괜찮아?", nextStep: id("greet-side") },
      { label: "군 생활은 할 만해?", nextStep: id("greet-army") },
      { label: "군대 밥은 맛있어?", nextStep: id("greet-fat") }
    ]
  });
  [
    ["side", "normal", "멀쩡하다! 흉터는 검사의 훈장이지. …재채기할 때만 조금 운다."],
    ["army", "dismissive", "법정에선 내가 제일 높았는데, 일병 3호봉인 지금도 취사장 고양이가 선임이더군."],
    ["fat", "surprised", "맛있을 리가! …세 그릇씩 먹는 건 어디까지나 증거 인멸이다."]
  ].forEach(([key, emotion, text]) => story.push({
    id: id(`greet-${key}`), type: "dialogue", character: "soldier1", background: "exteriorDusk", emotion, text, nextStep: id("arrive2-01")
  }));

  seq("arrive2", "exteriorDusk", [
    ["soldier2", "normal", "{soldier1.full} 일병."],
    ["soldier1", "surprised", "일병! {soldier1.full}!!", { effect: "shake" }],
    ["hero", "normal", "(책상을 내리치던 그 검사가… 차렷 자세로 눈을 맞고 있다.)"],
    ["hero", "normal", "{soldier2} 너, 나한테 후임으로 오라더니 진짜 후임이 생겼네."],
    ["soldier2", "report", "상병 1호봉 {soldier2.full}! 계급장이 아직 빳빳함다. {hero~} 자리도 비워 뒀슴다."],
    ["planner", "playful", "{camera!}, 잘 왔고! {soldier2!}, 반갑고! {soldier1!}, 넌 꼭 와야 됐거든! {hero~}는 고기 굽고!"],
    ["hero", "normal", "({phone~}는 당직이라 못 왔다. 대신 고양이 팽이 사진을 열일곱 장 보냈다.)"],
    ["camera", "normal", "{hero!}, 이거…. 무죄 답례로 수첩 샀어. 표지에 '사건 수첩'이라고 썼어…."],
    ["hero", "normal", "(오른쪽 아래 '사건 수첩'을 누르면 펼쳐진다. 아직 텅 비었다. MT에서 쓸 일은 없겠지.)"]
  ], id("annex-01"));

  /* ── 관리동 문간 ──────────────────────────────────── */
  seq("annex", "exteriorDusk", [
    [N, "normal", "마당 건너 작은 관리동. 쇳소리가 나더니, 모자와 마스크로 얼굴을 가린 주인이 나온다.", { sound: "doorOpen" }],
    ["owner", "normal", "마두팔이야. 인사는 공짜니까 짧게 해. 숙박비부터."],
    ["soldier2", "nervous", "잠금장치가 이 쇠막대 하나임까? 똑바로 세우면 열리고, 기울면 뚝 떨어져 잠기고?"],
    ["owner", "normal", "도어록은 건전지를 먹잖아. 막대기는 밥 달란 소리 안 해."],
    ["camera", "fear", "벽에… '18도 고정, 손대면 벌금'…? 입김이 나는데 난로는요…?"],
    ["owner", "normal", "땔감 아까워서 안 때. 이불이든 게임이든 빌려 가면 장부에 적어. 밤마다 조각까지 세고."],
    ["planner", "playful", "오, 사장님 스마트워치 차셨네? 이거 심박도 재죠?"],
    ["owner", "normal", "공짜로 받은 거야. 방값은 이따 따로 정산할 거니까, 다들 지갑 챙겨."],
    ["soldier1", "normal", "…저 주인, 왠지 기분 나쁘군. 찔렸던 옆구리가 갑자기 쑤신다."]
  ], id("living-01"));

  /* ── 거실, 휴대폰 걷기 ────────────────────────────── */
  seq("living", "livingDay", [
    [N, "normal", "본채 거실에 들어서자 등 뒤에서 요란한 소리가 난다. 뻐꾹, 뻐꾹…. 여섯 번."],
    ["owner", "normal", "뻐꾸기시계야. 정각엔 시각만큼, 30분엔 딱 한 번. 덤으로 울어 주는 법은 없어."],
    ["owner", "normal", "시계는 저거 하나. 텔레비전은 고장. 창밖 봐, 눈 나오잖아. 종일 생방송이야."],
    ["planner", "playful", "자, MT의 전통! 휴대폰 전부 이 상자에 반납. 방금 생긴 전통임 ㅇㅅㅇ"],
    ["soldier2", "breakdown", "휴가 나온 군인 폰을 뺏어여?! 제가 이러려고 나라 지킨 거 아님다!!!"],
    ["planner", "playful", "{soldier2!}, 그 손목시계도 전자 제품 아니냐?"],
    ["soldier2", "normal", "씻을 때도 안 푸는 검다. …맞을래여?"],
    ["planner", "shocked", "시계는 인정. 넣어 둬. 아니, 차고 있어 ㅇㅅㅇ;;"],
    [N, "normal", "철컥. 자물쇠가 잠기고, 열쇠는 {planner}의 주머니로 쏙 들어간다.", { sound: "impact" }],
    ["planner", "normal", "방은 나랑 {hero~}가 1번, 나머지 셋이 2번. 이의 없지?"],
    ["soldier1", "surprised", "이의 있다! 왜 휴가 와서까지 선임과 한 방… 아, 아닙니다! 영광입니다!!"]
  ], id("snow-01"));

  /* ── 눈싸움 ───────────────────────────────────────── */
  seq("snow", "yardNight", [
    ["soldier1", "point", "눈싸움인가. 좋다! 피고인 {hero.full}에게 눈덩이 서른 발을 구형한다!", { sound: "hit" }]
  ], id("snow-choice"));
  story.push({
    id: id("snow-choice"), type: "choice", character: "hero", background: "yardNight", emotion: "determined",
    text: "(눈덩이는 하나. 누구에게 던질까?)",
    choices: [
      { label: "{soldier1}: 법정에서 쌓인 원한", nextStep: id("snow-s1") },
      { label: "{soldier2}: 현역의 실력을 보자", nextStep: id("snow-s2") },
      { label: "{camera}: 미안, 전쟁에 친구는 없어", nextStep: id("snow-cam") }
    ]
  });
  [
    ["s1", "soldier1", "surprised", "크헉!! 또 찔렸… 아니, 맞았다! 이 옷은 단벌이란 말이다!!!"],
    ["s2", "soldier2", "report", "엎드려!!! …죄송함다. 몸이 먼저 반응했슴다. 전원 일어나십쇼."],
    ["cam", "camera", "denial", "나 무죄라며…. 네가 무죄라고 했잖아…."]
  ].forEach(([key, character, emotion, text]) => story.push({
    id: id(`snow-${key}`), type: "dialogue", character, background: "yardNight", emotion, text,
    sound: "hit", enterEffect: "shake", nextStep: id("snow2-01")
  }));
  seq("snow2", "yardNight", [
    ["camera", "denial", "눈에 솔잎이 반이야…. 나 지금 크리스마스트리 됐지…?"],
    [N, "normal", "그때 {planner}의 눈덩이가 기둥에 맞는다. 퍽이 아니라, 딱!", { sound: "impact" }],
    ["hero", "surprised", "소리가 왜 '딱'이야?! 너 안에 돌 넣었지?!"],
    ["planner", "playful", "순도 백 퍼센트 눈인데? 꽉 뭉치면 돌덩이야 ㅇㅅㅇ"]
  ], id("bbq-01"));

  /* ── 고기와 삼겹살 재판 ───────────────────────────── */
  seq("bbq", "yardNight", [
    ["planner", "playful", "휴전! 고기 먹자! {hero!}, 넌 오늘 끝까지 불판 담당 ㅇㅅㅇ"],
    ["hero", "determined", "(변호사 시험보다 어렵다. 3초만 한눈팔아도 고기가 유죄가 된다.)"],
    ["planner", "normal", "어, 김치가 없네. 내가 갔다 올게. 군인은 앉아 있어, 휴가잖아 ㅇㅅㅇ"],
    [N, "normal", "{planner~}가 집으로 들어간 사이, 마당에서 사건이 터졌다."],
    ["soldier1", "surprised", "없다…! 내 마지막 삼겹살이 실종됐다! 시신도 없다! 완전범죄다!!!", { bgm: "courtOpen", enterEffect: "shake", sound: "shock" }],
    ["soldier1", "point", "범인은 불판 옆에 계신 {soldier2.full}…! …님은 빼고 찾겠다!!!"],
    ["camera", "fear", "나 아니야…! 나 이번엔 손도 안 뻗었어…!"],
    ["hero", "determined", "잠깐!!! 이 재판, 전원 내가 변호한다! 집게는 든 채로!!"],
    ["hero", "normal", "(말을 하나 골라 '추궁하기'로 캐묻자. 증거는 없다. 이미 구워졌으니까.)"]
  ], id("cross"));

  story.push({
    id: id("cross"), type: "crossExamination", character: "soldier1", background: "yardNight", emotion: "point",
    bgm: "crossExam", noPresent: true, title: "삼겹살 실종 사건 - {soldier1.full}",
    statements: [
      { id: "m1", text: "불판 위의 마지막 한 점은 내 것이었다.", pressNextStep: id("cross-m1") },
      { id: "m2", text: "불판에 가장 가까운 분은… 상병님이셨다. 이상이다.", pressNextStep: id("cross-m2") },
      { id: "m3", text: "그사이 집에 들어간 사람은 총무 하나뿐이다.", pressNextStep: id("cross-m3") },
      { id: "m4", text: "그리고 {hero}, 너는 내내 집게를 쥐고 있었지.", pressNextStep: id("cross-m4-01") }
    ]
  });
  [
    ["m1", "soldier1", "normal", "내 것이라는 증거는 없지. 하지만!! 내 것이 아니라는 증거도 없다!!!"],
    ["m2", "soldier2", "normal", "추워서 불 쬔 검다. …맞을래여?"],
    ["m3", "soldier2", "report", "맞슴다! {planner~} 말고는 전원 마당에 있었슴다. 제 메이플 계정을 걸고 맹세함다!!"]
  ].forEach(([key, character, emotion, text]) => story.push({
    id: id(`cross-${key}`), type: "dialogue", character, background: "yardNight", emotion, text, nextStep: id("cross")
  }));
  seq("cross-m4", "yardNight", [
    ["hero", "determined", "그래! 난 한 번도 안 떠났어. 고기 한 점 한 점, 전부 내가 굽고 맛을…!"],
    ["soldier1", "dismissive", "맛을?", { bgm: null }],
    ["hero", "surprised", "(…익었나 보려고 하나 집어 먹었다. 방금. 그게… 마지막이었어?)", { sound: "realization" }],
    ["hero", "normal", "…변호 측, 증언을 번복합니다!! 범인은!!! 변호인입니다!!!!", { enterEffect: "shake", bgm: "prelude" }],
    ["soldier1", "dismissive", "자기 증언을 스스로 깨는 변호사라니. 살다 살다 처음 보는군."],
    ["planner", "playful", "김치 왔다~ 어, {hero~}는 왜 눈밭에 무릎 꿇고 있어?"],
    ["soldier1", "point", "유죄다. 형량은 추가 고기 굽기, 그리고 설거지 전부."],
    [N, "normal", "모두 웃음이 터졌다. 찰칵. {camera~}가 팔을 쭉 뻗어 사진을 찍더니 얼른 주머니에 숨긴다.", { sound: "idea" }],
    ["hero", "surprised", "방금 뭐 찍었어? 나도 보여 줘."],
    ["camera", "denial", "아, 안 돼…! 이건… 지금은 못 보여 줘."],
    ["hero", "normal", "(다시 불판 앞. 집 안에서 희미하게 뻐꾹, 일곱 번. 아직 일곱 시? 배는 열 시인데.)"]
  ], id("dish-01"));

  seq("dish", "kitchen", [
    ["hero", "normal", "(형 집행 중. 주방은 집 뒤편이라 시계도 없고, 현관도 안 보인다. 독방이다.)"],
    ["camera", "normal", "같이 하자…. 너도 내가 혼자 앉아 있을 때, 옆에 있어 줬잖아."],
    ["hero", "normal", "(거실에선 나머지 셋이 둘러앉아 귤을 깐다. 웃음소리가 여기까지 들린다.)"]
  ], id("cast-01"));

  /* ── 마을방송 ─────────────────────────────────────── */
  seq("cast", "living0850", [
    [N, "normal", "설거지를 끝내고 귤 앞에 합류하자, 창밖 마을 스피커가 지직거린다."],
    [N, "normal", "\"아아, 이장입니다. 대설로 고갯길 통제합니다. 김 씨네 개도 또 탈출했습니다. 이상.\""],
    ["hero", "normal", "(벽시계를 본다. 8시 50분. 설거지 한 번에 하루가 다 간 기분이다.)"],
    ["soldier2", "report", "고립?! 부대 복귀 불가?! 폭설님 감사함다!!! 사랑함다!!!"],
    ["camera", "fear", "눈 오는 산장에 갇히다니…. 이런 데선 꼭 무슨 일이 나던데…."],
    ["planner", "playful", "변호사 있고, 검사 있고. 피고인만 뽑으면 되겠네 ㅇㅅㅇ"],
    [N, "normal", "{soldier1~}는 대답 없이 창밖의 관리동을 노려본다. 한 손은 옆구리에 얹은 채다."],
    ["hero", "normal", "뭐 봐?"],
    ["soldier1", "dismissive", "…아무것도 아니다. 귤이나 까라."],
    ["planner", "normal", "마당에서 고구마 굽자. 나 장작 좀 가지러 갔다 온다."]
  ], id("roll-01"));

  /* ── 점호 ─────────────────────────────────────────── */
  seq("roll", "living0920", [
    [N, "normal", "귤껍질이 산을 이룰 무렵. 삐비빅! {soldier2}의 손목이 울린다.", { sound: "realization" }],
    ["soldier2", "report", "점호!!!", { enterEffect: "shake" }],
    ["soldier1", "surprised", "일병 {soldier1.full}! 번호, 하나!!"],
    ["hero", "surprised", "둘!!! …잠깐, 나는 왜 일어났지?! 미필인데?!"],
    [N, "normal", "{soldier2~}가 손목시계를 척 내밀고 경례한다. 찰칵! 즉석카메라가 번쩍인다.", { enterEffect: "flash", sound: "idea" }],
    [N, "normal", "{soldier2~}는 손목시계를 한 번 보고, 고개를 갸웃하더니, 톡톡 두드린다."],
    ["hero", "normal", "시계는 왜? 고장 났어?"],
    ["soldier2", "nervous", "…구, 군사 기밀임다. 묻지 마십쇼."],
    ["camera", "guilt", "{hero!}, 이 사진 너 줄게. 내가 여기 있는 거… 네 덕분이니까. 아직 하얗지만….", { evidenceGain: "c2PhotoRollcall" }],
    ["hero", "normal", "(괜히 찡해서 보지도 못하고 안주머니에 넣었다. 내 부적, 두툼한 첫 의뢰 편지 옆에.)"],
    ["planner", "playful", "나 왔다. 장작 한 토막에 삼천 원이라길래 그냥 옴. 근데 왜 다 서 있어?"],
    ["soldier1", "dismissive", "그것도 군사 기밀이다."],
    ["hero", "normal", "나 먼저 잘게…. 불판이랑 설거지가 뼈에 스몄어."]
  ], id("sleep-01"));

  /* ── 초저녁잠 ─────────────────────────────────── */
  seq("sleep", "room", [
    ["hero", "normal", "(베개에 머리가 닿자 거실에서 뻐꾹, 한 번. 9시 반이구나….)"],
    [N, "normal", "…….", { background: "black", bgm: null }],
    ["planner", "playful", "{hero!}. {hero!}~ 일어나 봐 ㅇㅅㅇ"],
    ["hero", "surprised", "으어…?! 변호 측, 준비 완료되었습니다…!"],
    ["planner", "playful", "아직 11시도 안 됐어. 게임 하나 구해 왔지~", { bgm: "prelude" }],
    ["hero", "normal", "(더 자고 싶다. 하지만 '게임'이라는 말에 발이 먼저 일어났다.)"]
  ], id("game-01"));

  /* ── 덕루마블 ─────────────────────────────────────── */
  seq("game", "living1100", [
    ["hero", "normal", "(현관의 {planner~} 신발이 흠뻑 젖어 있다. 장작값 듣고 눈밭에 주저앉았나.)"],
    [N, "normal", "뻐꾹, 뻐꾹, 뻐꾹…. 새가 열한 번 울고 들어간다."],
    ["planner", "playful", "짠! 덕루마블! 은행은 내가 맡음. 총무니까 ㅇㅅㅇ"],
    ["camera", "normal", "어… 안 잤어…? 난 물 마시러…."],
    ["planner", "playful", "마침 잘 왔다! 우리도 한 장 찍어 줘. 벌써 내가 이기고 있거든 ㅇㅅㅇ"],
    [N, "normal", "찰칵! 이기는 사람과 지는 사람이 한 장에 담겼다.", { enterEffect: "flash", sound: "idea" }],
    ["planner", "normal", "이건 변호사님이 보관해. 증거 챙기는 게 직업이잖아.", { evidenceGain: "c2PhotoGame" }],
    ["camera", "normal", "둘 다 잘 나왔다…. 나 다시 잘게. 너무 늦게까지 하지 마…."]
  ], id("hotel-01"));

  seq("hotel", "living1100", [
    ["hero", "determined", "꽥꽥 호수도 샀고, 돈도 모았다. 내 땅에 호텔을 짓겠어!"],
    ["planner", "normal", "호텔 다 나갔어."],
    ["hero", "surprised", "이의 있음!!! 아무도 안 지었는데?!?!"],
    ["planner", "playful", "성수기잖아 ㅇㅅㅇ"]
  ], id("stop-01"));
  seq("stop", "living1150", [
    ["hero", "normal", "눈 그쳤네. 12시 10분 전이야."],
    ["hero", "normal", "오늘 고맙다. 네가 안 나섰으면 다 같이 못 모였을 거야."],
    ["planner", "normal", "…뭘. 넌 그냥 옆에 있어 주면 돼."]
  ], id("bed-01"));

  /* ── 취침 ─────────────────────────────────────────── */
  seq("bed", "living1200", [
    [N, "normal", "뻐꾹, 뻐꾹, 뻐꾹…. 열두 번. 마지막 울음과 함께 변호사 하나가 파산했다."],
    ["planner", "playful", "먼저 들어가서 자. 뒷정리는 총무가 한다 ㅇㅅㅇ"],
    ["hero", "normal", "(문틈으로 거실 불빛이 새어 든다. {planner~}는 아직 치우는 모양이다. 착한 녀석.)", { background: "room" }],
    [N, "normal", "그날 밤, {hero~}는 꿈도 꾸지 않고 잤다. 뻐꾸기보다 조용한 아침이 올 때까지.", { background: "black", bgm: null }]
  ], "c2-p2-001");
})();
