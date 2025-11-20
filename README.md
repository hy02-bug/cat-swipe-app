# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.
Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).
## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

```
# Cat Tinder (Vite + React)

A small demo React app that shows a Tinder-like swipe deck of cat images fetched from the Cataas API.
This project was built with Vite and React. The app supports both gesture swipes and button-triggered swipes, records liked cats, and shows a summary at the end.

**Project structure (important files)**
- `src/App.jsx` — main application. Fetches cat data, renders the swipe deck, records likes, and shows summary.
- `src/App.css` — app styles (responsive, mobile-friendly controls).
- `src/SwipeMotion.jsx` — Framer Motion based swipe deck used by default (works reliably across browsers).
- `src/assets/ada.svg` — local placeholder image used as fallback when remote images fail.

**Notable libraries**
- React (project uses the app's React version)
- Vite (dev server & build)
- `framer-motion` — motion-based swipe stack implementation (default)
- `react-tinder-card` — originally used, now available as a fallback branch in `App.jsx` (toggle `USE_MOTION`)

Getting started (Windows, from project root)
1. Install dependencies

```cmd
npm install
```
2. Start the dev server

```cmd
npm run dev
```
3. Open the printed URL (e.g. `http://localhost:5173`) in your browser.

Features
- Fetches a batch of cat images from the Cataas API and displays them as a swipe deck.
- Users can swipe left (dislike) or right (like) using touch/mouse gestures.
- Users can also use the `Like` and `Dislike` buttons (buttons trigger programmatic swipe on the motion deck).
- After all cards are swiped, a summary screen shows the liked cats.
- Images fall back to a local placeholder if the remote image fails to load.

Configuration & toggles
- To switch between the Framer Motion deck and the older `react-tinder-card` implementation, open `src/App.jsx` and change the `USE_MOTION` flag near the top of the file.

Troubleshooting
- No images displayed in deck, but images appear in DevTools network preview:
	- The app includes fallbacks and debug tooling while developing. If images appear in Network but not in the deck, try clearing browser cache and reloading (DevTools > Network > Disable cache while DevTools is open).
	- The project uses a placeholder local SVG (`src/assets/ada.svg`) as a fallback for load errors.
- CORS or blocked images:
	- If a remote image is blocked by CORS or CSP, you will see console errors. The app will swap the image to the placeholder when that happens.

Development notes
- Programmatic swipes are implemented for the Framer Motion deck: the `SwipeMotion` component exposes a `swipe(dir)` method to its parent via `ref`, and `App.jsx` calls it when the user taps the Like/Dislike buttons.
- The app currently uses the Framer Motion implementation by default because it proved more reliable across browser & layout transformations during development. The TinderCard code path remains in `App.jsx` for reference.

Ideas / next steps
- Persist liked cats to `localStorage` so results survive reloads.
- Add pagination / load-more using the Cataas `skip` parameter.
- Add icons/animations for Like/Dislike buttons and haptic feedback on mobile devices.
- Add unit/integration tests for the swipe behavior.

If you'd like, I can:
- Remove the leftover TinderCard branch and fully convert to the Motion-only implementation.
- Add `localStorage` persistence for liked cats.
- Add polished icons and small animations for the buttons.

---

If you want a shorter README or different content (badges, screenshot, license), tell me what to include and I'll update it.
```
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
