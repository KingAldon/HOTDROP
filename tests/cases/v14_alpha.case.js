// v1.4.0 Alpha Roadmap (Chunks 2-5) + 20-Season Single-Save Stress Test & Playthrough Audit
let pass = 0, fail = 0;
function ok(cond, msg) {
  if (cond) pass++;
  else { fail++; console.error("FAIL:", msg); }
}

function resetSeason(seedVal, opts) {
  resetAll();
  Object.assign(ORG, freshOrg({ name: "Gold Rush", c: "#facc15", mode: "season", region: "NA", ...(opts || {}) }));
  lockRoster([1, 7, 13]);
  seriesReset();
}

// ─── 1. CHUNK 2: Escalating Star Value, Poaching, Aging & Hall of Fame ───────
resetSeason(2026);
const f7 = findFA(7);
const baseStar = starVal(f7);
growOne(7, "aim", 6);
ORG.pStats[7] = { g: 20, k: 50, d: 14000, w: 5, titles: 2 };
const grownStar = starVal(f7);
ok(grownStar > baseStar + 8, `starVal escalates with growth & titles (${baseStar} -> ${grownStar})`);

// Aging (28-31 Veteran Tradeoff, 32-39 Regression, Age 40 Hard Retirement -> HoF)
ORG.ages[1] = 28;
const aim28 = effPlayer(findFA(1)).aim, com28 = effPlayer(findFA(1)).com;
advanceAges();
ok(ageOf(findFA(1)) === 29 && effPlayer(findFA(1)).aim <= aim28 && effPlayer(findFA(1)).com >= com28 && ORG.own.includes(1), "Age 29 Veteran Tradeoff dips mechanics while keeping starter active");
ORG.ages[1] = 39;
const ageBefore = ageOf(findFA(1));
const retNotes = advanceAges();
ok(ageBefore === 39 && retNotes.length === 1 && ORG.hof.length === 1 && ORG.hof[0].id === 1, "Age 40 starter hard-retires into ORG.hof");
ok(!ORG.own.includes(1) && ROSTER.length === 2, "Retiring starter removed from ORG.own and ROSTER updated");
ORG.set.aging = false;
const age7Before = ageOf(findFA(7));
advanceAges();
ok(ageOf(findFA(7)) === age7Before, "Aging Off toggle freezes player ages");

// Poaching (match + buyout)
resetSeason(2027);
ORG.season = 2;
ORG.bank = 120;
SE.ss.off = mkOff();
SE.ss.off.poach = mkPoach();
ok(SE.ss.off.poach && SE.ss.off.poach.offer >= 12 && SE.ss.off.poach.buyout >= 14, "mkPoach generates valid rival offer in S2+");
const pResMatch = resolvePoach("match");
ok(pResMatch.ok && SE.ss.off.poach.done && ctrOf(SE.ss.off.poach.pid) === 2, "resolvePoach('match') retains & extends 2yr");

SE.ss.off.poach = mkPoach();
const pTarget = SE.ss.off.poach.pid;
const pRival = SE.ss.off.poach.rival;
const bankPre = ORG.bank;
const pResBuy = resolvePoach("buyout");
ok(pResBuy.ok && pResBuy.walked && ORG.bank > bankPre && !ORG.own.includes(pTarget) && ORG.signed[pTarget] === pRival, "resolvePoach('buyout') pays bank, opens slot, and signs player to rival");
ok(topRival() && topRival().name === pRival && topRival().heat >= 2, "Poach buyout ignites org rivalry");

// ─── 2. CHUNK 3: Save Variance, Personas, Rivalries, 15 Non-Repeating Inbox ──
resetSeason(3001);
initSaveVariance();
const sv1 = JSON.parse(JSON.stringify(ORG.sVar));
const p1OvrA = effPlayer(findFA(1)).ovr;
resetSeason(9999);
initSaveVariance();
const sv2 = JSON.parse(JSON.stringify(ORG.sVar));
ok(JSON.stringify(sv1.statMod) !== JSON.stringify(sv2.statMod), "initSaveVariance generates distinct player stat rolls per save");
ok(SE.ss.patch && /Opening Meta/.test(SE.ss.patch.ver), "initSaveVariance rolls an Opening Meta balance patch");
ok(PERSONAS.some(p => p.k === personaOf(findFA(7)).k), "personaOf returns a valid player persona");

// 15 non-repeating Inbox dilemmas
ok(INBOX_POOL.length >= 15, `INBOX_POOL has ${INBOX_POOL.length} handcrafted dilemmas (>= 15)`);
const drawn = new Set();
for (let i = 0; i < 12; i++) {
  const it = mkInboxItem("t" + i);
  drawn.add(it.k);
  SE.ss.inbox = [it];
  const msg = resolveInbox(0, i % 2 === 0 ? "a" : "b");
  ok(typeof msg === "string" && msg.length > 0 && it.done, `Inbox item ${it.k} resolves cleanly`);
}
ok(drawn.size === 12, `12 consecutive Inbox draws produced ${drawn.size}/12 unique dilemmas (zero repeats)`);

// ─── 3B. PRE-SEASON SCOUTING, WEEKLY STAT XP & 8-WEEK BREAK ACTIVITIES ───────
resetSeason(4040);
ok(SE.ss.camp && SE.ss.camp.after === "pre" && SE.ss.camp.total === 2, "New season opens in 2-week Pre-Season Bootcamp");
const dos = rivalsDossier();
ok(dos.length === 3 && dos[0].poi && dos[0].style, "rivalsDossier maps Top 3 regional contenders' drop POIs and styles");
const scRes = scoutRivals();
ok(scRes.ok && SE.ss.camp.scouted && SE.ss.buff.iq >= 2 && SE.ss.buff.storm >= 0.1, "scoutRivals grants +2 Ring IQ & -10% Storm for Split 1");

