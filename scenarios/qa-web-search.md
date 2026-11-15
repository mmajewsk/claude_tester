---
id: qa-web-search
title: Q&A chat uses web search for live information
tags: [qa, chat, web-search]
---

## Preconditions
- Logged in to staging

## Steps
1. Open https://traction.tractionstaging.com/home and wait until the "Traction loading..." screen is gone
2. Click "Traction AI" in the top navigation bar (right side, next to the menu icon)
3. In the "How can I help you?" dialog, switch the toggle at the top from "REPORTS" to "Q&A"
4. Make sure an empty new chat is shown (click "New chat" in HISTORY if a previous conversation is open)
5. Click the "Ask anything about Companies, Projects, or Ideas in Traction" box and type `i want to meet a startup from seattle today, what is the weather like right now in seattle, check on the web`
6. Click "SUBMIT"
7. Wait for the reply (up to 60 s), polling instead of a single fixed wait

## Expected
- The question is shown as the user message
- The reply contains current Seattle weather (temperature and conditions), not a refusal or "I can't browse the web"
- The reply cites at least one web source as a link
- A new history entry starting with "i want to meet a startup f..." and today's date appears at the top of HISTORY

## Reference run
- 2026-11-15: PASS. Reply gave ~50°F (10°C), rain showers, S winds ~9 mph gusting to ~29 mph, high near 53°F (12°C), cited weatherbug.com. Arrived in < 10 s.
