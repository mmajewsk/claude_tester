# claude_tester

Manual-style end-to-end tests of the Traction staging app, executed by Claude through the Claude in Chrome extension.

- Staging app: https://traction.tractionstaging.com/home
- The user is already logged in in their Chrome; never enter credentials. If redirected to a login page, stop and ask the user to log in.
- Only ever act on the staging domain. Never navigate to production.
- Prefer test data prefixed with `[claude-test]` when a scenario creates anything, and clean it up if the scenario says so.
- Don't change scenarios to make them pass. A failing expectation is a FAIL, reported as-is.

Run tests with the `/run-tests` skill.

## Playwright tests

Fast counterparts of the scenarios live in `playwright/`. Each test is titled with the `id` of the scenario it mirrors.

```bash
cd playwright
npm install && npx playwright install chromium   # once
npm run auth                                     # optional: check that the login works
npm test                                         # all tests
npm test -- -g reports-trend                     # by scenario id
```

- Put `TRACTION_EMAIL` and `TRACTION_PASSWORD` in `.env` at the repo root (gitignored). Every run logs in with them first and saves the session to `playwright/.auth/state.json`. This is the only place credentials are entered; the Chrome scenarios still never type them.
- Tests only check what code can check: elements, sections, links, history entries.
- Expectations that need reading comprehension (is the reply about the right topic, is it a greeting) are written to `playwright/test-results/judgements/<scenario-id>.json` with the criteria and the captured text. After a run, have a cheap subagent (Haiku) judge each file against its criteria and report PASS/FAIL per criterion. A test passes only if both Playwright and the judgement pass.
- When a test fails, run its scenario through `/run-tests <id>`. If the scenario passes, the UI changed: update the test, don't weaken the scenario.