// Training Points (15 TP start), Weekly Undo (-), & Milestone-Locked Player Traits
ok(ORG.tp === 15, `New org starts with 15 Training Points (got ${ORG.tp})`);
const iqPre = effPlayer(findFA(1)).iq;
const iqCost = tpCost(1, "stat", "iq");
const tx1 = trainPlayer(1, "stat", "iq");
ok(tx1.ok && effPlayer(findFA(1)).iq === iqPre + 1 && ORG.tp === 15 - iqCost && canUndoStat(1, "iq") === 1, `Stat training grants +1 stat, deducts ${iqCost} TP, and tracks weekly undo`);
const und1 = undoTrainStat(1, "iq");
ok(und1.ok && effPlayer(findFA(1)).iq === iqPre && ORG.tp === 15 && canUndoStat(1, "iq") === 0, "undoTrainStat (-) reverts stat and refunds exact TP within current week");
trainPlayer(1, "stat", "iq");
const trLocked = trainPlayer(13, "trait", "entry");
ok(!trLocked.ok && trLocked.locked, "Milestone-locked trait (Entry Demon on low-Aim Support) is blocked until milestone met");
const trUnlocked = trainPlayer(1, "trait", "ice");
ok(trUnlocked.ok && ORG.traits[1] === "ice", "Unlocked milestone trait (Ice Veins on 90+ Comms IGL) equips for 0 TP");
ORG.tp = 1;
const txLow = trainPlayer(1, "stat", "aim");
ok(!txLow.ok, "Stat training rejected when ORG.tp is below tpCost");
// Verify match earns TP via endGame
ORG.tp = 10;
const gTp = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", pbDrop: "balanced", pbRing: "far_rot", prep: newPrep(70) }, 1);
let gT = 0; while (!gTp.over && gT++ < 4000) tick(gTp);
endGame(gTp, newPrep(70));
ok(gTp.tpEarned >= 1 && ORG.tp === 10 + gTp.tpEarned, `endGame awards performance TP (+${gTp.tpEarned} TP -> ${ORG.tp} TP)`);

// Org Fanbase Tiers, Tier-2/3 Sponsors, Merch Income & Dynasty Milestones
ok(ORG.fans >= 2500 && fanTier().k === "indie", "New org starts in Indie Org Fanbase tier");
const spLk = pickSponsor("nova");
ok(!spLk.ok && spLk.locked, "Tier-2 Sponsor (Nova Hardware) is locked until Regional Contender tier");
addFans(15000);
ok(fanTier().k === "regional" && fanTier().merch === 4, "Growing fanbase to 15K+ unlocks Regional Contender tier (+$4k/split Merch)");
const bMerch = ORG.bank;
const mPaid = collectMerch();
ok(mPaid === 4 && ORG.bank === bMerch + 4, "collectMerch credits passive split merch income ($4k)");
const spUnlk = pickSponsor("nova");
ok(spUnlk.ok && ORG.sponsor.k === "nova", "Regional Contender tier unlocks Nova Hardware sponsor");
addFans(100000);
ok(ORG.milestones.includes("fans_100k") && fanTier().k === "global", "100K Fanbase unlocks Dynasty Milestone and Global Powerhouse tier (-5% FA Prestige)");
ORG.career.champs = 2; ORG.streak = 2;
checkMilestones();
ok(ORG.milestones.includes("champ_1") && ORG.milestones.includes("b2b") && ["S","GOAT","A"].includes(orgLegacyRank().r), "Dynasty Milestones & Org Legacy Rank scale with titles & streaks");

// Meshed 8-Week Break: Stream & Content Grind + Brand Deals & Merch
SE.ss.off = mkOff();
const b0 = ORG.bank, m0 = morOf(1), f0 = ORG.fans;
offStep("stream");
ok(ORG.bank === b0 + 4 && ORG.fans === f0 + 1500 && morOf(1) >= Math.min(100, m0 + 4), "Break Week 'stream' grants +$4k bank, +1.5K Fans & +4 Morale");
offStep("brand");
ok(ORG.bank === b0 + 10 && ORG.fans === f0 + 3500, "Break Week 'brand' grants +$6k bank & +2K Fans");

// ─── 3. CHUNK 4: KodaLive, Cole & Mina Watch-Party & GC Analyst Broadcasts ───
resetSeason(4041);
const bcPre = buildBroadcast("preseason");
ok(bcPre && bcPre.hosts.length === 2 && bcPre.hosts[0].c === "KodaLive" && bcPre.top3.length === 3 && bcPre.watchPl.length === 3 && bcPre.chat.length === 4, "Pre-Season Watch-Party Broadcast returns KodaLive, Mina, Top 3, Players to Watch, and Chat");

