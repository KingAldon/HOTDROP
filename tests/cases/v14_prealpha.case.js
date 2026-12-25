// HOTDROP v1.4 Pre-Alpha Final Polish tests (Chunks 1, 2, 3)
// Covers: Dynamic Rotations & Recon Beacons, Social Feed Banter, Tutorial Steps,
//         Run Replayability Score, and Node-safe HD_TELEM / Bug Payload.
(function(){
 let pass=0,fail=0;
 const ok=(cond,msg)=>{if(cond)pass++;else{fail++;console.error('FAIL:',msg)}};
 const eq=(a,b,msg)=>ok(a===b,msg+' (got '+JSON.stringify(a)+', expected '+JSON.stringify(b)+')');

 // ── Chunk 1: Map Props Beacons, ROT_PRI, Geometry Helpers, Beacon Scan ──
 ok(Array.isArray(ROT_PRI) && ['balanced','choke','flank','beacon'].every(k=>ROT_PRI.some(x=>x.k===k)),'ROT_PRI has all 4 priorities');
 MAPS.forEach((m,i)=>{
  const pr=mapProps(m);
  eq(pr.bldgs.length,72,'map['+i+'] preserves 72 buildings invariant');
  ok(Array.isArray(pr.beacons)&&pr.beacons.length===3,'map['+i+'] has 3 deterministic Recon Beacons');
  const pr2=mapProps(m);
  eq(JSON.stringify(pr.beacons),JSON.stringify(pr2.beacons),'map['+i+'] beacons are deterministic');
  pr.beacons.forEach(b=>{
   ok(b.x>=40&&b.x<=560&&b.y>=40&&b.y<=560,'beacon inside map bounds on '+m.n);
  });
 });

 // Geometry helpers
 const m0=MAPS[0];
 ok(typeof onRoad==='function' && typeof inRiver==='function' && typeof crossesRiver==='function' && typeof sectorCrowd==='function','terrain geometry helpers defined');
 if(m0.br){
  ok(onRoad(m0.br.x,m0.br.y,m0)||!inRiver(m0.br.x,m0.br.y,m0),'bridge coordinate is safe from river wade penalty');
 }
 ok(crossesRiver(m0,20,20,580,580) || crossesRiver(m0,20,580,580,20),'crossesRiver detects diagonal crossing across river');

 // Match initialization & rotPri persistence
 takeOverFranchise({region:'NA',customName:'RotCheck',previewWorld:buildPreviewWorld(4242)});
 const pp=newPrep(75).map((x,i)=>({...x,ch:CH[i].id}));
 const gB=newMatch({poi:0,macro:'early',rule:'calc',comp:'flex',rotPri:'beacon',prep:pp},1);
 eq(gB.cfg.rotPri,'beacon','newMatch preserves cfg.rotPri');
 eq(gB.scanRing,null,'newMatch starts with null scanRing');
 ok(gB.st&&typeof gB.st.beacons==='number'&&typeof gB.st.bridges==='number'&&typeof gB.st.flanks==='number'&&typeof gB.st.roadT==='number','match stats track beacon/bridge/flank/roadT');

 // Run full match with beacon priority and verify clean finish
 let t=0;while(!gB.over&&t++<4000)tick(gB);
 ok(gB.over,'beacon-priority match finishes cleanly');
 ok(gB.sq[0].place>=1&&gB.sq[0].place<=20,'valid placement after full match');

 // Preset save/load & optimizePlan preserve rotPri
 const baseCfg={poi:1,macro:'edge',rule:'calc',comp:'flex',pbDrop:'balanced',pbRing:'far_rot',rotPri:'flank'};
 const sp=savePreset(0,baseCfg,pp);
 ok(sp&&sp.ok,'savePreset succeeds');
 const lp=loadPreset(0,baseCfg,pp);
 ok(lp&&lp.ok&&lp.cfg&&lp.cfg.rotPri==='flank','preset persists rotPri');
 const optP=optimizePlan({poi:0,macro:'early',rule:'calc',comp:'flex',rotPri:'balanced'},pp,0,ourLb()?ourLb().names:undefined);
 ok(optP&&optP.cfg&&ROT_PRI.some(x=>x.k===optP.cfg.rotPri),'optimizePlan produces valid rotPri');

 // ── Chunk 2: Social Feed Banter, Tutorial & Run Score ──
 ok(Array.isArray(TUT_STEPS)&&TUT_STEPS.length===5,'TUT_STEPS has 5 steps');
 ok(ORG.tut&&ORG.tut.step===0&&ORG.tut.done===false,'fresh franchise starts with tutorial active');
 ok(SE.ss&&SE.ss.camp,'fresh franchise enters pre-season camp');

 const cf1=mkSocialFeed('camp',true);
 const cf2=mkSocialFeed('camp',false);
 eq(cf1.length,2,'camp feed has 2 compact posts');
 eq(JSON.stringify(cf1),JSON.stringify(cf2),'camp feed is deterministic without refresh');

 const fans0=ORG.fans;
 const rep1=replySocial('camp',0,'cook');
 ok(rep1.ok,'replySocial cook succeeds');
 ok(ORG.fans===fans0+1200,'cook reply grants +1200 fans');
 const repDup=replySocial('camp',0,'classy');
 ok(!repDup.ok,'replySocial guards against double reply');

 // Off-season feed (4 posts)
 SE.ss.off={m:5,portal:true,acts:[],news:[],neg:{},poach:null};
 const of1=mkSocialFeed('off',true);
 eq(of1.length,4,'off-season feed has 4 posts');
 const mor0=morOf(ROSTER[0].id);
 const repC=replySocial('off',0,'classy');
 ok(repC.ok,'off-season classy reply succeeds');
 ok(morOf(ROSTER[0].id)>=mor0,'classy reply boosts or caps morale');

 // Legacy save tutorial fallback
 resetAll();
 persist('prep',1,newPrep(70));
 const raw=JSON.parse(exportSave());
 delete raw.slots[0].org.tut;
 delete raw.slots[0].org.runMeta;
 importSave(JSON.stringify(raw));
 const lc=loadSlot(0);
 ok(!!lc,'legacy save loads cleanly');
 eq(ORG.tut.done,true,'legacy save without tut defaults to done:true');
 ok(ORG.runMeta&&typeof ORG.runMeta==='object','legacy save initializes runMeta');

 // Run Score calculation & endGame runMeta tracking
 takeOverFranchise({region:'KR',customName:'ScoreCheck',previewWorld:buildPreviewWorld(9001)});
 const gS=newMatch({poi:0,macro:'edge',rule:'hyper',comp:'dive',rotPri:'flank',prep:newPrep(80).map((x,i)=>({...x,ch:CH[i].id}))},1);
 t=0;while(!gS.over&&t++<4000)tick(gS);
 endGame(gS,newPrep(80));
 ok(ORG.runMeta.macros.edge===1&&ORG.runMeta.rotPris.flank===1&&ORG.runMeta.comps.dive===1,'endGame records macro, comp, and rotPri in runMeta');
 const rs=calcRunScore();
 ok(rs.total>=0&&rs.total<=100,'calcRunScore total in 0..100');
 ok(['S+','S','A','B','C'].includes(rs.grade),'calcRunScore returns valid grade');
 eq(rs.pillars.length,4,'calcRunScore returns 4 pillars');

 // ── Chunk 3: Node-safe HD_TELEM & Bug Payload ──
 ok(typeof HD_TELEM==='object'&&typeof HD_TELEM.track==='function','HD_TELEM initialized safely in Node');
 const prevOn=HD_TELEM.isOn();
 HD_TELEM.setOn(false);
 eq(HD_TELEM.isOn(),false,'HD_TELEM opt-out works');
 const qBefore=HD_TELEM._getState().q.length;
 HD_TELEM.track('test_suppressed',{x:1});
 eq(HD_TELEM._getState().q.length,qBefore,'suppressed event is not queued when opted out');
 HD_TELEM.setOn(true);
 HD_TELEM.track('test_active',{x:2});
 ok(HD_TELEM._getState().q.length>=qBefore+1,'event queued when telemetry enabled');
 const bp=HD_TELEM.buildBugPayload('UI / Mobile','Button test','camp');
 eq(bp.kind,'bug','bug payload kind is bug');
 eq(bp.category,'UI / Mobile','bug payload keeps category');
 eq(bp.screen,'camp','bug payload keeps screen');
 ok(bp.state&&bp.state.org==='ScoreCheck'&&Array.isArray(bp.breadcrumbs),'bug payload includes state and breadcrumbs');
 HD_TELEM.sendBug('Balance','Offline test','prep').then(r=>{
  ok(r&&r.savedLocal===true&&r.sent===false,'sendBug falls back gracefully offline/no_endpoint');
  HD_TELEM.setOn(prevOn);
  console.log('v14_prealpha: '+pass+' passed, '+fail+' failed');
  if(fail>0)process.exit(1);
 });
})();
