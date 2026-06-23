# Upload Portfolio

이 폴더는 새 포트폴리오 프로젝트 자료를 넣고, 에이전트가 홈페이지 반영 작업을 진행하기 위한 운영 공간이다.

에이전트의 기준 문서는 `agents/portfolio-automation/`에 있고, 사용자가 준비하는 실제 프로젝트 자료는 이 폴더 아래에 둔다.

## 폴더 구조

```text
upload-portfolio/
  inbox/
  generated/
  published/
  templates/
```

| 폴더 | 용도 |
|---|---|
| `inbox/` | 새로 반영할 프로젝트 자료 입력 |
| `generated/` | 생성 이미지와 중간 산출물 |
| `published/` | 홈페이지 반영 완료 기록 |
| `templates/` | 사람이 작성할 입력 양식 |

## 새 프로젝트 준비 방법

1. `inbox/` 안에 `01-project-name` 형식의 폴더를 만든다.
2. `templates/project-intake.md`를 복사해 프로젝트 폴더 안에 넣는다.
3. `project-intake.md`에 아는 내용만 작성한다.
4. 최종 결과물은 `final/` 폴더에 넣는다.
5. 과정 자료는 `process/` 폴더에 넣는다.
6. 레퍼런스나 조사 자료는 `references/` 폴더에 넣는다.
7. Codex 또는 CLI에서 "포트폴리오 사이트에 반영할 작업을 시작하자"라고 요청한다.

## 프로젝트 폴더 예시

```text
upload-portfolio/inbox/01-komorebi-tea/
  project-intake.md
  final/
    package-front.jpg
    package-family.jpg
  process/
    logo-sketch.jpg
    package-dieline.pdf
  references/
    moodboard.jpg
```

## 반영 방식

`inbox/`에 자료를 넣는 것만으로 홈페이지가 자동 변경되지는 않는다.

에이전트가 `inbox/`를 읽고 다음 작업을 수행해야 한다.

- 프로젝트 정보를 `js/projects-data.js` 스키마에 맞게 작성
- 이미지를 `assets/portfolio/{project-id}/`로 정리
- 필요한 경우 `js/app.js`의 이미지 렌더링 구조 확장
- 최종 화면 검수

## 원본 보존

`inbox/`의 원본 자료는 임의로 삭제하지 않는다.

작업 완료 후에는 반영 기록을 `published/`에 남기고, 필요하면 사용자 확인 후 원본 폴더를 정리한다.
