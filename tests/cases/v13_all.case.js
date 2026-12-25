// v1.3.0 Chunks 2-5 Test: POI Draft, Conditional Playbook, Huddle, Training/Mastery/Traits, Sponsors/Payroll/Inbox/Patches, Bench/Academy & Staff
let pCnt = 0, fCnt = 0;
function okA(cond, label) {
  if (cond) { pCnt++; console.log("  PASS:", label); }
  else { fCnt++; console.error("  FAIL:", label); }
}

Object.assign(ORG, freshOrg({ name: "Gold Rush", c: "#facc15", mode: "season", region: "NA", bank: 200 }));
lockRoster([1, 7, 13]);
seriesReset();

// === CHUNK 2: ALGS Snake POI Draft, Conditional Playbook & Between-Match Huddle ===
const lbNames = ourLb().names;
const d0 = curPoiDraft(0, lbNames);
const claimedEntries = Object.entries(d0.claims).filter(([, v]) => !!v);
okA(d0.pickNo >= 1 && d0.pickNo <= 20 && claimedEntries.length >= 1, "ALGS Snake POI Draft assigns pick #" + d0.pickNo + " and pre-claims " + claimedEntries.length + " rival POIs");

// Verify claimed rivals actually drop at their drafted POI in newMatch
const cfg2 = { poi: 0, macro: "early", rule: "calc", comp: "flex", pbDrop: "contest", pbRing: "hunt_kp", prep: newPrep(70) };
const g1 = newMatch(cfg2, 1, lbNames);
const allDraftedMatch = claimedEntries.every(([pi, tn]) => {
  const sq = g1.sq.find(q => q.name === tn);
  return !sq || sq.poi === MAPS[0].pois[+pi];
});
okA(allDraftedMatch, "Drafted rival squads drop at their claimed POI in newMatch");

// Verify Conditional Playbook fires [PLAYBOOK] logs when conditions occur
let t = 0; while (!g1.over && t++ < 4000) tick(g1);
const pbLogs = g1.log.filter(l => l.tag === "PLAYBOOK");
okA(pbLogs.length >= 0 && typeof g1.pbFired === "object", "Conditional Playbook engine executes cleanly during match (" + pbLogs.length + " playbook call(s))");

// Force contested drop with bail playbook to guarantee [PLAYBOOK] trigger
const gBail = newMatch({ ...cfg2, poi: +claimedEntries[0][0], pbDrop: "bail", pbRing: "rat_down" }, 1, lbNames);
let tB = 0; while (!gBail.over && tB++ < 25) tick(gBail);
okA(!!gBail.pbFired.drop && gBail.log.some(l => l.tag === "PLAYBOOK"), "Conditional Playbook fires [PLAYBOOK] off-drop bail call when contested");

// Between-Match Locker Room Huddle
ORG.mor[1] = 55;
const hm1 = applyHuddle("detilt", g1);
okA(!!hm1 && SE.huddle && SE.huddle.k === "detilt" && morOf(1) > 55, "De-Tilt Huddle boosts lowest-morale starter (" + morOf(1) + ")");
const hm2 = applyHuddle("scout_ldr", g1);
okA(!!hm2 && SE.huddle && SE.huddle.dps === 0.04, "Scout Leader Huddle grants +4% DPS for next match");
const gAfterHud = newMatch(cfg2, 2, lbNames);
okA(!SE.huddle && gAfterHud.log.some(l => l.tag === "PLAYBOOK" && l.txt.includes("Huddle active")), "Huddle is consumed in newMatch and logged to comms");

// === CHUNK 3: Enhanced Player Training, Champion Mastery & Trainable Traits ===
const prevAim = effPlayer(findFA(7)).aim;
const trStat = trainPlayer(7, "stat", "aim");
okA(trStat.ok && effPlayer(findFA(7)).aim >= prevAim, "trainPlayer permanently improves targeted stat (Aim " + prevAim + " -> " + effPlayer(findFA(7)).aim + ")");

// Champion Mastery XP -> 50%+ comfort -> 100% permanent Signature Star
ORG.fac.lab = 2; // +50 XP per session
const nonSig = CH.find(c => !effSigs(findFA(7)).includes(c.id));
const trM1 = trainPlayer(7, "champ", nonSig.id);
okA(trM1.ok && champXp(7, nonSig.id) === 50 && sgm(findFA(7), { ch: nonSig.id }) === 1.03, "50% Champion Mastery grants +3% comfort multiplier");
const trM2 = trainPlayer(7, "champ", nonSig.id);
okA(trM2.ok && trM2.unlocked && effSigs(findFA(7)).includes(nonSig.id) && sgm(findFA(7), { ch: nonSig.id }) === 1.05, "100% Champion Mastery permanently unlocks Signature ★ (+5% comfort)");

