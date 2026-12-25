// v1.4.0 Chunk 1 Test: Adaptive AI (POI Targeting, Style Countering, Dynasty Heat, MP Focus) + Difficulty & Patch Frequency Sliders
let pCnt = 0, fCnt = 0;
function ok14(cond, label) {
  if (cond) { pCnt++; console.log("  PASS:", label); }
  else { fCnt++; console.error("  FAIL:", label); }
}

resetAll();
Object.assign(ORG, freshOrg({ name: "Gold Rush", c: "#facc15", mode: "season", region: "NA", bank: 200 }));
lockRoster([1, 7, 13]);
seriesReset();

// 1. Recruiting Difficulty scales player salaries (fc) and split payroll
const baseCost = fc(findFA(7));
ORG.set.rec = "gen";
const genCost = fc(findFA(7));
ORG.set.rec = "cut";
const cutCost = fc(findFA(7));
ORG.set.rec = "std";
ok14(genCost < baseCost && cutCost > baseCost, "Recruiting Difficulty scales salaries (Gen $" + genCost + "k < Std $" + baseCost + "k < Cut $" + cutCost + "k)");

// 2. Patch Frequency (Stable vs Standard vs Chaotic)
ORG.set.patch = "high";
const pHigh = genBalancePatch("sf");
ok14(pHigh.buffs.length === 3 && pHigh.nerfs.length === 2 && pHigh.mult === 0.2 && pHigh.metaB === 0.06, "Chaotic Patch generates 3 buffs, 2 nerfs, ±20% ability swing, and +6% meta synergy");
SE.ss.patch = pHigh;
const synMeta = synergy({ poi: 0, macro: "early", rule: "calc", comp: pHigh.meta });
SE.ss.patch = null;
const synBase = synergy({ poi: 0, macro: "early", rule: "calc", comp: pHigh.meta });
ok14(Math.abs((synMeta - synBase) - 0.06) < 0.001, "Chaotic meta archetype adds +6% synergy");

// Verify Stable skips Split 2 patch while Chaotic fires on Regional Finals (sq -> sf)
ORG.set.patch = "low";
SE.ss.patch = null;
const lbNames = ourLb().names;
for (let i = 0; i < 3; i++) {
  const g = newMatch({ poi: 1, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, i + 1, lbNames);
  let t = 0; while (!g.over && t++ < 4000) tick(g);
  endGame(g, newPrep(70));
}
ok14(SE.ss.patch === null, "Stable Patch Frequency does not fire mid-split Regional Finals hotfix");

// Switch to Chaotic and verify Split 2 Quals -> Finals triggers hotfix
ORG.set.patch = "high";
// Finish Split 1 Finals -> Camp -> Split 2 Quals -> Regional Finals
let guard = 0;
while (SE.ss.phase === "s1" && guard++ < 10) {
  const g = newMatch({ poi: 1, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, SE.hist.length + 1, ourLb().names);
  let t = 0; while (!g.over && t++ < 4000) tick(g);
  endGame(g, newPrep(70));
}
ok14(SE.ss.phase === "s2" && SE.ss.patch && SE.ss.patch.buffs.length === 3, "Chaotic Patch fires 3-buff/2-nerf Mid-Season Patch entering Split 2");

// 3. Adaptive AI: Tendency tracking, POI target-claiming, Style countering & Dynasty Heat
ok14(ORG.aiAdapt.mac.early >= 3 && ORG.aiAdapt.poi["0"] && Object.values(ORG.aiAdapt.poi["0"]).some(v => v >= 1), "recTendency tracks player Macro & per-map Drop POI history");
ORG.aiAdapt.poi["0"] = { "1": 4 }; // Player spammed POI #1 on map 0
SE.br.poiDraft = {};
const draft = curPoiDraft(0, ourLb() ? ourLb().names : NAMES);
ok14(draft.targetPoi === 1 && !!draft.claims[1], "Adaptive AI target-claims spammed POI #1 in Snake Draft (" + draft.claims[1] + ")");

const cStyles = aiCounterStyles(ORG.aiAdapt, 1);
ok14(Array.isArray(cStyles) && cStyles.includes("Edge"), "Adaptive AI selects Edge/Rusher counters against Early Zone macro spam");

const readTxt = aiRead(0);
ok14(readTxt.includes("Rivals adapted"), "aiRead produces readable League Meta Read (" + readTxt + ")");

// 4. Sim Difficulty (Chill vs ALGS) affects Match Point focus-fire in eng()
ORG.set.sim = "chill";
const chillMp = simCfg().mpG;
ORG.set.sim = "algs";
const algsMp = simCfg().mpG;
ok14(algsMp > chillMp && SIM_DIF.algs.rMod === 4 && SIM_DIF.chill.rMod === -4, "Sim Difficulty scales AI rating (-4/+4) and Match Point focus-fire (" + chillMp + " vs " + algsMp + ")");

// 5. Save/Load persistence of ORG.set and ORG.aiAdapt
ORG.set = { sim: "algs", rec: "cut", patch: "high" };
persist("prep", 5, newPrep(70));
const loaded = loadSlot(ACT.slot);
ok14(!!loaded && ORG.set.sim === "algs" && ORG.set.rec === "cut" && ORG.set.patch === "high" && ORG.aiAdapt.mac.early >= 3, "Save/load preserves ORG.set sliders and ORG.aiAdapt tendencies");

console.log("v14_c1:", pCnt, "passed,", fCnt, "failed");
if (fCnt > 0) process.exit(1);
