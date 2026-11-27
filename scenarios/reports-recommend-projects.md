---
id: reports-recommend-projects
title: Recommend projects from a free-text goal
tags: [reports, recommend, projects]
---

## Preconditions
- Logged in to staging

## Steps
1. Open https://traction.tractionstaging.com/home and wait until the "Traction loading..." screen is gone
2. Click "Traction AI" in the top navigation bar (right side, next to the menu icon)
3. The "TRACTION AI" dialog opens with the REPORTS toggle active
4. Click "Recommend Projects" in the sidebar (ENTER PROMPT is selected by default)
5. Click the "Goal or challenge" box and type `[claude-test] reduce last mile delivery cost`
6. Click "RECOMMEND PROJECTS"
7. Wait for the result (up to 120 s), polling until the progress indicator is gone

## Expected
- The result lists existing Traction projects, or states clearly that none match (not an error)
- Listed projects have a name and a reason they are relevant
- A new "[claude-test] reduce last mile..." entry with today's date appears at the top of the history sidebar
- No error message
