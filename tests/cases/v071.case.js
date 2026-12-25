
// v0.7.1 regression checks: LCQ finals without Match Point, GC-only Match Point, label scaling,
// seedRows crash fix, swap-flag safety, save schema v3 migration/validation, org-name collisions.
let fails=0;const ok=(l,c)=>{console.log((c?"PASS ":"FAIL ")+l);if(!c)fails++};
const uniq=a=>new Set(a).size==a.length,ranks=(f,n)=>Object.values(f).sort((a,b)=>a-b).join()==Array.from({length:n},(_,i)=>i+1).join();
const mkOrg=(o={})=>{Object.assign(ORG,freshOrg({name:"Gold Rush",c:"#facc15",mode:"season",region:"NA",...o}));ORG.own=[];ORG.bank=300;lockRoster([3,9,15])};

// ---- 1. LCQ finals: no Match Point, fixed FINL games, points leader wins ----
mkOrg();SE.ss=mkSeason();SE.br=null;
let lcqMp=0,lcqBad=0,lcqN=0;const _g=brGameLb;brGameLb=function(lb,g){_g(lb,g);const B=SE.br;if(bk(B)=="lcq"&&(B.mp.length||(B.stage=="final"&&B.champ&&!B.done&&B.g+1<FINL)))lcqMp++};
for(let sd=1;sd<=30;sd++){setSeed(sd);const r=REGS[sd%4];SE.ss.lcqPool[r]=SE.ss.teams[r].slice(sd%10,sd%10+20).filter(n=>n!=ORG.name).slice(0,20);
 if(SE.ss.lcqPool[r].length<20)continue;lcqN++;
 simB(mkLcq(r),b=>{const F=b.LB[0],gp=Object.values(F.tbl).map(o=>o.gp),top=rowsOf(F.tbl)[0].n;
  if(!(b.done&&b.kind=="lcq"&&b.mp.length==0&&gp.every(x=>x==FINL)&&b.champ==top&&ranks(b.fin,20)&&b.fin[b.champ]==1))lcqBad++})}
ok(`LCQ finals (${lcqN} brackets): never any [MP], always exactly ${FINL} games, champion = Finals points leader, ranks 1..20`,lcqN>=20&&lcqMp==0&&lcqBad==0);
brGameLb=_g;

// ---- 2. GC finals keep strict Match Point (60 before the winning game, 8-game cap) ----
let gcCrown=0,gcBad=0,gcN=0;const all40=REGS.flatMap(r=>SE.ss.teams[r].filter(n=>n!=ORG.name).slice(0,10));
const _g2=brGameLb;brGameLb=function(lb,g){const B=SE.br,pre=B.mp.slice(),pb=Object.fromEntries(Object.entries(lb.tbl).map(([k,o])=>[k,o.pts])),c0=B.champ;_g2(lb,g);
 if(bk(B)=="gc"){if(B.stage!="final"&&B.mp.length)gcBad++;if(B.stage=="final"&&!c0&&B.champ){gcCrown++;const w=g.sq.find(q=>q.place==1).name;if(!pre.includes(w)||(pb[w]||0)<MPT)gcBad++}}};
for(let sd=1;sd<=12;sd++){setSeed(100+sd);gcN++;simB(mkBracket(all40.filter((_,i)=>i%2==0),all40.filter((_,i)=>i%2==1),10,"gc"),b=>{const gp=Object.values(b.LB[0].tbl)[0].gp;if(!(b.done&&gp<=8&&ranks(b.fin,40)))gcBad++})}
brGameLb=_g2;
ok(`GC finals (${gcN} brackets): ${gcCrown} Match Point crowns, all held [MP] with ${MPT}+ before the win, <=8 games, no [MP] before finals`,gcBad==0&&gcCrown>0);
ok("mpOn: GC + legacy bracket yes, LCQ/split no",mpOn({kind:"gc"})&&mpOn({kind:"algs"})&&!mpOn({kind:"lcq"})&&!mpOn({kind:"split"})&&!mpOn({h:5,stage:"final"}));

