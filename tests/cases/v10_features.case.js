// v1.0 Features Test: Split-Scoped Match Numbering, 3 Detailed Maps, Dynamic Emotions & Comms Tape, 12-Scenario Non-Repeating Debates
let okN = 0, badN = 0;
function check(cond, label) {
  if (cond) { okN++; console.log("  PASS:", label); }
  else { badN++; console.error("  FAIL:", label); }
}

// 1. Setup Season 1
Object.assign(ORG, freshOrg({ name: "Gold Rush", c: "#facc15", mode: "season", region: "NA" }));
lockRoster([1, 7, 13]);
seriesReset();

// Check Split 1 Quals Match #1 numbering & map rotation
const m1 = matchMeta(1);
check(m1.mLbl === "Split 1 \u2022 Quals Match #1/3" && m1.mNo === 1 && m1.mShort === "S1 Q1", "Split 1 Quals Match #1 label is split-scoped (" + m1.mLbl + ")");

// 2. Check 3 detailed maps & deterministic props
check(MAPS.length === 3, "3 competitive maps defined (Verdant Basin, Caldera Ridge, Glacier Port)");
const allPoiNames = MAPS.flatMap(m => m.pois.map(p => p.n));
check(new Set(allPoiNames).size === 24, "All 24 POIs across 3 maps have unique names");
const p0 = mapProps(MAPS[0]), p0b = mapProps(MAPS[0]);
check(p0 === p0b && p0.trees.length >= 25 && p0.bldgs.length === 72, "mapProps generates deterministic trees (" + p0.trees.length + ") and 72 building footprints per map");

// Play Split 1 Quals (3 games) and verify all 3 maps rotate and comms archive records
const seenMaps = new Set();
let gCount = 1;
for (let k = 0; k < 3; k++) {
  const g = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, gCount++, ourLb().names);
  seenMaps.add(g.mapName);
  let t0 = 0; while (!g.over && t0++ < 4000) tick(g);
  endGame(g, newPrep(70));
}
check(seenMaps.size === 3, "Split 1 Qualifiers rotate across all 3 maps (" + [...seenMaps].join(", ") + ")");
check(Array.isArray(SE.ss.comms) && SE.ss.comms.length === 3, "SE.ss.comms archives recent match comms (" + SE.ss.comms.length + " matches)");
check(SE.ss.comms[0].log && SE.ss.comms[0].log.length > 0 && typeof SE.ss.comms[0].map === "string", "Comms archive stores map name and timestamped log");

// Finish Split 1 (if in Finals, play 4 games) -> enter Split 1/2 Camp -> finish camp -> enter Split 2
let gGuard = 0;
while (SE.ss.phase === "s1" && gGuard++ < 10) {
  const g = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, gCount++, ourLb().names);
  let t0 = 0; while (!g.over && t0++ < 4000) tick(g);
  endGame(g, newPrep(70));
}
check(SE.ss.phase === "s2" && SE.ss.camp && SE.ss.camp.deb, "Split 1 ends cleanly into Split 2 Camp with VOD debate");
const debId1 = SE.ss.camp.deb.id;
resolveVodDebate("mediate");
campStep("rot", newPrep(70));

// Split 2 Match #1 must reset to Match #1/3 (NOT Game 8!)
const mS2 = matchMeta(gCount);
check(mS2.mLbl === "Split 2 \u2022 Quals Match #1/3" && mS2.mNo === 1 && mS2.mShort === "S2 Q1", "Split 2 resets match numbering to Match #1/3 (" + mS2.mLbl + " despite season game #" + gCount + ")");

// 3. Dynamic emotions & non-repeating debates across multiple camps
const debIds = new Set([debId1]);
for (let c = 0; c < 4; c++) {
  const d = mkVodDebate("s2", "gc");
  debIds.add(d.id);
}
check(debIds.size >= 4, "12-scenario VOD debate engine avoids repeating complaints across camps (" + debIds.size + " distinct IDs in 5 camps)");

// Check comms archive cap (max 6 matches)
for (let k = 0; k < 5; k++) {
  if (!ourLb()) break;
  const g = newMatch({ poi: 0, macro: "early", rule: "hyper", comp: "dive", prep: newPrep(70) }, gCount++, ourLb().names);
  let t0 = 0; while (!g.over && t0++ < 4000) tick(g);
  endGame(g, newPrep(70));
}
check(SE.ss.comms.length <= 6, "SE.ss.comms caps stored match tapes at 6 (got " + SE.ss.comms.length + ")");
check(SE.ss.comms.some(m => m.evts && m.evts.length > 0), "Live matches emit emotional comms events ([HYPE]/[TILT]/[FRICTION]/[CLUTCH])");

console.log("v10_features:", okN, "passed,", badN, "failed");
if (badN > 0) process.exit(1);
