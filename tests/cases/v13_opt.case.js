// v1.3.0 Optimization, Debloat & 5-Season Single-Save Balance Audit
let pCnt = 0, fCnt = 0;
function okO(cond, label) {
  if (cond) { pCnt++; console.log("  PASS:", label); }
  else { fCnt++; console.error("  FAIL:", label); }
}

// 1. Unit check: swapBench remaps prep by player ID when ROSTER re-sorts (Flex vs Support)
resetAll();
Object.assign(ORG, freshOrg({ name: "Gold Rush", c: "#facc15", mode: "season", region: "NA", bank: 200 }));
lockRoster([1, 7, 13]); // IGL(1), Fragger(7), Support(13)
const flexSub = FA.find(f => f.role === "Flex");
signToBench(flexSub.id);
const pBefore = [{ d: "iq", f: 82, ch: "beacon" }, { d: "aim", f: 91, ch: "strafe" }, { d: "clu", f: 77, ch: "sera" }];
// Swap Flex bench in for Support(13): ROSTER becomes [IGL(1), Fragger(7), Flex(flexSub)]
const sw1 = swapBench(13, pBefore);
okO(sw1.ok && sw1.prep && sw1.prep[0].d === "iq" && sw1.prep[1].d === "aim" && sw1.prep[1].f === 91 && sw1.prep[2].d === "none", "swapBench remaps prep by player ID without shifting drills/form onto wrong starter");

// 2. Single-Save 5-Season Full Career Simulation & Telemetry Audit
resetAll();
setSeed(2026);
ACT.slot = 0;
Object.assign(ORG, freshOrg({ name: "Gold Rush", c: "#facc15", mode: "season", region: "NA", bank: 140 }));
lockRoster([1, 7, 13]); // Balanced starter trio
seriesReset();

const sznLogs = [];
let totalMatches = 0, totalWins = 0, totalTop5 = 0, totalPlace = 0, totalPts = 0;
let spHits1 = 0, spHits2 = 0, gcQuals = 0;

for (let szn = 1; szn <= 5; szn++) {
  const t0 = Date.now();
  // Pick a Season Sponsor each season
  const spKey = szn === 1 ? "apex" : szn <= 3 ? "hyper" : "valk";
  pickSponsor(spKey);

  // Hire Coaching Staff when affordable
  if (!ORG.staff.analyst && ORG.bank >= 18) hireStaff("analyst");
  if (!ORG.staff.psych && ORG.bank >= 24) hireStaff("psych");

  let pp = newPrep(72);
  let gCnt = 0, sWins = 0, sPlace = 0, sPts = 0;
  let guard = 0;

  while (!SE.done && guard++ < 90) {
    // Handle Coach Inbox dilemmas
    if (SE.ss && Array.isArray(SE.ss.inbox)) {
      SE.ss.inbox.forEach((it, idx) => { if (!it.done) resolveInbox(idx, "b"); });
    }
    // Handle Mid-Season / Pre-GC Camps (VOD debate + Individual Training + Monthly Focus)
    if (SE.ss.camp && SE.ss.camp.left > 0) {
      while (SE.ss.camp && SE.ss.camp.left > 0) {
        if (SE.ss.camp.deb && !SE.ss.camp.deb.done) resolveVodDebate("mediate");
        if (!SE.ss.camp.trDone) {
          const targetId = ORG.own[SE.ss.camp.left % ORG.own.length];
          if (!ORG.traits[targetId]) trainPlayer(targetId, "trait", targetId === ORG.own[0] ? "ice" : "clutch");
          else trainPlayer(targetId, "stat", targetId === ORG.own[0] ? "iq" : "aim");
          SE.ss.camp.trDone = true;
        }
        pp = campStep("rot", pp);
      }
    }
    if (SE.done) break;
    const lb = ourLb();
    if (!lb) break;
    const bns = curBans();
    const ap = autoPick({ poi: 0, macro: "early", rule: "calc" }, bns);
    pp = pp.map((x, i) => ({ ...x, ch: ap[i] }));
    const cfg = { poi: gCnt % 4, macro: "early", rule: "calc", comp: deriveComp(ap), pbDrop: "bail", pbRing: "far_rot", prep: pp.map(x => ({ ...x })) };
    const m = newMatch(cfg, SE.hist.length + 1, lb.names);
    let tk = 0; while (!m.over && tk++ < 4000) tick(m);
    const me = m.sq[0];
    const p = pts(me);
    gCnt++; totalMatches++; sPlace += me.place; totalPlace += me.place; sPts += p; totalPts += p;
    if (me.place === 1) { sWins++; totalWins++; }
    if (me.place <= 5) totalTop5++;
    pp = endGame(m, pp);
    if (!SE.done && !(SE.ss.camp && SE.ss.camp.left > 0)) applyHuddle("scout_ldr", m);
  }

  if (SE.ss.qual) gcQuals++;
  if (ORG.sponsor && ORG.sponsor.paid1) spHits1++;
  if (ORG.sponsor && ORG.sponsor.paid2) spHits2++;

  // Persist at end of season & measure save size
  persist("off", 1, pp);
  const saveKB = (exportSave().length / 1024).toFixed(1);

  // Off-Season: VOD directive, Facilities, M1-M4 training, M5 Portal (sign Bench if empty)
  if (SE.ss.off) {
    applyPostVod("dev_aim");
    if (ORG.fac.lab < 3 && ORG.bank >= facCost(ORG.fac.lab) + 15) buyFac("lab");
    while (SE.ss.off.m < 5) {
      if (!SE.ss.off.trDone) {
        trainPlayer(ORG.own[1], "champ", CH[(szn + SE.ss.off.m) % CH.length].id);
        SE.ss.off.trDone = true;
      }
      offStep("train");
    }
    // Sign a 4th Bench / Academy sub if empty
    if (!ORG.bench && ORG.bank >= 25) {
      const cand = allFA().find(f => f.role !== "IGL" && !ORG.own.includes(f.id) && !(ORG.signed && ORG.signed[f.id]) && fc(f) * 0.5 <= ORG.bank - 10);
      if (cand) signToBench(cand.id);
    }
    // Re-sign any expiring starters
    ORG.own.forEach(id => { if (ctrOf(id) <= 0 && ORG.bank >= 10) resignPlayer(id); });
  }

  const ms = Date.now() - t0;
  sznLogs.push({
    szn, ms, gCnt,
    wr: ((sWins / Math.max(1, gCnt)) * 100).toFixed(1) + "%",
    avgPl: (sPlace / Math.max(1, gCnt)).toFixed(1),
    ppg: (sPts / Math.max(1, gCnt)).toFixed(1),
    qual: SE.ss.qual ? "GC #" + SE.rank : "DNQ",
    bank: "$" + ORG.bank + "k",
    sponsor: spKey + "(" + (ORG.sponsor.paid1 ? "M1" : "-") + "/" + (ORG.sponsor.paid2 ? "M2" : "-") + ")",
    rooks: ORG.rooks.length,
    retired: (ORG.retired || []).length,
    saveKB
  });

  // Save & reload between seasons to verify continuous 1-save persistence
  persist("off", 1, pp);
  const reloaded = loadSlot(0);
  okO(!!reloaded && ORG.season === szn, "Season " + szn + " saved & reloaded cleanly (" + saveKB + " KB, rooks=" + ORG.rooks.length + ", retired=" + (ORG.retired || []).length + ")");

  if (szn < 5) {
    ORG.season++;
    seriesReset();
  }
}

