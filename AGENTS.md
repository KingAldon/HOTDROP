# AGENTS.md — Battle Royale Esports Manager (v0.7.1)

Handoff file for coding agents (Google Antigravity or any other). Read this first. The project is a **mobile-first, single-page browser game**: you coach a 3-player battle-royale squad, set a pre-match plan, then watch a hands-off 20-squad simulation on a 2D minimap. It grows into a 4-region, 120-org Full Season ending in a 40-team ALGS-style Grand Championship.

Everything runs client-side. There is no backend and no build step.

---
## 1. Overview & Gameplay

**Core loop (per match):**
1. *Prep* (Prep & Map tab): pick drop zone, macro plan, engagement rule, one champion per player, and one focus drill per player.
2. *Lock In & Start Match.* From then on the coach has **no control**. The squad executes the plan from stats, form, champion abilities and synergy.
3. *Live Sim* (2D canvas minimap, 600x600 logical). Controls: Play/Pause, 1x/2x/4x, Instant (sim to end). Live feed: comms log (our players' callouts), kill feed, ring timer, alive counter, HUD with HP/shield tier/downs/kills/state.
4. *Post-match Coach Report* (modal): placement, kills, Circuit Pts, per-player MVP table, "Coaching Analysis" bullets explaining how the plan affected the result, series strip (Avg PPG, Wins, Top-5s, Best Game).
5. Standings update, form/growth update, autosave, then the next match or the next stage.

**Hard rule:** all coaching decisions happen BEFORE a match. Never add mid-match player control.

**Pre-match decisions**
- Drop spot (4 selectable POIs, each with 3 named structures): Titan Core (high loot, contested), Safe Edge (low loot, quiet; looting is capped), Mid-Map Choke, Rotate-Heavy Cliffside. 4 more AI-only POIs (Docks, Foundry, Reservoir, Hollow).
- Macro: Early Zone Rotate / Edge Play & Third-Party / Split & Loot Heavy.
- Engagement rule: Passive / Calculated / Hyper-Aggressive ("Full send everything").
- Champions: 12 original champions (3 Duelist, 3 Initiator, 3 Support, 3 Defender), one unique champion per player; the squad's Lineup Archetype (Hard-Zone Defensive / Aggressive Dive-Tempo / Balanced Flex) is DERIVED from the three picks. "Auto-Pick Best Synergy" button exists.
- Drills: Rest, Aim Reps, Ring Study, Comms Sync, Clutch Reps, Recovery.

**Scoring ("Circuit Pts"):** placement points `[12,9,7,5,4,3,3,2,2,2,1,1,1,1,1,0,0,0,0,0]` + 1 per kill.

**Intended feel:** a broadcast/manager vibe — tense, readable, "I made the plan, now I sweat." Dark UI, amber accents (org accent color tints highlights), compact thumb-friendly mobile layout, lots of small numbers but never cluttered.

**Franchise structure**
- Org setup: name (<=18 chars), accent color (5 presets), **home region** NA/EU/KR/CN.
- Roster draft: $100k bank, sign 1 IGL + 1 Fragger + 1 Support from a 21-player pool (salaries $20k-$45k; scouted prospects appear with Scouting Network).
- **Full Season** (`ORG.mode === "season"`, the only mode selectable for new games):
  - Split 1: Qualifiers (30 regional orgs, two 15-squad lobbies, 3 games; Top 20 advance, #21-30 out) then Regional Finals (20 squads, 4 games, points reset to 0). #1 = Auto-Bid. Everyone earns Season Pts (RSP table).
  - Split 2: same. If the Split 1 champ wins again the bid passes to the next-best team. Season Pts accumulate.
  - Regional LCQ: Top 7 by Season Pts (excluding Auto-Bids) are already qualified; the next 20 teams play a 20-team ALGS double-elim bracket (groups 10+10) ending in a fixed 6-game points final (`FINL`, NO Match Point). Winner = Auto-Bid #3. Final 10 regional bids = 3 Auto + 7 Points.
  - World Grand Championship: 40 qualifiers (10 per region) -> Group Stage (2 groups of 20, 4 games; top 10 of each group -> Winners Bracket, bottom 10 -> Losers R1) -> Winners Bracket and Losers R1 (20 teams each, 3 games) -> Losers R2 (WB #11-20 + LR1 top 10, 3 games) -> Grand Finals (WB top 10 with advance points + LR2 top 10).
  - Off-Season: season prize, player growth, facilities, transfers, then Season N+1 Split 1.
- **Match Point (World Grand Championship Grand Finals ONLY** — `mpOn(B)`: kind `gc`, plus the legacy standalone `algs` bracket; never splits or the LCQ)**:** a squad with 60+ Finals Pts at the START of a game holds [MP]; winning that game crowns it champion. Crossing 60 in the game you win does NOT crown you. 8-game cap falls back to points leader.
- **Zero-reset rule:** every bracket stage starts every squad at 0 points; only Grand Finals starts with Winners advance points (+10,8,7,6,5,4,3,2,1,1). Table shows "Stage/Finals Pts" and a separate "All-Stage" cumulative column.

**Win/loss:** a match ends when one squad is left (our placement is what matters). A season "win" = World Champion (+$40k tier prize). Elimination at any stage jumps straight to Off-Season after the rest of the bracket is simulated off-screen so overall rank/prize are exact.

Legacy modes `c6` (Open Circuit 6 games), `champ` (Championship Finals) and `algs` (single 40-team bracket) still exist in code for old saves but cannot be chosen for new games.

---
## 2. Tech Stack & Setup

- Plain JavaScript (NOT TypeScript — the original ask was React+TS; delivered JS because the host could not compile TS).
- React 18.3.1 (UMD from jsdelivr) + **htm 3.1.1** (JSX-like tagged templates, no compiler) + **Tailwind Play CDN 3.4.17**. Icons are inline SVG (`Icon` component), not lucide.
- Canvas 2D for the minimap. `localStorage` for saves (in-memory fallback).
- **Needs internet** for the three CDN scripts + Tailwind. Optional: `npm i && npm run vendor` vendors React/ReactDOM/htm locally (Tailwind still CDN).

Run locally:
```
npm start            # npx serve . on http://localhost:5173  (or: python -m http.server 5173)
npm test             # headless Node tests (no browser needed)
```
Do not open index.html via file:// if the browser blocks localStorage; use the local server.

`dist/br-esports-manager.single.html` is the exact self-contained file that was published as a Claude Artifact (script inlined). Keep it in sync only if you need an Artifact-style single file.

---
## 3. File & Folder Structure

```
index.html                  Shell: meta viewport (viewport-fit=cover), CDN scripts, CSS (safe-area padding, dark color-scheme), <div id=root>, loads src/game.js
src/game.js                 ENTIRE game (engine + data + UI). One classic script, global scope. See section map below.
dist/br-esports-manager.single.html   Single-file build (same code inlined).
tests/run.js                `node tests/run.js <case>`: concatenates stubs + src/game.js + case into a temp file and runs it
tests/stubs.js              Browser/React stubs, seeded RNG (setSeed), localStorage stub
tests/cases/season.case.js  Full 4-region season: splits, LCQ, 40-team GC, Season 2, live-LCQ path
tests/cases/bracket.case.js 24 ALGS bracket series: stage composition, zero-reset points, Match Point rules
tests/cases/v071.case.js    v0.7.1 hardening: LCQ no-MP finals, GC MP, labels, saves v3, safeName, simB flag
scripts/vendor.js           Optional offline vendoring of React/ReactDOM/htm
package.json                scripts + pinned dev deps for vendoring
docs/VERSION_HISTORY.md     Every spec the user gave, version by version (the "prompt list")
AGENTS.md                   This file
```
No image/audio/font assets exist. The "art" is the canvas drawing code (`draw`) and Tailwind classes.

### src/game.js section map (top to bottom)
| Area | Symbols |
|---|---|
| Data/constants | `POIS` (8 POIs, each with 3 landmarks `lm`), `LO` landmark offsets, `ROSTER` (mutable `let`), `DR` drills, `MACROS`, `RULES`, `COMPS`, `TIERS`, `PP`, ring tables `W,S,RR,SD`, `STY` AI styles, `NAMES` (19 AI squads), `NAMES2` (20 more) |
| Match engine | `nextRing, mk, newMatch(cfg,no,field), wipe, credit, setSt, tgtFor, wants, move, reset, start, eng, engage, fight, stepSquad, ringTick, tick` |
| Rendering | `TERR, P, draw(cv,g)` (canvas), `Icon, Bar, Opt, Card` components |
| Report | `mvpOf, analysis(g,sr)` |
| Franchise data | `FA` (21 free agents), `ROLES, ORG, MPT, drb, rb, fc, vis, freshOrg, rosterOf, buyFac, FACS` |
| Saves | `SK, okSlot, readSaves, resetAll, writeSaves, persist, loadSlot(0), delSlot` |
| Draft | `selFrom, newPrep, autoFill, lockRoster` |
| Champions | `CH` (12), `SIG` (signature map), `PK/ABF/CDT` tuning, `deriveComp, sgm, autoPick, bsum, tally, useAb` |
| Series/bracket engine | `SE` (global series state), `seriesReset, standings, prize, SN, ADV, cmpR, rankOf, mkLb, ourLb, mkBracket(A,B,h), simLobby, addG, brGameLb, brResolve, brRun, brGame, brLabel, nxt, brTag, rowsOf, seedRows, brHud, brBanner` |
| Season engine | `REGS, RSP, PH, safeName, worldTeams, mkSeason, blank, mkSplit, mkLcq, simB, ssRecord, ssBuild, ssPhaseDone, phaseTag, seasonHud, bidStatus, bidsView` |
| Game end | `endGame(g,prep)` — records result, standings, form updates, prize, career, growth |
| UI | `App` (`App0`) — all React state + screens: menu, slots, setup, draft/off-season, prep, match, bracket, career, report modal, standings modal |

---
## 4. State, Data & Logic

### Persisted (localStorage key `brm_v05`, schema `SV=3`)
```
{ v:3, last:<slot index|null>, slots:[ null | Slot, null | Slot, null | Slot ] }
Slot = { org:ORG, se:SE, no:<next game number>, prep:[{d,f,ch} x3], phase:"prep"|"off", ts:<ms> }
```
`readSaves()` migrates v2 slots with `migSlot` (clears stuck `se.sw`, stamps `br.kind`, defaults region/season), then validates every slot with `okSlot` + `okSe` (deep shape checks of `se.br` via `okBr` and, for season orgs, `se.ss` via `okSs`); corrupt slots are dropped; garbage JSON returns an empty store; unversioned old saves migrate. "Clear Corrupt Cache / Reset All Saves" calls `resetAll()`. `loadSlot` clears `ORG`/`SE` to defaults (`freshOrg`, `seBlank`) before applying the slot, so nothing leaks between slots. Autosave via `persist(phase,no,prep)` after every match, draft lock-in, facility purchase.

### ORG (our franchise)
`{region, season, name, c(accent hex), mode:"season", bank($k), own:[3 FA ids], career:{champs,splits(=seasons),best}, fac:{lab,rec,scout (1-3)}, grow:{[faId]:{aim|iq|com|clu:+n}}}`

### SE (current series/season state, module-global, saved)
`{tbl (our lobby table copy), hist[], mp[], champ, done, rank, prize, pp, gl[], br (current bracket), ss (season), sw (swap flag for off-screen sims)}`

Bracket `br`: `{kind:"split"|"lcq"|"gc"|"algs" (derive with `bk(B)` for old data), stage:"sq"|"sf"|"group"|"r1"|"l2"|"final", g, h (half-size: 10 for GC, 5 for LCQ), LB:[{id,names[],tbl{name:{pts,kills,wins,gp}}}], fin{name:overallRank}, mp[], adv{}, wTop[], snap{}, prev, cum{}, path{}, note, champ, done}`

Season `ss` (`rank` 0 = did not qualify for the GC): `{region, phase:"s1"|"s2"|"lcq"|"gc"|"done", teams{NA,EU,KR,CN:[30 names]}, rsp{name:SeasonPts}, auto{region:[bids]}, pbid{region:[7]}, lcqPool{region:[20]}, sp{s1,s2: our rank}, fin, rank, champ, sprize, lcqW, qual, gcTeams}`

Prep entry: `{d: drill key|"none", f: form 30-100, ch: champion id|null}`.

### Match simulation (all numbers are tuned; see Guardrails)
- 1 tick = 1 sim second. Playback: every 100 ms add `speed*0.6` ticks (1x ≈ 6 ticks/s).
- Ring: start center (300,300) r=430. Wait `W=[60,50,40,30,20]`, shrink `S=[40,35,30,25,30]`, target radii `RR=[230,140,85,40,6]`; storm damage/tick `SD=[.6,1,2,3.5,6,10]` (x2 after t>600). 5 phases then final.
- Squad states: Landing -> Looting / Rotating / Holding Building / Fighting / Resetting.
- Players: 100 HP + shield by tier: gear>=85 T4 (125), >=60 T3 (100), >=30 T2 (75), else T1 (50). Kills +10 gear. Downed bleed out in 40 ticks; teammates revive in Resetting.
- Damage per tick per player: `8*(aim/70)*(0.5+rand)*dpsM*(0.8+gear/250)*(1+(comms-60)/400)`; x1.3 opening burst (3 ticks) for the initiator; x(1+clutch/200) when last player up; defender-in-building x0.9; target `defM`.
- Fight start: `eng()` probability by rule (Passive nerfed: tiny initiation, none late; Calculated needs power ratio >1.15; Hyper ~0.9), +0.15 off-drop scramble (t<35), third-party bonus. Passive squads deal x0.75 from ring 4 unless pushed/third-partying. Max 2 foes per squad.
- Pacing guard in `engage`: no new fights while eliminations exceed `floor(N*min(1,t/420)*1.25)+2` (N = squads in lobby).
- Drop: each squad lands on one of 3 landmark structures of its POI; `lm`, `cont` (shared structure) and `zone` counts are shown in Live Sim and the report. `lmAt(s)` names the nearest structure in kill-feed lines.
- Loot rate per tick: `poi.loot*1.5` near drop POI else 0.3 (x champion loot mult). `lcap`: POIs with loot<0.4 (Safe Edge) cap looted gear at 62%.
- Lobby size is arbitrary (10/14/15/20): never hard-code 20 in engine paths.

### Stat/form/drill economy
- Effective stat = `min(110, clamp(base*(0.9+0.002*(form+recBonus))*comfort, 1..100) + drillBonus)`; recBonus=10 for Recovery; comfort=1.05 if the player's signature champion is assigned (`SIG`); drill bonus: Aim +8, Ring Study +10, Comms +10, Clutch +10, plus `Lab level - 1`. Drill bonuses may overcap 100 (to 110).
- Form after each match: Recovery +12, Rest +3, any stat drill -6, +5 if player had 3+ kills, +3 if MVP, plus Recovery Lounge `3*(lvl-1)` on Rest/Recovery; clamp 30-100. Off-season reset to `75 + 3*(rec-1)`.
- Archetype derivation `deriveComp(ids)`: 2+ Duelists = dive; Defender plus (Defender or Support) = hard; else flex. COMPS: hard `{dps1,def.91,spd.92,heal1.2}`, dive `{1.1,1.08,1.12,.9}`, flex `{1.03,1,1,1.05}`. `synergy(cfg)`: +5% for hard+edge / dive+early / flex+loot; +2% for hard+passive or dive+hyper; -5% for hard+hyper or dive+passive.
- Champions: each has passive `p`, tactical `t`, ultimate `u` (`dmg`/`def`/`heal` buffs, `rez`). Scaled by `PK=.35` (passives), `ABF=.3` (abilities), `CDT=60` tactical cooldown. Ultimate fires once/match when outgunned, ring>=4, or someone is down. Ability usage and impact are tallied in `g.st.ab` and printed in the report. AI squads do NOT use champions.
- Player growth at season end (`endGame`): each player gets +1 (+2 if avg dmg>=450 or kills/game>=2; rookies with salary<=24 get +1 extra, max +2) on role primaries (IGL: iq,com; Fragger: aim,clu; Support: clu,com), base capped at 100.
- MVP = share-weighted: kills 30%, damage 25%, downs 25%, revives 20%.

### Money
- Start bank $100k. Draft cost = salary (discount: Scouting Lv2 -10%, Lv3 -15%; already-signed players cost 0). Facilities: Lv2 $15k, Lv3 $30k (Data & Vod Lab: drills +1/+2; Recovery Lounge; Scouting Network).
- Season prize = Split finishes (1st $12k, 2nd-3rd $8k, top 10 $4k, top 20 $2k) + LCQ win $5k + Grand Championship `prize(rank)` (1st $40k, 2nd $25k, 3rd $15k, top 10 $8k, 11-20 $4k, 21-30 $2k, 31-40 $1k). Missing the GC pays only the split/LCQ parts.
- Season Pts per split finish `RSP(rank)`: `[40,32,26,22,19,16,14,12,10,9]` for 1-10, `max(1,19-rank)` for 11-20, 0 for 21-30.

### Rules that define the tournament engine
- Bracket sizes scale with `B.h`: Group lobbies `2h`; WB/LR1 `2h`; cuts at `h`; overall ranks: finals `1..2h`, LR2 out `2h+1..3h`, LR1 out `3h+1..4h`.
- `brRun()` auto-simulates any stage we are not in; after a bracket finishes it calls `ssPhaseDone()` which builds the next season phase (unless `SE.sw` swap-flag is set during off-screen region sims; `simB` resets it in a `finally`).
- Stage length: `stN(B)` (= `BRL[stage]`, or `finN(B)` for finals: 8 with Match Point, `FINL`=6 without). Cut lines: `cutAt(B)`. Banner text: `bannerInfo()` (pure, tested). All copy derives sizes from `B.h` / lobby length.
- Org names pass through `safeName()` so they never collide with the 120 generated orgs or legacy AI names (tables are keyed by name).
- Heavy synchronous work (endGame -> off-screen brackets/season phase builds, seriesReset) runs through `heavy(fn)` in `App`, which shows a delayed 'Simulating...' overlay.
- Off-screen lobbies use `simLobby(names)` (all-AI `newMatch` with `field`).

---
## 5. Guardrails

- **No mid-match control.** Never let UI change the sim after Lock In.
- **Keep it single-file-friendly.** `src/game.js` must stay a classic script with top-level `function` declarations. The test harness reassigns function declarations (e.g. `brGameLb`, `ssRecord`, `ssBuild`) to hook behavior. Do not convert them to `const` arrows without updating tests.
- **Do not break these verified rules** (covered by tests): the exact ALGS flow and cuts; zero-reset stage points; advance points only in Grand Finals; Match Point only in GC Grand Finals (LCQ finals = fixed points final) and never crowning on the threshold-crossing game; Grand Finals composed strictly of WB top 10 + LR2 top 10; 3 Auto + 7 Points bids per region; 40 unique GC qualifiers; unique overall ranks; save schema validation never crashes.
- **Names:** no champion/org/POI names may resemble Apex Legends characters or ALGS marks in UI copy ("ALGS" appears only in dev notes, and the mode list; prefer "Circuit Pts"). Terms used: Tier 1-4 armor, Downs, Ring, Circuit Pts, Lineup Archetype / Class Synergy, "Full send".
- **Mobile layout:** every screen keeps >= 64px (pt-16) top clearance + `env(safe-area-inset-top)` applied ONCE (per-screen `PT`; `:root` has no safe-area padding), bottom bars add `env(safe-area-inset-bottom)` (`SB`); the Sim Manager Hub (4 tabs: Prep & Map, Live Sim, Bracket, Coach & Career) sticks at inset+64px with a solid backdrop behind the clearance zone; use `class=` (htm), not `className`.
- **Never store**: no card/ID numbers etc. (N/A here); saves hold only game data.
- **Determinism:** engine uses `Math.random`; tests seed it by overriding `Math.random`. Keep all randomness going through `R()`/`Math.random`.
- **Balance targets (keep unless intentionally retuning):** ~15-19% game win rate for the default squad, ~10-11 PPG, Match Point activating around Finals games 4-6. Passive/Hard-Zone were nerfed on purpose; Safe Edge gear cap 62%; champion abilities scaled by `PK/ABF/CDT` after an early version was far too strong (23% wins/14 PPG at full strength). Re-run `npm test` and a 200+ match win-rate sweep after any engine change.
- Coding conventions: compact style, `const` arrows for helpers, no external state libs, keep UI components inside `App` unless pure; prefer adding data to the constants tables over new branches.

---
## 6. Current Progress & Next Steps

**Built and headless-verified (tests pass):** live 20-squad sim; rings; landmarks and kill-feed locations; champions/abilities/comfort; drills/form/overcap; salary-cap draft and free agency; facilities and growth; prize and career; 3-slot saves with cache guard; ALGS bracket engine (parameterized by `h`); Full Season (splits, LCQ, 40-team GC, Season 2 rollover); Sim Manager Hub, Bracket Status Banner, 4-node season tracker, standings with Top 10 cut line, Stage/Finals vs All-Stage points, Bids view.

**Browser-verified (v0.7.1 at 390x844):** menu -> setup -> draft -> prep (scrolled & sticky Hub) -> live sim -> post-match report -> bracket (`Our Lobby`, `Group B`, `All 40`, post-LCQ `Bids`) -> career -> off-season -> Season 2 rollover with zero console errors or horizontal overflow. No automated Playwright suite in `npm test` yet; physical-device safe-area insets and Off-Season DNQ UI rendering remain untested in a browser (logic/copy verified in code & `v071.case.js`).

**Known issues / edge cases**
1. (Fixed in v0.7.1) Report/bracket copy now reads lobby and bracket size.
2. Standings modal / bracket tab can show the previous stage's table until the first game of the new stage (it is labelled "Completed: ..." but is easy to misread).
3. Regional qualification is too easy: 10 of 30 orgs qualify and the test squads reached the GC in almost every seed.
4. Match Point can activate early (avg ~Finals game 4-5) because the player's squad scores fast; target is games 5-7.
5. Player growth is generous (almost everyone gets +2); `Aggr` rating is displayed but unused by the engine.
6. AI squads have no champions or drills; AI strength is re-rolled every match (no persistent org ratings or transfers between orgs).
7. Leaving the Live Sim tab pauses the match (by design of the effect deps) — confirm it feels right.
8. Dead code: legacy `c6`/`champ`/`algs` UI paths and mode toggles remain.
9. Saves rely on `localStorage`; sandboxed iframes may fall back to memory-only.
10. Requires internet for CDNs/Tailwind Play CDN (Play CDN is not production-grade).

**Next tasks, in priority order**
1. Run `npm start`, smoke-test every screen on a phone viewport (menu -> new game -> draft -> prep -> live match -> report -> bracket tab -> career -> off-season -> next season). Fix layout and any runtime errors; add a Playwright smoke test if possible.
2. Fix hard-coded "of 20"/"of 40" copy and make all UI text read lobby size from the bracket (`B.LB[..].names.length`).
3. Persist AI org ratings so regions have stable strong/weak orgs; consider relegation/promotion and AI roster moves in the off-season.
4. Tune regional difficulty and Match Point pacing (test: 200 seasons; target ~35-45% GC qualification for a mid roster).
5. Give AI squads champions/abilities (or document why not) and use the `Aggr` rating in `eng()`.
6. Modularize `src/game.js` into ES modules (data / engine / season / ui) with Vite + Tailwind CLI; replace Play CDN and htm with JSX/TSX (original ask was React + TypeScript + Lucide icons) while keeping `tests/` green.
7. Add a Playwright-based UI test and a balance script that prints win rate/PPG/MP activation across 500 matches.
8. Polish: sound/haptics, minimap legibility on small screens, tutorial overlay, export/import save JSON.
