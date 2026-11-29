# 초기 오케스트레이션 변형

[← 발전사 참고 자료](../README.md) · [01 역할 분리](../../timeline/01-ai-cli-orchestration.md)

상태: Historical Snapshot · 날짜 없는 로컬 보관본

초기에는 같은 작업을 맡겨도 결과를 확인하는 주체가 달라질 수 있었습니다. 감독자가 직접 검사하는 방식과 실행자가 먼저 점검한 뒤 보고하는 방식을 규칙으로 정리했습니다. `climode`에는 CLI 호출과 결과 전달을 연결하는 서버·훅 코드가 남아 있습니다. 이 페이지는 보관된 설계를 설명합니다.

## 함께 읽기

| 변형 | 실행자의 결과를 누가 검증하는가 |
|---|---|
| claude-orchestrator | Claude가 실행이 끝난 뒤 관문 단계에서 검증합니다 |
| claude-orchestrator-v2 | 실행자가 먼저 점검하고, Claude가 그 보고서를 검토합니다 |
| ai-cli-tools 초기 버전(가장 오래된 보관본, 저장소 첫 커밋 2025-10-27) | Claude가 항목 세 개를 짚는 검토 단계 하나로 검증합니다 |
| ai-cli-tools 확장판(날짜 없음) | Claude가 나열된 기준으로 직접 검사하며, 검토는 위임하지 않는다고 적혀 있습니다 |

이 질문은 이후 단계로 이어집니다. 지금의 CodeGuide에서는 리뷰어가 결함을 찾는 역할을 맡고, 외부 리뷰는 증거 묶음이 완전할 때만 인정됩니다. 이 내용은 [04 검증과 인수인계](../../timeline/04-current-codeguide.md)에서 이어집니다.


<details>
<summary>보관 파일 목록과 해시 보기</summary>

아래 해시는 보관본의 동일성을 확인하기 위한 값입니다.

## 변형 1: claude-orchestrator

| 항목 | 값 |
|---|---|
| 형태 | Claude가 지휘자이고, Gemini나 Codex는 명령을 "precisely without re-architecting"(소개 글에서) 수행하는 연주자입니다 |
| 단계 | 4개: ANALYZE, COMMAND, EXECUTE, VALIDATE & GATE(Claude가 검증) |
| 표준 | SOLID, MVC Model 2, AOP |
| 파일 | `SKILL.md`(457줄), `references/aop-mvc-solid.md`(937줄) |
| sha256 `SKILL.md` | `a1bb6416c9591e460d67dd01403c1c4f2e172c0e32a131e5f9ccfb1a945bba72` |
| sha256 `aop-mvc-solid.md` | `cd85bbea7af0c16afef8ae65d9fd4a2253af0802bd4875352cfc5c7208388b41` |
| 규칙을 지키게 하는 방법 | 지시문에 적은 글로 지키게 했습니다 |

## 변형 2: claude-orchestrator-v2

| 항목 | 값 |
|---|---|
| 형태 | Claude가 분석하고 지시하면, 실행자가 구현한 뒤 체크리스트로 자기 작업을 검증하고, Claude가 그 검증 보고서를 검토합니다 |
| 단계 | 4개: ANALYZE, COMMAND, EXECUTE + VALIDATE(실행자), REPORT(Claude) |
| 파일 | `SKILL.md`(213줄), `references/command-templates.md`(436줄), `validation-guide.md`(489줄), `task-types.md`(229줄) |
| sha256 `SKILL.md` | `45e22f0ef34bb1f312be84115cf937d028051308bd96f46343066c914afcdc72` |
| sha256 `command-templates.md` | `cdaa70ebea44e01c6d8a7f2474013f67045d1f24222add34ed21983152ac4056` |
| sha256 `validation-guide.md` | `192fd9fc4996698ceb5e8a92334ee161e30ac567db96271127a8bac2e506bd25` |
| sha256 `task-types.md` | `42418ecbc91c851c0c4c297b791667d46fd0d4215dd077be2a7e52299b66a1eb` |
| 규칙을 지키게 하는 방법 | 지시문에 적은 글로 지키게 했습니다 |

## 변형 3: climode

| 항목 | 값 |
|---|---|
| 형태 | 로컬 API 서버가 Gemini나 Codex CLI를 실행하고, 훅 클라이언트가 Claude의 JSON 명령을 받아 서버로 보내며, 결과는 검사를 위해 Claude에게 돌아갑니다(스킬 폴더 안내문의 설명) |
| 파일 | `mcp_server.py`(509줄), `claude_cli_hook.py`(753줄), `SKILL.md`(525줄), 참조 노트 5개, requirements 파일, `ref/` 폴더의 설계 노트 |
| sha256 `mcp_server.py` | `0d146532884848b81474c986912eb6e16016e7ff5d00d14343774ebe8580c428` |
| sha256 `claude_cli_hook.py` | `cec0400a1f95be985904cd9694bde62dfbc201a19813b7be8ada1f4ba3de2214` |
| sha256 `SKILL.md` | `2fa793331e195f0788d935392e6f3fe0e1ad056ac0cc43f68621dc6e86a3ba70` |
| 규칙을 지키게 하는 방법 | 명령 전달 코드가 남아 있습니다. 테스트 파일은 보관본에 없습니다 |


</details>
