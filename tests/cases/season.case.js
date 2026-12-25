
const ok=(l,c)=>{console.log((c?"PASS ":"FAIL ")+l);if(!c)fails++};let fails=0;
const uniq=a=>new Set(a).size==a.length;
const apc0=()=>autoPick({macro:"early",rule:"calc"});
function season(seed,ids,verbose){setSeed(seed);Object.assign(ORG,freshOrg({name:"Gold Rush",mode:"season",region:"NA"}));ORG.own=[];ORG.bank=300;lockRoster(ids);const bank0=ORG.bank;
 const rec=[];const _r=ssRecord;ssRecord=function(r,f,ph){rec.push({r,ph,n:Object.keys(f).length,ranks:Object.values(f).sort((a,b)=>a-b).join()==Array.from({length:30},(_,i)=>i+1).join()});_r(r,f,ph)};
 seriesReset();const S=SE.ss,apc=apc0();let pp=newPrep(60).map((x,i)=>({...x,ch:apc[i]})),n=0,phases=[],gcQ=null;
 while(!SE.done&&n<90){n++;const L=ourLb();const g=newMatch({poi:[0,1,2,3][n%4],macro:"early",rule:"calc",comp:deriveComp(apc),prep:pp.map(p=>({...p}))},n,L.names);while(!g.over)tick(g);
  const ph=S.phase+":"+SE.br.stage;pp=endGame(g,pp);if(phases[phases.length-1]!=ph)phases.push(ph);if(S.phase=="gc"&&!gcQ)gcQ={Q:Object.fromEntries(REGS.map(r=>[r,[...S.auto[r],...S.pbid[r]]])),A:SE.br.LB[0].names,B:SE.br.LB[1].names}}
 ssRecord=_r;return{S,rec,n,phases,gcQ,B:SE.br,bank0,bank:ORG.bank,pp}}