// Fast-forward 1 season to GC to test 3-Analyst Pre-GC Predictions Desk
let prep = newPrep(70), no = 1, cfg = { poi: 0, macro: "early", rule: "calc", comp: "flex", pbDrop: "balanced", pbRing: "far_rot" };
let sawGcBc = false;
for (let guard = 0; guard < 40 && !SE.done; guard++) {
  if (SE.ss.camp && SE.ss.camp.left > 0) {
    if (SE.ss.camp.deb && !SE.ss.camp.deb.done) resolveVodDebate("mediate");
    while (SE.ss.camp && SE.ss.camp.left > 0) prep = campStep("rot", prep);
  }
  if (SE.ss.phase === "gc" && !sawGcBc) {
    const bcGc = buildBroadcast("pregc");
    const totalQ = bcGc.regions.reduce((a, r) => a + r.teams.length, 0);
    ok(bcGc && bcGc.hosts.length === 3 && bcGc.hosts[0].c === "Cole" && bcGc.regions.length === 4 && totalQ === 40 && bcGc.preds && bcGc.preds.fav && bcGc.preds.darkHorse && bcGc.awards && bcGc.awards.length === 4 && bcGc.chat.length === 4, `Pre-GC Analyst Desk covers 3 hosts, ${totalQ} squads, tournament predictions, and 4 award forecasts`);
    sawGcBc = true;
    break;
  }
  const bns = curBans();
  const a = autoPick(cfg, bns);
  prep = prep.map((x, i) => ({ ...x, ch: a[i] }));
  const g = newMatch({ ...cfg, comp: deriveComp(a), prep: prep.map(p => ({ ...p })) }, no++, ourLb() ? ourLb().names : undefined);
  let t = 0; while (!g.over && t++ < 4000) tick(g);
  prep = endGame(g, prep);
}
ok(sawGcBc, "Reached Grand Championship and built Pre-GC Watch-Party Broadcast");

// ─── 4. 20-SEASON SINGLE-SAVE STRESS TEST & PLAYTHROUGH BUG AUDIT ────────────
resetSeason(7777, { set: { sim: "pro", rec: "std", patch: "std", aging: true } });
initSaveVariance();
ROSTER = rosterOf(ORG.own);

let totGames = 0, totWins = 0, totPl = 0, gcQuals = 0, titles = 0, poaches = 0, maxSaveKB = 0;
let slotErrors = 0, rosterErrors = 0, bankNeg = 0;

for (let szn = 1; szn <= 20; szn++) {
  if (!ORG.sponsor || ORG.sponsor.szn !== ORG.season) pickSponsor("hyper");
  if (ORG.bank >= 30 && !ORG.staff.analyst) hireStaff("analyst");
  if (ORG.bank >= 40 && !ORG.staff.psych) hireStaff("psych");
  let pr = newPrep(75), mNo = 1;
  let guard = 0;
  while (!SE.done && guard++ < 60) {
    if (SE.ss.camp && SE.ss.camp.left > 0) {
      if (SE.ss.camp.deb && !SE.ss.camp.deb.done) resolveVodDebate("mediate");
      if (Array.isArray(SE.ss.inbox)) SE.ss.inbox.forEach((it, idx) => { if (!it.done) resolveInbox(idx, "b"); });
      while (SE.ss.camp && SE.ss.camp.left > 0) {
        if (!SE.ss.camp.trDone && ORG.own.length) { trainPlayer(ORG.own[0], "stat", "iq"); SE.ss.camp.trDone = true; }
        pr = campStep("rot", pr);
      }
    }
    if (SE.done) break;
    if (ROSTER.length !== 3 || !validTrio(ROSTER)) { rosterErrors++; break; }
    const bns = curBans();
    const picks = autoPick(cfg, bns);
    pr = pr.map((x, i) => ({ ...x, ch: picks[i] }));
    const g = newMatch({ ...cfg, comp: deriveComp(picks), prep: pr.map(p => ({ ...p })) }, mNo++, ourLb() ? ourLb().names : undefined);
    let t = 0; while (!g.over && t++ < 4000) tick(g);
    totGames++;
    if (g.sq[0].place === 1) totWins++;
    totPl += g.sq[0].place;
    pr = endGame(g, pr);
  }
  if (SE.ss.qual) gcQuals++;
  if (SE.rank === 1) titles++;
  if (ORG.bank < 0 || Number.isNaN(ORG.bank)) bankNeg++;

  // Off-Season management: Poach, VOD, Portal replacement for retired/poached players
  const O = SE.ss.off;
  if (O) {
    if (O.poach && !O.poach.done) {
      poaches++;
      const ch = (szn === 4 || szn === 14) ? "buyout" : (ORG.bank >= Math.round(O.poach.offer * 0.85) + 10 ? "match" : "loyalty");
      resolvePoach(ch);
    }
    if (!O.vod) applyPostVod("dev_com");
    while (O.m < 5) offStep("sponsor");

    if (Array.isArray(O.retWarn) && O.retWarn.length) {
      O.retWarn.forEach(w => { if (!w.done) pitchLastDance(w.pid, "retire"); });
    }
    // Re-sign expiring starters if affordable
    ORG.own.forEach(id => {
      if (ctrOf(id) <= 0 && ORG.bank >= 45) resignPlayer(id);
    });

    // Refill any open slots (from Age 30 HoF retirement or Poach buyout/walkaway)
    const needIGL = !ORG.own.some(id => { const f = findFA(id); return f && f.role === "IGL"; });
    if (needIGL) {
      const cand = allFA().filter(f => f.role === "IGL" && !ORG.own.includes(f.id) && !(ORG.signed && ORG.signed[f.id]) && vis(f))
        .sort((a, b) => fc(a) - fc(b));
      let filledIGL = false;
      for (const f of cand) {
        if (ORG.bank < fc(f)) break;
        const r = negotiateFA(f.id, Math.min(ORG.bank, Math.round(fc(f) * 1.15)));
        if (r.ok) { filledIGL = true; break; }
      }
      if (!filledIGL) emergencyCallup();
    }
    while (ORG.own.filter(id => { const f = findFA(id); return f && f.role !== "IGL"; }).length < 2) {
      const cand = allFA().filter(f => f.role !== "IGL" && !ORG.own.includes(f.id) && !(ORG.signed && ORG.signed[f.id]) && vis(f))
        .sort((a, b) => fc(a) - fc(b));
      let filled = false;
      for (const f of cand) {
        if (ORG.bank < fc(f)) break;
        const r = negotiateFA(f.id, Math.min(ORG.bank, Math.round(fc(f) * 1.15)));
        if (r.ok) { filled = true; break; }
      }
      if (!filled) { const ec = emergencyCallup(); if (!ec.ok) break; }
    }

    // Persist & reload round-trip every season
    persist("off", mNo, pr);
    const szKB = Math.round(exportSave().length / 1024 * 10) / 10;
    if (szKB > maxSaveKB) maxSaveKB = szKB;
    const loaded = loadSlot(0);
    if (!loaded) slotErrors++;

    // Lock roster & advance to next season
    if (szn < 20) {
      const lockErr = lockPortalRoster(ORG.own);
      if (lockErr) { rosterErrors++; console.error("S" + szn + " lockPortalRoster err:", lockErr); break; }
      ORG.season++;
      seriesReset();
    }
  }
}