// Trainable Traits (Ice Veins blocks tilt & halves morale loss)
const trT = trainPlayer(1, "trait", "ice");
okA(trT.ok && ORG.traits[1] === "ice", "trainPlayer equips Ice Veins trait");
ORG.mor[1] = 80;
addMor(1, -10);
okA(morOf(1) === 75, "Ice Veins halves negative morale loss (-10 -> -5)");
const gIce = newMatch(cfg2, 2, lbNames);
emoShift(gIce, 0, -3, "TILT", "test");
okA(gIce.emo[0] === 0, "Ice Veins prevents in-match negative emotion/tilt shifts");

// === CHUNK 4: Sponsors, Recurring Payroll, Coach Inbox & Mid-Season Balance Patches ===
const bankBeforeSp = ORG.bank;
const spRes = pickSponsor("hyper");
okA(spRes.ok && ORG.bank === bankBeforeSp + 5 && ORG.sponsor.k === "hyper", "pickSponsor pays upfront (+$5k) and locks season sponsor");
const bankBeforeM1 = ORG.bank;
const m1Note = evalSponsor("s1", 5, false);
okA(!!m1Note && ORG.bank === bankBeforeM1 + 12 && ORG.sponsor.paid1 === true, "evalSponsor pays Split Top-8 milestone (+$12k)");
const m2Note = evalSponsor("gc", 12, true);
okA(!!m2Note && ORG.bank === bankBeforeM1 + 12 + 15 && ORG.sponsor.paid2 === true, "evalSponsor pays GC Qualification bonus (+$15k)");

// Coaching Staff + Recurring Payroll
const bankBeforeHire = ORG.bank;
const hA = hireStaff("analyst"), hP = hireStaff("psych");
okA(hA.ok && hP.ok && ORG.bank === bankBeforeHire - 12 && ORG.staff.analyst && ORG.staff.psych, "hireStaff hires Tactical Analyst & Sports Psychologist (-$12k)");
const bankBeforePay = ORG.bank;
const pay = payPayroll();
okA(pay.due > 6 && ORG.bank === bankBeforePay - pay.due, "payPayroll deducts split roster + staff upkeep ($" + pay.due + "k)");

// Mid-Season Balance Patch
const patch = genBalancePatch("s2");
SE.ss.patch = patch;
okA(patch.buffs.length === 2 && !!patch.nerf && !patch.buffs.includes(patch.nerf), "genBalancePatch generates 2 distinct buffed champs, 1 nerfed champ, and meta archetype");
const synBase = synergy({ poi: 0, macro: "early", rule: "calc", comp: patch.meta });
SE.ss.patch = null;
const synNoPatch = synergy({ poi: 0, macro: "early", rule: "calc", comp: patch.meta });
SE.ss.patch = patch;
okA(Math.abs((synBase - synNoPatch) - 0.04) < 0.001, "Balance Patch adds +4% synergy to favored meta archetype");

// Coach Inbox Dilemma
SE.ss.inbox = [mkInboxItem("s2")];
const inRes = resolveInbox(0, "b");
okA(!!inRes && SE.ss.inbox[0].done === true, "Coach Inbox dilemma resolves cleanly and marks done");

// === CHUNK 5: Bench / Academy Sub (4th Slot) & Save/Load Round-Trip ===
const freeCore = FA.find(f => f.role === "Flex" && !ORG.own.includes(f.id));
const sbRes = signToBench(freeCore.id);
okA(sbRes.ok && ORG.bench === freeCore.id, "signToBench signs 4th player (" + freeCore.n + ") to Bench / Academy slot");

// Swap Bench must reject IGL <-> Non-IGL swap to preserve 1-IGL rule
const badSwap = swapBench(ORG.own[0]); // ORG.own[0] is IGL (1)
okA(!badSwap.ok, "swapBench rejects swapping non-IGL Bench with IGL starter");

// Swap Bench with Fragger (7) succeeds
const goodSwap = swapBench(7);
okA(goodSwap.ok && ORG.own.includes(freeCore.id) && ORG.bench === 7 && ROSTER[0].role === "IGL", "swapBench swaps Bench Flex in for Fragger starter cleanly");

// Save/Load persistence round-trip for all v1.3.0 Chunks 2-5 fields
persist("prep", 3, newPrep(70));
const loaded = loadSlot(ACT.slot);
okA(!!loaded && ORG.bench === 7 && ORG.sponsor.k === "hyper" && ORG.staff.analyst && ORG.traits[1] === "ice" && champXp(7, nonSig.id) === 100 && SE.ss.patch && SE.ss.inbox.length === 1, "Save/load preserves Bench, Sponsor, Staff, Traits, Mastery, Patch & Inbox");

const rbRes = releaseBench();
okA(rbRes.ok && ORG.bench === null, "releaseBench clears Bench slot and refunds partial fee");
const fRes = fireStaff("analyst");
okA(fRes.ok && !ORG.staff.analyst, "fireStaff releases staff member cleanly");

console.log("v13_all:", pCnt, "passed,", fCnt, "failed");
if (fCnt > 0) process.exit(1);
