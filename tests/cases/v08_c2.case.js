// v0.8 Chunk 2 tests: 1m/1m/3m monthly camp cadence, DNQ bypass, phase telemetry & VOD diagnosis,
// campStep buff stacking + world scaling + lab bonus, buff application in newMatch, save/reload mid-camp.
let fails=0;const ok=(l,c)=>{console.log((c?"PASS ":"FAIL ")+l);if(!c)fails++};
const mkOrg=(o={})=>{Object.assign(ORG,freshOrg({name:"Gold Rush",c:"#facc15",mode:"season",region:"NA",...o}));ORG.own=[];ORG.bank=300;lockRoster([1,7,13])};

// Finish Pre-Season (2 weeks) -> Split 1 -> 2-Week Camp -> Split 2 -> 1-Week LCQ / 4-Week Pre-GC Bootcamp
setSeed(12);mkOrg();seriesReset();
let prep=newPrep(60),cfg={poi:0,macro:"early",rule:"calc",comp:"flex"};
const apc=autoPick(cfg);prep=prep.map((x,i)=>({...x,ch:apc[i]}));
let gno=1;
const playUntil=cond=>{while(!SE.done&&!cond()&&gno<80){const L=ourLb();if(!L)break;const g=newMatch({...cfg,comp:deriveComp(prep.map(x=>x.ch)),prep:prep.map(p=>({...p}))},gno++,L.names);let t=0;while(!g.over&&t++<4000)tick(g);prep=endGame(g,prep)}};

ok("Season starts with 2-week Pre-Season Bootcamp (Wk 1)",SE.ss.phase=="s1"&&SE.ss.week==1&&SE.ss.camp&&SE.ss.camp.after=="pre"&&SE.ss.camp.total==2&&SE.ss.camp.left==2);
prep=simCampRest("rot",prep);
ok("simCampRest finishes 2-week Pre-Season and advances to Wk 3",SE.ss.camp.left==0&&SE.ss.camp.done&&SE.ss.week==3);

// Finish Split 1
playUntil(()=>SE.ss.phase!="s1");
ok("After Split 1: enters 2-week camp before Split 2",SE.ss.phase=="s2"&&SE.ss.camp&&SE.ss.camp.total==2&&SE.ss.camp.left==2&&SE.ss.camp.after=="s1"&&SE.ss.camp.next=="s2");
const v1=vodSummary("s1");
ok("Split 1 telemetry & VOD summary recorded live games and diagnosis notes",v1.g>=3&&v1.avgPl>0&&v1.notes.length>=1);

// Run 2-week camp with VOD: Ring Rotations
const preWorld=JSON.stringify(ORG.world);
const wkBefore=SE.ss.week;
prep=campStep("rot",prep);
prep=campStep("rot",prep);
ok("2x campStep('rot') completes 2w camp, applies IQ & storm buff, advances 2 weeks, scales world",SE.ss.camp.left==0&&SE.ss.camp.done&&SE.ss.week==wkBefore+2&&SE.ss.buff.iq>=4&&SE.ss.buff.storm==0.2&&SE.ss.camp.news.length==2&&JSON.stringify(ORG.world)!=preWorld);

// Verify camp buff actually boosts effective IQ in newMatch
const gTest=newMatch({...cfg,comp:deriveComp(prep.map(x=>x.ch)),prep:prep.map(p=>({...p}))},99);
ok("newMatch attaches active camp buff (cb) and boosts player stats",gTest.sq[0].cb.iq>=4&&gTest.sq[0].cb.storm==0.2);

// Finish Split 2 -> should enter either 1w LCQ camp or 4w GC bootcamp
playUntil(()=>SE.ss.phase!="s2");
ok("Camp buff cleared when Split 2 finishes",Object.keys(SE.ss.buff||{}).length==0);
if(SE.ss.phase=="lcq"){
 ok("LCQ path: enters 1-week quick-turnaround camp before LCQ",SE.ss.camp&&SE.ss.camp.total==1&&SE.ss.camp.next=="lcq");
 prep=campStep("aim",prep);
 ok("Pre-LCQ 1-week camp completes and applies aim/burst buff",SE.ss.camp.left==0&&SE.ss.buff.aim>=2&&SE.ss.buff.open==0.03);
 playUntil(()=>SE.ss.phase!="lcq");
}
if(SE.ss.phase=="gc"&&!SE.done){
 ok("Qualified for GC: enters 4-week Pre-GC Bootcamp",SE.ss.camp&&SE.ss.camp.total==4&&SE.ss.camp.left==4&&SE.ss.camp.next=="gc");
 // Run Week 1, save mid-camp, reload, and finish Weeks 2-4
 ORG.fac.lab=3; // Lv3 Lab (+2 bonus)
 const gcWk=SE.ss.week;
 prep=campStep("rot",prep);
 ok("Mid-camp Week 1: 3 weeks left, Lab Lv3 adds +2 bonus (IQ +4)",SE.ss.camp.left==3&&SE.ss.buff.iq==4&&SE.ss.week==gcWk+1);
 resetAll();ACT.slot=0;persist("camp",gno,prep);
 const c=loadSlot(0);
 ok("Save/reload mid-camp preserves camp state, buffs, telemetry, and phase='camp'",!!c&&c.phase=="camp"&&SE.ss.camp.left==3&&SE.ss.buff.iq==4&&SE.ss.week==gcWk+1);
 prep=campStep("scrim",prep);
 prep=campStep("com",prep);
 prep=campStep("reset",prep);
 ok("Weeks 2-4 finish 4-week bootcamp: left=0, +4 weeks, 4 headlines logged",SE.ss.camp.left==0&&SE.ss.camp.done&&SE.ss.week==gcWk+4&&SE.ss.camp.news.length==4&&SE.ss.buff.com>=4);
 resetAll();
}

// ---- 2. DNQ bypasses 4-week GC camp cleanly ----
let sawDnq=false;
for(let sd=1;sd<=20&&!sawDnq;sd++){
 setSeed(sd*31);Object.assign(ORG,freshOrg({name:"BudgetOrg",mode:"season",region:"NA"}));ORG.own=[];ORG.bank=300;lockRoster([2,8,14]);seriesReset();
 prep=newPrep(60).map((x,i)=>({...x,ch:apc[i]}));gno=1;
 playUntil(()=>SE.done);
 if(!SE.ss.qual){sawDnq=true;ok("DNQ season finishes cleanly with camp=null (bypasses 4w GC bootcamp)",SE.done&&SE.ss.fin&&SE.ss.camp==null&&SE.ss.week>=8)}
}
ok("Observed at least one DNQ season in sweep",sawDnq);

console.log(fails?"FAILURES: "+fails:"ALL CHECKS PASSED");process.exitCode=fails?1:0;
