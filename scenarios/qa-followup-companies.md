---
id: qa-followup-companies
title: Q&A follow-up in the same conversation recommends companies
tags: [qa, chat, multi-turn, companies]
---

## Preconditions
- Logged in to staging
- Run directly after `qa-web-search`, in the same open conversation (do not start a new chat)

## Steps
1. In the conversation from `qa-web-search`, click the "Ask anything about Companies, Projects, or Ideas in Traction" box at the bottom
2. Type `AI for healthcare startup in seattle`
3. Click "SUBMIT"
4. Wait for the answer (up to 90 s), polling. A "Cross-referencing related projects and ideas ... This could take a few moments" indicator is shown while it works, and stays briefly after the text has streamed in
5. Wait until the indicator is replaced by the "COMPARISON MATRIX" button

## Expected
- The previous weather Q&A is still visible above (same conversation, no new HISTORY entry)
- The reply lists several Seattle-area healthcare AI companies, each with a description and a "Why it's relevant" line
- At least one company links to its "Traction Profile" (internal data used, not only web)
- A "COMPARISON MATRIX" button appears under the reply
- No error message in the reply

## Reference run
- 2026-11-15: PASS. Listed Kevala (Traction Profile), Truveta (Traction Profile), Sound Life Sciences, Wellsheet, Pioneer Square Labs. Text streamed in ~25 s; COMPARISON MATRIX appeared at ~45 s.
