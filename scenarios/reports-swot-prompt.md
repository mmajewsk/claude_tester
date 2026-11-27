---
id: reports-swot-prompt
title: SWOT analysis from a free-text prompt
tags: [reports, swot]
---

## Preconditions
- Logged in to staging

## Steps
1. Open https://traction.tractionstaging.com/home and wait until the "Traction loading..." screen is gone
2. Click "Traction AI" in the top navigation bar (right side, next to the menu icon)
3. The "TRACTION AI" dialog opens with the REPORTS toggle active
4. Click "SWOT analysis" in the sidebar (ENTER PROMPT is selected by default)
5. Click the "What should the analysis focus on?" box and type `[claude-test] competitive position in grid-scale storage`
6. Click "CREATE SWOT"
7. Wait for the report (up to 90 s), polling until the progress indicator is replaced by the copy icons

## Expected
- The dialog switches to the report view
- The report is about grid-scale storage and has Strengths, Weaknesses, Opportunities and Threats sections, each non-empty
- A new "[claude-test] competitive position..." entry with today's date appears at the top of the history sidebar
- No error message in the report
