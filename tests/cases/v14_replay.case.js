// HOTDROP 30-Save Replayability Audit (v1.4 Pre-Alpha)
// Runs 30 distinct seeded saves across regions, starting tiers, macros, comps, and rotPris,
// prints a /100 Replayability Scorecard, and asserts total >= 75/100 with 0 errors.
(function(){
 const SAVES=30;
 const regs=['NA','EU','KR','CN'];
 const macros=['early','edge','loot'];
 const rotPris=['balanced','choke','flank','beacon'];
 const comps=['hard','dive','flex'];
 const tiersSeen={},champsSeen={},winChamps={},winMacros={},winRotPris={},winComps={},topOrgs={};
 const regionChamps={NA:0,EU:0,KR:0,CN:0};
 const finRanks=[],banks=[],rosterSizes=[],signatures=new Set();
 let errs=0,upsets=0,beaconRuns=0,underdogTop10=0,underdogCount=0;

 for(let i=0;i<SAVES;i++){
  try{
   const seed=(10007+i*7919)>>>0;
   const reg=regs[i%regs.length];
   const pw=buildPreviewWorld(seed);
   const list=pw.teams[reg];
   // Cycle through top, mid, and underdog orgs for tier variety
   const targetTier=['S','A','B','C'][i%4];
   const pickOrg=list.find(n=>orgTier(pw.world[n]?.r||73)===targetTier)||list[i%list.length];
   const tk=takeOverFranchise({region:reg,orgName:pickOrg,previewWorld:pw});
   tiersSeen[tk.tier]=(tiersSeen[tk.tier]||0)+1;
   if(tk.tier==='C'||tk.tier==='B')underdogCount++;

   const mac=macros[i%macros.length];
   const rp=rotPris[(i+Math.floor(i/3))%rotPris.length];
   const cmp=comps[(i*2)%comps.length];
   // Pick 3 distinct champions aligned loosely with comp
   const cStart=(i*3)%CH.length;
   const chIds=[CH[cStart].id,CH[(cStart+1)%CH.length].id,CH[(cStart+2)%CH.length].id];
   // Simulate 4 matches in the opening bracket stage for our team with this loadout
   let curP=newPrep(72).map((x,j)=>({...x,ch:chIds[j]}));
   let totPts=0,totK=0,bHits=0;
   const cfg={poi:i%6,macro:mac,rule:i%2===0?'calc':'hyper',comp:cmp,rotPri:rp,pbDrop:'balanced',pbRing:'far_rot'};
   for(let m=0;m<4;m++){
    const g=newMatch({...cfg,prep:curP.map(p=>({...p}))},m+1,ourLb()?ourLb().names:undefined);
    let t=0;while(!g.over&&t++<4000)tick(g);
    totPts+=pts(g.sq[0]);totK+=g.sq[0].kills;
    if(g.st&&g.st.beacons>0)bHits++;
    (g.sq[0].chs||[]).forEach(c=>{if(c&&c.id)champsSeen[c.id]=(champsSeen[c.id]||0)+1});
    const w=g.sq.find(q=>q.place===1);
    if(w){
     (w.chs||[]).forEach(c=>{if(c&&c.id)winChamps[c.id]=(winChamps[c.id]||0)+1});
     topOrgs[w.name]=(topOrgs[w.name]||0)+1;
     if(orgTier(pw.world[w.name]?.r||73)==='C'||orgTier(pw.world[w.name]?.r||73)==='B')upsets++;
    }
    curP=endGame(g,curP);
   }
   if(bHits>0)beaconRuns++;
   const st=standings();
   const rk=st.findIndex(r=>r.n===ORG.name)+1||20;
   finRanks.push(rk);
   banks.push(ORG.bank);
   rosterSizes.push(ROSTER.length);
   if(rk<=6){
    winMacros[mac]=(winMacros[mac]||0)+1;
    winRotPris[rp]=(winRotPris[rp]||0)+1;
    winComps[cmp]=(winComps[cmp]||0)+1;
    if(tk.tier==='C'||tk.tier==='B')underdogTop10++;
    regionChamps[reg]++;
   }
   signatures.add(reg+'|'+tk.tier+'|'+mac+'|'+rp+'|'+cmp+'|'+(st[0]?st[0].n:'x')+'|'+totPts+'|'+totK);
  }catch(e){
   errs++;
   console.error('AUDIT ERR save',i,e&&e.message||e);
  }
 }

 // ── Score Pillars (/100) ──
 // 1. Champion Diversity (/25): how many of 12 champs appeared + won matches
 const uCh=Object.keys(champsSeen).length,uWinCh=Object.keys(winChamps).length;
 const pChamp=Math.min(25,Math.round((uCh/CH.length)*13+(uWinCh/CH.length)*12));

 // 2. Strategy Viability (/20): distinct macros, rotPris, comps placing Top-6
 const uMac=Object.keys(winMacros).length,uRp=Object.keys(winRotPris).length,uCmp=Object.keys(winComps).length;
 const pStrat=Math.min(20,Math.round((uMac/3)*7+(uRp/4)*7+(uCmp/3)*6));

 // 3. Upset Index (/20): non-S/A orgs winning games + unique match winners + underdog top-6 rate
 const uWinOrgs=Object.keys(topOrgs).length;
 const upsetRate=upsets/(SAVES*4);
 const pUpset=Math.min(20,Math.round(Math.min(1,upsetRate/0.35)*10+Math.min(1,uWinOrgs/25)*10));

 // 4. Economy & Roster Health (/20): 0 broken rosters, healthy bank range, zero runtime errors
 const okRosters=rosterSizes.filter(n=>n===3).length/SAVES;
 const okBanks=banks.filter(b=>b>=20&&b<=500).length/SAVES;
 const pEcon=Math.min(20,Math.round(okRosters*10+okBanks*8+(errs===0?2:0)));

 // 5. Variance & Freshness (/15): unique outcome signatures across 30 saves + rank spread
 const uniqRatio=signatures.size/SAVES;
 const minRk=Math.min(...finRanks),maxRk=Math.max(...finRanks),spread=maxRk-minRk;
 const pVar=Math.min(15,Math.round(uniqRatio*10+Math.min(1,spread/12)*5));

 const total=pChamp+pStrat+pUpset+pEcon+pVar;
 const grade=total>=90?'S+':total>=80?'S':total>=70?'A':total>=60?'B':'C';

 console.log('');
 console.log('=== HOTDROP 30-SAVE REPLAYABILITY AUDIT ===');
 console.log('Saves: '+SAVES+' | Matches: '+(SAVES*4)+' | Runtime Errors: '+errs);
 console.log('Regions: '+JSON.stringify(regionChamps)+' | Tiers: '+JSON.stringify(tiersSeen));
 console.log('Beacon-active runs: '+beaconRuns+'/'+SAVES+' | Underdog Top-6: '+underdogTop10+'/'+underdogCount);
 console.log('-------------------------------------------');
 console.log('1. Champion Diversity : '+pChamp+'/25  ('+uCh+'/'+CH.length+' picked, '+uWinCh+'/'+CH.length+' match winners)');
 console.log('2. Strategy Viability : '+pStrat+'/20  (macros '+uMac+'/3, rotPris '+uRp+'/4, comps '+uCmp+'/3)');
 console.log('3. Upset Index        : '+pUpset+'/20  ('+upsets+' upsets, '+uWinOrgs+' unique game winners)');
 console.log('4. Econ/Roster Health : '+pEcon+'/20  (3-man '+Math.round(okRosters*100)+'%, banks OK '+Math.round(okBanks*100)+'%)');
 console.log('5. Variance/Freshness : '+pVar+'/15  ('+signatures.size+'/'+SAVES+' unique, rank spread '+minRk+'..'+maxRk+')');
 console.log('-------------------------------------------');
 console.log('REPLAYABILITY SCORE   : '+total+'/100  (Grade '+grade+')');
 console.log('===========================================');
 console.log('');

 if(errs>0){console.error('FAIL: runtime errors during audit:',errs);process.exit(1)}
 if(total<75){console.error('FAIL: replayability score below threshold 75:',total);process.exit(1)}
 console.log('v14_replay: PASS ('+total+'/100)');
})();
