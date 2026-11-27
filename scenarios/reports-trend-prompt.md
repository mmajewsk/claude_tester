---
id: reports-trend-prompt
title: Trend report from a free-text prompt
tags: [reports, trend]
---

## Preconditions
- Logged in to staging

## Steps
1. Open https://traction.tractionstaging.com/home and wait until the "Traction loading..." screen is gone
2. Click "Traction AI" in the top navigation bar (right side, next to the menu icon)
3. The "TRACTION AI" dialog opens with the REPORTS toggle active
4. Click "Trend report" in the sidebar
5. Click the "Describe the trend or technology" box and type `[claude-test] solid-state batteries`
6. Click "CREATE REPORT"
7. Wait for the report (up to 90 s), polling. "Thinking • • •" and later "Almost There • • •" are shown while it streams
8. Wait until the indicator is replaced by the copy icons and follow-up buttons

## Expected
- The dialog switches to the report view (back arrow next to "TRACTION AI", collapsed history icon on the left)
- The report is about solid-state batteries and is split into section cards, including "Current Trends" and "Challenges"
- Items in the sections have numbered entries; some have a "Dive Deeper" arrow button
- "RECOMMEND COMPANIES" and "SWOT REPORT" buttons appear under the report
- Expanding the history sidebar shows a new "[claude-test] solid-state batteries" entry with today's date at the top of Recent
- No error message in the report

## Reference run
- 2026-11-23: PASS (exploratory). Streaming started < 5 s, finished at ~25 s.