const wr = totGames ? (totWins / totGames * 100).toFixed(1) : "0.0";
const avgPl = totGames ? (totPl / totGames).toFixed(1) : "0.0";
ok(ORG.season === 20, `Completed all 20 continuous seasons (reached S${ORG.season})`);
ok(slotErrors === 0 && rosterErrors === 0 && bankNeg === 0, `Zero crashes/corruptions across 20 seasons (slotErr=${slotErrors}, rosErr=${rosterErrors}, bankNeg=${bankNeg})`);
ok(ORG.hof.length >= 2, `Hall of Fame populated over 20 seasons (${ORG.hof.length} inductees)`);
ok(ORG.retired.length <= 40, `Retired prospects archive bounded (${ORG.retired.length} <= 40)`);
ok(ORG.almanac.length === 20, `League Almanac recorded all 20 Past Season Champions (${ORG.almanac.length})`);
ok(ORG.records && ORG.records.bestPts.v > 0 && ORG.records.bestKills.v > 0, `All-Time Records tracked (Best Pts ${ORG.records.bestPts.v}, Best Kills ${ORG.records.bestKills.v})`);
ok(maxSaveKB < 120, `Save JSON size stayed bounded across 20 seasons (max ${maxSaveKB} KB < 120 KB)`);

// ─── 5. CHUNKS 1-4: Hot Hand, SFX, Map Memory, Ban-Safe Presets & Optimize ──
resetSeason(5050);
ok(SFX.on === false, "Web Audio SFX defaults to muted");
SFX.play("hot");
ok(true, "SFX.play() executes cleanly as a safe no-op in headless Node");
const gHot = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", pbDrop: "balanced", pbRing: "far_rot", prep: newPrep(70) }, 1);
credit(gHot, [gHot.sq[0], gHot.sq[0].pl[1]]);
credit(gHot, [gHot.sq[0], gHot.sq[0].pl[1]]);
credit(gHot, [gHot.sq[0], gHot.sq[0].pl[1]]);
ok(gHot.sq[0].pl[1].hot === true && gHot.hl.some(h => /HOT HAND/.test(h.tag)) && gHot.fx.length >= 3, "3+ kills ignites Hot Hand (+6% DPS), logs Match Highlight, and adds canvas kill-flash pings");

// Per-Map POI Memory, Tactical Presets (with ALGS Legend Ban auto-substitution), & Optimize Plan
rememberMapPoi(1, 2);
ok(ORG.mapPoi[1] === 2, "rememberMapPoi stores preferred POI per map");
const prBase = newPrep(70).map((x, i) => ({ ...x, ch: CH[i].id }));
const svP = savePreset(0, { poi: 2, macro: "edge", rule: "hyper", pbDrop: "contest", pbRing: "hunt_kp" }, prBase);
ok(svP.ok && ORG.presets[0] && ORG.presets[0].macro === "edge", "savePreset saves Tactical Preset into slot P1");
SE.br.bans = [CH[0].id];
const ldP = loadPreset(0, { poi: 0, macro: "early", rule: "calc" }, newPrep(70));
ok(ldP.ok && ldP.cfg.macro === "edge" && ldP.subbed === 1 && !ldP.prep.some(x => x.ch === CH[0].id), "loadPreset restores tactical plan and auto-substitutes banned ALGS Legend");
const optP = optimizePlan({ poi: 0, macro: "loot", rule: "passive" }, newPrep(70), 0, ourLb() ? ourLb().names : null);
ok(optP.cfg && optP.prep.every(x => x.ch && !curBans().includes(x.ch)), "optimizePlan selects optimal POI, meta macro, and ban-safe champions");

