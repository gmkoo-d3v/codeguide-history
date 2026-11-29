# 공개 변경 기록과 확인 방법

[← CodeGuide History](../README.md)

2026-10-29까지 정리한 공개 저장소와 주요 변경 기록입니다. 초기 로컬 자료는 별도로 구분했습니다. 커밋 수나 파일 수를 개발 성과의 지표로 사용하지 않습니다.

## 저장소

| 저장소 | 단계 | 공개 |
|---|---|---|
| [codeguide](https://github.com/gmkoo-d3v/codeguide) | 3·4단계, 지금의 CodeGuide | 공개 |
| [ai-cli-tools](https://github.com/gmkoo-d3v/ai-cli-tools) | 1단계의 위임 스킬 | 공개 |
| 팀 프로젝트 문서 보관본 | 2단계 | 비공개. [문서의 역할과 구조](../exhibits/project-docs-system/EXHIBIT.md)를 요약했습니다. |

<details>
<summary>주요 커밋 펼쳐 보기</summary>

## 주요 커밋

| 날짜 | 커밋 | 바뀐 것 |
|---|---|---|
| 2025-10-27 | [`9680ffa`](https://github.com/gmkoo-d3v/ai-cli-tools/commit/9680ffa6cc3f50a48eb63f291344be06e87ba631) | ai-cli-tools 첫 커밋: 위임 스킬과 CLI 참조 파일 |
| 2026-03-24 | [`d03007e`](https://github.com/gmkoo-d3v/codeguide/commit/d03007e) | CodeGuide 첫 커밋: 스크립트로 된 docs 수명주기, 테스트 52개 |
| 2026-04-11 | [`2acd147`](https://github.com/gmkoo-d3v/codeguide/commit/2acd147) | Evolution 목록이 있는 README, 감독 설계자 계약, 오케스트레이션 플래그 |
| 2026-04-13 | [`f8ad2f6`](https://github.com/gmkoo-d3v/codeguide/commit/f8ad2f6) | 외부 계획 리뷰 래퍼 |
| 2026-04-15 | [`a2ed6e1`](https://github.com/gmkoo-d3v/codeguide/commit/a2ed6e1) | shadow 그래프 어휘와 읽기 경로 |
| 2026-04-28 | [`d8cbf2e`](https://github.com/gmkoo-d3v/codeguide/commit/d8cbf2e), [`a2f32b5`](https://github.com/gmkoo-d3v/codeguide/commit/a2f32b5), [`f4380fc`](https://github.com/gmkoo-d3v/codeguide/commit/f4380fc) | Markdown 핸드오프 파일, MCP·Serena·메모리 도구 계약 |
| 2026-05-01 | [`802f3d0`](https://github.com/gmkoo-d3v/codeguide/commit/802f3d0), [`8ed1c99`](https://github.com/gmkoo-d3v/codeguide/commit/8ed1c99) | shadow 증거 프로브와 리뷰 큐 |
| 2026-05-13 ~ 05-15 | [`5106fe9`](https://github.com/gmkoo-d3v/codeguide/commit/5106fe9), [`feb82ec`](https://github.com/gmkoo-d3v/codeguide/commit/feb82ec), [`cbea6cf`](https://github.com/gmkoo-d3v/codeguide/commit/cbea6cf) | 위험 사전 점검(risk preflight), 리뷰 게이트, 오케스트레이션 기록(ORCH) |
| 2026-05-28 ~ 05-29 | [`bf7f602`](https://github.com/gmkoo-d3v/codeguide/commit/bf7f602), [`5b22d82`](https://github.com/gmkoo-d3v/codeguide/commit/5b22d82), [`a75e2b6`](https://github.com/gmkoo-d3v/codeguide/commit/a75e2b6), [`ae765a3`](https://github.com/gmkoo-d3v/codeguide/commit/ae765a3) | `SKILL.md` 290 → 148 → 56줄, 정책을 참조 문서로 추출 |
| 2026-05-29 | [`b80492b`](https://github.com/gmkoo-d3v/codeguide/commit/b80492b) | 옛 룰북 파일을 주제별로 재편 |
| 2026-05-31 | [`166c844`](https://github.com/gmkoo-d3v/codeguide/commit/166c844) | 외부 리뷰의 advisory 대기 게이트 |
| 2026-07-03 | [`b7284b0`](https://github.com/gmkoo-d3v/codeguide/commit/b7284b0) | 교차 벤더 적대적 리뷰 자동화 |
| 2026-07-10 | [`d55f157`](https://github.com/gmkoo-d3v/codeguide/commit/d55f157), [`7deaa6b`](https://github.com/gmkoo-d3v/codeguide/commit/7deaa6b), [`d3887d5`](https://github.com/gmkoo-d3v/codeguide/commit/d3887d5) | 소스 루트와 docs 루트 분리, 세션 복구 정보(`resume_*` 필드), 내용 기준 shadow 신선도 |
| 2026-07-11 | [`aaa667a`](https://github.com/gmkoo-d3v/codeguide/commit/aaa667a), [`cbb58ee`](https://github.com/gmkoo-d3v/codeguide/commit/cbb58ee), [`6440927`](https://github.com/gmkoo-d3v/codeguide/commit/6440927) | 계약 분할, 모듈형 검증기와 규칙 id |
| 2026-08-02 | [`696a673`](https://github.com/gmkoo-d3v/codeguide/commit/696a673), [`0d466e1`](https://github.com/gmkoo-d3v/codeguide/commit/0d466e1) | shadow 문서에서 결정으로 가는 근거 링크, 실패할 수 있게 고친 테스트 |
| 2026-08-03 | [`cfc03e6`](https://github.com/gmkoo-d3v/codeguide/commit/cfc03e6) | 모듈을 고르는 한 줄 요약(selection summary) |
| 2026-10-22 ~ 10-23 | [`13a1597`](https://github.com/gmkoo-d3v/codeguide/commit/13a1597), [`1b8b860`](https://github.com/gmkoo-d3v/codeguide/commit/1b8b860) | fail-closed 시작 게이트, plan·request 해시 결합 |
| 2026-10-24 | [`59a2c3f`](https://github.com/gmkoo-d3v/codeguide/commit/59a2c3f) | 문서 구조 예시를 생성한 기준 커밋 |
| 2026-10-29 | [`aab30bc`](https://github.com/gmkoo-d3v/codeguide/commit/aab30bc) | 이 문서들이 기준으로 삼은 마지막 커밋 |

</details>

## 뉴스 판단 설정 검증

주식 분석 프로젝트 `llm_stock`의 2026-08-23 작업 기록을 요약했습니다.

| 확인 대상 | 방법과 결과 |
|---|---|
| 자동 테스트 | Java 단위 테스트 73건, 테스트용 PostgreSQL 통합 테스트 6건, 프런트엔드 계약 테스트 48건이 통과했습니다. |
| 개발 환경 저장 | 대체 API를 한 단계로 저장해 응답·재조회·DB 값이 일치하는지 확인했습니다. 세 단계를 요청하면 서버가 HTTP 400을 반환했습니다. |
| 설정 화면 | 로그인한 브라우저에서 티어별 대체 API와 두 단계 상한을 확인했고, 실제 공급자의 모델 목록을 조회했습니다. |

이날 확인한 범위는 설정의 저장과 표시까지입니다. 화면에서 저장한 설정으로 CLI 사용량 소진 후 실제 뉴스 판단까지 완료되는지는 후속 검증 항목입니다.

## 날짜 읽는 법

날짜는 커밋 날짜를 기준으로 적었습니다. 날짜가 남아 있지 않은 자료는 내용으로 순서를 정했습니다. 저장소를 자주 지우던 무렵의 첫 커밋 날짜는 "늦어도 이때는 있었다"는 뜻으로 읽습니다.

## 날짜 없는 보관 자료

Git 이력 없이 남아 있는 초기 자료입니다.

- `ai-cli-tools` 확장판(`SKILL.md` 828줄): [초기 스킬 설명](../exhibits/ai-cli-tools/EXHIBIT.md)
- `claude-orchestrator`, `claude-orchestrator-v2`, `climode`: [초기 변형 설명](../exhibits/early-orchestration-variants/EXHIBIT.md)
- 옛 `codeguide` 룰북이 들어 있는 스킬 폴더 스냅샷
- 새 CodeGuide의 초기 상태가 들어 있는 스킬 폴더 스냅샷: 첫 커밋 [`d03007e`](https://github.com/gmkoo-d3v/codeguide/commit/d03007e)의 파일 59개에서 `.gitignore`를 뺀 것과 이름이 같은 파일 58개(그중 16개는 내용이 다릅니다)

## 커밋 해시

커밋 해시는 공개된 `main` 기준입니다. 공개 전에 이력을 정리했고, 커밋 날짜와 커밋 작성자 정보는 그대로입니다. 2026-05-28의 [`bf7f602`](https://github.com/gmkoo-d3v/codeguide/commit/bf7f602)까지 가장 오래된 커밋 29개는 정리 전과 해시가 같습니다.

## 직접 확인하기

CodeGuide 저장소를 clone한 뒤 아래 명령으로 당시 변경을 확인할 수 있습니다. 집계 기준은 이동하는 main이 아닌 aab30bc로 고정했습니다.

```bash
git show --stat d03007e                                  # 첫 커밋, 파일 59개
git rev-list --count d03007e..aab30bc                       # 그 뒤 커밋 164개
git rev-list --count --grep='^Co-Authored-By' aab30bc       # 공동 작성자 표기가 있는 커밋 96개
git show bf7f602:SKILL.md | wc -l                        # 290줄
git show ae765a3:SKILL.md | wc -l                        # 56줄
git show 13a1597 --format=%B --no-patch                  # 게이트 결함 목록
```

ai-cli-tools 저장소에서는 `git show --stat 9680ffa`가 첫 커밋의 파일 목록을, `git log --format='%h %ad %s' --date=short`가 커밋 둘을 보여줍니다.

공개 범위는 [발전사 자료 안내](../README.md#이-발전사의-자료)에 있습니다.