console.log("\n=== 5-SEASON SINGLE-SAVE TELEMETRY SUMMARY ===");
console.table(sznLogs);
console.log(`Overall (${totalMatches} live matches): WR=${((totalWins/totalMatches)*100).toFixed(1)}%, Top-5=${((totalTop5/totalMatches)*100).toFixed(1)}%, AvgPl=#${(totalPlace/totalMatches).toFixed(1)}, AvgPPG=${(totalPts/totalMatches).toFixed(1)}, GC Quals=${gcQuals}/5, Titles=${ORG.career.champs}, Sponsor M1=${spHits1}/5, M2=${spHits2}/5`);

// 3. Verify readSaves() in-memory cache speedup
const rs0 = Date.now();
for (let i = 0; i < 100; i++) readSaves();
const rsMs = Date.now() - rs0;
okO(rsMs < 15, "100x cached readSaves() took " + rsMs + "ms (was ~103ms before cache)");

// 4. Verify prior-season unsigned remnants were logged in ORG.retired & pruned from ORG.rooks
okO(Array.isArray(ORG.retired) && ORG.retired.length > 0, "Prior-season unsigned prospects logged in ORG.retired (" + ORG.retired.length + " archived)");
const retiredIds = new Set(ORG.retired.map(r => r.id));
okO(ORG.rooks.every(f => !retiredIds.has(f.id)), "No retired player remains in active ORG.rooks pool");
okO(ORG.rooks.length < 45, "Active rookie pool stays bounded after 5 seasons (rooks=" + ORG.rooks.length + ")");
okO(ORG.awards.length === 5, "All 5 seasons of League Awards archived cleanly");
okO(Object.keys(ORG.pStats).length >= 3, "Career Stats Ledger preserved across all 5 seasons");
okO(ORG.bank >= 0 && ORG.bank < 500, "Economy stays healthy & non-runaway across 5 seasons (final bank $" + ORG.bank + "k)");

console.log("v13_opt:", pCnt, "passed,", fCnt, "failed");
if (fCnt > 0) process.exit(1);
