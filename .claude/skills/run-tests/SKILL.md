---
name: run-tests
description: Run claude_tester scenarios against Traction staging in Chrome via Claude in Chrome and write a pass/fail report. Use when the user asks to run tests, a scenario, or a tag (e.g. "/run-tests smoke").
---

# Run staging tests

Argument: a scenario id, a tag, or nothing (= all scenarios). Files starting with `_` are templates; skip them.

1. Load the Claude in Chrome browser skill before the first browser action.
2. Select scenarios from `scenarios/*.md` by `id` or `tags` in the frontmatter. List them to the user before starting.
3. For each scenario, in a new tab:
   - Check preconditions. If not logged in, stop and ask the user.
   - Execute the steps literally. Don't improvise extra actions beyond what a step needs.
   - Check every `Expected` item individually. Read console logs when an item mentions console errors.
   - Take a screenshot on any failure.
   - Run `Cleanup` steps, even after a failure.
4. Write `reports/<YYYY-MM-DD_HHMM>.md`:
   - Summary table: scenario id | result (PASS/FAIL/BLOCKED) | one-line note
   - Per scenario: each expected item with PASS/FAIL and what was actually observed
5. Reply with the summary table and the report path.

BLOCKED = the scenario could not be executed (login wall, page unreachable, step ambiguous). Never mark a FAIL as PASS or edit a scenario to make it pass.
