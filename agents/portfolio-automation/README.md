# Portfolio Automation

이 폴더는 최종 결과물을 기반으로 BIAIS 포트폴리오 케이스 스터디를 자동 생성하기 위한 기준 문서와 에이전트 역할 문서를 담는다.

핵심 원칙은 다음과 같다.

1. `portfolio.html`과 `js/projects-data.js`에서 확인된 포트폴리오 구조를 고정 스키마로 사용한다.
2. 사람이 직접 기입한 정보는 최우선 근거로 사용한다.
3. 기입되지 않은 항목만 최종 결과물을 읽고 분석해서 보완한다.
4. 분석, 작성, 이미지 생성, 데이터 반영, 검수를 단계별로 분리한다.
5. 생성된 내용은 단순 홍보 문구가 아니라 문제 탐색부터 최종 결과까지 이어지는 아카이브형 케이스 스터디여야 한다.

## 문서 구성

- `case-study-schema.md`: 포트폴리오 데이터 구조와 단계별 작성 기준
- `human-input-process.md`: 사람이 먼저 기입할 정보와 빈칸 보완 규칙
- `agent-workflow.md`: 전체 자동화 흐름과 에이전트 실행 순서
- `01_template_schema_guard.md`: 템플릿 및 스키마 변경 감지 에이전트
- `02_human_input_collector.md`: 인간 입력 수집 및 정규화 에이전트
- `03_final_output_analyzer.md`: 최종 결과물 분석 에이전트
- `04_case_study_writer.md`: 케이스 스터디 텍스트 작성 에이전트
- `05_image_planner_generator.md`: 단계별 이미지 기획 및 생성 에이전트
- `06_page_data_integrator.md`: 페이지 데이터 반영 에이전트
- `07_quality_review.md`: 최종 검수 에이전트

## 운영 폴더

실제 프로젝트 자료는 이 폴더가 아니라 프로젝트 루트의 `upload-portfolio/` 아래에 둔다.

- `upload-portfolio/inbox/`: 새 프로젝트 자료 입력
- `upload-portfolio/templates/project-intake.md`: 사람이 작성할 입력 양식
- `upload-portfolio/generated/`: 생성 이미지와 중간 산출물
- `upload-portfolio/published/`: 반영 완료 기록
- `assets/portfolio/`: 홈페이지가 참조할 공개용 이미지

Codex 또는 CLI에서 사용자가 "포트폴리오 사이트에 반영할 작업을 시작하자"라고 말하면, 에이전트는 루트의 `PORTFOLIO_UPLOAD.md`를 먼저 읽고 이 폴더의 기준 문서를 이어서 읽는다.

## 기본 실행 순서

1. 스키마 기준 확인
2. 인간 입력 수집
3. 최종 결과물 분석
4. 케이스 스터디 작성
5. 이미지 기획 및 생성
6. 페이지 데이터 반영
7. 품질 검수

템플릿이나 데이터 구조가 바뀌지 않았다면 `01_template_schema_guard.md`는 매번 상세 분석을 수행하지 않고 변경 여부만 확인한다.
