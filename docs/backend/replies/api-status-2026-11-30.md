# Frontend handoff: 30 Nov, work is dealt onto annotators' desks

Received and wired 30 Nov 2026. Checked against the `openapi` artifact for
origin/main `c0ec6f8`.

Asks live in [`endpoints-needed.md`](../endpoints-needed.md), never here.

## What we did with it

| Section | Our handling |
| --- | --- |
| Desks | On the Sessions page, at `open_claims` = `claim_limit` (Sessions tab) or `open_narration_claims` = `narration_claim_limit` (Narrations tab) the claim button is disabled and reads "Your desk is full". No limit (an admin) is never full. |
| Dashboards | Nothing to change: the figures are the API's. |
| Admin In progress | The card shows `by_status.draft` minus `not_started`, with "N not started" under it. The Narrations chart's slice for `narrations_in_progress` is "With annotators", since it counts dealt ones. |
