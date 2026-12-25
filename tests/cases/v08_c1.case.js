// v0.8 Chunk 1 tests: persistent scaling world (ORG.world), SV=4 v3->v4 migration,
// Aggr stat combat effect, and 4-region qualifier tracker (bidsRows).
let fails=0;const ok=(l,c)=>{console.log((c?"PASS ":"FAIL ")+l);if(!c)fails++};
const mkOrg=(o={})=>{Object.assign(ORG,freshOrg({name:"Gold Rush",c:"#facc15",mode:"season",region:"NA",...o}));ORG.own=[];ORG.bank=300;lockRoster([1,7,13])};

// ---- 1. Persistent 120-org world ratings & tier distribution ----
setSeed(42);mkOrg();seriesReset();
const allAi=REGS.flatMap(r=>SE.ss.teams[r]).filter(n=>n!=ORG.name);
ok("ORG.world populated for all 119 AI orgs across 4 regions",allAi.length==119&&allAi.every(n=>ORG.world[n]&&ORG.world[n].r>=56&&ORG.world[n].r<=96));
const tiers=new Set(allAi.map(n=>orgTier(ORG.world[n].r)));
ok("World spans all 4 power tiers (S/A/B/C)",["S","A","B","C"].every(t=>tiers.has(t)));

// ---- 2. scaleWorld evolves ratings over time & persists across seasons ----
const snap0=Object.fromEntries(allAi.map(n=>[n,ORG.world[n].r]));
const sampleTop=allAi[0];
scaleWorld(3,{[sampleTop]:4});
const changed=allAi.filter(n=>ORG.world[n].r!=snap0[n]).length;
ok("scaleWorld(3) mutates AI org ratings and records deltas",changed>80&&ORG.world[sampleTop].r>snap0[sampleTop]&&ORG.world[sampleTop].d!=0);
const beforeS2=ORG.world[sampleTop].r;
ORG.season++;seriesReset();
ok("ORG.world ratings persist into Season 2 without resetting",Math.abs(ORG.world[sampleTop].r-beforeS2)<5&&Object.keys(ORG.world).length>=119);

// ---- 3. 4-region qualifier tracker (bidsRows) ----
setSeed(77);mkOrg({region:"NA"});seriesReset();
// Other 3 regions (EU, KR, CN) already finished Split 1 on seriesReset!
const rCheck=REGS.map(r=>bidsRows(r));
ok("bidsRows works for all 4 regions (30 rows each, distinct teams)",rCheck.every(x=>x.rows.length==30)&&new Set(rCheck.flatMap(x=>x.rows.map(y=>y.n))).size==120);
const euRows=bidsRows("EU");
ok("EU Split 1 already tracked with S1 ranks, Season Pts, 1 Auto-Bid, and org tiers",euRows.au==1&&euRows.rows[0].s1==1&&euRows.rows[0].pts==40&&euRows.rows.every(x=>["S","A","B","C"].includes(x.tier)));
ok("Invalid region falls back to home region",bidsRows("ZZ").r=="NA");

// ---- 4. Save schema v4 & v3 -> v4 migration ----
resetAll();setSeed(15);mkOrg({name:"Mig Org"});seriesReset();ACT.slot=0;persist("prep",1,newPrep(60));
let st=JSON.parse(localStorage.getItem(SK));
ok("persist writes schema v4 with ORG.world",st.v==4&&Object.keys(st.slots[0].org.world).length>=119);
// Simulate v3 save without org.world or ss.sr
st.v=3;delete st.slots[0].org.world;delete st.slots[0].se.ss.sr;localStorage.setItem(SK,JSON.stringify(st));
const migrated=readSaves();
ok("v3 -> v4 migration backfills ORG.world and ss.sr cleanly",migrated.v==4&&!!migrated.slots[0]&&Object.keys(migrated.slots[0].org.world).length>=119&&!!migrated.slots[0].se.ss.sr);
loadSlot(0);
ok("loadSlot restores migrated v4 ORG.world",Object.keys(ORG.world).length>=119);
resetAll();

// ---- 5. Aggr stat actually affects eng() probability ----
setSeed(5);mkOrg();
const g0=newMatch({poi:0,macro:"early",rule:"calc",comp:"flex",prep:newPrep(60)},1);
const a=g0.sq[0],b=g0.sq[1];
a.agg=92;const pHigh=eng(g0,a,b);
a.agg=35;const pLow=eng(g0,a,b);
ok("High squad Aggr increases fight initiation probability in eng()",pHigh>pLow);

console.log(fails?"FAILURES: "+fails:"ALL CHECKS PASSED");process.exitCode=fails?1:0;