// ─── 6. CHUNKS 1-5: Scrims + Map Mastery, Board + Coach Rep, VOD MiniMap, Tips
resetSeason(6060);
const tpPreScrim = ORG.tp, histPreScrim = SE.hist.length;
const sc1 = simScrim(1, { poi: 0, macro: "early", rule: "calc", comp: "flex", pbDrop: "balanced", pbRing: "far_rot" }, newPrep(65));
ok(sc1.ok && sc1.tpGain >= 2 && sc1.tpGain <= 4 && ORG.tp === tpPreScrim + sc1.tpGain, `Instant-Sim Scrim awards +${sc1.tpGain} TP`);
ok(mapFamOf(1) === 20 && SE.ss.camp.scrimDone === true && SE.hist.length === histPreScrim, "Scrim grants +20% Map Familiarity, marks camp scrimDone, and leaves official SE.hist untouched");
const sc2 = simScrim(1, { poi: 0, macro: "early", rule: "calc", comp: "flex" }, newPrep(65));
ok(!sc2.ok, "Second scrim in same camp is properly blocked");
const famM = addMapFam(1, 80);
ok(famM.mastered && mapFamOf(1) === 100, "Map Familiarity reaches 100% (Map Mastery)");
const gBase = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", mapId: 0, prep: newPrep(65) }, 1);
const gMast = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", mapId: 1, prep: newPrep(65) }, 1);
ok(gMast.sq[0].dpsM > gBase.sq[0].dpsM && (gMast.sq[0].cb.storm || 0) > (gBase.sq[0].cb.storm || 0), "100% Map Mastery applies +4% DPS and -10% storm damage bonus on mastered arena");

// Chunk 2: Board Goals & Coach Reputation
ok(ORG.board && ORG.board.g1 && ORG.board.g2 && ORG.coachRep === 1, "New season generates 2 Board Goals and starts Coach Rep at Lv.1");
const bankPreBd = ORG.bank;
const bn1 = evalBoard("s1", 1, false);
ok(ORG.board.done1 && ORG.bank === bankPreBd + ORG.board.g1.b && /Board Goal Met/.test(bn1), "Meeting Split 1 Board Goal pays owner bonus");
const bn2 = evalBoard("gc", 1, true);
ok(ORG.board.done2 && ORG.coachRep === 2 && coachRepInfo().tp === 1 && /Coach Rep -> Lv\.2/.test(bn2), "Hitting 2/2 Board Goals levels Coach Rep to Lv.2 (+1 TP/szn, +3% leverage)");

// Chunk 3: Post-Match VOD MiniMap trace/pins & passive +8% Map Familiarity
const gVod = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", mapId: 2, prep: newPrep(70) }, 1);
let tv = 0; while (!gVod.over && tv++ < 4000) tick(gVod);
endGame(gVod, newPrep(70));
ok(Array.isArray(gVod.trace) && gVod.trace.length >= 2 && Array.isArray(gVod.pins) && gVod.pins.some(p => p.k === "win" || p.k === "death"), `Match records squad rotation trace (${gVod.trace.length} pts) and endgame pin`);
ok(mapFamOf(2) === 8 && SE.ss.comms[0] && SE.ss.comms[0].vod && SE.ss.comms[0].vod.trace.length >= 2, "Official match adds +8% passive Map Familiarity and saves VOD MiniMap to SE.ss.comms");

// Chunk 5: Onboarding Tips persistence
ORG.tips = { draft: true, camp: true };
persist("camp", 1, newPrep(65));
loadSlot(0);
ok(ORG.tips && ORG.tips.draft === true && ORG.tips.camp === true, "Dismissed Coach Onboarding Tips persist across save/load");

// ─── 7. MAP OVERHAUL, DYNAMIC FIGHTING & PRE-LOBBY VOTING ───────────────────
MAPS.forEach(m => { delete m._p; });
const propsAll = MAPS.map(m => mapProps(m));
ok(propsAll.every(p => p.bldgs.length === 72 && p.pads.length === 24 && p.feats.length >= 4 && p.trees.length >= 20), "mapProps generates 72 multi-wing compounds, 24 courtyard pads, biome features, and foliage for all 3 arenas");

// Dynamic Micro-Squad Fighting: micro-positions + g.vfx (shots, abilities, knocks)
resetSeason(8080);
const gDyn = newMatch({ poi: 0, macro: "early", rule: "hyper", comp: "dive", prep: newPrep(80).map((x, i) => ({ ...x, ch: CH[i].id })) }, 1);
let sawVfx = false, sawMicro = false;
for (let k = 0; k < 2500 && !gDyn.over; k++) {
  tick(gDyn);
  if (gDyn.vfx && gDyn.vfx.some(v => v.k === "shot") && gDyn.vfx.some(v => v.k === "ab" || v.k === "knock")) sawVfx = true;
  if (gDyn.sq[0].fPhase && gDyn.sq[0].pl.some((p, i) => Math.abs(p.ox - OFF[i][0] * 1.5) > 2)) sawMicro = true;
}
ok(sawVfx, "Dynamic fighting populates g.vfx with directional shots, ability rings, and knock markers");
ok(sawMicro, "Dynamic fighting updates 3-player micro-positions (ox/oy) and fight phase tags during combat");

// Pre-Lobby Champion Ban & Map Order Voting
resetSeason(9090);
while (SE.ss.camp && SE.ss.camp.left > 0) campStep("rot", newPrep(70));
ok(needsPhaseVote() === true, "needsPhaseVote() triggers before Game 1 of Split 1");
const vr = submitPhaseVote("s1", "volt", 2);
ok(vr && vr.done && vr.total >= 15 && vr.banTally.length >= 1 && vr.orderTally.length === 3, `submitPhaseVote tallied ${vr.total} lobby teams`);
ok(curBans().includes(vr.winBan), `Winning Opening Ban (${vr.winBan}) applied to SE.br.bans`);
ok(curMapId(1) === MAP_ORDERS[vr.winOrder][0], `curMapId(1) matches voted Opening Map (${MAPS[MAP_ORDERS[vr.winOrder][0]].n})`);
ok(needsPhaseVote() === false, "needsPhaseVote() clears once Split 1 vote is locked");
persist("prep", 1, newPrep(70));
loadSlot(0);
ok(SE.ss.votes && SE.ss.votes.s1 && SE.ss.votes.s1.winBan === vr.winBan && SE.ss.mapOrder && SE.ss.mapOrder.s1[0] === MAP_ORDERS[vr.winOrder][0], "Pre-Lobby Vote & Map Order persist cleanly across save/load");

