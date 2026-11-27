---
id: reports-recommend-companies
title: Recommend companies from a free-text need
tags: [reports, recommend, companies]
---

## Preconditions
- Logged in to staging

## Steps
1. Open https://traction.tractionstaging.com/home and wait until the "Traction loading..." screen is gone
2. Click "Traction AI" in the top navigation bar (right side, next to the menu icon)
3. The "TRACTION AI" dialog opens with the REPORTS toggle active
4. "Recommend companies" is selected with ENTER PROMPT active
5. Click the "Describe the need or technology" box and type `[claude-test] computer vision for warehouse inventory`
6. Click "FIND COMPANIES"
7. Wait for the result (up to 120 s), polling until the progress indicator is gone

## Expected
- Several companies are listed, each with a short description relevant to warehouse computer vision
- At least one company links to its Traction profile
- A new "[claude-test] computer vision..." entry with today's date appears at the top of the history sidebar
- No error message
