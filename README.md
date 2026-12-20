# Silk Road Kitchen

Introduction to IT · Homework 13 · Tashkent

Local class project. An Expo application for browsing a family restaurant's menu, reserving a table and ordering food in advance. The inventory and kitchen are simulated on one device. A confirmation here does not reserve a real table.

## Stakeholder brief

- Dilshod wants fewer no-shows and a way to plan slow-cooking dishes for busy evenings.
- Malika needs individual dish names and counts at least two hours before service.
- Aziza wants a short, readable flow with large controls and prices in UZS on iPhone and Android.
- Guests need pictures, prices, a clear indication of availability and a reference they can show on arrival.

See the [digital design drafts](docs/README.md) and the [roadmap](specs/roadmap.md).

## Local preview

[Open the local web build](http://127.0.0.1:8130/) while the preview server is running. [Booking confirmation screenshot](docs/screenshots/07-confirmed.png) · [All eight screens](docs/README.md) · [Check results and limitations](CHECKS.md)

The local dependencies are already installed. This macOS setup uses standalone Node.js 24.24.0 ARM64 and npm 11.21.3. From the project root, use a subshell to restart the preview if it has stopped. No system PATH or npm settings need to change.

```sh
(
  export PATH="$HOME/Downloads/node-v24.24.0-darwin-arm64/bin:$PATH"
  export EXPO_NO_TELEMETRY=1 EXPO_OFFLINE=1
  npm run build:web && npm run preview
)
```

The server serves the exported files from `dist/` on 127.0.0.1 only. Stop a preview started in your terminal with Ctrl+C. After source changes, rebuild the export and reload. For development, `npm start` starts Metro instead. The native client must support Expo SDK 54.

## Try the homework scenario

1. Tap **Book a table**. Select a future Friday at 19:00 with at least two hours left. Set **4** guests. Use fictional contact details, for example Ali and 0000000.
2. Tap **Check availability**. The initial table for four is number 2. No record has been created yet.
3. Add one **Tashkent plov** and two **Achichuk**. The total is **75 000 UZS** and preparation starts at **18:00**. **Show all dishes** expands the menu. **Change details** preserves quantities.
4. Tap **Confirm booking** once. Check the reference and open **My Bookings**. Reload to check persistence. Cancel and confirm to free the table.
5. To try the alternative path, select a future Saturday at 19:00. All tables are taken in the demo. Tap **Try 21:00** if offered, then check availability again.
6. To try a table alone, start from Home and leave all quantities at zero. Within two hours of arrival, pre-orders are closed. If food is already selected, choose a later visit or explicitly remove it.

## Project map

- [Mission](specs/mission.md), [tech stack and data model](specs/tech-stack.md), [roadmap](specs/roadmap.md) and five dated feature folders.
- `app/` contains Expo Router routes. The reservation form, unavailable state, pre-order and confirmation share the book route.
- `src/domain/` contains typed rules, the menu and local persistence. `src/` contains shared React Native components.
- `assets/` holds original local illustrations, including food and the courtyard. Real photographs are still outstanding.
- `tests/` uses the built-in Node test runner. [CHECKS.md](CHECKS.md) covers browser testing, reproduction and outstanding work.

The checked-out local draft includes all five phases. There is no remote repository. The student still needs to review the work and supply the required photographs of their own paper or whiteboard drawings.