// ─── 8. FRANCHISE TAKEOVER (360-PRO LEAGUE) & ROSTER SAFEGUARDS ─────────────
const pw8 = buildPreviewWorld(424242);
let validAll120 = true, sOvrs = [], cOvrs = [];
REGS.forEach(r => {
  pw8.teams[r].forEach(nm => {
    const rat = pw8.world[nm].r, t = orgTier(rat), trio = worldRosterOf(nm, rat, pw8.seed);
    if (!validTrio(trio)) validAll120 = false;
    const avg = trio.reduce((a, p) => a + p.ovr, 0) / 3;
    if (t === "S") sOvrs.push(avg);
    if (t === "C") cOvrs.push(avg);
  });
});
const avgS = sOvrs.reduce((a, b) => a + b, 0) / Math.max(1, sOvrs.length);
const avgC = cOvrs.reduce((a, b) => a + b, 0) / Math.max(1, cOvrs.length);
ok(validAll120 && avgS > avgC + 8, `All 120 orgs have valid pre-set 3-man rosters scaled by tier (S avg ${avgS.toFixed(1)} > C avg ${avgC.toFixed(1)})`);

// Franchise Takeover under Cutthroat recruiting (previously broke Quick Start!)
const sOrg = pw8.teams.EU.find(n => orgTier(pw8.world[n].r) === "S");
const tkS = takeOverFranchise({ orgName: sOrg, region: "EU", color: "#22d3ee", set: { sim: "algs", rec: "cut", patch: "std", aging: true }, previewWorld: pw8 });
ok(ROSTER.length === 3 && validTrio(ROSTER) && ORG.bank === 60 && ORG.name === sOrg && SE.ss.teams.EU.length === 30, `S-Tier Franchise Takeover (${sOrg}) inherits 3 valid starters & $60k bank on Cutthroat`);
persist("camp", 1, newPrep(65));
const ldTk = loadSlot(0);
ok(ldTk && ROSTER.length === 3 && ORG.wSeed === pw8.seed && ORG.name === sOrg, "Taken-over franchise & materialized starters persist cleanly across save/load");

// Dynamic Roster Safeguards: cheapest FA when funded, $0k Academy when broke
ORG.own = []; ROSTER = []; ORG.bank = 100;
const sg1 = ensureValidRoster();
ok(sg1.fixed && ROSTER.length === 3 && validTrio(ROSTER) && ORG.bank >= 0, `ensureValidRoster auto-filled empty roster using cheapest affordable FAs (${sg1.msg})`);
ORG.own = []; ROSTER = []; ORG.bank = 0; ORG.bench = null;
const sg2 = ensureValidRoster();
ok(sg2.fixed && ROSTER.length === 3 && validTrio(ROSTER) && ORG.bank === 0, "ensureValidRoster auto-filled empty roster with $0k Academy Call-Ups when bank=$0k");
const afCut = autoFill(120, []);
ok(Array.isArray(afCut) && afCut.length === 3 && afCut.reduce((t, id) => t + fc(findFA(id)), 0) <= 120, "Expansion Draft autoFill($120k) stays within budget under Cutthroat recruiting");

// ─── 9. ALPHA-POLISH PASS: CACHE, VFX PRUNE, COMPACT, STIPEND, MID-SEASON FA ─
const wrA = worldRosterOf(sOrg, pw8.world[sOrg].r, pw8.seed);
const wrB = worldRosterOf(sOrg, pw8.world[sOrg].r, pw8.seed);
ok(wrA === wrB, "worldRosterOf() memoizes and returns identical cached array reference");

resetSeason(11111);
const gVfx = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70).map((x, i) => ({ ...x, ch: CH[i].id })) }, 1);
gVfx.t = 9;
gVfx.vfx = [{ k: "shot", x1: 0, y1: 0, x2: 10, y2: 10, c: "#fff", t: -20 }];
gVfx.fx = [{ x: 0, y: 0, c: "#fff", t: -25 }];
tick(gVfx);
ok(gVfx.vfx.every(v => gVfx.t - v.t <= 16) && gVfx.fx.every(f => gVfx.t - f.t <= 18), "tick() prunes expired g.vfx and g.fx entries every 10 ticks");
useAb(gVfx, gVfx.sq[0], CH[0], true);
ok(gVfx.vfx.some(v => v.k === "ab" && v.ult && v.lbl === CH[0].a[2][0].toUpperCase() + "!"), "useAb() attaches uppercase Ult callout label to g.vfx for live map pills");

const bankStip = ORG.bank;
const gotStip = collectSplitStipend();
ok(gotStip === 5 && ORG.bank === bankStip + 5, "collectSplitStipend() adds +$5k Broadcast Share alongside Merch");

SE.ss.phase = "s2";
SE.ss.votes = {
  s1: { done: true, ph: "s1", winBan: "volt", winOrder: 0, ballots: [{ n: "Rival A" }] },
  s2: { done: true, ph: "s2", winBan: "aria", winOrder: 1, ballots: [{ n: "Rival B" }] }
};
persist("prep", 1, newPrep(70));
const savedVotes = JSON.parse(exportSave()).slots[ACT.slot].se.ss.votes;
ok(!savedVotes.s1.ballots && savedVotes.s1.winBan === "volt" && Array.isArray(savedVotes.s2.ballots), "persist() compacts completed non-active vote ballots while preserving tallies & active phase");

