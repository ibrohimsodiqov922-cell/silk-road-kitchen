# Roadmap

Each phase has a numbered plan, scope and acceptance checklist. Student acceptance is tracked separately from local verification. See [verification notes](../CHECKS.md) for evidence collected locally. All five features have source code, the full type check passed and the main flow was exercised in Chrome.

| Phase | Scope | Drawings | Feature files |
|---|---|---|---|
| 1 | Clean Expo shell, three tabs, Home and two actions | 01 | [Home](2026-12-20-home-screen/plan.md) |
| 2 | Local menu grouped by category, UZS and dish details | 02–03 | [Menu](2026-12-20-menu/plan.md) |
| 3 | Customer, slots, party size, free table and alternatives | 04–05 | [Book a table](2026-12-20-book-table/plan.md) |
| 4 | Optional dishes, cut-off, confirmation and kitchen handoff | 06–07 | [Pre-order](2026-12-20-pre-order/plan.md) |
| 5 | Local history, recovery, cancellation and seat release | 08 | [My Bookings](2026-12-20-my-bookings/plan.md) |

## Verified locally

- [x] All three tabs and the two Home actions work on the web.
- [x] All six menu items open the matching details. Plov starts a draft with one portion.
- [x] The Friday slot, full Saturday and later suggestion were exercised.
- [x] Browser checks covered quantity edits, the cutoff, confirmation and a table without food.
- [x] History survived reload and cancellation freed the table.

## Acceptance still required

- [ ] 1. Confirm tab layout, Home image, hours, accessibility and both routes on a device.
- [ ] 2. Supply the requested real photos and visually compare Menu and Dish details.
- [ ] 3. Try an available Friday and a full Saturday on a device.
- [ ] 4. Confirm a table with and without food, and check both sides of the deadline on a device.
- [ ] 5. Relaunch, inspect history, cancel and rebook on the same device.

The app is being prepared from an empty folder, so there is no Expo example screen to remove. Acceptance also requires student review of the [digital drafts](../docs/README.md) and the hand-drawn photos. Revisit estimates with the restaurant before considering future payment, review or loyalty features.
