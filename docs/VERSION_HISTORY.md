# Version history and spec log (the "prompt list")

Condensed from every request in the Claude chat. Each entry: what was asked, what changed.

**v0.1** — Initial prototype. React+TS+Tailwind+Lucide Artifact. Pre-match room (3-player roster with Aim/Ring IQ/Comms/Clutch/Aggression; drop spot x4, macro x3, engagement rule x3, lineup archetype x3; "Lock In & Start Match"), hands-off 20-squad live sim on a 600x600 canvas (5 rings, tracers, 60 players), speed toggles + Instant, comms log, kill feed, standings ticker (placement pts + 1/kill), post-match coach report with MVP stats and Coaching Analysis, "Play Next Match".

**v0.2** — Balance from 51 test matches: nerf Passive, trim Hard-Zone, cap Safe Edge loot, dynamic verdict ("Game N"), no "pressure turned into kills" at 0 kills, align elimination timestamps (pacing guard), fix mobile synergy banner.

**v0.2.1** — Passive initiation trimmed; Safe Edge ~Tier 2-3 cap; fair MVP weighting; rebrand (Circuit Pts, Lineup Archetype/Class Synergy, Tier 1-4, "Full send everything", Downs); safe top padding; series summary strip (Avg PPG/Wins/Top-5s/Best Game).

**v0.3** — Multi-game circuit (6-game circuit or free play), 20-team standings incl. rivals, Standings modal and Reset; roster prep with focus drills and Form (Aim/Ring Study/Comms/Clutch/Recovery), feeding the sim and MVP.

**v0.3.1** — Series-end verdict (no "Game 7"), pre-match top clearance, drills may overcap stats past 100 (cap 110), effective values shown.

**v0.4** — Main menu, custom org (name, accent color, mode), salary-cap draft ($100k, 18 free agents, 1 IGL/Fragger/Support), prize money by rank, Off-Season/Transfer Window, career tracking; Championship Finals Match Point (50 pts, 8-game cap).

**v0.5** — 3-slot save/load/resume (localStorage), Match Point threshold 60, Org Facilities (Data & Vod Lab, Recovery Lounge, Scouting Network; Lv1-3, $15k/$30k), off-season player growth.

**v0.5 (champions)** — 12 original champions (Strafe, Cinder, Nyx; Beacon, Gale, Glitch; Sera, Dynamo, Relay; Bulwark, Rime, Ward) with perk/tactical/ultimate; 2 signature champions per pro (+5% comfort); champion select in prep derives the archetype; ability impact in the report; save schema versioning + corrupt cache guard.

**v0.6** — 20-squad ALGS-style double-elimination bracket, 40-squad league (Group A + off-screen Group B), Top 10/Bottom 10 cuts, advance points, off-screen simulation, bracket HUD, payouts.

**v0.6.1** — Named structures (3 per POI) on map/feed/report, Sim Manager View Hub (Prep & Map / Live Sim / Bracket / Coach & Career), stage standings labels, Group B + all-40 views; then exact rules: zero-reset stage points, Match Point only in Grand Finals (must hold [MP] before the winning game), Finals Pts vs All-Stage columns, color-coded Bracket Status Banner, 4-node path tracker, GRP/WB/LR1/LR2/GF prefixes, pt-16 safe area, tightened map labels.

**v0.7** — Full Season: home region NA/EU/KR/CN (120 orgs), Split 1 and 2 (3-game Qualifiers -> Top 20 -> 4-game Regional Finals), Season Pts, 3 Auto-Bids + 7 Points bids, Regional LCQ (20-team ALGS bracket), 40-team Global Grand Championship, Off-Season to Season 2, Season banner/tracker, Bids view, "Season: X game(s) played".

## Verification history (headless)
- Phase 4: draft, 6-game circuit, off-season, 10 Finals series.
- v0.5: save slots isolation, corrupt cache handling, Match Point at 60 (activation G4-G6).
- v0.6/0.6.1: 24 bracket series — flow, zero-reset, Match Point rules (see tests/cases/bracket.case.js).
- v0.7: full 4-region season + live LCQ path + Season 2 rollover (tests/cases/season.case.js).
