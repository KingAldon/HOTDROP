# HOTDROP — Pro BR Esports Manager

> **Play the Public Alpha:** **https://kingaldon.github.io/HOTDROP/**  
> Current build: **`v1.4.0`** (Mobile-first • Watch-only ALGS sim • Offline-ready • 3 Save Slots)

Draft or take over a franchise in a **120-org, 4-region (NA / EU / KR / CN)** pro Battle Royale circuit. Call drops, macro plans, and terrain-aware rotations across 3 arenas, survive Split Qualifiers and LCQ, manage rosters through the Transfer Portal, and chase **Match Point (60+ pts)** in the Grand Championship.

---

## Key Features
- **Watch-Only ALGS Live Sim:** 20-squad lobbies across 3 arenas with roads, rivers/bridges, deterministic Recon Beacons (next-ring intel), dynamic flank pinch avoidance, and 1x–8x + Auto-1x endgame controls.
- **Pre-Stage Draft Ban Board:** Vote with the lobby on 1 Opening Champion Ban and the 3-Map Rotation Order (stacking with post-match ALGS Legend Bans).
- **Full Season & 8-Week Off-Season:** Pre-Season Camp Hub, Weekly Training Points, Practice Scrims, Sponsors, VOD Debates, Social Media Banter (**HOTDROP Feed**), Contract Negotiations, Academy Call-ups, and Hall of Fame retirements.
- **Guided 5-Step Tutorial:** Interactive coach walkthrough on new saves with **Skip Tutorial** and **Replay Tutorial** in the Side Drawer.
- **Replayability Score:** In-game `/100` Run Score (`S+` to `C`) on Season Wrapped & Front Office, plus an automated 30-save Replayability Audit (`98/100`).

---

## Reporting Bugs & Feedback
Found a bug, balance issue, or UI glitch on mobile or desktop?
- Tap **Report Bug** on the Main Menu, or open the **Side Drawer → Report Bug / Feedback** at any time.
- Pick a category, add a short note, and hit **Send Report** (you can also preview, copy, or download the diagnostic JSON).

---

## Privacy & Alpha Telemetry
- **Zero PII collected:** HOTDROP never asks for accounts, emails, names, or personal data.
- **What is logged (when enabled):** A random anonymous browser token (`hd_sid`), basic gameplay events (`screen_view`, `career_start`, `vote_cast`, `match_complete`, `social_reply`, `tutorial_event`), and any bug report you explicitly submit (which includes your current in-game state, viewport size, browser user-agent, recent in-game breadcrumbs, and runtime JS errors).
- **Opt out anytime:** Open the **Side Drawer** and toggle **Alpha Telemetry: ON / OFF** with one tap.

---

## Local Development & Tests
```bash
npm start                    # Serve locally on port 5173
npm test                     # Run all 19 headless engine & season test suites
node scripts/replay-audit.js # Run the 30-save Replayability Audit
```

See [AGENTS.md](./AGENTS.md) for architecture notes and [docs/PUBLIC_ALPHA_DEPLOY.md](./docs/PUBLIC_ALPHA_DEPLOY.md) for deployment & Google Sheets webhook setup.
