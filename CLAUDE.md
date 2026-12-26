# 덕몽재판 (Duck Attorney)

빌드 과정이 없는 정적 웹 게임입니다. `python -m http.server 8777`로 실행합니다.

작업 전에 [VERSIONING.md](VERSIONING.md)를 읽고 따릅니다. 특히 다음을 지킵니다.

- `main`에 합치면 바로 공개 배포됩니다. 브랜치에서 작업하고 PR을 올리며, 합치는 것은 명호가 결정합니다.
- 챕터1 파일(`tools/chapter1.lock.json`에 적힌 파일)은 명호가 챕터1 수정을 요청했을 때만 고칩니다.
- 챕터2는 `Scenario/chapter2/`에 만들고, 정식 공개 전까지 일반 플레이어에게 보이지 않게 합니다.
- 플레이어가 알 수 있는 변경은 `CHANGELOG.md`의 "다음 버전"에 적습니다.
- 커밋 제목은 한국어로, 앞에 대상을 붙입니다. 예: `챕터2: 1일차 심문 추가`, `챕터1: 오타 수정`, `공통: 저장 화면 개선`, `관리: 검사 추가`.
- 올리기 전에 `node tools/validate.js`, `node tools/check-chapter1.js`, `node tools/check-version.js`를 실행합니다.
