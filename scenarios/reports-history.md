---
id: reports-history
title: Report history opens and reloads a past report
tags: [reports, history]
---

## Preconditions
- Logged in to staging
- At least one trend report exists in history (e.g. run `reports-trend-prompt` first)

## Steps
1. Open https://traction.tractionstaging.com/home and wait until the "Traction loading..." screen is gone
2. Click "Traction AI" in the top navigation bar (right side, next to the menu icon)
3. The "TRACTION AI" dialog opens with the REPORTS toggle active
4. Under "Trend report" in the sidebar, click "See History"
5. Click the top entry under "Recent"
6. Wait up to 10 s for the report to load

## Expected
- After step 4: the history view shows HISTORY with a refresh icon, "New report", a "Recent" list, and an empty "Create a Trend Report" input with SUBMIT
- After step 5: the entry is highlighted and its full report is shown (section cards, copy icons, RECOMMEND COMPANIES and SWOT REPORT buttons)
- No new history entry is created by opening an old one
