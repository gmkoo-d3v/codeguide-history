# Docs Governance

## Required commands

- scripts/run_codeguide.sh <project-root> --mode auto
- scripts/doc_garden.sh <project-root> --task-id <TASK_ID>
- scripts/validate_docs.sh <project-root> --mode advisory
- scripts/validate_docs.sh <project-root> --mode strict (CI)

## Data safety

- Empty values never overwrite existing non-empty fields (use --allow-empty-overwrite to override).
- Axis values are only updated when explicitly provided (no generic defaults injected).
- task_id inference: explicit --task-id > branch pattern > latest task file > timestamp.
- In non-git mode with multiple active tasks, --task-id is required to avoid task mis-linking.

## Change scope

- docs-only (default): docs lifecycle + docs validation only.
- code-or-runtime: also runs user-provided commands via --runtime-test-cmd, --runtime-lint-cmd, --runtime-e2e-cmd.
- --runtime-allow-list is required in code-or-runtime mode.
- Runtime allow-list matching supports executable and executable+subcommand prefixes.
- Runtime commands with shell metacharacters are blocked.

## Docs root

- Docs live under the project root `docs/...`.
- The project root is the selected root; when invoked inside a git repository, scripts resolve it to the git root.
- Reusable skills projects are the narrow exception: if the resolved git root is a skill package with `SKILL.md` metadata, has no local `docs/`, and its parent already has `docs/`, scripts may use the parent as the system-of-record root.
- Do not create sibling `../docs`, `docs/<repo-name>`, or `docs/repos/<repo-name>` layers unless the user explicitly requests it.

## Shadow graph contract

- Keep shadow docs in English.
- Keep shadow docs in Markdown only.
- Do not add JSON sidecars.
- Do not auto-create unit overview docs or concern leaf docs during bootstrap.
- Treat `docs/shadow/project-shadow.md` as the top router only.
- Treat `docs/shadow/_global.md` as the optional side path for cross-unit facts.
- Treat `docs/shadow/<bucket>/_index.md` as unit membership only.
- Use typed buckets only:
  - `apps`
  - `services`
  - `packages`
  - `infra`
  - `data`
- Create `_deprecated/` and `_obsolete/` under `docs/shadow/` for archived bodies and obsolete material.
- Preserve this default read path:
  - `project-shadow.md -> <bucket>/_index.md -> <bucket>/<unit>/overview.md -> concern leaf`
- Give every bucket-index unit row a `selection_summary`: one line, 12 to 250 characters, saying what distinguishes that unit from its siblings. It must be a prefix of the referenced overview `unit_summary`, compared after trimming surrounding whitespace. It is the hop-2 field an agent reads to decide which overview is worth opening; the prefix relation is what makes the row checkable instead of decorative. There is no tag field — language and tooling facts are derivable from the code and answered by `rg`/Serena. Advisory validation checks `overview_doc` presence, `selection_summary` presence, single-line form, both length bounds, and the prefix.
- Declare rationale with the optional `linked_decisions` field on `unit_overview` and `concern_leaf` docs only: an inline comma list of repo-relative `docs/decisions/decision-<id>.md` capsules that currently govern the unit or concern. It is the "why" hop of the read path, taken only when the question is why; an absent or empty field is silent. Curate it (about five entries), do not accumulate history — `decision-index.md` is the full record. Advisory validation resolves each entry and warns on superseded targets; `scripts/shadow_rationale_report.py` derives the reverse direction on demand instead of storing backlinks. Field grammar and semantics live in the skill's `references/shadow-system-contract.md`.

## Shadow freshness

- Refresh affected shadow graph docs for same-session implementation changes before closing the task.
- External git-driven shadow refresh happens only when the user explicitly requests shadow update.
- Keep shadow docs routing-oriented instead of mirroring large code blocks.

## Orchestration contract

- Main thread is the supervising lead architect, not the primary implementer.
- Run main-thread risk preflight before sub-agents, external reviewers, or ping-pong loops.
- If preflight finds a safety, privacy, permission, destructive-action, external-side-effect, sensitive-data, scope, or user-decision gate, stop before delegation/external review until the user approves the exact next step.
- Record `risk_preflight_status`, `risk_preflight_recorded_by`, `risk_preflight_summary`, `approval_required`, `approval_ref`, and `approved_next_step` in `orchestration/<task-id>/ORCH.md`.
- `risk_preflight_recorded_by` must identify the main-thread supervising lead architect, not evaluator/tool identity such as `external-runner`; `approved` requires `approval_required: true`, a concrete `approval_ref`, and a concrete `approved_next_step`.
- Active tasks require `orchestration/<task-id>/ORCH.md`.
- Default orchestration is `execution_mode: solo`; `execution_mode: supervisor_subagents` or delegated/external review fields are available only after the preflight gate allows delegation.
- Orchestration rules still apply in `docs-only` work.
- Record `primary_author_tool` and `review_mode` for plan review routing.
- Treat `서브에이전트`, `서브 에이전트`, `subagent`, `subagents`, `sub-agent`, and `sub-agents` as the same sub-agent trigger.
- If `execution_mode: solo` is used, `delegation_note` must explain why sub-agent delegation was not practical.
- In strict mode, supervising-lead-architect/sub-agent ownership fields must be populated for `supervisor_subagents`.

