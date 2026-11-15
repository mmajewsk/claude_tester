# claude_tester

Manual-style end-to-end tests of the Traction staging app, executed by Claude through the Claude in Chrome extension.

- Staging app: https://traction.tractionstaging.com/home
- The user is already logged in in their Chrome; never enter credentials. If redirected to a login page, stop and ask the user to log in.
- Only ever act on the staging domain. Never navigate to production.
- Prefer test data prefixed with `[claude-test]` when a scenario creates anything, and clean it up if the scenario says so.
- Don't change scenarios to make them pass. A failing expectation is a FAIL, reported as-is.

Run tests with the `/run-tests` skill.
