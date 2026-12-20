# Tech stack

| Layer | Decision | Reason |
|---|---|---|
| Language | Strict TypeScript, small pure functions | Model the [UML classes](../docs/uml/class-diagram.png) without a framework in the business rules |
| Platform | Expo 54.0.38, React 19.1.0, React Native 0.81.5 | One codebase for Android, iPhone and the browser. Versions resolved in package-lock.json |
| Navigation | Expo Router stack around Home, Menu and My Bookings tabs | Hide tabs during a reservation. Use explicit return routes and keep the draft during edits |
| Data | TypeScript fixtures for dishes and four tables, local PNG illustrations | Predictable scenarios without a remote service |
| Saving | AsyncStorage on this installation, one versioned JSON record containing bookings and simulated kitchen tickets | Reload confirmed and cancelled visits after restart. Block writes when loading fails and await persistence before showing success |
| Presentation | React Native StyleSheet, system fonts, deep teal #10483F on warm ivory #FAF7EF, clay accents | Body text at least 16, primary actions 18 and at least 56 logical pixels tall, scrollable content and labelled controls |
| Verification | Node 24 tests, TypeScript 5.9, Chrome with Playwright, manual device checks | Exercise the business rules with fixed clocks and check the running web app. Keep device checks separate |

## Data and time

- Customer holds name and phone. One customer can make many bookings. Use fictional contact details only. AsyncStorage is local, unencrypted and shared by users of the same installation.
- Table has a number and seats. Numbers 1–4 seat 2, 4, 6 and 8. Choose the smallest free table that fits. A non-cancelled record occupies exactly its two-hour slot. Saturday 19:00 is pre-filled for the full-house exercise.
- Booking has a unique local id, customer, date (YYYY-MM-DD), time (HH:mm), guests, table, status and optional preOrder. Requested is an intermediate state. Confirmed and cancelled are saved.
- MenuItem has id, name, category, priceUZS, prepMinutes and description. OrderItem holds one item and a positive quantity. A PreOrder owns one or more lines. Store the menu data with each line so that past prices remain stable.
- Kitchen tickets carry the reference, table, visit, dish names and quantities, and the start time. Dishes cook concurrently. Subtract the longest preparation from the visit, independently of the 120-minute order deadline.
- Use Tashkent time (fixed UTC+05:00 for the prototype). Offer today and the following 13 days. Slots start every two hours from 11:00 through 21:00. Recheck the clock and availability on confirmation. Date examples in the drawings are illustrative.

## Running and exclusions

See [README](../README.md) for local prerequisites and commands. Use the local Expo executable only when dependencies already exist. A loopback server serves the web export. There is no backend, database, payment SDK, remote image, external font or real kitchen API. A single device cannot prevent cross-device conflicts.
