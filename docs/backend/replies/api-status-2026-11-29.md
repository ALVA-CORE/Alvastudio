# Frontend handoff: 29 Nov, a refused delete names what's in the way

Received 29 Nov 2026; checked 30 Nov against the `openapi` artifact for
origin/main `6c84216`. The contract is unchanged from 28 Nov.

Asks live in [`endpoints-needed.md`](../endpoints-needed.md), never here.

## What we did with it

| Section | Our handling |
| --- | --- |
| `delete_blocked` names the records | Nothing to change: deleting from Admin Users, or from a user panel opened elsewhere, already shows the 409's `detail` as it is, in the error toast. |
