# Book a table / Validation

[Mission](../mission.md) · [Tech stack](../tech-stack.md) · [Roadmap](../roadmap.md) · [Wireframe](../../docs/wireframes/04-book-a-table.png) · [Flow](../../docs/wireframes/user-flow.png) · [Classes](../../docs/uml/class-diagram.png) · [Sequence](../../docs/uml/sequence-diagram.png)

- [ ] B1 — Try empty contact, a non-phone, a past time, day 15, 0 and 9 guests. Check validation and no save.
- [ ] B2 — On an empty Friday at 19:00 for four expect table 2. Repeat after filling suitable tables. Verify that another date or time is independent.
- [ ] B3 — Choose Saturday at 19:00 for four. Expect No free table and 21:00 if free. Try the alternative and edit details. Verify the last-slot case without an alternative.

## Local evidence · 20 December 2026

**B1–B3** — Node covered input, date, table and last-slot boundaries. Chrome exercised contact validation, Friday for four, the full Saturday and retry at 21:00.

[Browser screenshot](../../docs/screenshots/05-no-table.png) · [Complete check record](../../CHECKS.md)

Boxes above are reserved for student acceptance, including the native walkthrough.
