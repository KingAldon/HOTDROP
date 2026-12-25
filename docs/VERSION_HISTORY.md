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

**v0.7.1** — Hardening pass: fixed `seedRows` crash ("All 40" view); Match Point restricted to World GC Grand Finals (LCQ finals = 6-game points final); bracket/season labels scale with bracket size and kind (Top 5 in LCQ, LCQ/World Champion crown text, "S<n> <region> <phase>" tag, lobby-size ranks, DNQ instead of fake GC #40, Group B / All N hidden in splits, `bidStatus` showing `Outside LCQ`/`Eliminated`, `Seasons`/`Best -`); save schema v3 with v2 migration, deep season/bracket validation and no cross-slot leaks; `simB` swap-flag safety; org-name collision guard; single safe-area inset + bottom inset on sticky bars; opaque single-wrapper `Hub` (0px scroll jump, no bleed-through) + inline SVG favicon; delayed "Simulating..." overlay for off-screen bursts.

**v0.8.0** — Full Season pacing, persistent world & VOD coaching:
- *Chunk 1 (World & Balance):* persistent 120-org power ratings (`ORG.world`, tiers S/A/B/C, `scaleWorld` evolution across splits/camps/seasons), save schema `SV=4` with `v2/v3 -> v4` migration, 4-region Qualifier Tracker (`NA | EU | KR | CN` tabs with S1/S2 finishes, tiers & trends), wired `Aggr` stat into combat (`eng`/`fight`/`analysis`), calibrated AI stage scaling & `+2` growth thresholds.
- *Chunk 2 (Calendar, Camps & In-Season VOD):* 12-month calendar (`Split 1 -> 1m Camp -> Split 2 -> 1m Camp -> LCQ -> 3m Pre-GC Bootcamp -> Grand Championship`), phase telemetry & VOD diagnosis (`recTel`/`vodSummary`), lab-scaled monthly camp focuses (`campStep`), World Scouting Wire, and mid-camp save/reload.
- *Chunk 3 (Post-Season VOD & 6-Month Off-Season):* full-season/GC Post-Season VOD Review & directives (`postVodSummary`/`applyPostVod`), 6-month Off-Season (M1–M4 org development + M5–M6 Transfer Portal with contract negotiations, counters, walkaways, and Roster Lock deadline).
- *Chunk 4 (Mobile Polish & Save Portability):* fixed stale `stModal` between stages (`Up Next`/`Completed`), Smart/All minimap landmark label declutter (`Labels` toggle), Save Export/Import JSON (`exportSave`/`importSave`) in Coach & Career, and rebuilt single-file offline `dist/br-esports-manager.single.html`.

**v0.9.0** — Broadcast Side Menu, Dynamic Prep UI, Morale & Film Room Debates, Annual Rookie Classes & AI Signings:
- *Chunk A (Side Menu & Dynamic UI):* Broadcast Top Bar with slide-over Side Menu Drawer (`SEASON`: Dashboard, Live Sim, Bracket & Standings, Regional Bids & Tiers; `TEAM`: Roster & Drills, Morale & VOD Room, Facilities & Career, Main Menu) with collapsible sections, amber active bar, and notification badges; redesigned Prep screen with Org Hero Card and 3 compact sub-tabs (`Squad & Drills` | `Drop & Plan` | `Champions`).
- *Chunk B (Player Morale & VOD Film Room Debates):* persistent per-player Morale (`ORG.mor`, 25–100) affecting Comms/Clutch cohesion (`>=80` +3, `<50` -4) and post-match shifts; intensive telemetry-driven player VOD debates (`mkVodDebate`/`resolveVodDebate`) with 4 mediation paths during camps and a dedicated `Morale & VOD Room` screen (`scr == "vod"`).
- *Chunk C (Annual Rookie Classes, Developmental Traits & AI Signings):* post-GC annual rookie generation (`genRookies`, 6–9 prospects/season spanning phenoms to raw budget projects), Developmental Traits (`DEV_T`: Superstar / High Upside / Normal / Veteran) revealed by Scouting Network and scaling end-of-season growth, and AI Free-Agent Signings (`aiSignPool`) signing ~82% of unsigned pros to AI orgs with ~25% annual contract turnover.

**v1.0.0** — 3 Detailed Overhead Maps, Dynamic In-Match Emotions & Comms Tape, Split-Scoped Match Numbering:
- *Chunk 1 (Split-Scoped Match Numbering):* `matchMeta()` resets match numbers cleanly per split/stage (`Split 1 • Quals Match #1/3`, `Split 2 • Quals Match #1/3`, `LCQ • Groups Match #1/4`, `Grand Finals • Match #1/8`) across Prep Hero Card, Live Sim header, Coach Report, and phase-filtered Series strip; top bar and Prep Hero Card reset cleanly to current stage points.
- *Chunk 2 (3 Detailed Overhead Maps):* `MAPS` rotation across **Verdant Basin** (Temperate Valley), **Caldera Ridge** (Volcanic Highlands), and **Glacier Port** (Frozen Archipelago) with 24 unique POIs, 72 named landmarks, deterministic trees/basalt clusters, multi-building compound footprints, roads, elevation contours, and river/magma/fjord channels rendered in both the 600×600 Live Sim canvas and Prep SVG Drop Preview.
- *Chunk 3 (Dynamic Emotions, Comms Archive & 12-Scenario Debates):* live per-player match moods (`Hyped`, `Locked`, `Calm`, `Tense`, `Tilted`) on Live Sim cards, emotion-tagged comms (`[HYPE]`, `[CLUTCH]`, `[FRICTION]`, `[TILT]`) feeding post-match morale deltas, saved 6-match **Recent Match Comms Tape** viewer in `Morale & VOD Film Room` + Coach Report highlights, and a 12-scenario non-repeating `mkVodDebate` engine (`S.usedDeb`) referencing recent match maps and comms.

**v1.1.0** — Player Profiles & Active Scouting, Side-by-Side Comparison, Off-Season Sign/Re-Sign/Release, Post-Season Awards & Broadcast Desk Commentary:
- *Chunk 1 (Player Profiles, Scouting & Comparison):* global **Player Profile** modal (`openProf`, `effPlayer`) accessible across Prep, Draft, Transfer Portal, and Off-Season with effective stats + growth deltas, signature champions, morale, career awards, active **Scout (`$2k`, free at Scout Lv.3)** to reveal hidden rookie Developmental Traits (`ORG.scouted`), and a side-by-side **Comparison Tool** (`openCmp`) with green/red stat and salary deltas.
- *Chunk 2 (Off-Season Sign / Re-Sign / Release):* contract year tracking (`ORG.ctr`), dedicated Off-Season **Your Roster & Contracts** manager with explicit **Re-Sign** (2-season extension with morale loyalty discount & +8 Morale) and **Release** (cuts player to Free Agency with +30% cap rebate, opening the role slot for Transfer Portal signings).
- *Chunk 3 (Post-Season Awards Ceremony):* automated end-of-season awards (`computeAwards`) for **Season MVP**, **Grand Finals MVP**, **Rookie of the Year**, and **Best IGL / Fragger / Support**, paying bonus prize money (`+$5k`–`+$10k`), `+10 Morale`, and `+1` stat to winners, displayed in Off-Season Month 1, Player Profiles, and the **Coach & Career Trophy Case**.
- *Chunk 4 (Pre-Game & Post-Game Broadcast Commentary):* 2-caster Broadcast Desk (**Cole** *Play-by-Play* & **Mina** *Desk Analyst*) delivering dynamic pre-game map/stakes/morale intros (`preGameCast`) in Live Sim and post-game match wrap reactions (`postGameCast`) in the Coach Report.

**v1.2.0 (HOTDROP)** — Cut & Sign Roster Fix, Procedural SVG Player Portraits, 108 Unique Rookies, Career Stats Ledger, Rival Star Spotlight & Broadcast UI Refresher:
- *Chunk 1 (Cut & Sign Fix + Career Stats + Rival Spotlight):* fixed the off-season bug where releasing a player and agreeing terms with a replacement left `Your Roster & Contracts` stuck on `OPEN SLOT` — `signAgreedFA(faId)` now immediately commits negotiated replacements into open slots (zero double-charge at roster lock) and adds `Swap & Sign Now` for full-roster upgrades; added persistent per-player Career Stats Ledger (`ORG.pStats`: Games, Kills, Avg Dmg, Wins, Titles) in Player Profiles and `lobbyThreat` Rival Star Spotlight in Prep Hero Card & Pre-Game Broadcast Desk.
- *Chunk 2 (Procedural SVG Player Portraits & 108 Unique Rookies):* added deterministic `<Avatar/>` SVG portraits (6 skin tones × 8 hairstyles × 8 hair colors × 5 facial hair × 4 accessories = 7,680+ looks, dynamic org jersey) across Profiles, Comparison, Prep, Draft, Transfer Portal, and VOD Debates; expanded `R_NAMES` to 108 unique gamertags with collision-checked appearance seeds (`look`) so rookies stay unique across 10+ seasons.
- *Chunk 3 (HOTDROP Rebrand & Broadcast UI Refresher):* rebranded to **HOTDROP — Pro BR Esports Manager**, upgraded flat cards to layered obsidian glass panels (`hd-card`, `hd-dock`, `hd-cta`), `tabular-nums`, color-coded `OvrPill` badges, and a pulsing live-broadcast scoreboard bar.

**v1.3.0 (ALGS Depth & Management Loop)** — *All 5 Chunks Complete:*
- *Chunk 1 (16-Champ Pool + ALGS Legend Bans + Flex Role & Flexible Lineups):* expanded `CH` from 12 → 16 champions (4 per class: added `Volt`, `Echo`, `Lumen`, `Aegis`); added cumulative **ALGS Legend Bans** (1 champion banned per match within a stage block, resetting on new stages, ban-aware `autoPick`, red Banned strip in Prep Champions tab & Post-Match Coach Report); introduced the **`Flex` role** (6 starting Flex pros, universal 4-class affinity, Flex rookies, `Best Flex` award) and **1 Locked IGL + 2 Flexible Core Slots** (supporting Double Fragger, Double Support, Classic Trio, and Flex hybrids across Draft, Transfer Portal, and Off-Season).
- *Chunk 2 (ALGS Snake POI Draft, Conditional Playbook & Between-Match Huddle):* pre-stage **ALGS Snake POI Draft** (`curPoiDraft`) showing draft pick order & rival POI claims (enforced in `newMatch`); hands-off **Conditional Playbook** (`PB_DROP` off-drop & `PB_RING` mid/late-game IGL triggers logged as `[PLAYBOOK]` — authentic ALGS no-live-coach-comms); **Between-Match Locker Room Huddle** (`applyHuddle`: De-Tilt, Scout Leader, Counter-Pivot) in the Post-Match Coach Report.
- *Chunk 3 (Enhanced Player Training, Champion Mastery & Trainable Traits):* monthly **Individual Player Training** (`trainPlayer`) in Camp & Off-Season (M1–M4) supporting targeted Stat/Aggr growth, **Champion Mastery XP** (`50%+` = +3% comfort, `100%` unlocks permanent `★` Signature Champion via `effSigs`), and 5 trainable **Player Traits** (`P_TRAITS`: Clutch Gene, Ice Veins, Entry Demon, Zone Anchor, Shotcaller Aura).
- *Chunk 4 (Sponsors, Recurring Payroll, Coach Inbox & Mid-Season Balance Patches):* 3 **Season Title Sponsors** (`SPONSORS` with upfront cash + Split/GC milestone payouts), recurring split payroll (`payPayroll`), **Coach Inbox** dilemmas (`mkInboxItem`/`resolveInbox`), and **Mid-Season Balance Patches** (`genBalancePatch`: 2 buffed champs `+15%`, 1 nerfed champ `-15%`, and `+4%` meta archetype).
- *Chunk 5 (4th Roster Slot — Bench / Academy Sub & Coaching Staff):* sign a 4th **Bench / Academy Sub** (`signToBench`/`releaseBench`/`swapBench`) in Transfer Portal with 1-tap role-safe sub swaps in Prep and passive Academy growth; hireable **Coaching Staff** (`STAFF_POOL`: Tactical Analyst `+2` IQ & `+3%` Playbook, Sports Psychologist prevents post-loss morale hits & boosts De-Tilt Huddle) in Coach & Career and Off-Season.

**v1.4.0 (Alpha Roadmap — All 5 Chunks Complete)** — *Ready for Alpha V0.0.1 sign-off:*
- *Optimization & Debloat:* offscreen `mapBg` canvas cache, in-memory `readSaves()` cache (`103ms -> 0ms`), `swapBench` prep remapping by player ID, and `pruneRetired` archiving unsigned prior-season prospects into `ORG.retired` while preventing ID/name collisions.
- *Chunk 1 (Adaptive AI + Difficulty & Patch Sliders):* `ORG.aiAdapt` (POI target-claiming, `STY` countering, Dynasty Heat, Match Point focus-fire, League Meta Read) + live-tunable `ORG.set` sliders (**Sim & AI Difficulty**, **Recruiting & Economy**, **Patch Frequency**).
- *Chunk 2 (Rival Poaching, Star Salaries, Aging & Hall of Fame):* escalating `starVal` renewals, off-season **Rival Poach Offers** (`mkPoach`/`resolvePoach`: Match & Extend / Pitch Loyalty / Accept Buyout), Player Aging (`ageOf`/`advanceAges`, Age 30 Hall of Fame retirement + `+$18k` cap release, `Aging On/Off` toggle), and `$0k` **Academy Call-Up** (`emergencyCallup`) to prevent low-bank Transfer Portal soft-locks.
- *Chunk 3 (Per-Save Variance, Rivalries, Personas & 15 Inbox Dilemmas):* `initSaveVariance()` rolling distinct player stat mods, dev trait shifts, regional metas, and Opening Meta patch per new career; persistent **Org Rivalries** (`addRivalry`/`topRival` from Ring 4+ wipes, poaching, and GC Finals); 4 **Player Personas** (`PERSONAS`); and 15 non-repeating handcrafted **Coach Inbox** dilemmas.
- *Chunk 4 (Pre-Season & Pre-GC Watch-Party Broadcasts):* **KodaLive** (Watch-Party Streamer) & **Mina** (Desk Analyst) Pre-Season & Pre-GC (40-team) Broadcast Modal (`buildBroadcast`) with Live Chat ticker, 1-tap Skip, and Side Menu **Watch-Party Desk** re-watch.
- *Chunk 5 (Front Office Hub & 15–25 Min Pacing):* 3-tab **Front Office & Career** hub (`Front Office` | `Trophies & HoF` | `Saves`), **`8x`** Live Sim speed button, and one-tap **Sim Quals** button on Prep during Split Qualifiers.

## Verification history (headless)
- Phase 4: draft, 6-game circuit, off-season, 10 Finals series.
- v0.5: save slots isolation, corrupt cache handling, Match Point at 60 (activation G4-G6).
- v0.6/0.6.1: 24 bracket series — flow, zero-reset, Match Point rules (see tests/cases/bracket.case.js).
- v0.7: full 4-region season + live LCQ path + Season 2 rollover (tests/cases/season.case.js).
- v0.7.1: tests/cases/v071.case.js — LCQ no-MP finals, GC MP rules, banner/cut/bidStatus labels, seedRows, simB flag, save v2->v3 migration/validation/leak, safeName; mobile browser verification at 390x844 (menu -> draft -> prep -> live sim -> GC All 40/Group B/Bids -> off-season -> Season 2).
- v0.8.0: tests/cases/v08_c1.case.js, v08_c2.case.js, v08_c3.case.js, v08_c4.case.js + multi-season cross-chunk stress test + 390x844 mobile browser verification across all 4 chunks.
- v0.9.0: tests/cases/v09_morale.case.js (6/6) + tests/cases/v09_rookies.case.js (17/17) + full 9-suite `npm test` + 390x844 mobile browser verification.
- v1.0.0: tests/cases/v10_features.case.js (12/12) + full 10-suite `npm test` + 390x844 mobile browser verification.
- v1.1.0: tests/cases/v11_features.case.js (12/12) + full 11-suite `npm test` + 390x844 mobile browser verification.
- v1.2.0: tests/cases/v12_hotdrop.case.js (14/14) + full 12-suite `npm test` + 390x844 mobile browser verification.
- v1.3.0: tests/cases/v13_c1.case.js (17/17) + tests/cases/v13_all.case.js (27/27) + tests/cases/v13_opt.case.js (13/13) + full 15-suite `npm test` + 390x844 mobile browser verification.
- v1.4.0: tests/cases/v14_c1.case.js (11/11) + tests/cases/v14_alpha.case.js (33/33, including 20-season 564-match single-save stress test, max save 89.6 KB) + full 17-suite `npm test` + 390x844 mobile browser verification.




