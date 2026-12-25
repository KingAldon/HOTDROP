// v1.1 Features Test: Profiles & Active Scouting, Off-Season Sign/Re-Sign/Release, Post-Season Awards, Pre/Post-Game Commentary Desk
let pCnt = 0, fCnt = 0;
function ok11(cond, label) {
  if (cond) { pCnt++; console.log("  PASS:", label); }
  else { fCnt++; console.error("  FAIL:", label); }
}

// 1. Setup Season 1
Object.assign(ORG, freshOrg({ name: "Gold Rush", c: "#facc15", mode: "season", region: "NA" }));
lockRoster([1, 7, 13]);
seriesReset();

// Pre-Game & Post-Game Broadcast Commentary Desk
const g0 = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, 1, ourLb().names);
const pre = preGameCast(g0);
ok11(pre.length === 2 && pre[0].c === "Cole" && pre[1].c === "Mina" && pre[0].txt.includes(g0.mapName), "preGameCast returns Cole & Mina lines referencing active map (" + g0.mapName + ")");
let t0 = 0; while (!g0.over && t0++ < 4000) tick(g0);
const post = postGameCast(g0);
ok11(post.length === 2 && post[0].c === "Cole" && post[1].c === "Mina" && post[0].txt.includes(g0.mapName), "postGameCast returns Cole & Mina reaction lines referencing active map");
endGame(g0, newPrep(70));

// Fast-forward rest of Season 1 to Off-Season
let guard11 = 0;
while (!SE.done && guard11++ < 80) {
  if (SE.ss.camp && SE.ss.camp.left > 0) {
    while (SE.ss.camp && SE.ss.camp.left > 0) campStep("rot", newPrep(70));
  }
  const g = newMatch({ poi: 0, macro: "early", rule: "calc", comp: "flex", prep: newPrep(70) }, SE.hist.length + 1, ourLb().names);
  let t1 = 0; while (!g.over && t1++ < 4000) tick(g);
  endGame(g, newPrep(70));
}

// 2. Post-Season Awards Ceremony
const aw = SE.ss.off.awards;
ok11(!!aw && !!aw.mvp && !!aw.gcMvp && !!aw.roty && !!aw.igl && !!aw.frg && !!aw.sup, "Post-season awards computed for MVP, GC MVP, ROTY, Best IGL/Fragger/Support");
ok11(Array.isArray(ORG.awards) && ORG.awards.length === 1 && ORG.awards[0].szn === 1, "ORG.awards archives Season 1 honors");
ok11(playerAwards(aw.mvp.id).some(x => x.k === "mvp"), "playerAwards(id) links Season MVP back to player profile");

// 3. Player Profiles & Active Scouting
const rook0 = ORG.rooks[0];
ORG.fac.scout = 1;
ORG.bank = 100;
ok11(!devKnown(rook0), "Unscouted rookie Dev Trait hidden at Scout Lv.1");
const scRes = scoutPlayer(rook0.id);
ok11(scRes.ok && devKnown(rook0) && ORG.bank === 98, "scoutPlayer reveals rookie Dev Trait for $2k (bank 100->98)");
const ep = effPlayer(findFA(1));
ok11(!!ep && ep.ovr > 0 && ep.aim >= findFA(1).aim, "effPlayer returns effective stats with growth & OVR (" + ep.ovr + ")");

// 4. Off-Season Re-Sign & Release
// Fragger (#7) started with 1-year contract -> should now be Expiring (ctr == 0)
ok11(ctrOf(7) === 0, "Fragger contract ticked down to Expiring (0 yrs) after Season 1");
const morBefore = morOf(7);
const rsRes = resignPlayer(7);
ok11(rsRes.ok && ctrOf(7) === 2 && morOf(7) >= Math.min(100, morBefore + 8), "resignPlayer extends expiring player for 2 seasons and boosts morale");

const bankBeforeRel = ORG.bank;
const relRes = releasePlayer(13);
ok11(relRes.ok && !ORG.own.includes(13) && ORG.bank === bankBeforeRel + relRes.reb && !ORG.signed[13], "releasePlayer removes Support from ORG.own, credits rebate (+$" + relRes.reb + "k), and returns them to Free Agency");

// Persist & reload mid-off-season with 2-man roster (after releasing 1 player)
persist("off", 10, newPrep(75));
const ld = loadSlot(ACT.slot);
ok11(!!ld && ORG.own.length === 2 && !ORG.own.includes(13), "Save/load mid-off-season preserves released roster slot cleanly");

console.log("v11_features:", pCnt, "passed,", fCnt, "failed");
if (fCnt > 0) process.exit(1);
