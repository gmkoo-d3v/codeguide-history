# CodeGuide 문서 구조 예시

[← 발전사 참고 자료](../README.md) · [03 문서 자동화](../../timeline/03-codeguide-foundation.md)

- 상태: Illustrative Skeleton
- 단계: 3, 4
- 생성일: 2026-10-26. CodeGuide 저장소 [`59a2c3f`](https://github.com/gmkoo-d3v/codeguide/commit/59a2c3f)의 scaffold 스크립트(`scripts/init_docs_scaffold.sh`)로 빈 디렉터리에 만든 골격입니다.
- 성격: 위 커밋의 스크립트로 생성한 빈 골격이며, 일반 템플릿만 들어 있습니다. `last_updated` 값은 생성일입니다.
- 언어: `generated/` 아래 파일은 스크립트가 영어로 만든 출력이라 그대로 두었습니다.

## 파일

| 파일 | 용도 |
|---|---|
| [tree.txt](./tree.txt) | 스크립트가 만드는 모든 파일(28개) |
| [generated/AGENTS.md](./generated/AGENTS.md), [generated/CLAUDE.md](./generated/CLAUDE.md) | 프로젝트 루트에 에이전트 계열마다 두는 짧은 라우터 |
| [generated/docs/DOC-GOVERNANCE.md](./generated/docs/DOC-GOVERNANCE.md) | 스크립트가 모든 프로젝트에 쓰는 거버넌스 요약 |
| [generated/docs/task/](./generated/docs/task/) | task 템플릿, task 색인, 프로젝트 사전 |
| [generated/docs/decisions/](./generated/docs/decisions/) | decision 템플릿(5축)과 decision 색인 |
| [generated/docs/plan/PLAN-template.md](./generated/docs/plan/PLAN-template.md) | 계획 템플릿 |
| [generated/docs/report/LLM-REVIEW-template.md](./generated/docs/report/LLM-REVIEW-template.md) | 평가자 보고서 템플릿 |
| [generated/docs/orchestration/_templates/ORCH.md](./generated/docs/orchestration/_templates/ORCH.md) | 허용 값이 적힌 오케스트레이션 기록 템플릿 |
| [generated/docs/shadow/](./generated/docs/shadow/) | shadow 그래프의 최상위 라우터, global 문서, 버킷 색인 하나 |

생성 당시 평가자 보고서 템플릿에는 `review_style`이 두 줄로 들어갔습니다. 첫 줄에는 기본값 `standard`가, 다음 줄에는 선택지 `standard | adversarial`이 적혀 있습니다.

나머지 파일(이슈 템플릿, 정책 파일 셋, 보안 메모, 프롬프트 템플릿, 버킷 색인 넷)은 `tree.txt`에 목록으로 적었습니다.

## 읽는 법

docs 트리는 작은 역할 묶음이고, 역할마다 파일 형태가 정해져 있습니다.

```text
docs/
  task/            무엇을 하고 있고 어떤 상태인가 (task-index.md가 유일한 장부)
  decisions/       왜 그렇게 골랐는가 (5축: Why, What, How, Where, Verify)
  plan/            버전이 있는 계획 (덮어쓰지 않습니다)
  report/          계획에 대한 평가자 보고서
  orchestration/   누가 무엇을 했는가: 위임 기록과 핸드오프 파일
  shadow/          라우팅 계층: router -> bucket index -> unit overview -> concern leaf
  issues/          결함 (풀 리퀘스트처럼 등록하고 해결합니다)
```

[프로젝트 문서 체계](../project-docs-system/EXHIBIT.md)의 2단계 구성과 견주어 읽을 수 있습니다. 2단계에서는 AI가 개별 파일을 갱신하며 상태와 결정, 다음에 읽을 맥락을 남겼습니다. 이후에는 공통 필드와 검사 스크립트를 더해 같은 정보를 일관되게 관리하도록 구성했습니다.

## 예시에서 확인할 수 있는 것

이 페이지는 문서 골격의 발췌본입니다. 예시 라우터에서 참조하는 세션 재개·외부 CLI 계약은 [CodeGuide 본체](https://github.com/gmkoo-d3v/codeguide)에서 확인할 수 있습니다.

이 파일들은 기록할 항목과 문서 사이의 관계를 보여줍니다. 템플릿이 존재한다는 사실과 실제 작업에서 규칙을 지켰다는 사실은 별개입니다. 스크립트가 검사하는 조건과 에이전트에게 문서로 안내하는 행동 규칙도 구분해 읽어야 합니다.

[04 검증과 인수인계](../../timeline/04-current-codeguide.md)