## Native sub-agent review tier

- `review_mode: claude_subagents` runs review and analysis natively inside the current coding-agent session, without `config/ai_model_registry.json` or external runner scripts.
- Select the model tier from `risk_level`: `high`/`critical` use deep (`model: sonnet`); `low`/`medium`/unset use fast (`model: haiku`); an explicit user request for deep or fast analysis overrides that default.
- Native sub-agent spawning selects only a model (`sonnet` | `opus` | `haiku` | `fable`), not a separate reasoning-effort dial. Independent scopes may run in parallel; record the tier in `reviewer_agents`/`implementation_agents`.
- A project role-routing policy may supersede this default inside a full role-split pipeline. Record the applied policy and role assignment in `ORCH.md` `delegation_note`; keep this default for review legs outside that pipeline.

## Validation policy

- status/scope enum values are validated in both write phase and validation phase.
- Secret scan supports known key formats, quoted assignments, and yaml/env-style assignments.
- Add custom secret scan exclusions with --secret-scan-exclude-glob.

## Issue tracker contract

- Runtime defects are tracked like GitHub issues under `docs/issues/` (see `docs/issues/README.md` for the full lifecycle).
- The auditor (full-sweep inspection side) files issues in `docs/issues/current/` from `docs/issues/templates/ISSUE-template.md`; the fixer resolves them; the fixer must not self-verify.
- Closing an issue is PR-like: move the issue file to `docs/issues/resolved/`, write a paired `RESOLUTION-*.md` from `docs/issues/templates/RESOLUTION-template.md` with root cause, change summary, files changed, and verification evidence, and update both index READMEs.
- A close without a resolution doc, or a resolution doc without verification evidence from the running stack, is incomplete.
- Issue files are never deleted; history lives in `docs/issues/resolved/`. Recurred defects move back to `current/` with `status: reopened`.

## Docs lifecycle (no physical archive for task/plan/orchestration)

- Never physically move or archive `docs/task/TASK-*.md`, `docs/plan/PLAN-*.md`, or `docs/orchestration/<task-id>/`. Keep them flat under their project-root directories permanently, even after a task reaches `status: done`.
- `docs/task/task-index.md` is the single source of truth for task/plan/orchestration lifecycle state. A completed task is managed, not archived: its row stays under the correct status section (Planned/In Progress/Blocked/Done) and its `TASK-*.md`, `PLAN-*.md`, and `orchestration/<task-id>/ORCH.md` files stay exactly where they are.
- Do not create `plan-index.md` or any second ledger for plan files. Plan files are already keyed by `task_id` in their filename (`PLAN-<task-id>-vX.Y.md`), so `task-index.md` plus filename globbing is sufficient; a second index would drift from the first.
- `validate_docs.sh` enforces `task-index.md` accuracy in both directions: every `TASK-*.md` must have a row, every row must point at an existing task file listed under the section matching its actual `status:`, and no task_id may have duplicate rows.
- `docs/issues/` is the one exception: it physically moves files between `current/` and `resolved/` as part of its normal lifecycle (see Issue tracker contract above), because closing an issue produces a new `RESOLUTION-*.md` at that same moment. `validate_docs.sh` enforces `current/`<->`resolved/` pairing and index consistency the same way.
- Rationale: task/plan/orchestration files are cross-referenced by concrete literal paths from other docs (evaluator report rounds, `ORCH.md` fields such as `external_review_result_ref`, prose citations of prior round files). Physically moving them at scale silently breaks those citations in ways no validator catches. Keeping them flat and relying on index accuracy avoids that risk. A folder growing large is an accepted tradeoff; the goal is that work stays tracked and auditable, not that directories look tidy.

## Concurrent session claim contract