// Mid-Season Free Agent Wire (Split 1 -> Split 2 Camp)
SE.ss.phase = "s2";
SE.ss.camp = { after: "s1", next: "s2", left: 2, total: 2, picks: [], news: [], deb: null, scrimDone: false, midSigned: false, trDone: false, done: false };
ORG.bank = 200;
const coreStarter = ROSTER.find(p => p.role !== "IGL");
const iglFA = allFA().find(f => f.role === "IGL" && !ORG.own.includes(f.id) && ORG.bench !== f.id && !(ORG.signed && ORG.signed[f.id]));
const badMid = midSignFA(iglFA.id, coreStarter.id);
ok(!badMid.ok && /Role mismatch/.test(badMid.msg), "midSignFA rejects role-incompatible swap (IGL vs Core/Flex)");
const compatFA = allFA().find(f => f.role !== "IGL" && !ORG.own.includes(f.id) && ORG.bench !== f.id && !(ORG.signed && ORG.signed[f.id]));
const preMidBank = ORG.bank, expectedCost = fc(compatFA) + 5;
const okMid = midSignFA(compatFA.id, coreStarter.id);
ok(okMid.ok && ORG.bank === preMidBank - expectedCost && ORG.own.includes(compatFA.id) && SE.ss.camp.midSigned === true, `midSignFA swaps starter with +$5k buyout ($${expectedCost}k) and updates ROSTER`);
const dupMid = midSignFA(iglFA.id, ROSTER.find(p => p.role === "IGL").id);
ok(!dupMid.ok && /already used/.test(dupMid.msg), "midSignFA blocks a second signing during the same Split 1->2 Camp");

// ─── 10. CHUNK A: TIMED BROADCASTS, MORALE CHECKS, PRESS & DRAMA ────────────
ok(phaseBcKind("s1") === "preseason" && phaseBcKind("s2") === "pres2" && phaseBcKind("lcq") === "prelcq" && phaseBcKind("gc") === "pregc", "phaseBcKind maps all 4 tournament phases cleanly");
resetSeason(12121);
SE.ss.sp = { s1: 3 };
SE.ss.auto.NA = [ORG.name];
SE.ss.lcqPool = { NA: SE.ss.teams.NA.slice(1, 21) };
const bcKinds = ["preseason", "pres2", "prelcq", "pregc"].map(k => buildBroadcast(k));
ok(bcKinds.every(b => b && Array.isArray(b.beats) && b.beats.length >= 3 && b.beats.length <= 4 && b.beats.reduce((t, x) => t + x.ms, 0) >= 12000 && b.beats.reduce((t, x) => t + x.ms, 0) <= 16000 && Array.isArray(b.chat) && b.chat.length >= 3), "All 4 broadcast kinds return valid 3-4 beat timed shows (12-16s total)");
ok(bcKinds[1].s1Champ === ORG.name && bcKinds[2].lcqTop.length >= 3, "pres2 includes Split 1 champ context and prelcq includes LCQ contenders");

ORG.set.skipBc = true;
persist("prep", 1, newPrep(70));
loadSlot(0);
ok(ORG.set.skipBc === true && SE.ss.bcSeen && SE.ss.bcSeen.s1 === false, "ORG.set.skipBc and per-phase bcSeen persist across save/load");
ORG.set.skipBc = false;

const gGood = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, 1);
gGood.sq[0].place = 1; gGood.sq[0].pl.forEach(p => { p.kills = 3; p.dmg = 800; });
ROSTER.forEach(p => { ORG.mor[p.id] = 80; });
ok(mkMoraleCheck(gGood) === null, "mkMoraleCheck returns null after a strong win (no annoying spam)");
const gBad = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, 2);
gBad.sq[0].place = 18;
gBad.sq[0].pl[0].kills = 1; gBad.sq[0].pl[0].dmg = 420;
gBad.sq[0].pl[1].kills = 0; gBad.sq[0].pl[1].dmg = 90;
gBad.sq[0].pl[2].kills = 1; gBad.sq[0].pl[2].dmg = 380;
gBad.morCheck = mkMoraleCheck(gBad);
ok(gBad.morCheck && gBad.morCheck.pid === ROSTER[1].id, "mkMoraleCheck triggers on rough performance and targets struggling player");
const preMorMc = morOf(ROSTER[1].id);
const mcMsg = resolveMoraleCheck(gBad, "back");
ok(gBad.morCheck.done && morOf(ROSTER[1].id) > preMorMc && /Backed/.test(mcMsg), "resolveMoraleCheck boosts struggling player morale based on choice");

SE.ss.press = mkPressScrum("s1", 3);
const preFansPr = ORG.fans || 0;
const prMsg = resolvePress("trash");
ok(SE.ss.press.done && (ORG.fans || 0) >= preFansPr + 1800 && /Rivalry Heat/.test(prMsg), "Press Scrum trash talk grants +1.8K Fans and builds Rivalry Heat");
SE.ss.drama = [mkDramaEvent("s1")];
const drMsg = resolveDrama(0, "b");
ok(SE.ss.drama[0].done && typeof drMsg === "string" && drMsg.length > 5, "External player drama resolves cleanly with 3-choice outcomes");

