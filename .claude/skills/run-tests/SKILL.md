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

## Execution tips
- Use `browser_batch` to chain predictable actions (click, type, submit, wait, screenshot) in one call.
- Poll for chat replies: repeat wait 10 s + screenshot until the expected end state or the scenario timeout. Never judge from one fixed wait.
- Use `get_page_text` to read long replies instead of scrolling screenshots.
- Scenarios tagged `multi-turn` depend on the previous scenario's open conversation; run them in order in the same tab.
- Close tabs you opened when done, unless the user wants them kept.
- Avoid clicks that raise browser confirm/alert dialogs; they freeze the extension until the user dismisses them.

## Traction UI notes
- `/home` shows "Traction loading..." for a few seconds after navigation.
- "Traction AI" in the top nav opens the "How can I help you?" dialog on REPORTS; Q&A is the toggle next to it.
- Q&A shows "Cross-referencing related projects and ideas" while working; the answer is complete once it is replaced (e.g. by a COMPARISON MATRIX button or the copy icons).

BLOCKED = the scenario could not be executed (login wall, page unreachable, step ambiguous). Never mark a FAIL as PASS or edit a scenario to make it pass.
