# CodeGuide — AI 협업 방식의 발전사

**CodeGuide History · `codeguide-history`**


[← 포트폴리오로 돌아가기](https://github.com/gmkoo-d3v/portfolio)

<!-- [GitHub Pages에서 포트폴리오 보기](https://gmkoo-d3v.github.io/codeguide-history/) -->

AI와 작업할 때 세션이 바뀌면 지난 결정과 그 이유를 다시 설명해야 했습니다. CodeGuide는 AI에게 일을 나누어 맡기던 초기 규칙에서 출발해, 다음 세션이 이전 작업의 결정과 검증 결과를 이어받을 수 있는 도구로 발전했습니다.

![AI 역할 분담, 프로젝트 기록, 문서 관리 스크립트, 검증과 인수인계로 이어지는 CodeGuide History](./images/codeguide-evolution.png)

[01 역할 분리](./timeline/01-ai-cli-orchestration.md) · [02 프로젝트 기록](./timeline/02-project-docs-and-context.md) · [03 문서 자동화](./timeline/03-codeguide-foundation.md) · [04 검증과 인수인계](./timeline/04-current-codeguide.md)

[현재 CodeGuide 한눈에 보기 · 슬라이드 4장](#현재-codeguide-한눈에-보기) · [CodeGuide 사용법·소스 코드](https://github.com/gmkoo-d3v/codeguide) · [초기 AI CLI 스킬](https://github.com/gmkoo-d3v/ai-cli-tools)

## 제 역할과 CodeGuide의 기능

4단계에서 저는 원하는 결과와 판단 기준을 제시하고 결과물을 직접 사용하고 테스트했습니다. 작업 도중 예상과 다른 결과가 나오면 AI와 원인을 논의하고 다음 작업의 범위를 정했습니다. 계획과 리뷰, 코드와 문서의 작성·수정, 자동 검증과 인수인계는 AI가 맡았습니다.

한 예로, 뉴스 판단에 어떤 모델이 쓰이는지를 두고 AI의 설명과 실제 설정이 달랐습니다. 저는 개발 DB에서 적용 중인 설정을 확인한 뒤, 운영자가 화면에서 판단 난이도별 대체 API를 고를 수 있도록 작업 범위를 정했습니다. [뉴스 판단 설정에서 내린 결정](./timeline/04-current-codeguide.md#news-settings)

| 기능 | CodeGuide의 동작 |
|---|---|
| 역할과 작업 범위 | 감독·구현·리뷰 역할을 나누고, 위임한 작업과 결과를 연결 |
| 프로젝트 기록 | 작업 상태, 설계 결정, 다음에 읽을 문서를 파일로 관리 |
| 반복 작업 자동화 | 문서 구조 생성, 색인 정리, 필수 항목과 정합성 검사 |
| 검증과 인수인계 | 계획·요청의 변경 여부 확인, 리뷰 근거 검사, 다음 세션의 재개 정보 기록 |

## 현재 CodeGuide 한눈에 보기

[CodeGuide 스킬 저장소 · 사용법과 소스 코드](https://github.com/gmkoo-d3v/codeguide)

### 1. 어떤 문제를 풀었나

![새 AI 세션에서 작업 맥락을 복원하기 위해 남기는 기록과 프로젝트에서 맡은 역할](./slides/slide-1.png)

### 2. 다음 세션은 어디서 이어가나

![지금 할 일은 Task, 시스템 구조는 Shadow, 선택의 이유는 Decision에 기록하는 방식](./slides/slide-2.png)

### 3. 리뷰를 통과하려면 어떤 근거가 필요한가

![리뷰가 필요한 작업에서 요청·응답·계획을 대조해 다음 단계로 진행하거나 중단하는 흐름](./slides/slide-3.png)

### 4. 무엇을 어디까지 검증했나

![2026년 10월 29일 선별 실험 결과. 반복 테스트 250회 통과, 부적합 승인 28건 차단, 대규모 입력 테스트 20회 통과](./slides/slide-4.png)

[측정 조건과 원시 로그 확인](https://github.com/gmkoo-d3v/codeguide/tree/aab30bc/case-studies/evidence/08-portfolio-metrics-20261029)

## 네 번의 변화

### [01. AI에게 역할 나누기](./timeline/01-ai-cli-orchestration.md)

초기 스킬에서 Claude는 계획을 세우고 작업에 맞춰 Codex 또는 Gemini CLI에 구현을 맡기는 감독자였습니다. 결과를 받아 검토하는 일도 Claude의 역할이었습니다. 프로젝트의 결정과 맥락을 다음 작업으로 이어가는 일은 다음 단계의 과제로 남았습니다.

### [02. 프로젝트에 기억 남기기](./timeline/02-project-docs-and-context.md)

AI가 작업 내용과 결정을 진입 문서, 현재 상태 요약, 결정 기록에 남기고 갱신하도록 했습니다. 새 세션의 AI는 이 기록을 먼저 읽고 이어서 작업했습니다. 파일마다 반복하던 갱신과 점검은 다음 단계에서 공통 도구로 옮겼습니다.

### [03. 반복 작업을 도구로 만들기](./timeline/03-codeguide-foundation.md)

기본 문서 생성, 상태·색인 갱신, 필수 항목 점검을 공통 스크립트가 처리하기 시작했습니다. 검사 규칙에는 회귀 테스트가 추가됐습니다. 다음 과제는 문서에 남은 기록으로 실제 작업이 어디까지 끝났는지 확인하는 일이었습니다.

### [04. 근거를 확인하는 협업으로](./timeline/04-current-codeguide.md)

AI가 수행하는 계획·리뷰·구현·검증·인수인계에 담당 범위와 작업 근거를 연결했습니다. 리뷰 당시의 계획과 요청이 바뀌었는지 확인하고, 필요한 근거를 갖춘 뒤 상태를 전환하도록 보완했습니다. 저는 요청과 방향을 제시하고, 진행 중 필요한 판단을 함께 논의하며 결과를 직접 테스트했습니다.

## 설계에서 배운 점

역할을 나누는 규칙만으로는 프로젝트의 맥락이 이어지지 않았고, 문서를 남기는 것만으로는 최신 상태를 유지하기 어려웠습니다. 형식 검사를 통과한 기록에도 실제 작업의 근거가 필요했습니다. 각 단계에서 남은 문제를 다음 설계의 출발점으로 삼았습니다.

CodeGuide가 검사하는 범위는 정해진 기록과 실행 조건입니다. 코드의 정확성과 설계의 적절성은 테스트와 리뷰를 통해 계속 확인해야 합니다.

[단계별 설계 비교](./architecture/evolution.md) · [문서 구조 예시](./exhibits/codeguide-skeleton/EXHIBIT.md) · [회귀 테스트 반복 실행과 변조된 리뷰 근거 차단 실험](https://github.com/gmkoo-d3v/codeguide/blob/aab30bc/case-studies/portfolio-metrics-2026-10-29.md)

## 이 발전사의 자료

초기 작업은 주로 로컬 파일로 남아 있습니다. 보관 자료, 이후의 Git 기록, 당시 작업에 대한 제 설명을 함께 바탕으로 정리했습니다. 커밋 날짜는 Git 기록 그대로 적었고, 날짜가 없는 자료는 날짜 없이 구분해 두었습니다.

대문 이미지는 발전 과정을 설명하기 위해 제작한 인포그래픽입니다. 비공개 자료는 원문 대신 문서의 역할과 구조를 설명합니다. 상세 변경 기록은 2026-10-29까지 정리한 자료를 기준으로 하며, 최신 사용법은 CodeGuide 저장소에서 확인할 수 있습니다.

[발전사 참고 자료](./exhibits/README.md) · [공개 변경 기록과 확인 방법](./sources/appendix.md)
