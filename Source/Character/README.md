# 캐릭터 이미지 명명 규칙

캐릭터 이미지는 아래 경로 규칙을 사용합니다.

`Source/Character/<Role>/<실명>/<표정>.png`

- 기본 표정은 반드시 `기본.png`로 저장합니다.
- 추가 표정은 짧고 일관된 한국어 이름을 사용합니다. 예: `놀람.png`, `무시.png`, `지적.png`
- `배경제거`, `투명 배경 PNG`, 번호 같은 제작 단계 표기는 최종 파일명에 넣지 않습니다.
- 같은 캐릭터의 이미지는 역할과 실명 폴더를 새로 만들지 않고 기존 폴더에 추가합니다.

## 현재 시나리오 키

| 시나리오 키 | 캐릭터 | 이미지 폴더 |
| --- | --- | --- |
| `judge` | 한승원 | `Judge/한승원` |
| `defense` | 김동우 | `Attorney/김동우` |
| `prosecutor` | 이명호 | `Prosecutor/이명호` |
| `witness` | 이석희 | `Witness/이석희` |
| `assistant`, `witness2` | 이태경 | `Witness/이태경` |
| `police` | 김재연 | `Police/김재연` |
| `victim`, `victim1` | 손진명 | `Victim/손진명` |
| `victim2` | 송진규 | `Victim/송진규` |
| `defendant`, `suspect` | 정호연 | `Suspect/정호연` |

새 캐릭터나 표정을 추가하면 `index.html`의 `CHARACTERS`에도 같은 경로를 등록해야 게임에서 사용할 수 있습니다.

## 감정 키 (시나리오 노드의 `emotion` 값)

노드에 `"emotion"` 값을 넣으면 해당 표정 이미지가 표시됩니다. 매핑에 없는 값은 자동으로 `기본.png`로 대체됩니다.

| 캐릭터 | 사용 가능한 `emotion` 키 → 이미지 |
| --- | --- |
| `judge` 한승원 | `normal`→기본, `surprised`→놀람, `angry`→격노, `think`→숙고 |
| `defense` 김동우 | `normal`→기본, `surprised`→놀람, `determined`→결의, `objection`→이의제기 |
| `prosecutor` 이명호 | `normal`→기본, `surprised`→놀람, `dismissive`→무시, `point`→지적 |
| `witness` 이석희 | `normal`→기본, `nervous`→긴장, `report`→보고, `breakdown`→붕괴 |
| `assistant`/`witness2` 이태경 | `normal`→기본, `playful`→장난, `serious`→진지, `shocked`→충격 |
| `police` 김재연 | `normal`→기본, `surprised`→놀람, `report`→보고, `sweating`→진땀 |
| `victim`/`victim1` 손진명 | `normal`→기본, `fear`→공포, `anger`→분노, `appeal`→호소, `lighting`→담배 점화 3단계, `smoking`→담배 점화, `laugh`→최후의 웃음, `sneer`→최후의 비웃음 |
| `victim2` 송진규 | `normal`→기본, `discovery`→발견, `point`→지적, `deduce`→추리 |
| `defendant`/`suspect` 정호연 | `normal`→기본, `fear`→공포, `denial`→부정, `guilt`→죄책감 |