// ─── 11. CHUNK B: MULTI-ROUND NEGOTIATIONS & AGE 40 RETIREMENT ───────────────
ok(ageStage(21).t === "Growth" && ageStage(25).t === "Peak" && ageStage(30).t === "Veteran" && ageStage(33).t === "Declining" && ageStage(38).t === "Twilight", "ageStage maps all 5 realistic esports career stages (Growth -> Twilight)");
resetSeason(13131);
ORG.bank = 200;
SE.ss.off = mkOff();
SE.ss.off.portal = true;
const negCand = allFA().find(f => !ORG.own.includes(f.id) && !(ORG.signed && ORG.signed[f.id]));
const negAsk3 = Math.round(fc(negCand) * termMult(3) * CONTRACT_CLAUSES.title.askM);
const negR1 = negotiateFA(negCand.id, Math.max(4, Math.round(negAsk3 * 0.78)), { yrs: 3, clause: "title" });
ok(negR1.ok || (negR1.st === "counter" && negR1.pat === 2), "Reasonable lowball drops patience by 1 (3-round talks available)");
const negR2 = negotiateFA(negCand.id, negAsk3 + 12, { yrs: 3, clause: "title" });
ok(negR2.ok && negR2.yrs === 3 && negR2.clause === "title", "Accepting FA with {yrs:3, clause:'title'} records 3yr term and Title Bonus clause");

const rsCandId = ORG.own[1];
ORG.ctr[rsCandId] = 0;
const rsMor0 = morOf(rsCandId);
const rsAsk = starVal(findFA(rsCandId)) + 15;
const rsRes = negotiateResign(rsCandId, rsAsk, { yrs: 3, clause: "role" });
ok(rsRes.ok && ctrOf(rsCandId) === 3 && ORG.clauses[rsCandId] === "role" && morOf(rsCandId) > rsMor0, "negotiateResign extends starter 3yr with Starter Lock clause & morale boost");

SE.ss.off.retWarn = [{ pid: ORG.own[2], n: ROSTER[2].n, role: ROSTER[2].role, age: 36, ovr: ovr(ROSTER[2]), done: false, stayed: false, res: "" }];
const hofPre = ORG.hof.length;
const retP = pitchLastDance(ORG.own[2], "retire");
ok(retP.ok && retP.retired && ORG.hof.length === hofPre + 1, "pitchLastDance('retire') honors retirement and inducts veteran into Hall of Fame");

// ─── 12. CHUNK C: SEPARATE SCOUTING DEPT & ACADEMY TALENT LAB ────────────────
resetSeason(14141);
ORG.bank = 200;
ok(ORG.fac.scout === 1 && ORG.fac.acad === 1 && acadCap() === 1, "Scouting Dept and Academy Talent Lab start as separate Lv.1 facilities");
ok(buyFac("acad") && ORG.fac.acad === 2 && acadCap() === 2 && ORG.fac.scout === 1, "Upgrading Academy Talent Lab scales capacity independently (1 -> 2)");

const disc = runScoutDiscovery("Fragger", "KR");
ok(disc.ok && disc.player.role === "Fragger" && disc.player.origin === "KR" && ORG.scouted[disc.id] === true, "runScoutDiscovery uncovers targeted KR Fragger with revealed Dev Trait");
const discDup = runScoutDiscovery("IGL", "EU");
ok(!discDup.ok, "Second Prospect Discovery in the same camp is blocked");

const sgAc = signToAcad(disc.id);
ok(sgAc.ok && ORG.acad.includes(disc.id), "signToAcad signs discovered youth prospect into Academy Talent Lab");
const preAcOvr = ovr(effPlayer(findFA(disc.id)));
const devNotes = developAcademy();
ok(devNotes.length >= 1 && ovr(effPlayer(findFA(disc.id))) > preAcOvr, "developAcademy boosts Academy prospect stats passively each split");

const disc2 = (() => { SE.ss.camp.discDone = false; return runScoutDiscovery("Support", "CN"); })();
signToAcad(disc2.id);
const bankPreSell = ORG.bank;
const sold = sellAcadProspect(disc2.id);
ok(sold.ok && ORG.bank === bankPreSell + sold.fee && !ORG.acad.includes(disc2.id) && ORG.signed[disc2.id] === sold.buyer, `sellAcadProspect pays +$${sold.fee}k rival transfer fee and assigns prospect to ${sold.buyer}`);

const coreToSwap = ROSTER.find(p => p.role !== "IGL");
const bankPreProm = ORG.bank;
const prom = promoteFromAcad(disc.id, "starter", coreToSwap.id);
ok(prom.ok && ORG.bank === bankPreProm && ORG.own.includes(disc.id) && !ORG.acad.includes(disc.id), "promoteFromAcad promotes youth prospect to starting roster for $0k buyout");

ORG.acad = [disc2.id];
delete ORG.signed[disc2.id];
ORG.clauses[disc.id] = "title";
ORG.set.skipBc = true;
SE.ss.press = mkPressScrum("s1", 2);
SE.ss.drama = [mkDramaEvent("s1")];
persist("camp", 1, newPrep(70));
loadSlot(0);
ok(ORG.fac.acad === 2 && ORG.acad.includes(disc2.id) && ORG.clauses[disc.id] === "title" && ORG.set.skipBc === true && !!SE.ss.press && Array.isArray(SE.ss.drama) && SE.ss.drama.length >= 1, "Save/load preserves Academy, Clauses, skipBc, Press Scrum, and External Drama");

console.log(`20-Season Audit: ${totGames}g | WR ${wr}% | Avg #${avgPl} | GC ${gcQuals}/20 | Titles ${titles} | Bank $${ORG.bank}k | Poaches ${poaches} | HoF ${ORG.hof.length} | MaxSave ${maxSaveKB} KB`);
console.log(`v14_alpha: ${pass} passed, ${fail} failed`);
if (fail > 0) process.exit(1);
