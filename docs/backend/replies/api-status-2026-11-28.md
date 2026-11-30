# Frontend handoff: 28 Nov, narration pay, annotators' narrations, reviewers, four admins

Received 28 Nov 2026; wired 29 Nov. Checked against the `openapi` artifact
for origin/main `df35cd0`.

Asks live in [`endpoints-needed.md`](../endpoints-needed.md), never here.

## What we did with it

| Section | Our handling |
| --- | --- |
| 1 Read out like a prompt | The question is gone from the review page, and `q_read_as_prompt` is no longer sent. Nothing read it back. Back-pay already has its dialog on Admin Payments: preview, then apply. |
| 2 Narrations to annotators | Nothing to change: no screen said they had to be sent by hand, and Send stays for the rest. |
| 3 Clips to other interns | Nothing to change: Reviews adds `awaiting_in_bank` to the desks' count. |
| 4 Four admins | The role picker greys out Admin at four, not three. |
