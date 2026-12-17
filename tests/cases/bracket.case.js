
const eq=(a,b)=>a.length==b.length&&[...a].sort().join()==[...b].sort().join();
const ev=[];let bad={flow:0,reset:0,mpStage:0,crown:0,sameGame:0},cross=0,notCrownedCross=0,crowns=0,caps=0,series=0,finalsGames=0,advSeen=0;
const _g=brGameLb;brGameLb=function(lb,g){const B=SE.br,st=B.stage,pre=B.mp.slice(),pb=Object.fromEntries(Object.entries(lb.tbl).map(([k,o])=>[k,o.pts])),c0=B.champ;_g(lb,g);
 if(st!="final"&&B.mp.length)bad.mpStage++;
 if(st=="final"){finalsGames++;const w=g.sq.find(q=>q.place==1);const wn=w.name;
  if(!c0&&B.champ){crowns++;if(!pre.includes(wn)||(pb[wn]||0)<60||B.champ!=wn)bad.crown++;if((pb[wn]||0)<60)bad.sameGame++}
  const post=lb.tbl[wn].pts;if((pb[wn]||0)<60&&post>=60){cross++;if(B.champ!=wn)notCrownedCross++}}};
const _r=brResolve;brResolve=function(){const B=SE.br;const was=B.stage;_r();
 if(was=="group"){const s=B.snap.group,top=k=>rowsOf(s[k].tbl).slice(0,10).map(r=>r.n),bot=k=>rowsOf(s[k].tbl).slice(10).map(r=>r.n);
  const W=B.LB.find(l=>l.id=="W1").names,L=B.LB.find(l=>l.id=="L1").names;
  if(!(eq(W,[...top("A"),...top("B")])&&eq(L,[...bot("A"),...bot("B")])&&W.length==20&&L.length==20))bad.flow++;
  if(B.LB.some(l=>Object.keys(l.tbl).length))bad.reset++}
 if(was=="r1"){const s=B.snap.r1,rw=rowsOf(s.W1.tbl).map(r=>r.n),rl=rowsOf(s.L1.tbl).map(r=>r.n),L2=B.LB[0].names;
  if(!(eq(L2,[...rw.slice(10),...rl.slice(0,10)])&&L2.length==20))bad.flow++;
  if(Object.keys(B.LB[0].tbl).length)bad.reset++;
  const el=rl.slice(10);if(!el.every(n=>B.fin[n]>=31))bad.flow++}
 if(was=="l2"){const rk=rowsOf(B.snap.l2.L2.tbl).map(r=>r.n),F=B.LB[0].names,t=B.LB[0].tbl;
  if(!(eq(F,[...B.wTop,...rk.slice(0,10)])&&F.length==20&&new Set(F).size==20))bad.flow++;
  const exp=n=>B.wTop.includes(n)?ADV[B.wTop.indexOf(n)]:0;
  if(!F.every(n=>t[n].pts==exp(n)&&t[n].kills==0&&t[n].wins==0&&t[n].gp==0))bad.reset++;else advSeen++;
  if(!rk.slice(10).every(n=>B.fin[n]>=21&&B.fin[n]<=30))bad.flow++}
 if(was=="final"&&B.done&&!eq(Object.values(B.fin).map(String),Array.from({length:40},(_,i)=>String(i+1))))bad.flow++};
Object.assign(ORG,freshOrg({name:"Gold Rush",mode:"algs"}));ORG.own=[];ORG.bank=300;lockRoster([3,9,15]);
const apc=autoPick({macro:"early",rule:"calc"});
for(let sd=1;sd<=24;sd++){setSeed(sd*7+3);seriesReset();let pp=newPrep(60).map((x,i)=>({...x,ch:apc[i]})),n=0;
 while(!SE.done&&n<40){n++;const L=ourLb();const g=newMatch({poi:[0,1,2,3][n%4],macro:"early",rule:"calc",comp:deriveComp(apc),prep:pp.map(p=>({...p}))},n,L.names);while(!g.over)tick(g);pp=endGame(g,pp)}
 series++;const B=SE.br;if(B.fin&&Object.values(B.fin).length==40){if(B.champ&&!B.LB.length){}}
 const fg=B.LB[0]&&B.LB[0].id=="F"?B.LB[0].tbl[Object.keys(B.LB[0].tbl)[0]].gp:0;if(fg>=8)caps++}
const ok=(l,c)=>console.log((c?"PASS ":"FAIL ")+l);
console.log(`series simulated: ${series}; finals games observed: ${finalsGames}; finals crowns by MP: ${crowns}; 8-game cap fallbacks: ${caps}`);
ok("1. flow: Group Top10(A)+Top10(B)->WB(20), bottom 20->LR1(20); L2 = WB #11-20 + LR1 Top 10 (20); GF = WB Top10 + L2 Top10 (20, unique); LR1/L2 bottoms out; overall ranks 1..40 ("+bad.flow+" violations)",bad.flow==0);
ok("2. every stage starts at 0 pts/games; GF starts with only WB advance pts 10,8,7,6,5,4,3,2,1,1 / 0 for L2 qualifiers ("+advSeen+" finals fields checked, "+bad.reset+" violations)",bad.reset==0&&advSeen==series);
ok("3a. [MP] list empty outside Grand Finals ("+bad.mpStage+" violations)",bad.mpStage==0);
ok("3b. every crown: winner already held [MP] and 60+ pts BEFORE the game ("+bad.crown+" bad, "+bad.sameGame+" same-game)",bad.crown==0&&bad.sameGame==0);
console.log(`   threshold-crossing wins observed: ${cross}, crowned on that game: ${cross-notCrownedCross==0?0:cross-notCrownedCross} (rule says 0)`);
ok("3c. threshold-crossing winners were NOT crowned that game",cross==notCrownedCross);
