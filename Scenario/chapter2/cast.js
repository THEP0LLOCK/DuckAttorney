/* =====================================================================
   챕터2 배역표 — 참가자가 바뀌면 이 파일만 고치면 된다.
   given/full 이 대사 속 이름이 되고, folder/emotions 가 그림이 된다.
   face 는 얼굴 위치다: 기본 그림의 너비를 1로 볼 때 [가운데 x, 가운데 y, 얼굴 크기].
   대사에서는 이름 대신 토큰을 쓴다(치환은 finish.js).
     {planner}       태경          {planner~}      태경이 (받침이 없으면 그대로: 명호)
     {planner!}      태경아/명호야   {planner.full}  이태경   {planner.full|은} 이태경은
===================================================================== */
window.CHAPTER2_CAST = {
  hero: { face: [0.65, 0.25, 0.46], given: "동우", full: "김동우", role: "변호사", folder: "Attorney/김동우",
    emotions: { normal: "기본", surprised: "놀람", determined: "결의", objection: "이의제기" } },
  soldier1: { face: [0.55, 0.23, 0.38], given: "명호", full: "이명호", role: "휴가 나온 일병", folder: "Prosecutor/이명호",
    emotions: { normal: "기본", surprised: "놀람", dismissive: "무시", point: "지적" } },
  soldier2: { face: [0.49, 0.17, 0.25], given: "석희", full: "이석희", role: "휴가 나온 상병", folder: "Witness/이석희",
    emotions: { normal: "기본", nervous: "긴장", report: "보고", breakdown: "붕괴" } },
  camera: { face: [0.5, 0.31, 0.43], given: "호연", full: "정호연", role: "친구", folder: "Suspect/정호연",
    emotions: { normal: "기본", fear: "공포", denial: "부정", guilt: "죄책감" } },
  planner: { face: [0.5, 0.25, 0.4], given: "태경", full: "이태경", role: "총무", folder: "Witness/이태경",
    emotions: { normal: "기본", playful: "장난", serious: "진지", shocked: "충격", truth: "챕터2/진실", truth2: "챕터2/진실_의뢰" } },
  phone: { remote: true, face: [0.54, 0.37, 0.46], given: "재연", full: "김재연", role: "경찰 (영상통화)", folder: "Police/김재연",
    emotions: { normal: "기본", surprised: "놀람", report: "보고", sweating: "진땀" } },
  owner: { face: [0.52, 0.33, 0.44], given: "마두팔", full: "마두팔", role: "펜션 주인", folder: "Victim/마두팔",
    emotions: { normal: "기본" } }
};
