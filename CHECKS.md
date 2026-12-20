# Verification record · 20 December 2026

This record distinguishes browser checks, Node tests and outstanding native checks. The app was served from its Expo export on 127.0.0.1. Test bookings used an isolated browser profile and fictional details.

## Actual runs

| Check | Result |
|---|---|
| Local npm install | 714 packages added from the npm registry after permission. Project lockfile saved. No global installation. Lifecycle scripts, audit and funding requests disabled |
| `npm ls --depth=0` | Installed Expo 54.0.38, Router 6.0.24, React 19.1.0, React Native 0.81.5, AsyncStorage 2.2.0 and TypeScript 5.9.3 |
| `npm run typecheck` | Passed the full Expo project configuration with `tsc --noEmit`. The earlier missing Expo base configuration was resolved by installation |
| `npm test` | 22 passed, 0 failed, 0 skipped. Node.js 24.24.0. No React Native mock types |
| `npm run build:all` | Expo exported web JavaScript, iOS and Android Hermes bundles and assets. No native installer was built |
| `node scripts/check-web.cjs` | Five groups passed in headless Chrome using the existing Playwright 1.62.1. Checked for page and console errors and HTTP failures. Eight PNGs captured from the web app |
| Design review | Visually inspected the six-page PDF and the browser captures alongside the screen drafts |

The offline Expo dependency check reported compatible packages and warned that offline data is limited. npm printed deprecation warnings for transitive packages including glob, inflight, rimraf and fontfaceobserver. No security audit was run.

## Evidence by feature

| Requirement | What was verified |
|---|---|
| H1–H3 | Chrome showed the three expected tabs, name, hours and both routes. The booking action measured at least 56 CSS pixels high. Compared 390 × 844 screenshots and repeated booking at 320 × 640. Enlarged native text remains unchecked |
| M1–M3 | All six images exist locally. Chrome exercised All, Mains and Salads, opened every dish, compared descriptions, prices and preparation times, tested an invalid id and checked one portion from details versus none from Home |
| B1–B3 | Node covered date rollover, invalid inputs, capacity, occupancy and no remaining alternative. Chrome rejected empty contact details, offered Saturday 21:00 instead of 19:00 and retained the basket during edits |
| P1–P3 | Friday 25 Dec, 19:00, four guests, table 2. The browser showed 45 000 + 2 × 15 000 = 75 000 UZS, start 18:00 and SRK-0001. Node checked both ticket lines, conflicts, double submission and failed writes. The browser clock was controlled for a separate check crossing 17:00 by one second. Food had to be explicitly removed to confirm a table alone |
| L1–L3 | Browser reload retained records in newest-first order. Kept then cancelled a booking and booked the released table. A deliberately malformed record in the disposable test profile was preserved until the test cleared it and retried. Node also covered read/write failures, duplicate records, past visits and ticket withdrawal |

## Reproduction

Use the standalone runtime in a terminal opened at the project root. These environment settings last only inside the subshell. The package lock fixes the dependency tree. The browser test uses the machine's existing Playwright installation and Google Chrome separately from app dependencies.

```sh
(
  export PATH="$HOME/Downloads/node-v24.24.0-darwin-arm64/bin:$PATH"
  export EXPO_NO_TELEMETRY=1 EXPO_OFFLINE=1
  npm run typecheck && npm test && npm run build:all
)
```

With the [local preview](README.md) running, run the following in a second terminal. By default the test leaves the stored screenshots alone. To save another set, set SCREENSHOTS to a new directory in the subshell.

```sh
(
  export PATH="$HOME/Downloads/node-v24.24.0-darwin-arm64/bin:$PATH"
  export NODE_PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
  node scripts/check-web.cjs
)
```

## Still open

- No physical Android or iOS device, native simulator or Expo Go walkthrough. Only the web app was executed. No native keyboard, screen reader or large text acceptance test.
- Illustrations stand in for restaurant and dish photographs. The generated menu reference has no evidentiary value as a photo of a student's drawing.
- Hand-drawn wireframes, flow and UML photos still need to be made. [Digital drafts and actual web captures](docs/README.md) are separated.
- The restaurant schedule and kitchen are local simulations. No synchronization across devices or browser tabs. Do not use real customer data.
- Local branches are sequential drafts. There was no student approval session per phase or final acceptance merge. No GitHub repository, push or eClass upload.
