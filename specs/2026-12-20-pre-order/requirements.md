# Pre-order and confirmation / Requirements

[Mission](../mission.md) · [Tech stack](../tech-stack.md) · [Roadmap](../roadmap.md) · [Wireframe](../../docs/wireframes/06-pre-order.png) · [Flow](../../docs/wireframes/user-flow.png) · [Classes](../../docs/uml/class-diagram.png) · [Sequence](../../docs/uml/sequence-diagram.png)

- P1 — Initially show plov, Achichuk and any selected dishes. Show all dishes expands the list. Before confirming, change any quantity from 0 to 20, show line totals and total UZS. Zero removes the line. No food means no PreOrder.
- P2 — Accept food at least 120 minutes before the visit. Under that limit offer a table alone or another time. Never silently discard food.
- P3 — Check availability again. A successful confirmation has a unique reference and at most one kitchen ticket with dish names, counts and start time. Failures do not show success.
