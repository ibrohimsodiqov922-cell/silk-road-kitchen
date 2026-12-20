# Homework 13 · design and screen evidence

**Wireframes, user flow and UML are digital drafts. They are not photographs of hand-drawn work.** The PDF collects these drafts on six pages. The screenshots in the last column are genuine captures of the locally running Expo web build in Chrome, at a 390 × 844 CSS pixel viewport with 2× pixel density. They do not demonstrate a native device run. The root-level menu.png and wireframes.png are AI-generated visual references, not photographs of hand-drawn work.

[Open the design booklet](../output/pdf/Homework-13-design.pdf) · [Check results](../CHECKS.md)

| Digital wireframe | Decision or action | Running web app |
|---|---|---|
| [01 Home](wireframes/01-home.png) | Open the menu or start a reservation | [Home](screenshots/01-home.png) |
| [02 Menu](wireframes/02-menu.png) | Browse categories and tap a dish | [Menu](screenshots/02-menu.png) |
| [03 Dish details](wireframes/03-dish-details.png) | Start with one portion selected | [Plov](screenshots/03-dish.png) |
| [04 Book a table](wireframes/04-book-a-table.png) | Choose a date, time and party size and enter contact details | [Booking form](screenshots/04-book.png) |
| [05 No free table](wireframes/05-no-free-table.png) | Try an alternative or edit the request | [Full Saturday](screenshots/05-no-table.png) |
| [06 Pre-order](wireframes/06-pre-order.png) | Change quantities and review prices before confirming | [Order review](screenshots/06-review.png) |
| [07 Booking confirmed](wireframes/07-booking-confirmed.png) | Keep the number and review the visit | [Confirmation](screenshots/07-confirmed.png) |
| [08 My Bookings](wireframes/08-my-bookings.png) | See stored records and cancel an upcoming visit | [Saved visit](screenshots/08-bookings.png) |

- [User flow](wireframes/user-flow.png) follows a party of four on Friday at 19:00 with one plov and two salads.
- [Class diagram](uml/class-diagram.png) shows six classes, typed operations, multiplicities and ownership.
- [Sequence diagram](uml/sequence-diagram.png) shows the guest, app, booking service, table and simulated kitchen.

The sketches use crossed boxes for pictures and representative rows for lists. The app adds category filters, more dishes, validation, loading and error states. The example contacts are fictional. The separate AI-reference-menu.png is a generated reference only. The separate Excalidraw file is a digital draft. Neither qualifies as a photo for the whiteboard requirement.

## Remaining whiteboard work

Redraw each screen with boxes and labels on paper or a whiteboard. Label every transition and both decision outcomes in the flow. Preserve the filled diamonds and multiplicities in the class diagram, and the messages, returns and frames in the sequence diagram. Take one photograph per drawing and distinguish the originals from these drafts.
