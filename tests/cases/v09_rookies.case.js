// v0.9 Chunk C: Annual Rookie Classes, Developmental Traits, and AI Free-Agent Signings
let okCnt = 0, failCnt = 0;
function chk(cond, label) {
  if (cond) { okCnt++; console.log("  PASS:", label); }
  else { failCnt++; console.error("  FAIL:", label); }
}

// 1. Setup Season 1 and run through to Post-GC Off-Season
Object.assign(ORG, freshOrg({ name: "Gold Rush", c: "#facc15", mode: "season", region: "NA" }));
lockRoster([1, 7, 13]);
seriesReset();

// Fast-forward season to end of GC
let guard = 0;
while (!SE.done && guard++ < 80) {
  if (SE.ss.camp && SE.ss.camp.left > 0) {
    while (SE.ss.camp && SE.ss.camp.left > 0) campStep("rot", newPrep(70));
  }
  const g = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, SE.hist.length + 1, ourLb().names);
  let t0 = 0; while (!g.over && t0++ < 4000) tick(g);
  endGame(g, newPrep(70));
}

chk(SE.done && SE.ss.phase === "done" && !!SE.ss.off, "Season 1 finishes into off-season");

// 2. AI Free-Agent Signings: majority of unsigned starting pros are signed by AI orgs
const unsignedStart = FA.filter(f => !ORG.own.includes(f.id));
const signedByAi = unsignedStart.filter(f => !!ORG.signed[f.id]);
chk(signedByAi.length >= Math.floor(unsignedStart.length * 0.55), "Majority of unsigned starting pros signed by AI orgs (" + signedByAi.length + "/" + unsignedStart.length + ")");
chk(ORG.own.every(id => !ORG.signed[id]), "User's own signed players are never marked as AI-signed");

// Advance to Transfer Portal (Month 5) and confirm negotiating with an AI-signed player is blocked
while (SE.ss.off.m < 5) offStep("sponsor");
const aiTarget = signedByAi[0];
const negBlocked = negotiateFA(aiTarget.id, 99);
chk(!negBlocked.ok && negBlocked.st === "signed" && negBlocked.msg.includes(ORG.signed[aiTarget.id]), "Negotiating with AI-signed player is blocked with org name");

// 3. Annual Rookie Class: 6-9 rookies added after GC across all 3 roles with unique names & IDs
const rks1 = ORG.rooks.filter(r => r.rookSzn === 1);
chk(rks1.length >= 6 && rks1.length <= 9, "Season 1 rookie class has 6-9 prospects (got " + rks1.length + ")");
chk(ROLES.every(role => rks1.some(r => r.role === role)), "Rookie class covers all 3 roles (IGL, Fragger, Support)");
const allNames = allFA().map(f => f.n.toLowerCase());
chk(new Set(allNames).size === allNames.length, "All player names (FA + rookies) are unique");
chk(rks1.every(r => !ORG.signed[r.id]), "Brand-new Season 1 rookies are unsigned and available in the portal");

// 4. Talent spread across multiple rookie classes (both phenoms >82 ovr and raw projects <68 ovr)
let maxOvr = 0, minOvr = 100;
for (let k = 2; k <= 6; k++) genRookies(k);
ORG.rooks.forEach(r => { const v = ovr(r); if (v > maxOvr) maxOvr = v; if (v < minOvr) minOvr = v; });
chk(maxOvr >= 82 && minOvr <= 68, "Rookie talent spans phenoms and raw projects (min=" + minOvr.toFixed(1) + ", max=" + maxOvr.toFixed(1) + ")");

// 5. Developmental traits & Scouting reveal rules
const sampleRook = rks1[0];
chk(!!DEV_T[devOf(sampleRook)], "Rookie has a valid developmental trait (" + devOf(sampleRook) + ")");
ORG.fac.scout = 1;
chk(!devKnown(sampleRook), "Scouting Lv.1 hides rookie developmental trait");
ORG.fac.scout = 3;
chk(devKnown(sampleRook), "Scouting Lv.3 reveals all rookie developmental traits");

// 6. Superstar developmental trait grants bonus end-of-season growth
const starRook = { id: 999, n: "TestStar", role: "Fragger", sub: "Aim Prodigy", aim: 75, iq: 70, com: 70, clu: 75, agg: 85, cost: 38, tr: "Test", dev: "star", rookSzn: 1, sig: ["wraith", "ash"] };
const vetPro = { id: 998, n: "TestVet", role: "IGL", sub: "Veteran Caller", aim: 75, iq: 75, com: 75, clu: 75, agg: 50, cost: 30, tr: "Test", dev: "vet", rookSzn: 1, sig: ["bang", "cat"] };
ORG.rooks.push(starRook, vetPro);
ORG.bank = 200;
let nStar = negotiateFA(starRook.id, 60);
if (!nStar.ok && nStar.st === "counter") nStar = negotiateFA(starRook.id, nStar.ask);
let nVet = negotiateFA(vetPro.id, 50);
if (!nVet.ok && nVet.st === "counter") nVet = negotiateFA(vetPro.id, nVet.ask);
chk(nStar.ok && nVet.ok, "Negotiated and agreed with rookies in Transfer Portal");
const lockErr = lockPortalRoster([vetPro.id, starRook.id, ORG.own[2]]);
chk(lockErr === null && ORG.own.includes(starRook.id), "Locked Transfer Portal roster with rookie IDs");

// Persist & reload save slot with rookie IDs
persist("prep", 1, newPrep(75));
const loaded = loadSlot(ACT.slot);
chk(!!loaded && ORG.own.includes(starRook.id) && ROSTER.some(p => p.id === starRook.id), "Save/load round-trip preserves rookie pool and signed rookie roster");

// Simulate single non-season split end to verify star (+3) vs vet (+1) growth on high stats
ORG.mode = "c6";
SE.done = false; SE.hist = []; SE.tbl = {}; SE.pp = { 0: { k: 18, d: 4500, g: 6 }, 1: { k: 18, d: 4500, g: 6 }, 2: { k: 10, d: 3000, g: 6 } };
const gEnd = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(75) }, 6);
let t1 = 0; while (!gEnd.over && t1++ < 4000) tick(gEnd);
endGame(gEnd, newPrep(75));
chk((ORG.grow[starRook.id]?.aim || 0) === 3, "Superstar dev trait grows +3 on standout season (got +" + (ORG.grow[starRook.id]?.aim || 0) + ")");
chk((ORG.grow[vetPro.id]?.iq || 0) === 1, "Veteran dev trait caps growth at +1 (got +" + (ORG.grow[vetPro.id]?.iq || 0) + ")");

console.log("v09_rookies:", okCnt, "passed,", failCnt, "failed");
if (failCnt > 0) process.exit(1);
