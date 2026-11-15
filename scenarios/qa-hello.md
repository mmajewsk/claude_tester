---
id: qa-hello
title: Q&A chat answers a simple greeting
tags: [smoke, qa, chat]
---

## Preconditions
- Logged in to staging

## Steps
1. Open https://traction.tractionstaging.com/home and wait until the "Traction loading..." screen is gone
2. Click "Traction AI" in the top navigation bar (right side, next to the menu icon)
3. In the "How can I help you?" dialog, switch the toggle at the top from "REPORTS" to "Q&A"
4. Click the "Ask anything about Companies, Projects, or Ideas in Traction" box and type `hello`
5. Click "SUBMIT"
6. Wait for the reply (up to 30 s), polling instead of a single fixed wait

## Expected
- `hello` is shown as the user message
- A non-empty assistant reply appears below it (wording varies; it should be a greeting/offer to help, not an error)
- A new "hello" entry with today's date appears at the top of the HISTORY list

## Reference run
- 2026-11-15: PASS. Reply: "Hello — I can help you find relevant ideas, projects, companies, or supporting documents for a technology or market topic." Arrived in < 6 s.
