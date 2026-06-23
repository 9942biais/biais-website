# BIAIS 포트폴리오 업로드 자동화

이 문서는 Codex 또는 CLI에서 포트폴리오 반영 작업을 시작할 때 가장 먼저 읽는 루트 안내 문서다.

사용자가 다음과 같이 요청하면 에이전트는 이 문서를 기준으로 작업을 시작한다.

```text
포트폴리오 사이트에 반영할 작업을 시작하자
```

## 기본 원칙

`upload-portfolio/inbox/`는 사람이 새 프로젝트 자료를 넣는 입력 공간이다.

브라우저의 HTML, CSS, JS가 이 폴더를 직접 스캔해서 자동 업데이트하지 않는다. 에이전트가 `upload-portfolio/inbox/`를 읽고, 홈페이지가 읽을 수 있는 데이터와 이미지 경로로 변환한다.

현재 홈페이지의 실제 포트폴리오 데이터는 `js/projects-data.js`에 있다. 프로젝트 이미지 렌더링이 필요하면 `js/app.js`의 placeholder 렌더링 구조도 함께 확장해야 한다.

## 사용자가 준비할 위치

새 프로젝트 자료는 다음 경로에 넣는다.

```text
upload-portfolio/inbox/
```

프로젝트마다 숫자와 프로젝트명을 포함한 폴더를 만든다.

```text
upload-portfolio/inbox/01-project-name/
upload-portfolio/inbox/02-project-name/
```

권장 폴더 구조는 다음과 같다.

```text
upload-portfolio/inbox/01-project-name/
  project-intake.md
  final/
  process/
  references/
```

각 폴더의 의미는 다음과 같다.

| 폴더 | 용도 |
|---|---|
| `final/` | 최종 결과물 이미지 또는 파일 |
| `process/` | 스케치, 시안, 도면, 프로토타입 등 과정 자료 |
| `references/` | 조사, 레퍼런스, 무드보드 자료 |
| `project-intake.md` | 사람이 아는 정보를 적는 입력 문서 |

## 최소 준비물

최소한 다음 네 가지가 있으면 작업을 시작할 수 있다.

1. 프로젝트명
2. 최종 결과물 이미지 또는 파일
3. 실제 의뢰 내용 한 줄
4. 공개 가능한 범위

나머지 항목은 에이전트가 결과물을 분석해 초안을 만들고, 확인이 필요한 부분만 사용자에게 묻는다.

## 에이전트 시작 순서

에이전트는 작업 시작 시 다음 순서로 확인한다.

1. `PORTFOLIO_UPLOAD.md`를 읽는다.
2. `upload-portfolio/README.md`를 읽는다.
3. `agents/portfolio-automation/README.md`를 읽는다.
4. `agents/portfolio-automation/case-study-schema.md`를 읽는다.
5. `agents/portfolio-automation/human-input-process.md`를 읽는다.
6. `agents/portfolio-automation/agent-workflow.md`를 읽는다.
7. `upload-portfolio/inbox/`에 프로젝트 폴더가 있는지 확인한다.

프로젝트 폴더가 여러 개면 어떤 프로젝트부터 처리할지 사용자에게 확인한다.

## 에이전트 작업 흐름

새 프로젝트 하나를 반영할 때는 다음 흐름을 따른다.

1. 입력 폴더 확인
2. 인간 입력 문서 확인
3. 최종 결과물 및 과정 자료 확인
4. 비어 있는 정보와 확인 필요 항목 안내
5. 최종 결과물 분석
6. 케이스 스터디 텍스트 작성
7. 단계별 이미지 기획 및 생성
8. 이미지 파일을 공개용 assets 경로로 정리
9. `js/projects-data.js` 반영
10. 필요하면 `js/app.js` 이미지 렌더링 확장
11. 화면 및 내용 검수
12. 반영 완료 기록 작성

## 출력 위치

최종적으로 홈페이지가 사용할 이미지는 다음 경로에 둔다.

```text
assets/portfolio/{project-id}/
```

자동화 중간 산출물은 다음 경로에 둔다.

```text
upload-portfolio/generated/{project-id}/
```

반영 완료 기록은 다음 경로에 둔다.

```text
upload-portfolio/published/{project-id}.md
```

## 주의사항

- 에이전트는 원본 자료를 임의로 삭제하지 않는다.
- 클라이언트명, 내부 수치, 미공개 제품명은 공개 가능 여부를 확인해야 한다.
- 성과 수치는 근거가 있을 때만 사용한다.
- 생성 이미지는 실제 납품물로 오해되지 않도록 관리한다.
- 템플릿 구조가 바뀐 경우 `agents/portfolio-automation/case-study-schema.md`를 먼저 갱신한다.
