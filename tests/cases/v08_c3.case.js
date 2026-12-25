// v0.8 Chunk 3 tests: Post-Season VOD Review, 6-month Off-Season (M1-4 dev + M5-6 Transfer Portal),
// player negotiations (accept / counter / walkaway), roster lock enforcement, and Season N+1 rollover.
let fails=0;const ok=(l,c)=>{console.log((c?"PASS ":"FAIL ")+l);if(!c)fails++};
const mkOrg=(o={})=>{Object.assign(ORG,freshOrg({name:"Gold Rush",c:"#facc15",mode:"season",region:"NA",...o}));ORG.own=[];ORG.bank=300;lockRoster([1,7,13])};

// Play through Season 1 to enter 6-month Off-Season
setSeed(19);mkOrg();seriesReset();
let prep=newPrep(60),cfg={poi:0,macro:"early",rule:"calc",comp:"flex"};
const apc=autoPick(cfg);prep=prep.map((x,i)=>({...x,ch:apc[i]}));
let gno=1;
while(!SE.done&&gno<90){const L=ourLb();if(!L)break;const g=newMatch({...cfg,comp:deriveComp(prep.map(x=>x.ch)),prep:prep.map(p=>({...p}))},gno++,L.names);let t=0;while(!g.over&&t++<4000)tick(g);prep=endGame(g,prep)}
ok("Season 1 completed and initialized 6-month Off-Season at Month 1 (portal closed)",SE.done&&SE.ss.phase=="done"&&!!SE.ss.off&&SE.ss.off.m==1&&SE.ss.off.portal===false);

// ---- 1. Post-Season VOD Review ----
const pv=postVodSummary();
ok("postVodSummary aggregates full-season telemetry and diagnosis notes",pv.g>=6&&pv.avgPl>0&&pv.notes.length>=1);
const bank0=ORG.bank;
ok("applyPostVod('scout_edge') applies +$8k bank and +15% portal leverage once",applyPostVod("scout_edge")===null&&ORG.bank==bank0+8&&Math.abs(SE.ss.off.lev-0.15)<1e-6&&applyPostVod("dev_aim")=="Already applied");

// ---- 2. Months 1-4: Off-Season progression & portal gating ----
ok("Transfer Portal negotiations blocked before Month 5",!negotiateFA(3,30).ok);
ok("lockPortalRoster blocked before Month 5",typeof lockPortalRoster([1,7,13])=="string");
const bPre=ORG.bank;
offStep("sponsor"); // M1 -> M2
offStep("scout");   // M2 -> M3
offStep("train");   // M3 -> M4
offStep("rest");    // M4 -> M5 (Portal opens!)
ok("4 off-season weeks advance W1->W5, open Transfer Portal, pay brand/sponsor, add leverage/rest, log world wire",SE.ss.off.m==5&&SE.ss.off.portal===true&&ORG.bank>=bPre+3&&SE.ss.off.lev>=0.23&&SE.ss.off.restB>=4&&SE.ss.off.news.length>=4);

// ---- 3. Transfer Portal (Months 5-6): Negotiations & Roster Lock ----
// Ensure test targets #3 and #9 are unsigned (in v0.9 AI orgs sign most unsigned pros)
delete ORG.signed[3];delete ORG.signed[9];
// Cannot lock an unsigned FA without negotiating first
ok("lockPortalRoster rejects un-negotiated FA",/Negotiate/.test(lockPortalRoster([3,7,13])));
// Negotiate with FA #3 (Sable, IGL) at strong offer -> should accept
ORG.bank=200;
const rAcc=negotiateFA(3,Math.round(fc(FA.find(f=>f.id==3))*1.15));
ok("Strong offer accepted in Transfer Portal",rAcc.ok&&rAcc.st=="accepted"&&SE.ss.off.neg[3].st=="accepted");
// Test counter/walkaway path with extreme lowball on another FA (#9 Zane)
let sawCounterOrWalk=false;
for(let k=0;k<6&&!sawCounterOrWalk;k++){
 delete SE.ss.off.neg[9];setSeed(500+k);
 const r1=negotiateFA(9,1);
 if(r1.st=="counter"){const r2=negotiateFA(9,1);if(r2.st=="walked")sawCounterOrWalk=true}
}
ok("Repeated lowball triggers counter-offer then walkaway",sawCounterOrWalk);

// Advance M5 -> M6 (Final Portal Month)
offStep("rest");
ok("Month 5 -> Month 6 reaches final Roster Lock deadline",SE.ss.off.m==6&&SE.ss.off.portal===true);

// Save & reload mid-portal
resetAll();ACT.slot=0;persist("off",gno,prep);
const loaded=loadSlot(0);
ok("Save/reload mid-Transfer Portal preserves M6, accepted negotiation, and VOD state",!!loaded&&loaded.phase=="off"&&SE.ss.off.m==6&&SE.ss.off.portal===true&&SE.ss.off.neg[3].st=="accepted");

// Lock negotiated roster [3,7,13]
const bankBeforeLock=ORG.bank,deal3=SE.ss.off.neg[3].deal;
const lockErr=lockPortalRoster([3,7,13]);
ok("lockPortalRoster succeeds for negotiated FA + signed players, deducts negotiated salary, updates ROSTER",lockErr===null&&ORG.bank==bankBeforeLock-deal3&&ORG.own.join()=="3,7,13"&&ROSTER[0].id==3&&SE.ss.off.locked===true);
resetAll();

console.log(fails?"FAILURES: "+fails:"ALL CHECKS PASSED");process.exitCode=fails?1:0;
