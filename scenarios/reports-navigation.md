---
id: reports-navigation
title: Reports dialog lists all report types with their forms
tags: [smoke, reports]
---

## Preconditions
- Logged in to staging

## Steps
1. Open https://traction.tractionstaging.com/home and wait until the "Traction loading..." screen is gone
2. Click "Traction AI" in the top navigation bar (right side, next to the menu icon)
3. The "TRACTION AI" dialog opens with the REPORTS toggle active
4. Click each sidebar item in turn: "Recommend companies", "Recommend Projects", "Recommend ideas", "SWOT analysis", "Trend report", "Company snapshot"
5. For items with a two-way toggle, click the second option (SELECT COMPANY / SELECT PROJECT / SELECT IDEA) and back to ENTER PROMPT

## Expected
- Sidebar shows a RECOMMEND group (Recommend companies, Recommend Projects, Recommend ideas) and an INSIGHTS group (SWOT analysis, Trend report, Company snapshot), each with a "See History" link
- Recommend companies: ENTER PROMPT / SELECT COMPANY toggle, "Describe the need or technology" box, FIND COMPANIES button
- Recommend Projects: ENTER PROMPT / SELECT PROJECT toggle, "Goal or challenge" box, RECOMMEND PROJECTS button
- Recommend ideas: ENTER PROMPT / SELECT IDEA toggle, "Goal or challenge" box, RECOMMEND IDEAS button
- SWOT analysis: ENTER PROMPT / SELECT COMPANY toggle, "What should the analysis focus on?" box, CREATE SWOT button
- Trend report: "Describe the trend or technology" box, CREATE REPORT button (no toggle)
- Company snapshot: "Company" dropdown, CREATE SNAPSHOT button (no toggle)
- Selecting a SELECT ... option replaces the text box with a dropdown
- No errors in the browser console
