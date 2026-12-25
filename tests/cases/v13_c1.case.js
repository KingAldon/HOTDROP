// v1.3.0 Chunk 1 Test: 16-Champion Pool, ALGS Cumulative Legend Bans, Flex Role & Flexible 1-IGL + 2-Core Lineups
let pCnt = 0, fCnt = 0;
function ok13(cond, label) {
  if (cond) { pCnt++; console.log("  PASS:", label); }
  else { fCnt++; console.error("  FAIL:", label); }
}

// 1. 16-Champion Pool (4 per class)
const clsCounts = {};
CH.forEach(c => { clsCounts[c.cls] = (clsCounts[c.cls] || 0) + 1; });
ok13(CH.length === 16 && clsCounts.Duelist === 4 && clsCounts.Initiator === 4 && clsCounts.Support === 4 && clsCounts.Defender === 4, "16-champion pool has 4 champions per class (Duelist/Initiator/Support/Defender)");

// 2. Flex Role & Starting Flex Pros
const flexPros = FA.filter(f => f.role === "Flex");
ok13(flexPros.length === 6 && AFF.Flex.length === 4, "6 starting Flex pros exist with universal 4-class champion affinity");

// 3. Flexible 1-IGL + 2-Core/Flex Roster Rules
Object.assign(ORG, freshOrg({ name: "Gold Rush", c: "#facc15", mode: "season", region: "NA", bank: 200 }));
ok13(!!lockRoster([1, 2, 7]), "lockRoster rejects 2-IGL lineup");
ok13(!!lockRoster([7, 9, 22]), "lockRoster rejects 0-IGL lineup");

// Double Fragger
const errDF = lockRoster([7, 1, 9]);
ok13(!errDF && ROSTER[0].role === "IGL" && lineupTag(ROSTER) === "Double Fragger", "lockRoster accepts Double Fragger and puts IGL at ROSTER[0]");

// Double Support
ORG.bank = 200; ORG.own = [];
const errDS = lockRoster([13, 15, 1]);
ok13(!errDS && ROSTER[0].role === "IGL" && lineupTag(ROSTER) === "Double Support", "lockRoster accepts Double Support");

// IGL + Fragger + Flex
ORG.bank = 200; ORG.own = [];
const errFX = lockRoster([1, 7, 22]);
ok13(!errFX && ROSTER[0].role === "IGL" && ROSTER.some(p => p.role === "Flex") && lineupTag(ROSTER) === "Flex + Fragger", "lockRoster accepts IGL + Fragger + Flex (" + lineupTag(ROSTER) + ")");

// 4. ALGS Cumulative Legend Bans across a stage + reset on new stage
seriesReset();
ok13(curBans().length === 0, "Stage starts with 0 banned champions");

const cfg = { poi: 0, macro: "early", rule: "calc", comp: "flex" };
let pp = newPrep(70);
let ap = autoPick(cfg);
pp = pp.map((x, i) => ({ ...x, ch: ap[i] }));

// Match 1 of Split 1 Qualifiers (3 games)
const g1 = newMatch({ ...cfg, comp: deriveComp(pp.map(x => x.ch)), prep: pp }, 1, ourLb().names);
let t = 0; while (!g1.over && t++ < 4000) tick(g1);
pp = endGame(g1, pp);
ok13(curBans().length === 1 && !!g1.banAdded, "Match 1 adds 1 ALGS Legend Ban (" + g1.banAdded + ")");
ok13(pp.every(x => !x.ch || !curBans().includes(x.ch)), "endGame clears banned champion from next match prep");

// autoPick must never pick a banned champion
const ap2 = autoPick(cfg);
ok13(ap2.length === 3 && new Set(ap2).size === 3 && ap2.every(id => !curBans().includes(id)), "autoPick respects active ALGS Legend Bans");

// Match 2 adds a 2nd cumulative ban
pp = pp.map((x, i) => ({ ...x, ch: ap2[i] }));
const g2 = newMatch({ ...cfg, comp: deriveComp(pp.map(x => x.ch)), prep: pp }, 2, ourLb().names);
t = 0; while (!g2.over && t++ < 4000) tick(g2);
pp = endGame(g2, pp);
ok13(curBans().length === 2 && new Set(curBans()).size === 2, "Match 2 accumulates 2nd distinct Legend Ban (" + curBans().join(", ") + ")");

// Match 3 finishes Split 1 Qualifiers -> advancing stage resets bans to 0
const ap3 = autoPick(cfg);
pp = pp.map((x, i) => ({ ...x, ch: ap3[i] }));
const g3 = newMatch({ ...cfg, comp: deriveComp(pp.map(x => x.ch)), prep: pp }, 3, ourLb().names);
t = 0; while (!g3.over && t++ < 4000) tick(g3);
pp = endGame(g3, pp);
ok13(curBans().length === 0, "ALGS Legend Bans reset to 0 when stage advances (Quals -> Regional Finals/Next Stage)");

// 5. Off-Season Cut Support -> Sign Flex into open Core/Flex slot immediately
let guard = 0;
while (!SE.done && guard++ < 80) {
  if (SE.ss.camp && SE.ss.camp.left > 0) {
    while (SE.ss.camp && SE.ss.camp.left > 0) campStep("rot", newPrep(70));
  }
  const g = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, SE.hist.length + 1, ourLb().names);
  let t1 = 0; while (!g.over && t1++ < 4000) tick(g);
  endGame(g, newPrep(70));
}
while (SE.ss.off.m < 5) offStep("train");
ORG.bank = 200;

// Release Flex (22), sign an unsigned Fragger or Flex into the open Core/Flex slot
const rel = releasePlayer(22);
ok13(rel.ok && ORG.own.length === 2, "Released Flex starter to open Core/Flex slot");
const freeFlex = allFA().find(f => f.role === "Flex" && !ORG.own.includes(f.id) && !(ORG.signed && ORG.signed[f.id]));
ok13(!!freeFlex, "Found unsigned Flex prospect in Transfer Portal (" + (freeFlex && freeFlex.n) + ")");
let nr = negotiateFA(freeFlex.id, Math.round(fc(freeFlex) * 1.15));
if (!nr.ok && nr.st === "counter") nr = negotiateFA(freeFlex.id, nr.ask);
ok13(nr.ok && ORG.own.includes(freeFlex.id) && ORG.own.length === 3, "Signing Flex into open Core/Flex slot commits immediately to ORG.own");
ok13(!!SE.ss.off.awards && !!SE.ss.off.awards.flx, "Post-season Awards include Best Flex");

console.log("v13_c1:", pCnt, "passed,", fCnt, "failed");
if (fCnt > 0) process.exit(1);