// ---- 3. seedRows no longer crashes; labels scale with bracket size ----
mkOrg();SE.ss=mkSeason();SE.ss.phase="gc";
SE.br=mkBracket([ORG.name,...all40.slice(1,20)],all40.slice(20),10,"gc");let sr=null;try{sr=seedRows()}catch(e){sr=e}
ok("seedRows() during GC group stage returns 40 rows (was ReferenceError 'returnallN')",Array.isArray(sr)&&sr.length==40);
SE.ss.phase="lcq";const lp=SE.ss.teams.NA.slice(0,20);SE.ss.lcqPool.NA=lp;SE.br=mkLcq("NA");
let bi=bannerInfo();sr=seedRows();
ok("LCQ group banner says Top 5 / #6-10 (not Top 10): \""+bi.t+"\"",/Top 5 > Winners Bracket, #6-10 > Losers R1/.test(bi.t)&&!/Top 10/.test(bi.t)&&sr.length==20);
ok("season label carries season + region + phase",/^S1 NA LCQ \| /.test(bi.t));
SE.br.stage="final";SE.br.LB=[mkLb("F",lp.slice(0,10))];bi=bannerInfo();
ok("LCQ finals banner: 6-game points final, no Match Point",/LCQ FINALS/.test(bi.t)&&/no Match Point/.test(bi.t)&&/G1\/6/.test(bi.t));
SE.ss.phase="gc";SE.br=mkBracket([ORG.name,...all40.slice(1,20)],all40.slice(20),10,"gc");SE.br.stage="final";SE.br.LB=[mkLb("F",[ORG.name,...all40.slice(1,20)])];bi=bannerInfo();
ok("GC finals banner: Match Point @ 60, G1/8",/Match Point @ 60/.test(bi.t)&&/G1\/8/.test(bi.t)&&/WORLD GRAND CHAMPIONSHIP/.test(bi.t));
ok("cut line: split quals none, RFIN #1, LCQ 5, GC 10, finals none",cutAt({stage:"sq",h:10})==0&&cutAt({stage:"sf",h:10})==1&&cutAt({stage:"group",h:5})==5&&cutAt({stage:"r1",h:10})==10&&cutAt({stage:"final",h:10})==0);
ok("legacy bracket without kind derives kind (split/lcq/gc)",bk({stage:"sq",h:10})=="split"&&bk({stage:"group",h:5})=="lcq"&&bk({stage:"group",h:10})=="gc");

// ---- 4. simB always clears the swap flag ----
const svBr=SE.br,_run=brRun;brRun=function(){throw new Error("boom")};let threw=false;try{simB(mkLcq("NA"),()=>{})}catch(e){threw=true}brRun=_run;
ok("simB: exception inside an off-screen bracket still resets SE.sw and restores SE.br",threw&&SE.sw===false&&SE.br===svBr);

// ---- 5. saves: v3 schema, v2 migration, deep validation, no cross-slot leaks ----
resetAll();setSeed(9);mkOrg({name:"Slot Season"});seriesReset();ACT.slot=0;persist("prep",1,newPrep(60));
Object.assign(ORG,freshOrg({name:"Slot Legacy",mode:"c6",region:"EU"}));ORG.own=[];ORG.bank=300;lockRoster([3,9,15]);
const keepSs=SE.ss;SE.ss=null;SE.br=null;ACT.slot=1;persist("prep",1,newPrep(60));SE.ss=keepSs;
let st=JSON.parse(localStorage.getItem(SK));
ok("persist writes current schema v"+SV,st.v==SV&&readSaves().v==SV);
// fake an old v2 store: stuck swap flag + bracket without kind + legacy slot without ss key
st.v=2;st.slots[0].se.sw=true;delete st.slots[0].se.br.kind;delete st.slots[1].se.ss;delete st.slots[1].se.sw;localStorage.setItem(SK,JSON.stringify(st));
const rs=readSaves();ok("v2 store migrates: both slots valid, store reports v"+SV,rs.v==SV&&!!rs.slots[0]&&!!rs.slots[1]);
loadSlot(0);ok("migration clears stuck SE.sw and stamps bracket kind",SE.sw===false&&SE.br.kind=="split"&&ORG.region=="NA");
loadSlot(1);ok("loading legacy slot after a season slot does not leak season/bracket/region",SE.ss==null&&SE.br==null&&ORG.mode=="c6"&&ORG.region=="EU"&&ORG.name=="Slot Legacy");
loadSlot(0);ok("loading the season slot back restores it",!!SE.ss&&SE.ss.teams.NA.includes("Slot Season")&&ORG.mode=="season");
const bad=JSON.parse(localStorage.getItem(SK));bad.v=SV;bad.slots[0].se.ss.teams={NA:[]};bad.slots[2]=JSON.parse(JSON.stringify(bad.slots[1]));bad.slots[2].org.mode="season";bad.slots[2].se.br={stage:"zzz",LB:"x"};
localStorage.setItem(SK,JSON.stringify(bad));let r2=null;try{r2=readSaves()}catch(e){}
ok("corrupt season/bracket blobs are dropped (no crash): slot1 kept, slots 0 and 2 rejected",!!r2&&r2.slots[0]==null&&!!r2.slots[1]&&r2.slots[2]==null&&loadSlot(0)==null);
localStorage.setItem(SK,"{not json");ok("garbage JSON still returns an empty v"+SV+" store",readSaves().slots.every(x=>x==null)&&readSaves().v==SV);
resetAll();

// ---- 6. org names cannot collide with any of the 120 generated orgs ----
ok("safeName: generated/legacy names get ' (You)', case-insensitive; normal names untouched",safeName("iron wolves")=="iron wolves (You)"&&safeName("Zenith Dragons")=="Zenith Dragons (You)"&&safeName("Aurora")=="Aurora (You)"&&safeName("Gold Rush")=="Gold Rush"&&safeName("  ")=="Gold Rush");

// ---- 7. bidStatus labels before & after LCQ ----
const bPre=Array.from({length:30},(_,i)=>bidStatus(i,2,9));
const bPost=Array.from({length:30},(_,i)=>bidStatus(i,3,10));
ok("bidStatus pre-LCQ (au=2, cut=9): 2 auto, 7 points, 20 LCQ pool, 1 Outside LCQ",
 bPre[0]=="Auto-Bid #1 (S1 Champ)"&&bPre[1]=="Auto-Bid #2 (S2 Champ)"&&
 bPre.slice(2,9).every(x=>x=="Points Bid")&&bPre.slice(9,29).every(x=>x=="LCQ pool")&&bPre[29]=="Outside LCQ");
ok("bidStatus post-LCQ (au=3, cut=10): 3 auto, 7 points, 20 Eliminated",
 bPost[0]=="Auto-Bid #1 (S1 Champ)"&&bPost[1]=="Auto-Bid #2 (S2 Champ)"&&bPost[2]=="Auto-Bid #3 (LCQ Champ)"&&
 bPost.slice(3,10).every(x=>x=="Points Bid")&&bPost.slice(10).every(x=>x=="Eliminated"));

console.log(fails?"FAILURES: "+fails:"ALL CHECKS PASSED");process.exitCode=fails?1:0;
