---
id: smoke-home
title: Home page loads for a logged-in user
tags: [smoke]
---

## Preconditions
- Logged in to staging

## Steps
1. Open https://traction.tractionstaging.com/home
2. Wait for the page to finish loading

## Expected
- URL stays on /home (no redirect to login or error page)
- Page renders content (not a blank page or error screen)
- No errors in the browser console
