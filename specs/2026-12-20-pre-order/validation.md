# Pre-order and confirmation / Validation

[Mission](../mission.md) · [Tech stack](../tech-stack.md) · [Roadmap](../roadmap.md) · [Wireframe](../../docs/wireframes/06-pre-order.png) · [Flow](../../docs/wireframes/user-flow.png) · [Classes](../../docs/uml/class-diagram.png) · [Sequence](../../docs/uml/sequence-diagram.png)

- [ ] P1 — Use the Friday flow. Add one plov and two Achichuk. Expect 45 000 + 30 000 = 75 000 UZS. Reduce and restore quantities before confirming.
- [ ] P2 — For 19:00 try 17:00 exactly, then 17:00:01 local time. Only the first allows food. Check a table-only booking without a ticket.
- [ ] P3 — Verify 18:00 start, matching reference and two kitchen lines. Simulate a stale quote, duplicate tap and failed save. Compare confirmation with sketch 07.

## Local evidence · 20 December 2026

**P1–P3** — Node and Chrome confirmed 75 000 UZS and 18:00. A controlled browser clock exercised the two-hour boundary. Node covered failed and concurrent writes and the kitchen ticket.

[Browser screenshot](../../docs/screenshots/07-confirmed.png) · [Complete check record](../../CHECKS.md)

Boxes above are reserved for student acceptance, including the native walkthrough.
