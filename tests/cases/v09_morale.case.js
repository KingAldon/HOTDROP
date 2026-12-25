// v0.9 Chunk B tests: persistent ORG.mor morale, newMatch cohesion effect,
// telemetry-driven VOD Film Room debates (mkVodDebate / resolveVodDebate), and Lab scaling.
let fails=0;const ok=(l,c)=>{console.log((c?"PASS ":"FAIL ")+l);if(!c)fails++};
const mkOrg=(o={})=>{Object.assign(ORG,freshOrg({name:"Gold Rush",c:"#facc15",mode:"season",region:"NA",...o}));ORG.own=[];ORG.bank=300;lockRoster([1,7,13])};

setSeed(22);mkOrg();seriesReset();
ok("Default player morale starts at 75",morOf(1)==75&&teamMor()==75);

// ---- 1. Morale affects newMatch Comms/Clutch cohesion ----
ORG.mor={1:90,7:90,13:90};
const gHi=newMatch({poi:0,macro:"early",rule:"calc",comp:"flex",prep:newPrep(60)},1);
ORG.mor={1:35,7:35,13:35};
const gLo=newMatch({poi:0,macro:"early",rule:"calc",comp:"flex",prep:newPrep(60)},2);
ok("High morale (>=80) boosts squad Comms & Clutch vs low morale (<50) in newMatch",gHi.sq[0].com>gLo.sq[0].com&&gHi.sq[0].clu>gLo.sq[0].clu);

// ---- 2. Camp triggers VOD Film Room debate with 3 player dialogue lines ----
ORG.mor={1:75,7:75,13:75};
let prep=newPrep(60),cfg={poi:0,macro:"early",rule:"calc",comp:"flex"};
const apc=autoPick(cfg);prep=prep.map((x,i)=>({...x,ch:apc[i]}));
let gno=1;
while(SE.ss.phase=="s1"&&!SE.done&&gno<20){const L=ourLb();const g=newMatch({...cfg,comp:deriveComp(prep.map(x=>x.ch)),prep:prep.map(p=>({...p}))},gno++,L.names);while(!g.over)tick(g);prep=endGame(g,prep)}
ok("Entering Split 1->2 camp generates an unresolved VOD debate with 3 player lines",SE.ss.camp&&SE.ss.camp.deb&&!SE.ss.camp.deb.done&&SE.ss.camp.deb.lines.length==3);

// ---- 3. Resolving debate: back_a shifts morale asymmetrically and adds camp buff ----
const deb0=SE.ss.camp.deb,mA0=morOf(deb0.aId),mB0=morOf(deb0.bId);
ok("resolveVodDebate('back_a') succeeds once and blocks duplicate resolution",resolveVodDebate("back_a")===null&&typeof resolveVodDebate("mediate")=="string");
ok("back_a boosts Speaker A (+10), drops Speaker B (-8), adds stat buff, and archives to debLog",morOf(deb0.aId)==Math.min(100,mA0+10)&&morOf(deb0.bId)==Math.max(25,mB0-8)&&SE.ss.buff[deb0.aStat]>=3&&SE.ss.debLog.length==1);

// ---- 4. Mediate scales with Data & VOD Lab Lv3 ----
ORG.fac.lab=3;ORG.mor={1:70,7:70,13:70};
SE.ss.camp.deb=mkVodDebate("s1","s2");SE.ss.buff={};
resolveVodDebate("mediate");
ok("Lab Lv3 Mediate boosts all 3 players +9 morale and Comms +4",morOf(1)==79&&morOf(7)==79&&morOf(13)==79&&SE.ss.buff.com==4);

console.log(fails?"FAILURES: "+fails:"ALL CHECKS PASSED");process.exitCode=fails?1:0;