const R1=season(5,[3,9,15]);const SS=R1.S;
console.log(`season done after ${R1.n} live games. phases entered: ${R1.phases.join(" > ")}`);
ok("120 unique orgs, 30 per region",REGS.every(r=>SS.teams[r].length==30)&&uniq(REGS.flatMap(r=>SS.teams[r]))&&REGS.flatMap(r=>SS.teams[r]).length==120&&SS.teams.NA.includes(ORG.name));
const sp=R1.rec.filter(x=>x.ph=="s1"||x.ph=="s2");
ok("Split 1 & 2 recorded for all 4 regions, each a full 30-team finish (Top 20 finals + #21-30 out): "+sp.length+" records",sp.length==8&&sp.every(x=>x.n==30&&x.ranks));
ok("2 distinct Auto-Bids per region after splits (S2 champ passes down if S1 champ repeats)",REGS.every(r=>SS.auto[r].length==3&&uniq(SS.auto[r])));
const Q=R1.gcQ.Q;
ok("each region has exactly 10 bids = 3 auto (S1,S2,LCQ) + 7 points, all distinct",REGS.every(r=>Q[r].length==10&&uniq(Q[r])&&SS.pbid[r].length==7&&SS.auto[r].length==3));
ok("points bids are the top 7 non-auto teams by Season Pts",REGS.every(r=>{const au=SS.auto[r].slice(0,2),rest=SS.teams[r].filter(n=>!au.includes(n)).sort((a,b)=>(SS.rsp[b]||0)-(SS.rsp[a]||0));return SS.pbid[r].every(n=>rest.slice(0,7).includes(n))}));
ok("LCQ pool: 20 teams per region, excludes Auto-Bids 1-2 and the 7 points bids",REGS.every(r=>SS.lcqPool[r].length==20&&SS.lcqPool[r].every(n=>!SS.auto[r].slice(0,2).includes(n)&&!SS.pbid[r].includes(n))));
const all40=REGS.flatMap(r=>Q[r]);
ok("40 unique Grand Championship qualifiers across NA/EU/KR/CN; each team from its own region",all40.length==40&&uniq(all40)&&REGS.every(r=>Q[r].every(n=>SS.teams[r].includes(n))));
ok("GC groups: 20 + 20 covering exactly those 40",R1.gcQ.A.length==20&&R1.gcQ.B.length==20&&uniq([...R1.gcQ.A,...R1.gcQ.B])&&all40.every(n=>[...R1.gcQ.A,...R1.gcQ.B].includes(n)));
const B=R1.B,fin=Object.values(B.fin).sort((a,b)=>a-b);
ok("GC completed through Match Point Finals: champion "+B.champ+", overall ranks 1..40",B.done&&fin.length==40&&fin.every((v,i)=>v==i+1)&&B.fin[B.champ]==1);
console.log(`our season: Split1 #${SS.sp.s1||"-"}, Split2 #${SS.sp.s2||"-"}, LCQ winner ${SS.lcqW}, qualified for GC: ${SS.qual}, GC rank ${SS.rank?"#"+SS.rank:"DNQ"}, season prize +$${SS.sprize}k, bank ${R1.bank0}->${ORG.bank}`);
ok("season ended cleanly: SE.done, rank, prize paid, career recorded",SE.done&&SS.fin&&SE.rank==SS.rank&&SE.prize==SS.sprize&&ORG.bank==R1.bank0+SS.sprize&&ORG.career.splits==1);
const was=ORG.season;ORG.season++;seriesReset();const S2=SE.ss;
ok("Off-season -> Season 2 Split 1: phase s1, season "+ORG.season+", points/bids cleared, still 120 orgs",ORG.season==was+1&&S2.phase=="s1"&&S2.rsp[ORG.name]===undefined&&S2.teams.NA.every(n=>!S2.rsp[n])&&S2.auto.NA.length==0&&REGS.filter(r=>r!="NA").every(r=>S2.auto[r].length==1)&&SE.br.stage=="sq"&&SE.br.LB.every(l=>l.names.length==15));
console.log(`S2 split-1 sim already recorded ${REGS.filter(r=>r!="NA").length} other regions' Split 1 (1 auto-bid each); our Qualifier lobbies: ${SE.br.LB.map(l=>l.id+"("+l.names.length+")").join(", ")}`);
let q=0,nq=0;for(let sd=11;sd<=16;sd++){const r=season(sd,[2,8,14]);r.S.qual?q++:nq++;if(!(SE.done&&r.S.fin))fails++}
console.log(`extra budget-roster seasons: qualified for GC ${q}, missed GC ${nq} (missed seasons still finish and pay out)`);
console.log(fails?"FAILURES: "+fails:"ALL CHECKS PASSED");

const _sb=ssBuild;ssBuild=function(){const S=SE.ss;if(S.phase=="lcq"){const rest=S.teams.NA.filter(n=>n!=ORG.name&&!S.auto.NA.includes(n)).map(n=>S.rsp[n]||0).sort((a,b)=>b-a);S.rsp[ORG.name]=rest[11]-0.1}_sb()};
let L=null,LS=null;for(let sd=30;sd<90&&!L;sd++){const r=season(sd,[2,8,14]);if(r.phases.some(p=>p.startsWith("lcq:group"))){L=r;LS=r.S}}
console.log("\nLIVE LCQ PATH: phases "+(L?L.phases.filter(p=>p.startsWith("lcq")).join(" > "):"none found"));
ok("we were in the LCQ pool and played it live (20-team bracket: groups 10+10, h=5)",!!L&&LS.lcqPool.NA.includes(ORG.name));
ok("LCQ champion became Auto-Bid #3 for NA ("+LS.lcqW+"), 10 NA bids total",LS.auto.NA.length==3&&LS.auto.NA[2]==LS.lcqW&&[...LS.auto.NA,...LS.pbid.NA].length==10&&uniq([...LS.auto.NA,...LS.pbid.NA]));
console.log("LCQ result: champion "+LS.lcqW+(LS.lcqW==ORG.name?" (US)":"")+"; we qualified for GC: "+LS.qual+", GC rank "+(LS.rank?"#"+LS.rank:"DNQ")+", prize +$"+LS.sprize+"k; live games "+L.n);
console.log(fails?"FAILURES: "+fails:"ALL CHECKS PASSED");
