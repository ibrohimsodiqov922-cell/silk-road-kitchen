# My Bookings / Validation

[Mission](../mission.md) · [Tech stack](../tech-stack.md) · [Roadmap](../roadmap.md) · [Wireframe](../../docs/wireframes/08-my-bookings.png) · [Flow](../../docs/wireframes/user-flow.png) · [Classes](../../docs/uml/class-diagram.png) · [Sequence](../../docs/uml/sequence-diagram.png)

- [ ] L1 — Check an empty list then add two bookings. Compare both summaries and newest-first order with sketch 08.
- [ ] L2 — Restart the app. Verify the same references. Simulate invalid JSON and a failed read, check for retry and no overwrite.
- [ ] L3 — Decline cancellation, then accept. Check the cancelled label after restart, no ticket and the same table available again. Try a past visit.

## Local evidence · 20 December 2026

**L1–L3** — Chrome verified history after reload, newest-first order, cancellation, rebooking, malformed data and retry. Node covered failure paths and kitchen ticket removal.

[Browser screenshot](../../docs/screenshots/08-bookings.png) · [Complete check record](../../CHECKS.md)

Boxes above are reserved for student acceptance, including the native walkthrough.
