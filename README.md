# EasyForm Pro

> **"FAST & SIMPLE 10-Second Signup!! (100% Free*)"**  
> An intentionally awful, rage-baiting parody web app packed with classic bad-UX nightmares, roaming decoy cursors, cursed form inputs, and relentlessly unhelpful popups.

---

## Features (Unfortunately)

- **Roaming Fake Cursors (Real Mouse Stays Visible)**  
  Your actual system cursor stays visible and usable at all times while extra rogue arrows drift, lag out, freeze with `"buffering mouse..."`, leave ghost trails, and trigger phantom click ripples. Switch between **Rogue Cursor**, **Mirrored Ghost**, **4-Cursor Swarm**, or press **`ESC`** anytime to shoo them away.
- **Screen Annoyances**  
  Includes a fake eyelash hair, a stuck dead pixel, buzzing houseflies that multiply when swatted, a random layout-shift ad banner (`Skip Ad: 999s`), and a Flip Page upside-down button.
- **Cursed Signup Form**
  - **Name input** that doubles letters and snaps the caret back to the start.
  - **Email input** that “upgrades” `@gmail.com` to `@hotmail-trial.biz` and `@yahoo.com` to `@aol-fax.net`.
  - **5-rule password field** requiring `"sorry"`, `"!"`, digits adding up to `17`, and zero letter `"a"`.
  - **Phone number range slider** from `1000000000` to `9999999999` (with `-1` and `+1` buttons).
  - **Birth year slot machine** and a sarcastic country dropdown.
  - **Leaking Enthusiasm Meter** that drains back to `0%` unless you keep pumping it.
  - **40px-tall Terms peephole**, a fleeing robot checkbox, and **Swapping Submit / Clear Everything** buttons.
  - **Rigged 5-star review widget** that refuses anything below 5 stars.
- **Cookie Nightmare & Stacking Popups**  
  A privacy banner whose pre-checked toggles turn themselves back on while the tiny `rejct` button flees, plus Windows-98-style popups that can spawn bonus popups when closed.
- **Smug Clippy Helper & Sad CAPTCHA**  
  An un-minimizing paperclip mascot that shrinks the page font when you click **Go Away**, and a verification grid asking you to select disappointed squares.
- **Retro Audio & Hold Music**  
  Synthesized via the Web Audio API (no external audio files) — complete with boings, buzzers, bonks, typing beeps, and an out-of-tune elevator Hold Music toggle.
- **Persistent Suffering Stats**  
  Tracks refreshes, rage clicks, cursor hijacks, missed buttons, swatted flies, cookie rejects, and closed popups in `localStorage`.
- **Fake Browser Tab Alerts & Support Chat**  
  Tab title nags you when you look away, and *"Greg from Support is typing..."* forever.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** + **Tailwind CSS v4**
- **Web Audio API** for procedural sound effects & hold music
- **`localStorage`** for persistent rage stats

---

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check
npm run lint

# Build for production
npm run build
```

---

## Deploying to Vercel

This project builds cleanly as a static Vite SPA (`npm run build` outputs to `dist/`).

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`).
4. Note: `esbuild` is pinned to `^0.28.0` to match `vite@8` peer dependencies without needing `--legacy-peer-deps`.

---

## Escape Hatch

Press **`ESC`** at any time to clear the fake cursors, stop the screen wobble, flip the page right-side up, and restore the font size.

---

*Built purely for comedy and bad-UX satire.*
