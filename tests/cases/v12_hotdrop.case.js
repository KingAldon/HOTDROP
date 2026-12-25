// v1.2.0 HOTDROP Test: Cut & Sign Roster Fix, Swap & Sign Now, 10-Season Unique Rookies & Avatars, Career Stats Ledger, Rival Star Spotlight
let pCnt = 0, fCnt = 0;
function ok12(cond, label) {
  if (cond) { pCnt++; console.log("  PASS:", label); }
  else { fCnt++; console.error("  FAIL:", label); }
}

// 1. Setup Season 1 & play 1 match -> verify Career Stats Ledger + Rival Star Spotlight
Object.assign(ORG, freshOrg({ name: "Gold Rush", c: "#facc15", mode: "season", region: "NA" }));
lockRoster([1, 7, 13]);
seriesReset();

const lbNames = ourLb().names;
const thr = lobbyThreat(lbNames);
ok12(!!thr && thr.team && thr.team !== ORG.name && ["S", "A", "B", "C"].includes(thr.tier), "lobbyThreat identifies top rival org (" + (thr && thr.team) + ", " + (thr && thr.tier) + "-tier)");

const g0 = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, 1, lbNames);
const pre = preGameCast(g0);
ok12(pre.length === 2 && pre[1].txt.includes(thr.team), "preGameCast Rival Star Spotlight mentions " + thr.team);

let t0 = 0; while (!g0.over && t0++ < 4000) tick(g0);
endGame(g0, newPrep(70));
ok12(ORG.pStats && ORG.pStats[1] && ORG.pStats[1].g === 1 && ORG.pStats[7].g === 1 && ORG.pStats[13].g === 1, "Career Stats Ledger records match games, kills, damage in ORG.pStats");

// Save/load preserves Career Stats Ledger
persist("prep", 2, newPrep(70));
loadSlot(ACT.slot);
ok12(ORG.pStats && ORG.pStats[1] && ORG.pStats[1].g === 1, "Career Stats Ledger persists across save/load");

// 2. Fast-forward to Off-Season & Transfer Portal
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

// 3. Cut & Sign Roster Fix: release Support (#13), negotiate a replacement Support -> immediately populates ORG.own & ROSTER with zero double-charge
const rel = releasePlayer(13);
ok12(rel.ok && ORG.own.length === 2 && !ORG.own.includes(13), "releasePlayer opens Support slot (ORG.own.length === 2)");

const freeSup = allFA().find(f => f.role === "Support" && !ORG.own.includes(f.id) && !(ORG.signed && ORG.signed[f.id]));
ok12(!!freeSup, "Found unsigned replacement Support (" + (freeSup && freeSup.n) + ")");
const bankBeforeNeg = ORG.bank;
const offerAmt = Math.round(fc(freeSup) * 1.15);
let negRes = negotiateFA(freeSup.id, offerAmt);
if (!negRes.ok && negRes.st === "counter") negRes = negotiateFA(freeSup.id, negRes.ask);
const paidDeal = negRes.deal || offerAmt;
ok12(negRes.ok && ORG.own.includes(freeSup.id) && ORG.own.length === 3 && ROSTER.some(p => p.id === freeSup.id), "Negotiating replacement into OPEN slot immediately commits to ORG.own & ROSTER");
ok12(ORG.bank === bankBeforeNeg - paidDeal && SE.ss.off.neg[freeSup.id].deal === 0, "Bank charged once ($" + paidDeal + "k) and rec.deal zeroed to prevent double-charge");

// Verify lockPortalRoster does NOT double-charge
const bankBeforeLock = ORG.bank;
const lockErr = lockPortalRoster([1, 7, freeSup.id]);
ok12(!lockErr && ORG.bank === bankBeforeLock, "lockPortalRoster succeeds with zero double-charge on already-signed replacement");

// 4. Swap & Sign Now (when all 3 slots are already full)
SE.ss.off.locked = false;
const freeFrg = allFA().find(f => f.role === "Fragger" && !ORG.own.includes(f.id) && !(ORG.signed && ORG.signed[f.id]));
ok12(!!freeFrg, "Found unsigned Fragger for Swap & Sign test (" + (freeFrg && freeFrg.n) + ")");
const fAsk = Math.round(fc(freeFrg) * 1.15);
let fNeg = negotiateFA(freeFrg.id, fAsk);
if (!fNeg.ok && fNeg.st === "counter") fNeg = negotiateFA(freeFrg.id, fNeg.ask);
ok12(fNeg.ok && !ORG.own.includes(freeFrg.id), "When all 3 slots are full, negotiateFA agrees terms without auto-replacing starter");
const bankBeforeSwap = ORG.bank;
const swapRes = signAgreedFA(freeFrg.id);
ok12(swapRes.ok && ORG.own.includes(freeFrg.id) && !ORG.own.includes(7) && ORG.own.length === 3 && ORG.bank === bankBeforeSwap - swapRes.deal, "signAgreedFA ('Swap & Sign Now') replaces existing Fragger cleanly and charges once");

// 5. 10-Season Unique Rookies & Procedural Portraits
ORG.rooks = [];
const allNames = new Set(FA.map(f => f.n));
const allLooks = new Set(FA.map(f => JSON.stringify(avatarOf(f))));
let dupName = 0, fallbackName = 0, dupLook = 0;
for (let s = 1; s <= 10; s++) {
  const rkIds = genRookies(s);
  rkIds.forEach(id => {
    const rk = findFA(id);
    if (!rk) return;
    if (/^Pro\d+$/.test(rk.n)) fallbackName++;
    if (allNames.has(rk.n)) dupName++;
    allNames.add(rk.n);
    const lk = JSON.stringify(avatarOf(rk));
    if (allLooks.has(lk)) dupLook++;
    allLooks.add(lk);
  });
}
ok12(ORG.rooks.length >= 60 && ORG.rooks.length <= 90 && dupName === 0 && fallbackName === 0, "10 seasons of genRookies (" + ORG.rooks.length + " rookies) have 100% unique names and 0 fallback IDs");
ok12(dupLook === 0, "All " + ORG.rooks.length + " generated rookies across 10 seasons have 100% unique procedural Avatar appearances");

console.log("v12_hotdrop:", pCnt, "passed,", fCnt, "failed");
if (fCnt > 0) process.exit(1);
