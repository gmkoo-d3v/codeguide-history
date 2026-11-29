# Agent Router

- Treat `docs/` as the system of record.
- For non-trivial tasks, start from `docs/shadow/project-shadow.md`.
- Use `docs/task/task-index.md` for task state. To resume an in_progress task (or re-ground after context compaction), follow the recovery read order in `references/session-resume-contract.md` — the task's `resume_*` capsule, not any conversation summary, is the state of record.
- Use `docs/plan/`, `docs/report/`, `docs/decisions/`, `docs/orchestration/`, and `docs/issues/` for durable plans, reviews, decisions, handoffs, and issue records.
- Use Serena for semantic code navigation before broad file reads.
- Keep Mem0 disabled for now; later use it only for hints, preferences, and recent-work pointers.
- Verify tool or memory hints against direct source reads, tests, command output, or runtime evidence.
- If you are operating as Codex or ChatGPT, run Anthropic (`claude`) CLI calls non-sandboxed (user-approved escalated execution) from the first attempt: Codex sandboxes block the Anthropic API and OS credential store. See `references/external-cli-handoff.md`.
- Keep paths as code spans like `docs/...`; do not use import syntax for documentation paths.
- Do not store long plans, architecture dumps, secrets, or chat transcripts here.

## Operating Loop

1. Read this router.
2. Read `docs/shadow/project-shadow.md` for project navigation.
3. Read the relevant task, plan, decision, and report files.
4. Inspect current source files and tests before editing.
5. Update durable docs when behavior, architecture, APIs, or decisions change.