- When multiple agent sessions run against the same project at once, each session must atomically claim a task before setting `status: in_progress`: `mkdir docs/task/.claims/<task-id>/` (a bare directory; no contents required). `mkdir` fails if the directory already exists, so only one concurrent session can ever win the claim on a given task.
- If the `mkdir` fails, the task is already claimed by another session; do not start work on it, pick a different task instead.
- After a successful claim, set `owner:` (a session-identifying value, e.g. a short session id) and `claimed_at:` (ISO timestamp) on the `TASK-<id>.md` file, then move its `task-index.md` row to `In Progress`.
- On completing or abandoning the task, remove `docs/task/.claims/<task-id>/` in the same step that changes `status` away from `in_progress`.
- A stale claim (owner unresponsive, session crashed) is detected the same way any stale in_progress task is: `last_updated` ages past `--max-task-age-days`. Do not auto-release a stale claim; surface it to the user and let them confirm before another session takes over.
- Sub-agents spawned within a session inherit that session claim; they do not need their own claim directories.
- `validate_docs.sh` treats `owner`, `claimed_at`, and the claim directory as recommended (advisory-mode warning) for `in_progress` tasks, same tier as `risk_level`, so existing task corpora are not broken by adopting this contract. It always flags (strict-mode failure) a claim directory that has no matching task file, or that survives after its task leaves `in_progress`.

## Plan orchestration loop

- Create plan file first: project docs `plan/PLAN-<task-id>-v1.0.md`.
- Write evaluator report files in project docs `report/` with runner and model slug placeholders in the filename: `PLAN-<id>-<version>-review-<runner>-<model-slug>-rNN.md`.
- External CLI handoff files live under `orchestration/<task-id>/external-cli/<plan-version>/<round>/`.
- External CLI requests use metadata plus `Why`, `What`, `How`, `Where`, `Verify`, then payload; the command itself must name an explicit command-output path before the wrapper captures sanitized Markdown and parser-compatible bullet fields.
- Pass only a short instruction plus the request file path and command-output path to CLIs that can reliably read the request file; runners whose safe non-interactive mode cannot read workspace paths may receive the already-written request content on stdin while the Markdown request file remains the durable handoff contract.
- If the application platform sandbox blocks private workspace egress, request explicit user approval and rerun the same external CLI command through the user-approved unsandboxed path; record `platform_permission_blocked` only when that approval path is unavailable or still blocked.
- If a runner reports authentication failure inside the application platform, including `Not logged in`, `Please run /login`, `Failed to authenticate`, `Invalid authentication credentials`, or `API Error: 401`, treat it first as a sandbox/keychain permission boundary and rerun the same command through the user-approved unsandboxed path before asking the user to operate a terminal manually or log in.
- External CLI ping-pong runs only when explicitly approved with concrete approval provenance; if the user explicitly asks for sub-agent ping-pong review, interpret it as runtime sub-agent review mode instead.
- Mark high-risk work with `risk_level: high|critical` on the task or linked decision.
- Advisory validation warns when an active task omits `risk_level`.
- If a task or linked non-superseded decision is high-risk, strict validation requires one adversarial review pass with objection/counterproposal/rebuttal/residual_risk.
- For each revision, create a new versioned plan file (v1.1, v1.2, ...), do not overwrite old versions.
- Semi-automated external review must stop after collecting report docs and showing the user the result; it does not auto-create the next plan version.
- Do not use a fixed iteration count, token budget, or cost cap as the primary stop condition.
- Continue only while iterations produce new material evidence, reduce verified risk, fix a checked failure, improve validation, or move toward explicit acceptance criteria.
- Stop when acceptance criteria and required verification pass, no new material findings appear, the same failure repeats without new evidence, an off-goal loop is detected, scope expands beyond the approved goal, a hard gate applies, or user decision/approval is required.

## Anti-dump limits

- Keep shadow docs close to 200 lines and preferably at or below 300 lines.
- If a shadow doc exceeds 300 lines or stops narrowing the read path quickly, split it by concern instead of mirroring the underlying source file.
- docs/task/TASK-*.md <= 220 lines
- docs/decisions/decision-*.md <= 180 lines
- docs/orchestration/<task-id>/ORCH.md <= 180 lines

## Freshness SLA

- Same-session implementation changes refresh affected shadow graph docs in the same working session.
- External git-driven changes refresh shadow docs only on explicit user request.
- in_progress task files updated within 7 days.
- decision-index and task-index updated with each file change.

## Hotfix exception

- At urgent release time, write minimum decision log first.
- Complete full task and affected shadow sync within 24 hours.

## 5-axis records

- decision files: Why/What/How/Where/Verify
- task files: Why/Where/Verify

