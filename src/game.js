const {useState,useRef,useEffect,useReducer}=React;const html=htm.bind(React.createElement);
const R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const fmt=t=>Math.floor(t/60)+":"+String(t%60).padStart(2,"0");
const MAPS=[
 {id:0,n:"Verdant Basin",sub:"Temperate Valley",bg:"#16281d",w:"#1d4a6b",w2:"#25638a",h:"#213926",h2:"#2c4a31",rd:"#3d493c",tr:"#1b4b2a",tr2:"#2f6f42",bl:"#526071",rf:"#8b9bb0",brC:"#a16207",
  br:{n:"the valley bridge",x:270,y:334},riv:[0,390,300,330,600,260],
  roads:[[70,520,270,334,300,290],[300,290,440,190,520,500],[130,200,300,90,440,190]],
  terr:[["w",130,330,58,28],["w",355,485,44,50],["h",420,90,58],["h",90,80,46],["h",545,390,42],["h",185,370,38]],
  pois:[
   {n:"Titan Core",lm:["Reactor Spire","Turbine Catwalks","Foundry Yard"],x:300,y:290,loot:.95,heat:.26,tag:"High loot, contested off-drop"},
   {n:"Safe Edge",lm:["Outpost Relay","Timber Cabins","Quarry Basin"],x:70,y:520,loot:.35,heat:.03,tag:"Low loot, uncontested"},
   {n:"Mid-Map Choke",lm:["Signal Relay","Bridge Bunker","Sunken Depot"],x:440,y:190,loot:.6,heat:.14,tag:"Funnel fights, medium loot"},
   {n:"Rotate-Heavy Cliffside",lm:["Beacon Ridge","Windmill Overlook","Coastal Dock"],x:520,y:500,loot:.55,heat:.07,tag:"Quiet, long rotations"},
   {n:"Docks",lm:["Cargo Cranes","Harbor Office","Tide Warehouse"],x:130,y:200,loot:.7,heat:.12},
   {n:"Foundry",lm:["Smelter Hall","Slag Ramp","Coal Tower"],x:300,y:90,loot:.65,heat:.12},
   {n:"Reservoir",lm:["Spillway Gate","Pump House","Dam Walk"],x:200,y:430,loot:.5,heat:.09},
   {n:"Hollow",lm:["Echo Cave","Mushroom Grove","Old Mineshaft"],x:490,y:340,loot:.55,heat:.07}]},
 {id:1,n:"Caldera Ridge",sub:"Volcanic Highlands",bg:"#231816",w:"#b91c1c",w2:"#f97316",h:"#352420",h2:"#47302a",rd:"#4b3f3c",tr:"#44403c",tr2:"#78716c",bl:"#52525b",rf:"#a1a1aa",brC:"#71717a",
  br:{n:"the slag bridge",x:315,y:345},riv:[0,190,310,350,600,430],
  roads:[[85,495,305,285,450,210],[305,285,315,345,510,490],[140,150,320,95,450,210]],
  terr:[["w",460,400,52,26],["w",165,280,44,32],["h",110,95,52],["h",495,105,56],["h",235,515,48],["h",535,285,36]],
  pois:[
   {n:"Obsidian Foundry",lm:["Smelter Core","Slag Walkways","Furnace Bay"],x:305,y:285,loot:.95,heat:.26,tag:"High loot, contested off-drop"},
   {n:"Ashland Outpost",lm:["Cinder Sheds","Ridge Bunkers","Dry Basin"],x:85,y:495,loot:.38,heat:.03,tag:"Low loot, uncontested"},
   {n:"Magma Siphon",lm:["Thermal Gate","Pipe Overpass","Steam Vault"],x:450,y:210,loot:.62,heat:.14,tag:"Funnel fights, medium loot"},
   {n:"Solar Array",lm:["Mirror Deck","Control Spire","Canyon Dock"],x:510,y:490,loot:.58,heat:.07,tag:"Quiet, long rotations"},
   {n:"Crater Yard",lm:["Blast Pit","Drill Rig","Ore Silos"],x:140,y:150,loot:.68,heat:.12},
   {n:"Basalt Depot",lm:["Ash Hangar","Rail Yard","Quarry Gate"],x:320,y:95,loot:.64,heat:.11},
   {n:"Vent Station",lm:["Geo Turbine","Lava Lock","Valve House"],x:220,y:435,loot:.52,heat:.09},
   {n:"Sulfur Pit",lm:["Fume Ridge","Mine Tunnels","Scrubber Lab"],x:515,y:340,loot:.54,heat:.08}]},
 {id:2,n:"Glacier Port",sub:"Frozen Archipelago",bg:"#132332",w:"#0c4a6e",w2:"#38bdf8",h:"#1e3a52",h2:"#2d5170",rd:"#475569",tr:"#164e63",tr2:"#cbd5e1",bl:"#475569",rf:"#cbd5e1",brC:"#64748b",
  br:{n:"the icebreaker span",x:330,y:270},riv:[120,0,340,290,460,600],
  roads:[[95,125,295,305,455,370],[130,495,295,305,330,270],[295,305,485,140,320,85]],
  terr:[["w",495,485,62,38],["w",95,320,46,54],["h",215,115,48],["h",525,250,48],["h",275,495,44],["h",95,205,34]],
  pois:[
   {n:"Frostbite Terminal",lm:["Cryo Hangar","Cargo Concourse","Tower Deck"],x:295,y:305,loot:.94,heat:.26,tag:"High loot, contested off-drop"},
   {n:"Tundra Relay",lm:["Weather Dome","Pine Cabins","Frozen Pond"],x:95,y:125,loot:.36,heat:.03,tag:"Low loot, uncontested"},
   {n:"Subzero Docks",lm:["Ice Cranes","Pier Warehouse","Drydock Gate"],x:455,y:370,loot:.62,heat:.14,tag:"Funnel fights, medium loot"},
   {n:"Avalanche Pass",lm:["Ski Lift","Alpine Bunker","Ridge Watch"],x:130,y:495,loot:.56,heat:.07,tag:"Quiet, long rotations"},
   {n:"Glacier Vault",lm:["Ice Bunker","Core Tunnel","Radar Dish"],x:485,y:140,loot:.68,heat:.12},
   {n:"Beacon Bay",lm:["Lighthouse","Boat House","Sea Wall"],x:320,y:85,loot:.62,heat:.11},
   {n:"Frost Mill",lm:["Timber Dock","Saw Shed","Snow Yard"],x:205,y:385,loot:.52,heat:.09},
   {n:"Ice Cavern",lm:["Crystal Arch","Supply Cache","Glacier Rim"],x:410,y:505,loot:.55,heat:.08}]}
];
const BR=MAPS[0].br,LO=[[-24,-16],[26,-10],[2,24]];
function mapProps(m){if(m._p)return m._p;let sd=(m.id+1)*7919+1337;const rn=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
 const trees=[],bldgs=[],pads=[],feats=[];
 m.pois.forEach((p,pi)=>p.lm.forEach((_,k)=>{const lx=p.x+LO[k][0],ly=p.y+LO[k][1],rot=(pi+k)%2;
  pads.push({x:lx-16,y:ly-13,w:32,h:26});
  bldgs.push(
   {x:lx-9,y:ly-7,w:16,h:10,a:0,v:1},
   {x:lx+(rot?7:-13),y:ly-4,w:8,h:11,a:1,v:0},
   {x:lx-6,y:ly+5,w:12,h:6,a:1,v:0})}));
 // Biome-specific terrain features (lava fissures, glacier crevasses, rocky outcrops)
 for(let i=0;i<14;i++){const x1=40+rn()*520,y1=40+rn()*520,ang=rn()*6.283,len=28+rn()*42;
  const x2=cl(x1+Math.cos(ang)*len,15,585),y2=cl(y1+Math.sin(ang)*len,15,585);
  const mx=(x1+x2)/2+(rn()-.5)*18,my=(y1+y2)/2+(rn()-.5)*18;
  if(m.pois.some(p=>Math.hypot(p.x-mx,p.y-my)<34))continue;
  feats.push({x1:Math.round(x1),y1:Math.round(y1),mx:Math.round(mx),my:Math.round(my),x2:Math.round(x2),y2:Math.round(y2),w:1.5+rn()*2.2})}
 for(let i=0;i<115;i++){const x=18+rn()*564,y=18+rn()*564;
  if(m.pois.some(p=>Math.hypot(p.x-x,p.y-y)<42))continue;
  if(m.terr.some(t=>t[0]=="w"&&Math.hypot((x-t[1])/t[3],(y-t[2])/t[4])<1.18))continue;
  trees.push({x:Math.round(x),y:Math.round(y),r:3.5+Math.round(rn()*4),k:rn()<.45?1:0})}
 const beacons=[0,2,4].map((pi,idx)=>{const p=m.pois[pi]||m.pois[0],ox=idx==0?34:idx==1?-36:28,oy=idx==0?28:idx==1?-26:-30;
  return{id:idx,x:cl(Math.round(p.x+ox),40,560),y:cl(Math.round(p.y+oy),40,560),n:p.n+" Beacon"}});
 return(m._p={trees,bldgs,pads,feats,beacons})}
const MAP_ORDERS=[[0,1,2],[1,2,0],[2,0,1]];
function curMapId(no){const S=SE.ss,B=SE.br;if(B){const mo=S&&S.mapOrder&&S.mapOrder[S.phase];const sOff=B.stage=="sf"||B.stage=="r1"?1:B.stage=="l2"||B.stage=="final"?2:0;if(Array.isArray(mo)&&mo.length==3)return mo[(sOff+B.g)%3];const pOff=S?({s1:0,s2:1,lcq:2,gc:0}[S.phase]||0):0;return(pOff+sOff+B.g)%MAPS.length}return((no||1)-1)%MAPS.length}
const curMap=no=>MAPS[curMapId(no)]||MAPS[0];
const mapOf=g=>MAPS[g&&typeof g.mapId=="number"?g.mapId:0]||MAPS[0];
let ROSTER=[{n:"Vex",role:"IGL",sub:"Shotcaller",aim:72,iq:92,com:90,clu:70,agg:45,c:"#facc15"},{n:"Kaze",role:"Fragger",sub:"Entry",aim:94,iq:58,com:60,clu:76,agg:90,c:"#22d3ee"},{n:"Mira",role:"Support",sub:"Anchor",aim:66,iq:74,com:82,clu:88,agg:38,c:"#a3e635"}];
const DR={aim:["Aim Reps","aim",8],iq:["Ring Study","iq",10],com:["Comms Sync","com",10],clu:["Clutch Reps","clu",10],rec:["Recovery",null,0]};
const MACROS={early:{n:"Early Zone Rotate",d:"Take center ring fast",rot:.1,lt:35,pos:"c"},edge:{n:"Edge Play & Third-Party",d:"Gas edge, hunt late fights",rot:.7,lt:55,pos:"e"},loot:{n:"Split & Loot Heavy",d:"Max gear before rotating",rot:.9,lt:85,pos:"r"}};
const RULES=[{k:"passive",n:"Passive",d:"Avoid fights"},{k:"calc",n:"Calculated",d:"Advantage only"},{k:"hyper",n:"Hyper-Aggressive",d:"Full send everything"}];
const COMPS={hard:{n:"Hard-Zone Defensive",d:"Tanky holds, slower",dps:1,def:.91,spd:.92,heal:1.2},dive:{n:"Aggressive Dive/Tempo",d:"Fast, high DPS, fragile",dps:1.1,def:1.08,spd:1.12,heal:.9},flex:{n:"Balanced Flex",d:"No weaknesses",dps:1.03,def:1,spd:1,heal:1.05}};
const TIERS=[["Tier 1","#e5e7eb",50],["Tier 2","#3b82f6",75],["Tier 3","#a855f7",100],["Tier 4","#ef4444",125]];
const tierOf=g=>g>=85?3:g>=60?2:g>=30?1:0;
const PP=[12,9,7,5,4,3,3,2,2,2,1,1,1,1,1,0,0,0,0,0];
const W=[60,50,40,30,20],S=[40,35,30,25,30],RR=[230,140,85,40,6],SD=[.6,1,2,3.5,6,10];
const STY={Rusher:{a:.75,rot:.25,lt:40},Camper:{a:.2,rot:.65,lt:70},Edge:{a:.35,rot:.7,lt:55},Balanced:{a:.45,rot:.4,lt:60},Looter:{a:.3,rot:.5,lt:85}};
const NAMES=["Reign","Nova","Hydra","Vortex","Apex Wolves","Zenith","Phantom","Ember","Cobalt","Specter","Titanfall","Nightfall","Rift","Obsidian","Crimson","Static","Mirage","Havoc","Pulse"];
const synergy=c=>{let s=0;const{comp,macro,rule}=c;if((comp=="hard"&&macro=="edge")||(comp=="dive"&&macro=="early")||(comp=="flex"&&macro=="loot"))s+=.05;if((comp=="hard"&&rule=="passive")||(comp=="dive"&&rule=="hyper"))s+=.02;if((comp=="hard"&&rule=="hyper")||(comp=="dive"&&rule=="passive"))s-=.05;if(SE.ss&&SE.ss.patch&&SE.ss.patch.meta==comp)s+=(SE.ss.patch.metaB||.04);return s};
const pts=s=>(s.place?PP[s.place-1]:0)+s.kills;
const EMO_TAG={HYPE:"#34d399",CLUTCH:"#38bdf8",FRICTION:"#fbbf24",TILT:"#f87171",PLAYBOOK:"#a78bfa"};
const emoInfo=v=>v>=2?{t:"Hyped",c:"#34d399"}:v==1?{t:"Locked",c:"#38bdf8"}:v<=-2?{t:"Tilted",c:"#f87171"}:v==-1?{t:"Tense",c:"#fbbf24"}:{t:"Calm",c:"#94a3b8"};
const say=(g,w,t,tag)=>{g.log.unshift({t:g.t,w,txt:t,tag:tag||""});if(g.log.length>45)g.log.length=45};
function emoShift(g,idx,d,tag,w,txt){if(!g||!g.emo)return;
 const hasIce=k=>{const p=ROSTER[k];return !!(p&&p.id&&ORG.traits&&ORG.traits[p.id]=="ice")};
 if(idx<0){for(let k=0;k<3;k++){if(d<0&&hasIce(k))continue;g.emo[k]=cl((g.emo[k]||0)+d,-3,3)}}
 else{if(!(d<0&&hasIce(idx)))g.emo[idx]=cl((g.emo[idx]||0)+d,-3,3)}
 if(txt){say(g,w,txt,tag);if(g.emoEvt&&g.emoEvt.length<12)g.emoEvt.push({t:g.t,w,tag:tag||"",txt})}}
const kf=(g,t,o)=>{g.feed.unshift({t:g.t,txt:t,o});if(g.feed.length>30)g.feed.length=30};
const dir8=(dx,dy)=>["east","south-east","south","south-west","west","north-west","north","north-east"][Math.round(((Math.atan2(dy,dx)*180/Math.PI+360)%360)/45)%8];
const lmAt=(s,g)=>{const m=mapOf(g);let b=null,d=1e9;for(const p of m.pois)p.lm.forEach((n,k)=>{const dd=Math.hypot(p.x+LO[k][0]-s.x,p.y+LO[k][1]-s.y);if(dd<d){d=dd;b=n}});return d<45?b:near(s,g)};
const near=(s,g)=>{const m=mapOf(g);return[...m.pois,m.br].reduce((a,p)=>D(p,s)<D(a,s)?p:a).n};
const pw=s=>s.pl.reduce((a,p)=>p.st=="up"?a+(p.hp+p.sh)*p.aim/70:a,0)*s.dpsM;
const dm=(g,f)=>f.ours&&f.defM<1&&g.ring.ph>=3?1-(1-f.defM)*.6:f.defM;
const lg=(s,v)=>{s.gear=Math.max(s.gear,Math.min(s.lcap,s.gear+v*(s.lr||1)))};

function nextRing(r){const nr=RR[r.ph],a=R()*6.283,d=R()*(r.r-nr)*.8;r.nx=r.cx+Math.cos(a)*d;r.ny=r.cy+Math.sin(a)*d;r.nr=nr;r.id++}
function mk(id,name,poi,o){const s={id,name,poi,x:poi.x+(R()-.5)*50,y:poi.y+(R()-.5)*50,tx:0,ty:0,tid:-1,gear:0,tier:0,state:"Landing",foes:[],cd:{},alive:true,place:0,kills:0,landT:5+(R()*4|0),rs:0,rv:0,open:0,pf:false,hb:false,hue:R()*360|0,warn:0,fPhase:"",...o};
 s.li=R()*3|0;s.lm=poi.lm[s.li];s.x=poi.x+LO[s.li][0]+(R()-.5)*14;s.y=poi.y+LO[s.li][1]+(R()-.5)*14;
 const k0=o.ours?1.5:1;
 s.pl=o.pl.map((q,i)=>({n:q.n,role:q.role,aim:q.aim,c:q.c,hp:100,sh:50,st:"up",dmg:0,kills:0,knocks:0,rev:0,bleed:0,by:null,ox:OFF[i][0]*k0,oy:OFF[i][1]*k0}));s.lcap=poi.loot<.4?62:100;s.lt=Math.min(s.lt,s.lcap);return s}
function stageMod(){const B=SE.br;if(!B)return 0;const k=bk(B);if(k=="gc")return B.stage=="final"?4:2.5;if(B.stage=="sf")return 1.5;if(k=="lcq")return 1;return 0}
const PB_DROP=[{k:"balanced",n:"Read & React",d:"Standard off-drop spacing"},{k:"contest",n:"Contest Drop",d:"If contested, +8% opening burst for 45s"},{k:"bail",n:"Bail if Contested",d:"If contested, fast rotate (+10% spd) to secondary"}];
const PB_RING=[{k:"far_rot",n:"Far-Pull Early Rotate",d:"If Ring 2 pulls >160m, rotate early (-15% storm)"},{k:"rat_down",n:"Rat if Down a Player",d:"If 1+ dead, play placement (+12% def, avoid fights)"},{k:"hunt_kp",n:"Hunt KP Mid-Game",d:"If <2 kills by Ring 3, push third-parties (+6% DPS)"}];
const ROT_PRI=[{k:"balanced",n:"Standard Path",d:"Direct bridge & road routing"},{k:"choke",n:"Bridge & Choke",d:"Route via bridge/chokes (+6% choke burst)"},{k:"flank",n:"Wide Safe Flank",d:"Curve around 2+ squad pinches (-8% dmg while moving)"},{k:"beacon",n:"Recon Beacon",d:"Scan nearest beacon (Ring+2 intel, +10% storm def)"}];
function curPoiDraft(mapId,field){const B=SE.br,store=B?(B.poiDraft||(B.poiDraft={})):(SE.poiDraft||(SE.poiDraft={}));
 const key=String(mapId||0);if(store[key])return store[key];
 const names=(Array.isArray(field)&&field.length?field:(B&&ourLb()?ourLb().names:NAMES)).filter(n=>n&&n!=ORG.name);
 const pickNo=1+(R()*Math.min(14,Math.max(4,names.length))|0);
 const topRivals=[...names].sort((a,b)=>orgRat(b)-orgRat(a));
 const claims={0:null,1:null,2:null,3:null};
 const preClaims=Math.min(3,Math.max(1,Math.floor((pickNo-1)/3)));
 const ad=ORG.aiAdapt,sc=simCfg(),pm=ad&&ad.poi&&ad.poi[key]?ad.poi[key]:null;
 let targetPoi=-1;
 if(pm){const top=Object.entries(pm).sort((a,b)=>b[1]-a[1])[0];const thr=sc.adM<1?3:2;if(top&&top[1]>=thr)targetPoi=+top[0]}
 const slots=targetPoi>=0?[targetPoi,...[0,2,3,1].filter(x=>x!=targetPoi)]:[0,2,3,1];
 for(let i=0;i<preClaims&&i<topRivals.length;i++)claims[slots[i]]=topRivals[i];
 return(store[key]={pickNo,claims,targetPoi})}
function applyHuddle(key,g){if(!key||!g)return null;const me=g.sq[0],st=g.st||{};
 if(key=="detilt"){const low=[...ROSTER].filter(p=>p.id).sort((a,b)=>morOf(a.id)-morOf(b.id));const boost=ORG.staff&&ORG.staff.psych?12:8;if(low[0])addMor(low[0].id,boost);low.slice(1).forEach(p=>{if(morOf(p.id)<70)addMor(p.id,4)});const m="De-Tilt Huddle: "+(low[0]?low[0].n+" +"+boost+" Morale":"Team calmed")+".";SE.huddle={k:"detilt",msg:m};return m}
 if(key=="scout_ldr"){const ldr=g.sq.filter(q=>!q.ours).sort((a,b)=>pts(b)-pts(a))[0];const m="Scouted leader "+(ldr?ldr.name+" ("+ldr.style+" @ "+ldr.poi.n+")":"lobby")+": +4% DPS next match.";SE.huddle={k:"scout_ldr",dps:.04,msg:m};return m}
 const weak=st.storm>=45?"storm":(st.deathT&&st.deathT<90)?"early":"kills";
 const h=weak=="storm"?{k:"pivot",storm:.2,msg:"Counter-Pivot (Storm): -20% storm dmg next match."}
  :weak=="early"?{k:"pivot",open:.08,msg:"Counter-Pivot (Off-Drop): +8% opening burst next match."}
  :{k:"pivot",dps:.06,msg:"Counter-Pivot (Kill Pace): +6% fight DPS next match."};
 SE.huddle=h;return h.msg}
function newMatch(cfg,no,field){
 const ring={ph:0,t:0,sh:false,cx:300,cy:300,r:430,ox:0,oy:0,or:0,nx:300,ny:300,nr:230,id:0};nextRing(ring);
 const mm=matchMeta(no),mp=MAPS[typeof cfg.mapId=="number"?cfg.mapId:curMapId(no)]||MAPS[0];
 const g={no,t:0,ring,cfg:{...cfg,rotPri:cfg.rotPri||"balanced"},scrim:!!cfg.scrim,sq:[],feed:[],log:[],over:false,mapId:mp.id,mapName:mp.n,ph:mm.ph,stName:mm.st,mNo:mm.mNo,mTot:mm.mTot,mLbl:cfg.scrim?"PRACTICE SCRIM":mm.mLbl,mShort:cfg.scrim?"SCRIM":mm.mShort,emo:[0,0,0],emoEvt:[],pbFired:{},scanRing:null,st:{storm:0,fights:0,init:0,wins:0,third:0,dis:0,deathT:0,earlyF:0,beacons:0,flanks:0,bridges:0,roadT:0,ab:{}}};
 const mc=MACROS[cfg.macro],cp=COMPS[cfg.comp],syn=synergy(cfg),poi=mp.pois[cfg.poi]||mp.pois[0];
 const cb={...(SE.ss&&SE.ss.buff?SE.ss.buff:{})};
 const fam=mapFamOf(mp.id);if(fam>=100)cb.storm=Math.min(.45,(cb.storm||0)+.1);
 const hud=!cfg.scrim&&SE.huddle&&(!field||field.includes(ORG.name))?SE.huddle:null;if(hud&&!SE.sw)SE.huddle=null;
 if(hud&&hud.storm)cb.storm=Math.min(.45,(cb.storm||0)+hud.storm);
 if(hud&&hud.open)cb.open=(cb.open||0)+hud.open;
 const traits=ROSTER.map(p=>p.id&&ORG.traits?ORG.traits[p.id]:null);
 if(traits.includes("anchor"))cb.storm=Math.min(.45,(cb.storm||0)+.15);
 if(traits.includes("entry"))cb.open=(cb.open||0)+.08;
 const auraB=traits.includes("aura")?4:0,anaB=ORG.staff&&ORG.staff.analyst?2:0;
 const ER=ROSTER.map((p,i)=>{const pr=(cfg.prep||[])[i]||{d:"none",f:60},fm=(.9+(pr.f+(pr.d=="rec"?10:0))*.002)*sgm(p,pr),dr=DR[pr.d],q={...p},mo=p.id?morOf(p.id):75,mb=mo>=80?3:mo<50?-4:0;for(const k of["aim","iq","com","clu"])q[k]=Math.min(110,cl(q[k]*fm,1,100)+(drb(dr,k))+(cb[k]||0)+(k=="com"||k=="clu"?mb:0)+(k=="com"?auraB:0)+(k=="iq"?anaB:0));return q});
 const iq=ER[0].iq*.6+ER[1].iq*.2+ER[2].iq*.2,agg=ER[1].agg*.5+ER[0].agg*.25+ER[2].agg*.25;
 const me=mk(0,ORG.name,poi,{ours:true,pl:ER,cb,traits,a:.5,agg,rot:mc.rot-(iq-60)/300,lt:mc.lt,pos:mc.pos,dpsM:cp.dps*(1+syn+(hud&&hud.dps?hud.dps:0)+(fam>=100?.04:0)),defM:cp.def,spd:5.5*cp.spd*(fam>=50?1.02:1),heal:cp.heal,com:ER.reduce((a,p)=>a+p.com,0)/3,clu:ER.reduce((a,p)=>a+p.clu,0)/3,style:"Coach"});
 me.chs=(cfg.prep||[]).map(p=>CH.find(c=>c.id==p.ch)).filter(Boolean);me.buffs=[];me.cd2={};me.uu={};if(fam>=50)me.lr=(me.lr||1)*1.02;
 for(const c of me.chs){const p=c.p;const h=x=>1+((x||1)-1)*PK;me.dpsM*=h(p.dmg);me.defM*=h(p.def);me.spd*=h(p.spd);me.heal*=h(p.heal);me.lr=(me.lr||1)*h(p.loot);me.com+=p.com||0;me.rot-=(p.iq||0)/300}
 if(!field||field.includes(ORG.name))g.sq.push(me);
 const draft=!SE.sw&&(!field||field.includes(ORG.name))?curPoiDraft(mp.id,field):null;
 const claimMap={};if(draft&&draft.claims)Object.entries(draft.claims).forEach(([pi,tn])=>{if(tn)claimMap[tn]=mp.pois[+pi]});
 const tot=mp.pois.reduce((a,p)=>a+p.heat,0),pick=()=>{let r=R()*tot;for(const p of mp.pois){if((r-=p.heat)<=0)return p}return mp.pois[0]};
 const ks=Object.keys(STY),sm=stageMod(),sc=simCfg(),ad=ORG.aiAdapt;
 const liveAdapt=!SE.sw&&(!field||field.includes(ORG.name));
 const heatB=liveAdapt?sc.rMod+Math.round(((ad&&ad.heat)||0)*sc.adM*10)/10:0;
 const ctrSty=liveAdapt&&ad?aiCounterStyles(ad,sc.adM):null;
 (field?field.filter(n=>n!=ORG.name):NAMES).forEach((nm,i)=>{const style=(ctrSty&&(((i*17+no*31)%100)/100)<.35*sc.adM)?ctrSty[(i+no)%ctrSty.length]:ks[R()*5|0],st=STY[style],rt=cl(orgRat(nm)+sm+heatB,52,99),rk=(rt-72)/100,iq2=cl(rt-8+R()*16,40,94);
  g.sq.push(mk(i+1,nm,claimMap[nm]||pick(),{style,edge:style=="Edge",a:st.a,agg:cl(40+st.a*55+(R()-.5)*16,30,95),rot:st.rot-(iq2-60)/300,lt:st.lt,pos:style=="Edge"?"e":style=="Rusher"?"c":"r",
   dpsM:cl(.99+rk*.36+(R()-.5)*.14,.88,1.22),defM:cl(1-rk*.12,.91,1.04),spd:5.2+R()*.8,heal:cl(1+Math.max(0,rk)*.25,.95,1.14),com:cl(rt-6+R()*14,45,95),clu:cl(rt-8+R()*16,40,95),
   pl:[0,1,2].map(k=>({n:nm.slice(0,3)+(k+1),role:"AI",aim:cl(rt-6+R()*14,48,96),c:""}))}))});
 g.fx=[];g.vfx=[];g.hl=[];g.toast=null;g.trace=[[Math.round(me.x),Math.round(me.y)]];g.pins=[];
 me.cont=g.sq.filter(q=>q!==me&&q.poi==me.poi&&q.lm==me.lm).length;me.zone=g.sq.filter(q=>q!==me&&q.poi==me.poi).length;
 say(g,"Fragger","Locked in on "+mp.n+". Archetype: "+cp.n+".");
 const dd=(cfg.prep||[]).map((x,i)=>x.d!="none"&&DR[x.d]?ROSTER[i].n+": "+DR[x.d][0]:null).filter(Boolean);if(dd.length)say(g,"IGL","Prep focus - "+dd.join(", ")+".");
 if(hud&&hud.msg)say(g,"IGL","Huddle active: "+hud.msg,"PLAYBOOK");
 say(g,"IGL","Dropping "+me.lm+" ("+poi.n+"). Plan: "+mc.n+", "+RULES.find(r=>r.k==cfg.rule).n+" rules.");
 return g}
const AB_COL={Defender:"#38bdf8",Support:"#34d399",Duelist:"#fb923c",Initiator:"#00e5ff"};
function addVfx(g,o){if(!g||SE.sw)return;if(!Array.isArray(g.vfx))g.vfx=[];g.vfx.push({...o,t:g.t});if(g.vfx.length>48)g.vfx.shift()}
const SFX={on:false,muteSim:false,ctx:null,last:0,
 toggle(){this.on=!this.on;if(this.on)this.play("ping");return this.on},
 play(k){if(!this.on||this.muteSim||SE.sw||typeof window=="undefined")return;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  const nowMs=Date.now();if(k!="win"&&k!="hot"&&k!="rival"&&nowMs-this.last<130)return;this.last=nowMs;
  try{if(!this.ctx)this.ctx=new AC();if(this.ctx.state=="suspended")this.ctx.resume();
   const t=this.ctx.currentTime,tone=(f,dur,type,vol,del=0)=>{const o=this.ctx.createOscillator(),gn=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t+del);gn.gain.setValueAtTime(vol,t+del);gn.gain.exponentialRampToValueAtTime(.001,t+del+dur);o.connect(gn);gn.connect(this.ctx.destination);o.start(t+del);o.stop(t+del+dur)};
   if(k=="ping")tone(760,.08,"triangle",.07);
   else if(k=="wipe"){tone(520,.09,"triangle",.08,0);tone(780,.13,"triangle",.08,.07)}
   else if(k=="hot"){tone(587,.09,"sawtooth",.06,0);tone(784,.09,"sawtooth",.06,.07);tone(1046,.16,"triangle",.08,.14)}
   else if(k=="rival"){tone(330,.12,"sawtooth",.08,0);tone(660,.18,"sawtooth",.08,.1)}
   else if(k=="ring")tone(240,.16,"sine",.05);
   else if(k=="win"){tone(523,.12,"triangle",.09,0);tone(659,.12,"triangle",.09,.1);tone(784,.12,"triangle",.09,.2);tone(1046,.28,"triangle",.1,.3)}}catch(e){}}};
function addFx(g,x,y,c){if(!g||!Array.isArray(g.fx))return;g.fx.push({x,y,c:c||"#facc15",t:g.t});if(g.fx.length>14)g.fx.shift()}
function addHighlight(g,tag,txt,c,sfxKind){if(!g)return;if(!Array.isArray(g.hl))g.hl=[];
 g.hl.push({t:g.t,tag,txt,c:c||"#facc15"});if(g.hl.length>8)g.hl.shift();
 g.toast={tag,txt,c:c||"#facc15",until:g.t+16};if(sfxKind)SFX.play(sfxKind)}
function credit(g,[ks,kp]){kp.kills++;ks.kills++;ks.gear=Math.min(100,ks.gear+10);
 if(ks.ours){SFX.play("ping");addFx(g,ks.x,ks.y,"#facc15");
  if(kp.kills>=3&&!kp.hot){kp.hot=true;const idx=ks.pl.indexOf(kp);if(idx>=0)emoShift(g,idx,1,"HYPE",kp.role,kp.n+" is ON FIRE (3+ kills) — Hot Hand +6% DPS active!");
   addHighlight(g,"\ud83d\udd25 HOT HAND",kp.n+" hit "+kp.kills+" kills (+6% DPS)","#fb923c","hot")}}}
function wipe(g,s){const n=g.sq.filter(x=>x.alive).length;s.alive=false;s.place=n;s.elimT=g.t;let by=null;
 s.pl.forEach(p=>{if(p.st!="dead"){p.st="dead";if(p.by){credit(g,p.by);by=p.by[0]}}});
 for(const x of g.sq)x.foes=x.foes.filter(f=>f!=s);
 kf(g,(by?by.name+" eliminated ":"")+s.name+(by?"":" fell to the storm")+" @ "+lmAt(s,g)+"  #"+n,s.ours||(by&&by.ours));
 if(s.ours||((by&&by.ours)||D(s,g.sq[0])<140))addFx(g,s.x,s.y,s.ours?"#ef4444":(by&&by.ours?"#facc15":"#38bdf8"));
 if(s.ours){g.st.deathT=g.t;g.st.deathAt=lmAt(s,g);if(Array.isArray(g.pins))g.pins.push({x:Math.round(s.x),y:Math.round(s.y),k:"death"});
  if(!g.scrim&&by&&!by.ours&&g.ring.ph>=3)addRivalry(by.name,"Wiped you in Ring "+(g.ring.ph+1),1);
  if(n>=14)emoShift(g,-1,-1,"TILT","Fragger","Out at #"+n+" @ "+g.st.deathAt+"! We have to fix our comms on "+g.mapName+".");
  else if(n<=3)emoShift(g,-1,1,"HYPE","IGL","Finished #"+n+" — deep endgame run, great fight!");
  else say(g,"IGL","We are out. Finished #"+n+". GG.")}
 if(by&&by.ours){g.st.wins++;if(Array.isArray(g.pins)&&g.pins.length<12)g.pins.push({x:Math.round(s.x),y:Math.round(s.y),k:"wipe"});
  const isRiv=!!(ORG.rivalries&&ORG.rivalries[s.name]&&ORG.rivalries[s.name].heat>0);
  const upNow=by.pl.filter(p=>p.st=="up");if(upNow.length==1&&!upNow[0].hot){upNow[0].hot=true;addHighlight(g,"\ud83d\udd25 1vX CLUTCH",upNow[0].n+" clutched solo vs "+s.name+" (+6% DPS)!","#fb923c","hot")}
  else if(isRiv)addHighlight(g,"\u2694\ufe0f RIVAL WIPE","Eliminated rival "+s.name+" (#"+n+")!","#ef4444","rival");
  else if(g.ring.ph>=3&&SE.mp&&SE.mp.includes(ORG.name))addHighlight(g,"\u26a1 MATCH POINT CLUTCH","Wiped "+s.name+" in Ring "+(g.ring.ph+1)+"!","#facc15","wipe");
  else addHighlight(g,"\ud83d\udc80 SQUAD WIPE","Eliminated "+s.name+" @ "+lmAt(s,g),"#38bdf8","wipe");
  emoShift(g,-1,1,"HYPE","Fragger","Wiped "+s.name+"! Clean beams — armor swap and reset!")}}
function callout(g,s,st){const m=g.cfg.macro,r=g.ring,nr=near(s,g);
 if(st=="Looting")say(g,"Support","Looting near "+nr+". "+TIERS[s.tier][0]+" armor so far.");
 if(st=="Rotating"){const d=dir8(r.nx-s.x,r.ny-s.y);say(g,"IGL",m=="early"?"Ring pulled "+d+", rotating early through "+nr:m=="edge"?"Ring is "+d+". Hugging the gas edge, no rush.":"Gear check done. Moving "+d+" now.")}
 if(st=="Holding Building")say(g,"IGL",m=="edge"?"Holding the edge. Listening for third-party fights.":"We are in zone. Holding the building.");
 if(st=="Resetting")say(g,"Support","Resetting. Shields up, rezzing downs.")}
function setSt(g,s,st){if(s.state!=st){s.state=st;if(s.ours&&st!="Landing"&&st!="Fighting")callout(g,s,st)}}
function ptSegDist(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy;if(!l2)return Math.hypot(px-x1,py-y1);const t=cl(((px-x1)*dx+(py-y1)*dy)/l2,0,1);return Math.hypot(px-(x1+dx*t),py-(y1+dy*t))}
function qbez(c,t){const u=1-t;return[u*u*c[0]+2*u*t*c[2]+t*t*c[4],u*u*c[1]+2*u*t*c[3]+t*t*c[5]]}
function onRoad(m,x,y){if(!m||!m.roads)return false;for(const rd of m.roads){let p=qbez(rd,0);for(let k=1;k<=4;k++){const q=qbez(rd,k/4);if(ptSegDist(x,y,p[0],p[1],q[0],q[1])<=14)return true;p=q}}return false}
function inRiver(m,x,y){if(!m||!m.riv)return false;if(m.br&&Math.hypot(x-m.br.x,y-m.br.y)<=26)return false;let p=qbez(m.riv,0);for(let k=1;k<=6;k++){const q=qbez(m.riv,k/6);if(ptSegDist(x,y,p[0],p[1],q[0],q[1])<=13)return true;p=q}return false}
function segCross(ax,ay,bx,by,cx,cy,dx,dy){const cc=(px,py,qx,qy,rx,ry)=>(ry-py)*(qx-px)>(qy-py)*(rx-px);return cc(ax,ay,cx,cy,dx,dy)!=cc(bx,by,cx,cy,dx,dy)&&cc(ax,ay,bx,by,cx,cy)!=cc(ax,ay,bx,by,dx,dy)}
function crossesRiver(m,x1,y1,x2,y2){if(!m||!m.riv||!m.br)return false;if(Math.hypot(x1-m.br.x,y1-m.br.y)<32||Math.hypot(x2-m.br.x,y2-m.br.y)<32)return false;let p=qbez(m.riv,0);for(let k=1;k<=6;k++){const q=qbez(m.riv,k/6);if(segCross(x1,y1,x2,y2,p[0],p[1],q[0],q[1])){const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;if(Math.hypot(mx-m.br.x,my-m.br.y)>35)return true}p=q}return false}
function sectorCrowd(g,s,tx,ty){let n=0;for(const o of g.sq)if(o!==s&&o.alive&&Math.hypot(o.x-tx,o.y-ty)<=80)n++;return n}
function nearestBeacon(m,x,y,r){const bs=mapProps(m).beacons||[];let best=null,bd=1e9;for(const b of bs){if(r&&Math.hypot(b.x-r.cx,b.y-r.cy)>r.r*.92)continue;const d=Math.hypot(b.x-x,b.y-y);if(d<bd){bd=d;best=b}}return best}
function tgtFor(g,s){const r=g.ring,dx=s.x-r.nx,dy=s.y-r.ny,L=Math.hypot(dx,dy)||1,a=R()*6.283;
 if(s.pos=="e"){const d=r.nr*.85;return[r.nx+dx/L*d,r.ny+dy/L*d]}
 const d=R()*r.nr*(s.pos=="c"?.35:.75);return[r.nx+Math.cos(a)*d,r.ny+Math.sin(a)*d]}
function wants(g,s){const r=g.ring;if(r.ph>=5)return true;if(Math.hypot(s.x-r.nx,s.y-r.ny)<r.nr*.95)return false;
 const f=r.sh?1:r.t/W[r.ph];return f>=s.rot&&(s.gear>=s.lt||f>=.6)}
function move(s,sp,g){let mSp=sp;if(g){const m=mapOf(g);if(onRoad(m,s.x,s.y)){mSp*=1.14;if(s.ours&&g.st)g.st.roadT=(g.st.roadT||0)+1}else if(inRiver(m,s.x,s.y))mSp*=.76}
 const tx=s.wp?s.wp[0]:s.tx,ty=s.wp?s.wp[1]:s.ty,dx=tx-s.x,dy=ty-s.y,L=Math.hypot(dx,dy);if(L>1){const mv=Math.min(mSp,L);s.x=cl(s.x+dx/L*mv,8,592);s.y=cl(s.y+dy/L*mv,8,592)}}
function reset(g,s){const h=s.heal,mx=TIERS[s.tier][2];
 s.pl.forEach(p=>{if(p.st=="up"){p.sh=Math.min(mx,p.sh+6*h);p.hp=Math.min(100,p.hp+4*h)}});
 const dn=s.pl.find(p=>p.st=="down"),up=s.pl.filter(p=>p.st=="up");
 if(dn&&up.length){s.rv+=h;if(s.rv>=4){s.rv=0;dn.st="up";dn.hp=30;dn.sh=0;dn.by=null;(up.find(p=>p.role=="Support")||up[0]).rev++;
  addVfx(g,{k:"rez",x:s.x,y:s.y,c:"#34d399"});
  if(s.ours){if(g.ring.ph>=2)emoShift(g,2,1,"CLUTCH","Support","Clutch rez on "+dn.n+"! Stabilize and play together.");else say(g,"Support","Rezzed "+dn.n+". Back in it.")}}}}
function updateMicroPos(g,s){const k0=s.ours?1.5:1,inOurFight=s.foes.length&&(s.ours||s.foes.some(f=>f.ours));
 if(!inOurFight){s.fPhase="";s.pl.forEach((p,i)=>{const tx=OFF[i][0]*k0,ty=OFF[i][1]*k0;p.ox=(p.ox??tx)+(tx-(p.ox??tx))*.35;p.oy=(p.oy??ty)+(ty-(p.oy??ty))*.35});return}
 const f0=s.foes.find(f=>f.alive)||s.foes[0];if(!f0)return;
 const ang=Math.atan2(f0.y-s.y,f0.x-s.x),px=-Math.sin(ang),py=Math.cos(ang);
 const selfDn=s.pl.find(p=>p.st=="down"),foeDn=f0.pl.some(p=>p.st=="down");
 s.fPhase=s.foes.length>1?"3RD":selfDn?"RESET":foeDn?"PUSH":"POKE";
 const sway=Math.sin(g.t*.55+s.id)*4;
 s.pl.forEach((p,i)=>{
  if(p.st!="up")return;
  let fwd=0,lat=0;
  if(s.fPhase=="PUSH"){fwd=i==1?18:i==0?11:13;lat=i==1?11+sway:i==2?-11-sway:sway*.4}
  else if(s.fPhase=="RESET"){fwd=i==2?-4:4;lat=i==2?(selfDn?(selfDn.ox||0)*.2:0):(i==1?12:-10)}
  else if(s.fPhase=="3RD"){fwd=i==1?10:-6;lat=i==1?14:i==2?-14:sway*.5}
  else{fwd=i==1?12:i==0?-4:5;lat=i==1?13+sway:i==2?-12-sway:sway*.3}
  const tx=Math.cos(ang)*fwd+px*lat,ty=Math.sin(ang)*fwd+py*lat;
  p.ox=(p.ox??0)+(tx-(p.ox??0))*.42;p.oy=(p.oy??0)+(ty-(p.oy??0))*.42})}
function start(g,a,b){const third=a.foes.length>0||b.foes.length>0;if(b.ours)b.act=g.t;if(a.ours&&third)a.act=g.t;
 if(a.state!="Fighting")a.hb=a.state=="Holding Building";if(b.state!="Fighting")b.hb=b.state=="Holding Building";
 a.foes.push(b);b.foes.push(a);a.open=3;
 if(a.ours||b.ours){const o=a.ours?a:b,e=a.ours?b:a,n=o.pl.filter(p=>p.st=="up").length,m=e.pl.filter(p=>p.st=="up").length;g.st.fights++;if(g.t<60)g.st.earlyF++;
  if(a.ours){g.st.init++;if(third)g.st.third++;say(g,third?"IGL":"Fragger",third?"Third-party window on "+e.name+". Send it!":g.cfg.rule=="hyper"?"Full send! Pushing "+e.name+" "+n+"v"+m+"!":"Taking "+n+"v"+m+" with shield advantage")}
  else if(third&&b.ours){emoShift(g,0,-1,"TILT","Support","Third party from "+e.name+" on our back! We stayed in that fight too long!")}
  else say(g,"IGL","Contact from "+e.name+"! "+m+"v"+n+". Holding angles.")}}
function eng(g,a,b){const r=pw(a)/(pw(b)||1),ag=((a.agg??60)-60)/100;let p;
 if(a.ours){const k=a.pbRat?"passive":g.cfg.rule;p=k=="passive"?(g.ring.ph>=4?.25:(r>2?.12:.005)*(g.ring.ph>=3?.4:1)):k=="calc"?(r>1.15?.65:r>.9?.12:.02):(r<.5?.5:.9);if(a.pbHunt)p+=.12}
 else{p=cl(a.a*.55+(r>1.15?.3:r<.8?-.25:0),.03,.9);if(b.ours&&g.ring.ph>=3&&(SE.mp.includes(ORG.name)||((ORG.aiAdapt&&ORG.aiAdapt.heat)||0)>=2.5))p+=simCfg().mpG}
 p+=ag*(a.ours&&g.cfg.rule=="passive"?.06:.16);
 if(g.t<35&&a.gear<30&&b.gear<30)p+=.15;
 if(b.foes.length&&!a.foes.length){let tp=a.ours?(g.cfg.macro=="edge"?.45:.08)*(g.cfg.rule=="passive"?.1:1):a.edge?.35:.05;if(ag>0)tp+=ag*.12;if(a.ours&&g.cfg.rule=="calc"&&r<.9)tp=0;p+=tp}
 return cl(p,0,.95)}
function engage(g){const A=g.sq.filter(s=>s.alive&&s.landT<=0);
 const N=g.sq.length,dead=N-g.sq.filter(s=>s.alive).length;if(g.t<420&&dead>=Math.floor(N*Math.min(1,g.t/420)*1.25)+2)return;
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j];
  if(a.foes.includes(b)||a.foes.length>=2||b.foes.length>=2)continue;
  if((a.cd[b.id]||0)>g.t||(b.cd[a.id]||0)>g.t)continue;
  if(D(a,b)>((a.foes.length||b.foes.length)?85:55))continue;
  if(R()<eng(g,a,b)*.5)start(g,a,b);else if(R()<eng(g,b,a)*.5)start(g,b,a)}}
function fight(g,s){const c=g.cfg;setSt(g,s,"Fighting");updateMicroPos(g,s);
 if(s.ours&&s.chs){const r0=pw(s)/(pw(s.foes[0])||1);for(const c of s.chs){if((s.cd2[c.id]||0)<=g.t){s.cd2[c.id]=g.t+CDT;useAb(g,s,c,false)}
  if(!s.uu[c.id]&&(r0<.9||g.ring.ph>=3||s.pl.some(p=>p.st=="down"))){s.uu[c.id]=1;useAb(g,s,c,true)}}
  for(const b of s.buffs)if(b.until>g.t&&b.heal)s.pl.forEach(p=>{if(p.st=="up"&&p.hp<100){const h=Math.min(b.heal,100-p.hp);p.hp+=h;if(g.st.ab[b.n])g.st.ab[b.n].imp+=h}})}
 const up=s.pl.filter(p=>p.st=="up");
 for(const p of up){const fs=s.foes.filter(f=>f.alive);if(!fs.length)break;const f=fs[R()*fs.length|0],tg=f.pl.filter(q=>q.st=="up");if(!tg.length)continue;const q=tg[R()*tg.length|0];
  let d=8*(p.aim/70)*(.5+R())*s.dpsM*(.8+s.gear/250)*(1+(s.com-60)/400);
  if(s.open>0)d*=1.26+((s.agg??60)-55)/350+(s.ours&&s.cb&&s.cb.open?s.cb.open:0);
  if(s.ours&&g.cfg.rotPri=="choke"&&s.open>0&&D(s,mapOf(g).br)<70)d*=1.06;
  if(s.ours&&s.traits&&s.traits.includes("clutch")&&g.ring.ph>=3)d*=1.06;
  if(p.hot)d*=1.06;
  if(up.length==1)d*=1+s.clu/200;if(s.ours&&g.cfg.rule=="passive"&&g.ring.ph>=3&&g.t-(s.act||-99)>25)d*=.75;d*=dm(g,f)*(f.hb?(f.ours&&g.ring.ph>=3?.96:.9):1);
  if(f.ours&&f.bHoldDef&&f.hb)d*=(1-f.bHoldDef);
  if(f.ours&&g.cfg.rotPri=="flank"&&f.state=="Rotating")d*=.92;
  if(s.buffs){const M=1+bsum(g,s,"dmg");d*=M;tally(g,s,"dmg",d-d/M)}
  if(f.buffs){const Sd=Math.min(.6,bsum(g,f,"def")),d0=d;d*=1-Sd;tally(g,f,"def",d0-d)}
  const a=Math.min(q.sh,d);q.sh-=a;q.hp-=d-a;p.dmg+=d;
  const pi=s.pl.indexOf(p),qi2=f.pl.indexOf(q);
  if(s.ours||f.ours||R()<.35){const[x1,y1]=P(s,pi),[x2,y2]=P(f,qi2);addVfx(g,{k:"shot",x1,y1,x2,y2,c:s.ours?(p.c||"#fde047"):f.ours?"#f87171":"#fde047",big:!!(s.ours||f.ours)})}
  if(q.hp<=0){q.hp=0;q.st="down";q.bleed=40;q.by=[s,p];p.knocks++;
   const[kx,ky]=P(f,qi2);addVfx(g,{k:"knock",x:kx,y:ky,c:"#ef4444"});
   if(f.ours){const qi=f.pl.indexOf(q),remUp=f.pl.filter(z=>z.st=="up").length;
    if(g.t<85&&!g._efr){g._efr=1;emoShift(g,qi>=0?qi:1,-2,"FRICTION",q.role=="IGL"?"IGL":"Fragger",q.n+" downed off-drop! 'Where was the trade?!'")}
    else if(remUp==1&&!g._cl){g._cl=1;const la=f.pl.find(z=>z.st=="up");emoShift(g,f.pl.indexOf(la),1,"CLUTCH",la?la.role:"Support","Last up — comms clear, playing for the clutch!")}
    else say(g,"Support",q.n+" is down!")}
   else if(s.ours)say(g,"Fragger","Downed "+q.n+" on "+f.name+"!")}}
 s.open--;
 for(const f of s.foes)if(f.alive&&!f.pl.some(p=>p.st=="up"))wipe(g,f);
 if(!s.alive||!s.foes.length)return;
 const f0=s.foes.find(f=>f.alive);if(!f0)return;const r=pw(s)/(pw(f0)||1);
 let dp=s.ours?(c.rule=="passive"?(r<1?(g.ring.ph>=3?.03:.08):0):c.rule=="calc"?(r<.7?.06:0):0):(s.style!="Rusher"&&r<.6?.05:0);
 dp*=cl(1-((s.agg??60)-60)/140,.5,1.35);
 if(R()<dp){for(const f of s.foes){f.foes=f.foes.filter(x=>x!=s);f.cd[s.id]=g.t+15;s.cd[f.id]=g.t+15}s.foes=[];if(s.ours){g.st.dis++;say(g,"IGL","Disengage! Break contact, not our fight.")}}}
function stepSquad(g,s){const r=g.ring;
 for(const p of s.pl)if(p.st=="down"&&--p.bleed<=0){p.st="dead";if(p.by)credit(g,p.by)}
 if(s.landT>0){s.landT--;s.state="Landing";return}
 let up=s.pl.filter(p=>p.st=="up");if(!up.length){wipe(g,s);return}
 const out=Math.hypot(s.x-r.cx,s.y-r.cy)>r.r;
 if(out){const d=SD[r.ph]*(g.t>600?2:1)*(s.ours&&s.cb&&s.cb.storm?1-s.cb.storm:1);for(const p of up){p.hp-=d;if(s.ours)g.st.storm+=d;if(p.hp<=0){p.hp=0;p.st="down";p.bleed=40;p.by=null}}
  if(s.ours&&g.st.storm>=45&&!g._stf){g._stf=1;emoShift(g,2,-1,"FRICTION","Support","We're burning medkits in storm again — call the rotate earlier!")}
  else if(s.ours&&g.t-s.warn>15){s.warn=g.t;say(g,"IGL","We are in the storm! Move!")}
  if(!s.pl.some(p=>p.st=="up")){wipe(g,s);return}}
 const t=tierOf(s.gear);if(t>s.tier){s.pl.forEach(p=>{if(p.st!="dead")p.sh+=TIERS[t][2]-TIERS[s.tier][2]});s.tier=t;if(s.ours)say(g,"Support",TIERS[t][0]+" armor online.")}
 s.foes=s.foes.filter(f=>f.alive&&D(f,s)<110);
 if(s.foes.length){fight(g,s);s.pf=true;return}
 updateMicroPos(g,s);
 if(s.pf){s.rs=9;s.pf=false}
 const dn=s.pl.some(p=>p.st=="down"),hurt=s.pl.some(p=>p.st=="up"&&(p.hp<100||p.sh<TIERS[s.tier][2]));
 if(out){setSt(g,s,"Rotating");s.wp=null;s.tx=r.cx;s.ty=r.cy;move(s,s.spd*1.1,g)}
 else if(dn||(hurt&&s.rs>0)){setSt(g,s,"Resetting");s.rs--;reset(g,s)}
 else if(wants(g,s)){setSt(g,s,"Rotating");const m=mapOf(g);
  if(s.ours&&!s.bScan&&r.ph<=2){const nb=nearestBeacon(m,s.x,s.y,r);
   if(nb&&Math.hypot(nb.x-s.x,nb.y-s.y)<=(g.cfg.rotPri=="beacon"?26:22)){s.bScan=1;g.st.beacons=(g.st.beacons||0)+1;
    s.cb=s.cb||{};s.cb.storm=Math.min(.45,(s.cb.storm||0)+.10);s.bHoldDef=.03;
    g.scanRing={x:cl(r.nx+(r.nx-300)*-.25,80,520),y:cl(r.ny+(r.ny-300)*-.25,80,520),r:RR[Math.min(4,r.ph+1)]};
    addVfx(g,{k:"scan",x:nb.x,y:nb.y,c:"#00e5ff"});say(g,"IGL","Recon Beacon scanned at "+nb.n+"! Next-ring preview locked (+10% storm resist).","PLAYBOOK");s.wp=null}
   else if(g.cfg.rotPri=="beacon"&&nb){s.wp=[nb.x,nb.y]}}
  if(s.tid!=r.id){let[tx,ty]=tgtFor(g,s);
   if((s.ours&&(g.cfg.rotPri=="flank"||(s.pl[0]&&s.pl[0].iq>=80)))||(!s.ours&&s.style=="Edge")){
    if(sectorCrowd(g,s,tx,ty)>=2){const ang=Math.atan2(ty-r.ny,tx-r.nx),rad=Math.hypot(tx-r.nx,ty-r.ny);
     const d1=s.id%2?.65:-.65,ax=cl(r.nx+Math.cos(ang+d1)*rad,20,580),ay=cl(r.ny+Math.sin(ang+d1)*rad,20,580),bx=cl(r.nx+Math.cos(ang-d1)*rad,20,580),by=cl(r.ny+Math.sin(ang-d1)*rad,20,580);
     if(sectorCrowd(g,s,ax,ay)<=sectorCrowd(g,s,bx,by)){tx=ax;ty=ay}else{tx=bx;ty=by}
     if(s.ours&&!s.flankLog){s.flankLog=1;g.st.flanks=(g.st.flanks||0)+1;say(g,"IGL","Sector crowded \u2014 curving wide flank to avoid pinch!","PLAYBOOK")}}}
   s.tx=tx;s.ty=ty;s.tid=r.id;
   if(!(s.ours&&g.cfg.rotPri=="beacon"&&!s.bScan&&r.ph<=2)){
    if(crossesRiver(m,s.x,s.y,s.tx,s.ty)||(s.ours&&g.cfg.rotPri=="choke"&&D(s,m.br)<190&&r.ph<=2))s.wp=[m.br.x,m.br.y];else s.wp=null}}
  if(s.wp&&Math.hypot(s.x-s.wp[0],s.y-s.wp[1])<22){const isBr=m.br&&Math.hypot(s.wp[0]-m.br.x,s.wp[1]-m.br.y)<6;s.wp=null;
   if(isBr&&s.ours&&!s.brLog){s.brLog=1;g.st.bridges=(g.st.bridges||0)+1;say(g,"IGL","Crossed the bridge choke cleanly \u2014 pushing to zone.","PLAYBOOK")}}
  move(s,s.spd,g);lg(s,.1)}
 else if(s.gear<s.lt||Math.hypot(s.x-r.nx,s.y-r.ny)>=r.nr*.95){setSt(g,s,"Looting");lg(s,D(s,s.poi)<50?s.poi.loot*1.5:.3)}
 else{setSt(g,s,"Holding Building");lg(s,.15)}}
function ringTick(g){const r=g.ring;if(r.ph>=5)return;r.t++;
 if(!r.sh){if(r.t>=W[r.ph]){r.sh=true;r.t=0;r.ox=r.cx;r.oy=r.cy;r.or=r.r;const me=g.sq[0];
  if(me.alive){SFX.play("ring");say(g,"IGL","Ring "+(r.ph+1)+" closing. "+(Math.hypot(me.x-r.nx,me.y-r.ny)<r.nr?"We are inside the next circle.":"We are outside, rotate!"))}}}
 else{const f=r.t/S[r.ph];r.cx=r.ox+(r.nx-r.ox)*f;r.cy=r.oy+(r.ny-r.oy)*f;r.r=r.or+(r.nr-r.or)*f;
  if(r.t>=S[r.ph]){r.cx=r.nx;r.cy=r.ny;r.r=r.nr;r.ph++;r.t=0;r.sh=false;if(r.ph<5)nextRing(r);else{r.nx=r.cx;r.ny=r.cy;r.nr=r.r;r.id++}}}}
function pbCheck(g){const me=g.sq[0];if(!me||!me.ours||!me.alive||!g.cfg)return;const pb=g.pbFired,ana=ORG.staff&&ORG.staff.analyst?.03:0;
 if(!pb.drop&&g.t==10&&(me.cont>0||me.zone>0)){
  if(g.cfg.pbDrop=="contest"){pb.drop=1;me.buffs.push({n:"Playbook Contest",dmg:.08+ana,until:g.t+45});say(g,"IGL","Contested drop — executing Coach's Contest Playbook (+burst)!","PLAYBOOK")}
  else if(g.cfg.pbDrop=="bail"){pb.drop=1;me.spd*=1.1;me.rot=Math.min(me.rot,.15);say(g,"IGL","Contested drop — bailing to secondary landmark per Playbook!","PLAYBOOK")}}
 if(!pb.ring&&g.cfg.pbRing=="far_rot"&&g.ring.ph>=1&&Math.hypot(me.x-g.ring.nx,me.y-g.ring.ny)>160){pb.ring=1;me.rot=.05;me.cb.storm=Math.min(.45,(me.cb.storm||0)+.15);say(g,"IGL","Far ring pull — rotating early per Coach's Playbook!","PLAYBOOK")}
 if(!pb.rat&&g.cfg.pbRing=="rat_down"&&me.pl.some(p=>p.st=="dead")){pb.rat=1;me.pbRat=true;me.buffs.push({n:"Playbook Rat",def:.12+ana,until:g.t+180});say(g,"IGL","Teammate down — locking into Placement Rat mode per Playbook!","PLAYBOOK")}
 if(!pb.hunt&&g.cfg.pbRing=="hunt_kp"&&g.ring.ph>=2&&me.kills<2){pb.hunt=1;me.pbHunt=true;me.buffs.push({n:"Playbook Hunt",dmg:.06+ana,until:g.t+120});say(g,"IGL","Low KP in mid-game — hunting third-parties per Playbook!","PLAYBOOK")}}
function tick(g){if(g.over)return;g.t++;ringTick(g);pbCheck(g);
 for(const s of g.sq)if(s.alive)stepSquad(g,s);
 if(g.t%10==0){if(g.vfx&&g.vfx.length)g.vfx=g.vfx.filter(v=>g.t-v.t<=16);if(g.fx&&g.fx.length)g.fx=g.fx.filter(f=>g.t-f.t<=18)}
 if(g.t%15==1&&g.sq[0]&&g.sq[0].alive&&Array.isArray(g.trace)&&g.trace.length<40)g.trace.push([Math.round(g.sq[0].x),Math.round(g.sq[0].y)]);
 engage(g);
 const al=g.sq.filter(s=>s.alive);if(al.length<=1){if(al[0])al[0].place=1;g.over=true;
  if(al[0]&&al[0].ours){if(Array.isArray(g.pins))g.pins.push({x:Math.round(al[0].x),y:Math.round(al[0].y),k:"win"});
   const mpW=!g.scrim&&SE.mp&&SE.mp.includes(ORG.name);addHighlight(g,mpW?"\ud83c\udfc6 MATCH POINT VICTORY":"\ud83c\udfc6 VICTORY ROYALE",ORG.name+" won with "+al[0].kills+" kills ("+pts(al[0])+" pts)!","#facc15","win")}}}

const OFF=[[-5,-3],[5,-3],[0,5]];
const P=(s,i)=>{const p=s.pl&&s.pl[i];if(p&&typeof p.ox=="number")return[s.x+p.ox,s.y+p.oy];const k=s.ours?1.5:1;return[s.x+OFF[i][0]*k,s.y+OFF[i][1]*k]};
function mapBg(m,dpr){if(m._bg&&m._bgDpr==dpr)return m._bg;if(typeof document=="undefined"||!document.createElement)return null;
 const c=document.createElement("canvas");c.width=c.height=600*dpr;const x=c.getContext("2d"),pr=mapProps(m);if(!x)return null;
 x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle=m.bg;x.fillRect(0,0,600,600);
 // Subtle radial vignette & tactical A1-F6 broadcast grid
 const grd=x.createRadialGradient(300,300,60,300,300,420);grd.addColorStop(0,"rgba(255,255,255,.04)");grd.addColorStop(1,"rgba(0,0,0,.28)");x.fillStyle=grd;x.fillRect(0,0,600,600);
 x.strokeStyle="rgba(255,255,255,.045)";x.lineWidth=1;
 for(let k=100;k<600;k+=100){x.beginPath();x.moveTo(k,0);x.lineTo(k,600);x.moveTo(0,k);x.lineTo(600,k);x.stroke()}
 x.fillStyle="rgba(255,255,255,.16)";x.font="bold 9px monospace";x.textAlign="left";
 ["A","B","C","D","E","F"].forEach((ch,i)=>x.fillText(ch,i*100+4,11));
 [1,2,3,4,5,6].forEach((n,i)=>x.fillText(String(n),4,i*100+96));
 // Layered topographic elevation contours & coastal water banks
 for(const[t,a,b,cc,d]of m.terr){
  if(t=="w"){
   x.beginPath();x.ellipse(a,b,cc+5,d+5,0,0,6.283);x.fillStyle=m.id==2?"rgba(203,213,225,.22)":"rgba(180,160,120,.16)";x.fill();
   x.beginPath();x.ellipse(a,b,cc,d,0,0,6.283);x.fillStyle=m.w;x.fill();
   x.beginPath();x.ellipse(a,b,cc*.74,d*.74,0,0,6.283);x.fillStyle=m.w2;x.globalAlpha=.38;x.fill();
   x.beginPath();x.ellipse(a,b,cc*.44,d*.44,0,0,6.283);x.strokeStyle="rgba(255,255,255,.14)";x.lineWidth=1;x.stroke();x.globalAlpha=1}
  else{
   x.beginPath();x.arc(a+4,b+5,cc,0,6.283);x.fillStyle="rgba(0,0,0,.22)";x.fill();
   for(const[sc,al]of[[1,.92],[.76,.85],[.52,.85],[.3,.9]]){
    x.beginPath();x.arc(a-cc*(1-sc)*.12,b-cc*(1-sc)*.12,cc*sc,0,6.283);
    x.fillStyle=sc>.6?m.h:m.h2;x.globalAlpha=al;x.fill();
    x.strokeStyle="rgba(255,255,255,.13)";x.lineWidth=.9;x.stroke()}
   x.globalAlpha=1}}
 // Biome-specific terrain features (lava veins, glacier crevasses, verdant rock ledges)
 if(pr.feats){for(const f of pr.feats){
  if(m.id==1){
   x.strokeStyle="rgba(234,88,12,.52)";x.lineWidth=f.w+2.5;x.lineCap="round";x.beginPath();x.moveTo(f.x1,f.y1);x.quadraticCurveTo(f.mx,f.my,f.x2,f.y2);x.stroke();
   x.strokeStyle="rgba(253,224,71,.72)";x.lineWidth=Math.max(1,f.w*.55);x.beginPath();x.moveTo(f.x1,f.y1);x.quadraticCurveTo(f.mx,f.my,f.x2,f.y2);x.stroke()}
  else if(m.id==2){
   x.strokeStyle="rgba(56,189,248,.42)";x.lineWidth=f.w+1.5;x.lineCap="round";x.beginPath();x.moveTo(f.x1,f.y1);x.quadraticCurveTo(f.mx,f.my,f.x2,f.y2);x.stroke();
   x.strokeStyle="rgba(224,242,254,.55)";x.lineWidth=.9;x.beginPath();x.moveTo(f.x1,f.y1);x.quadraticCurveTo(f.mx,f.my,f.x2,f.y2);x.stroke()}
  else{
   x.strokeStyle="rgba(15,23,42,.26)";x.lineWidth=f.w+1;x.lineCap="round";x.beginPath();x.moveTo(f.x1,f.y1);x.quadraticCurveTo(f.mx,f.my,f.x2,f.y2);x.stroke();
   x.strokeStyle="rgba(148,163,184,.18)";x.lineWidth=.8;x.beginPath();x.moveTo(f.x1-1,f.y1-1);x.quadraticCurveTo(f.mx-1,f.my-1,f.x2-1,f.y2-1);x.stroke()}}}
 // Roads with dark shoulders & subtle dashed centerlines
 x.lineCap="round";
 for(const rd of m.roads){
  x.strokeStyle="rgba(15,23,42,.48)";x.lineWidth=7;x.beginPath();x.moveTo(rd[0],rd[1]);x.quadraticCurveTo(rd[2],rd[3],rd[4],rd[5]);x.stroke();
  x.strokeStyle=m.rd;x.lineWidth=4.2;x.beginPath();x.moveTo(rd[0],rd[1]);x.quadraticCurveTo(rd[2],rd[3],rd[4],rd[5]);x.stroke();
  x.save();x.setLineDash([4,5]);x.strokeStyle="rgba(255,255,255,.22)";x.lineWidth=.9;x.beginPath();x.moveTo(rd[0],rd[1]);x.quadraticCurveTo(rd[2],rd[3],rd[4],rd[5]);x.stroke();x.restore()}
 // Braided river / magma channel / glacial channel + bridge abutments
 x.strokeStyle="rgba(0,0,0,.35)";x.lineWidth=20;x.beginPath();x.moveTo(m.riv[0],m.riv[1]);x.quadraticCurveTo(m.riv[2],m.riv[3],m.riv[4],m.riv[5]);x.stroke();
 x.strokeStyle=m.w;x.lineWidth=15;x.beginPath();x.moveTo(m.riv[0],m.riv[1]);x.quadraticCurveTo(m.riv[2],m.riv[3],m.riv[4],m.riv[5]);x.stroke();
 x.strokeStyle=m.w2;x.lineWidth=4.5;x.globalAlpha=.6;x.beginPath();x.moveTo(m.riv[0],m.riv[1]);x.quadraticCurveTo(m.riv[2],m.riv[3],m.riv[4],m.riv[5]);x.stroke();x.globalAlpha=1;
 // Bridge with abutments & guardrails
 x.fillStyle="rgba(0,0,0,.4)";x.fillRect(m.br.x-13,m.br.y-5,26,13);
 x.fillStyle=m.brC;x.fillRect(m.br.x-12,m.br.y-6,24,11);
 x.strokeStyle="rgba(255,255,255,.45)";x.lineWidth=1.1;x.strokeRect(m.br.x-12,m.br.y-6,24,11);
 x.fillStyle="#94a3b8";x.fillRect(m.br.x-14,m.br.y-7,3,13);x.fillRect(m.br.x+11,m.br.y-7,3,13);
 // Compound courtyard pads & multi-wing buildings with roof vents
 if(pr.pads){for(const pd of pr.pads){x.fillStyle="rgba(15,23,42,.26)";x.fillRect(pd.x,pd.y,pd.w,pd.h);x.strokeStyle="rgba(255,255,255,.07)";x.lineWidth=.7;x.strokeRect(pd.x,pd.y,pd.w,pd.h)}}
 for(const t of pr.trees){x.fillStyle="rgba(0,0,0,.3)";x.beginPath();x.arc(t.x+1.8,t.y+1.8,t.r,0,6.283);x.fill();
  x.fillStyle=t.k?m.tr2:m.tr;x.beginPath();x.arc(t.x,t.y,t.r,0,6.283);x.fill();
  x.fillStyle="rgba(255,255,255,.14)";x.beginPath();x.arc(t.x-t.r*.28,t.y-t.r*.28,t.r*.42,0,6.283);x.fill();
  if(m.id==2){x.fillStyle="rgba(255,255,255,.5)";x.beginPath();x.arc(t.x-1,t.y-1,t.r*.4,0,6.283);x.fill()}}
 for(const b of pr.bldgs){x.fillStyle="rgba(0,0,0,.42)";x.fillRect(b.x+2.2,b.y+2.2,b.w,b.h);
  x.fillStyle=b.a?m.bl:m.rf;x.fillRect(b.x,b.y,b.w,b.h);
  x.strokeStyle="rgba(15,23,42,.75)";x.lineWidth=.9;x.strokeRect(b.x,b.y,b.w,b.h);
  x.fillStyle="rgba(255,255,255,.15)";x.fillRect(b.x+1,b.y+1,b.w-2,2);
  if(b.v){x.fillStyle="rgba(15,23,42,.45)";x.fillRect(b.x+b.w*.3,b.y+b.h*.35,4,3);x.fillRect(b.x+b.w*.62,b.y+b.h*.35,3,3)}}
 if(pr.beacons){for(const bn of pr.beacons){x.save();x.translate(bn.x,bn.y);
  x.fillStyle="rgba(0,229,255,.18)";x.beginPath();x.arc(0,0,9,0,6.283);x.fill();
  x.rotate(.785);x.fillStyle="#00e5ff";x.strokeStyle="#09090b";x.lineWidth=1.2;x.fillRect(-4,-4,8,8);x.strokeRect(-4,-4,8,8);x.restore()}}
 m._bg=c;m._bgDpr=dpr;return c}
function draw(cv,g,allLbl){const dpr=Math.min(2,window.devicePixelRatio||1);if(cv.width!=600*dpr){cv.width=cv.height=600*dpr}
 const x=cv.getContext("2d"),r=g.ring,m=mapOf(g),bg=mapBg(m,dpr);x.setTransform(dpr,0,0,dpr,0,0);
 if(bg)x.drawImage(bg,0,0,600,600);else{x.fillStyle=m.bg;x.fillRect(0,0,600,600)}
 x.font="bold 10px sans-serif";x.textAlign="center";
 m.pois.forEach((p,i)=>{x.fillStyle=i==g.cfg.poi?"#d9ff00":"#e2e8f0";x.fillRect(p.x-3.5,p.y-3.5,7,7);x.lineWidth=2.5;x.strokeStyle="rgba(5,10,15,.85)";x.strokeText(p.n,p.x,p.y-8);x.fillStyle=i==g.cfg.poi?"#d9ff00":"rgba(255,255,255,.85)";x.fillText(p.n,p.x,p.y-8)});
 x.font="bold 9px sans-serif";x.lineJoin="round";m.pois.forEach((p,i)=>{const inR=Math.hypot(p.x-r.cx,p.y-r.cy)<r.r,inN=Math.hypot(p.x-r.nx,p.y-r.ny)<r.nr+38;const show=allLbl?(g.t<60||inR):((i==g.cfg.poi&&g.t<75)||(r.ph>=1&&inN));p.lm.forEach((n,k)=>{const lx=p.x+LO[k][0],ly=p.y+LO[k][1];if(show){x.lineWidth=2.5;x.strokeStyle="rgba(10,15,20,.88)";x.strokeText(n,lx,ly+13);x.fillStyle="rgba(255,255,255,.88)";x.fillText(n,lx,ly+13)}})});x.lineWidth=1;
 if(g.t<40)m.pois.forEach(p=>p.lm.forEach((n,k)=>{const c=g.sq.filter(q=>q.alive&&q.poi==p&&q.lm==n).length;if(c>1){x.strokeStyle="rgba(239,68,68,.9)";x.beginPath();x.arc(p.x+LO[k][0],p.y+LO[k][1],10,0,6.283);x.stroke();x.fillStyle="#fca5a5";x.fillText(c+" sq",p.x+LO[k][0]+12,p.y+LO[k][1]-4)}}));x.font="10px sans-serif";
 x.fillStyle="rgba(124,58,237,.3)";x.beginPath();x.rect(0,0,600,600);x.moveTo(r.cx+r.r,r.cy);x.arc(r.cx,r.cy,r.r,0,6.283);x.fill("evenodd");
 x.lineWidth=2;x.strokeStyle="#fff";x.beginPath();x.arc(r.cx,r.cy,r.r,0,6.283);x.stroke();
 if(r.ph<5){x.strokeStyle="#3b82f6";x.beginPath();x.arc(r.nx,r.ny,r.nr,0,6.283);x.stroke()}
 if(g.scanRing&&r.ph<4){x.save();x.setLineDash([7,6]);x.strokeStyle="#00e5ff";x.lineWidth=1.6;x.beginPath();x.arc(g.scanRing.x,g.scanRing.y,g.scanRing.r,0,6.283);x.stroke();x.restore()}
 const meR=g.sq[0];if(meR&&meR.alive&&meR.state=="Rotating"&&(meR.wp||meR.tx)){x.save();x.setLineDash([5,5]);x.strokeStyle="rgba(217,255,0,.78)";x.lineWidth=1.6;x.beginPath();x.moveTo(meR.x,meR.y);if(meR.wp)x.lineTo(meR.wp[0],meR.wp[1]);x.lineTo(meR.tx||meR.x,meR.ty||meR.y);x.stroke();x.restore()}
 for(const s of g.sq){if(!s.alive)continue;for(const f of s.foes){if(s.id>f.id||!f.alive)continue;
  const oursF=s.ours||f.ours,mx=(s.x+f.x)/2,my=(s.y+f.y)/2;
  x.fillStyle=oursF?"rgba(250,204,21,.16)":"rgba(250,204,21,.08)";x.beginPath();x.arc(mx,my,oursF?20:11,0,6.283);x.fill();
  if(oursF){x.strokeStyle=s.foes.length>1||f.foes.length>1?"rgba(251,146,60,.65)":"rgba(250,204,21,.45)";x.lineWidth=1.2;x.setLineDash([4,4]);x.beginPath();x.arc(mx,my,22,0,6.283);x.stroke();x.setLineDash([])}}}
 if(g.vfx&&g.vfx.length){for(const v of g.vfx){const age=g.t-v.t;
  if(v.k=="shot"){if(age<0||age>3)continue;const al=1-age/3.5;x.save();x.globalAlpha=al;x.strokeStyle=v.c;x.lineWidth=v.big?1.9:.9;x.beginPath();
   if(v.big){x.moveTo(v.x1,v.y1);x.lineTo(v.x2,v.y2)}else{const t0=.35,t1=.78;x.moveTo(v.x1+(v.x2-v.x1)*t0,v.y1+(v.y2-v.y1)*t0);x.lineTo(v.x1+(v.x2-v.x1)*t1,v.y1+(v.y2-v.y1)*t1)}
   x.stroke();if(v.big){x.fillStyle="#fff";x.beginPath();x.arc(v.x2,v.y2,2.2,0,6.283);x.fill()}x.restore()}
  else if(v.k=="scan"){if(age<0||age>22)continue;const k=age/22;x.save();x.globalAlpha=1-k;x.strokeStyle=v.c||"#00e5ff";x.lineWidth=2.2;x.beginPath();x.arc(v.x,v.y,8+k*44,0,6.283);x.stroke();x.restore()}
  else if(v.k=="ab"){if(age<0||age>14)continue;const k=age/14;x.save();x.globalAlpha=(1-k)*.85;x.fillStyle=v.c;x.globalAlpha=(1-k)*.16;x.beginPath();x.arc(v.x,v.y,8+k*v.r,0,6.283);x.fill();
   x.globalAlpha=1-k;x.strokeStyle=v.c;x.lineWidth=v.ult?2.4:1.6;x.beginPath();x.arc(v.x,v.y,8+k*v.r,0,6.283);x.stroke();
   if(v.ult&&v.lbl){x.font="bold 8px sans-serif";const tw=x.measureText(v.lbl).width+8,by=Math.max(12,v.y-12-k*v.r);x.fillStyle="rgba(9,13,20,.88)";x.fillRect(v.x-tw/2,by-6,tw,11);x.strokeStyle=v.c;x.lineWidth=.9;x.strokeRect(v.x-tw/2,by-6,tw,11);x.fillStyle=v.c;x.fillText(v.lbl,v.x,by+2.4)}x.restore()}
  else if(v.k=="knock"){if(age<0||age>16)continue;const k=age/16;x.save();x.globalAlpha=1-k;x.strokeStyle=v.c;x.lineWidth=2;x.beginPath();x.arc(v.x,v.y,5+k*14,0,6.283);x.stroke();
   x.font="bold 10px sans-serif";x.fillStyle="#fca5a5";x.fillText("\u2715",v.x,v.y+3);x.restore()}
  else if(v.k=="rez"){if(age<0||age>16)continue;const k=age/16;x.save();x.globalAlpha=1-k;x.strokeStyle=v.c;x.lineWidth=2;x.beginPath();x.arc(v.x,v.y,5+k*16,0,6.283);x.stroke();
   x.font="bold 11px sans-serif";x.fillStyle="#6ee7b7";x.fillText("+",v.x,v.y+3);x.restore()}}}
 for(const s of g.sq){const fade=s.alive?1:1-(g.t-s.elimT)/10;if(fade<=0)continue;x.globalAlpha=fade;
  if(s.ours&&s.alive){x.strokeStyle=ORG.c;x.lineWidth=1.5;x.beginPath();x.arc(s.x,s.y,s.foes.length?20:15,0,6.283);x.stroke()}
  s.pl.forEach((p,i)=>{const[px,py]=P(s,i),col=s.ours?p.c:"hsl("+s.hue+",70%,58%)";x.beginPath();x.arc(px,py,s.ours?5:3.2,0,6.283);
   if(p.st=="up"&&s.alive){x.fillStyle=col;x.fill();if(s.ours){x.strokeStyle="#090d14";x.lineWidth=1.1;x.stroke();const tr=TIERS[s.tier]||TIERS[0],hP=Math.max(0,Math.min(1,(p.hp||0)/100)),sP=Math.max(0,Math.min(1,(p.sh||0)/(tr[2]||50)));if(p.hot){x.strokeStyle="#fb923c";x.lineWidth=1.8;x.beginPath();x.arc(px,py,10.6,0,6.283);x.stroke()}if(hP>0){x.strokeStyle="#10b981";x.lineWidth=1.6;x.beginPath();x.arc(px,py,7.2,-1.5708,-1.5708+6.283*hP);x.stroke()}if(sP>0){x.strokeStyle=tr[1];x.lineWidth=1.35;x.beginPath();x.arc(px,py,8.9,-1.5708,-1.5708+6.283*sP);x.stroke()}}}
   else{x.strokeStyle=s.alive?col:"#888";x.lineWidth=1.4;x.stroke();if(p.st=="down"&&s.alive&&(s.ours||s.foes.some(f=>f.ours))){x.fillStyle="#ef4444";x.font="bold 8px sans-serif";x.fillText("\u2715",px,py+2.8)}}});
  if(s.ours){x.fillStyle=ORG.c;x.font="bold 10px sans-serif";x.fillText(ORG.name,s.x,s.y-(s.foes.length?24:18));
   if(s.fPhase&&s.alive){const fpC=s.fPhase=="PUSH"?"#34d399":s.fPhase=="3RD"?"#fb923c":s.fPhase=="RESET"?"#f87171":"#38bdf8";x.fillStyle=fpC;x.font="bold 8px sans-serif";x.fillText(s.fPhase=="3RD"?"3RD PARTY":s.fPhase,s.x,s.y+27)}}
  x.globalAlpha=1}
 if(g.fx&&g.fx.length){for(const fx of g.fx){const age=g.t-fx.t;if(age<0||age>18)continue;const k=age/18;x.save();x.globalAlpha=1-k;x.strokeStyle=fx.c;x.lineWidth=2.5*(1-k)+.5;x.beginPath();x.arc(fx.x,fx.y,6+k*24,0,6.283);x.stroke();x.restore()}}}

const Icon=({n,c="w-4 h-4"})=>{const d={play:'<polygon points="6 3 20 12 6 21"/>',pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',ff:'<polygon points="5 4 15 12 5 20"/><line x1="19" y1="5" x2="19" y2="19"/>',radio:'<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"/>',trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M18 2H6v7a6 6 0 0 0 12 0z"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>',menu:'<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',home:'<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>',cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',bar:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',chev:'<polyline points="6 9 12 15 18 9"/>',x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'}[n];
 return html`<svg class=${c} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" dangerouslySetInnerHTML=${{__html:d}}></svg>`};
const SKINS=["#f8d5b8","#ecc09c","#d9a074","#b87c52","#8d5736","#5f3922"];
const HAIRS=["#18181b","#3b2417","#713f12","#ca8a04","#991b1b","#e2e8f0","#1d4ed8","#7e22ce"];
function avatarOf(p){let h=p&&typeof p.look=="number"?p.look:((p&&p.id?p.id*2654435761:1337)^Array.from((p&&p.n)||"X").reduce((a,c)=>((a<<5)-a+c.charCodeAt(0))|0,0))>>>0;
 return{sk:h%6,hs:(h>>>3)%8,hc:(h>>>6)%8,fh:(h>>>9)%5,ac:(h>>>12)%4}}
const Avatar=({p,sz=40,own=false})=>{if(!p)return null;const a=avatarOf(p),sk=SKINS[a.sk],hc=HAIRS[a.hc],jc=own?ORG.c:(RC[p.role]||"#475569"),bg="#0d0d13";
 return html`<svg width=${sz} height=${sz} viewBox="0 0 64 64" class="shrink-0" style=${{background:bg,border:"2px solid "+jc,borderRadius:"2px",boxShadow:"2px 2px 0 #000"}}>
  <path d="M10 64 C12 48 20 44 32 44 C44 44 52 48 54 64 Z" fill=${jc}/>
  <path d="M24 44 L32 52 L40 44" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="27" y="38" width="10" height="8" rx="3" fill=${sk}/>
  <ellipse cx="32" cy="28" rx="12" ry="13.5" fill=${sk}/>
  <circle cx="27.5" cy="27.5" r="1.7" fill="#0f172a"/><circle cx="36.5" cy="27.5" r="1.7" fill="#0f172a"/>
  <path d="M25 23.5 Q27.5 22 30 23.5 M34 23.5 Q36.5 22 39 23.5" fill="none" stroke=${hc} stroke-width="1.5" stroke-linecap="round"/>
  <path d="M29 34 Q32 35.8 35 34" fill="none" stroke="#472a1c" stroke-width="1.4" stroke-linecap="round"/>
  ${a.fh==1&&html`<path d="M24 33 Q32 41 40 33" fill="none" stroke=${hc} stroke-width="2.2" opacity="0.35"/>`}
  ${a.fh==2&&html`<path d="M28 35 Q32 41 36 35 L34 39 Q32 41 30 39 Z" fill=${hc}/>`}
  ${a.fh==3&&html`<path d="M21 29 C21 39 26 42 32 42 C38 42 43 39 43 29 C41 34 37 36 32 36 C27 36 23 34 21 29 Z" fill=${hc} opacity="0.9"/>`}
  ${a.fh==4&&html`<path d="M27 32.5 Q32 31 37 32.5" fill="none" stroke=${hc} stroke-width="2" stroke-linecap="round"/>`}
  ${a.hs==0&&html`<path d="M20 26 C20 15 26 13 32 13 C38 13 44 15 44 26 C42 20 38 18 32 18 C26 18 22 20 20 26 Z" fill=${hc}/>`}
  ${a.hs==1&&html`<path d="M19 26 C19 14 27 11 35 12 C42 13 46 17 45 25 L41 19 L34 17 L24 20 Z" fill=${hc}/>`}
  ${a.hs==2&&html`<path d="M19 25 L23 13 L28 16 L33 10 L37 16 L43 13 L45 25 C41 19 23 19 19 25 Z" fill=${hc}/>`}
  ${a.hs==3&&html`<path d="M21 24 C22 15 27 13 32 13 C37 13 42 15 43 24 C39 18 25 18 21 24 Z" fill=${hc} opacity="0.82"/>`}
  ${a.hs==4&&html`<path d="M18 39 C17 20 21 12 32 12 C43 12 47 20 46 39 L42 38 C43 24 40 18 32 18 C24 18 21 24 22 38 Z" fill=${hc}/>`}
  ${a.hs==5&&html`<path d="M20 25 C20 14 25 12 32 12 C39 12 44 14 44 25 C40 19 24 19 20 25 Z" fill=${hc}/><rect x="20" y="19" width="24" height="3.5" rx="1.5" fill=${jc}/>`}
  ${a.hs==6&&html`<path d="M19 28 C18 14 25 11 32 12 C39 11 46 14 45 28 C42 21 37 18 32 19 C27 18 22 21 19 28 Z" fill=${hc}/><circle cx="32" cy="12" r="4" fill=${hc}/>`}
  ${a.hs==7&&html`<path d="M20 25 C20 16 25 13 32 13 C39 13 44 16 44 25 L40 20 L24 20 Z" fill=${hc}/>`}
  ${a.ac==1&&html`<g><path d="M19 27 C19 11 45 11 45 27" fill="none" stroke="#e2e8f0" stroke-width="2.4"/><rect x="17" y="24" width="4" height="8" rx="2" fill="#334155"/><rect x="43" y="24" width="4" height="8" rx="2" fill="#334155"/><path d="M19 31 Q22 36 28 36" fill="none" stroke="#94a3b8" stroke-width="1.3"/></g>`}
  ${a.ac==2&&html`<g stroke="#e2e8f0" stroke-width="1.4" fill="rgba(0,229,255,.18)"><rect x="23.5" y="24.5" width="7.5" height="5.5" rx="1.5"/><rect x="33" y="24.5" width="7.5" height="5.5" rx="1.5"/><line x1="31" y1="27" x2="33" y2="27"/></g>`}
  ${a.ac==3&&html`<path d="M21 20 Q32 17 43 20" fill="none" stroke=${jc} stroke-width="2.6" stroke-linecap="round"/>`}
 </svg>`};
const OvrPill=({v})=>{const r=Math.round(v),st=r>=85?{background:"#d9ff00",color:"#09090b"}:r>=77?{background:"#38e88c",color:"#09090b"}:r>=68?{background:"#00e5ff",color:"#09090b"}:{background:"#2f2f3d",color:"#f4f1ea"};
 return html`<span class="hd-stamp hd-mono px-1.5 py-0.5 text-[10px] font-extrabold" style=${st}><span>${r}</span></span>`};
const Bar=({v,c,l,b=0})=>html`<div class="flex items-center gap-1.5 text-[10px] text-slate-400"><span class="w-12 truncate uppercase tracking-wider font-bold">${l}</span><div class="flex-1 h-2 bg-[#09090b] border border-[#2f2f3d] overflow-hidden"><div class="h-full" style=${{width:Math.min(100,v)+"%",background:c}}></div></div><span class=${"w-14 text-right hd-mono "+(b>0?"text-[#d9ff00] font-extrabold":"text-[#f4f1ea]")}>${v}${b>0?" (+"+b+")":""}</span></div>`;
const Opt=({on,fn,t,d,children})=>html`<button onClick=${fn} class=${"text-left p-2.5 transition-all "+(on?"hd-card-volt":"hd-card")} style=${on?{background:"rgba(217,255,0,.10)"}:{}}><div class="text-sm font-black uppercase tracking-tight text-[#f4f1ea]">${t}</div><div class="text-[11px] text-slate-400">${d}</div>${children}</button>`;
const Card=({p,s,em})=>{const T=TIERS[s.tier],lab=p.st=="down"?"DOWN":p.st=="dead"?"ELIM":s.state,ei=emoInfo(em||0),hdrBg=p.hot?"#ff2a4b":p.c;
 return html`<div class="hd-tc p-0" style=${{borderColor:p.hot?"#ff2a4b":p.c,boxShadow:p.hot?"3px 3px 0 #ff2a4b":"3px 3px 0 #000"}}>
  <div class="px-1.5 py-1 flex justify-between items-center gap-1" style=${{background:hdrBg,color:"#09090b"}}>
   <span class="text-[10px] font-black uppercase truncate leading-none">${p.n}</span>
   ${p.hot?html`<span class="hd-mono text-[8px] font-extrabold px-1 bg-[#09090b] text-[#d9ff00] shrink-0">\ud83d\udd25HOT</span>`:html`<span class="hd-mono text-[8px] font-extrabold px-1 bg-[#09090b] shrink-0" style=${{color:ei.c}}>${ei.t}</span>`}
  </div>
  <div class="p-1.5 space-y-1">
   <div class="h-1.5 bg-[#09090b] border border-[#2f2f3d] overflow-hidden"><div class="h-full" style=${{width:p.hp+"%",background:"#38e88c"}}></div></div>
   <div class="h-1.5 bg-[#09090b] border border-[#2f2f3d] overflow-hidden"><div class="h-full" style=${{width:Math.min(100,p.sh/T[2]*100)+"%",background:T[1]}}></div></div>
   <div class="hd-mono text-[9px] text-[#f4f1ea] font-bold">${T[0]} \u2022 ${Math.round(p.hp)}HP</div>
   <div class="hd-mono text-[9px] text-slate-400">K${p.kills} D${p.knocks} ${Math.round(p.dmg)}</div>
   <div class=${"hd-mono text-[9px] font-extrabold uppercase "+(p.st=="up"?"text-[#00e5ff]":"text-[#ff2a4b]")}>${lab}</div>
  </div>
 </div>`};

const mvpOf=pl=>{const t=k=>pl.reduce((a,p)=>a+p[k],0)||1,sc=p=>.3*p.kills/t("kills")+.25*p.dmg/t("dmg")+.25*p.knocks/t("knocks")+.2*p.rev/t("rev");return[...pl].sort((a,b)=>sc(b)-sc(a))[0]};
function analysis(g,sr={}){const c=g.cfg,s=g.sq[0],st=g.st,mp=mapOf(g),poi=mp.pois[c.poi]||mp.pois[0],b=[],T=TIERS[s.tier][0],syn=synergy(c);
 if(st.deathT&&st.deathT<70)b.push("Drop: "+poi.n+" ended your game early. You were eliminated at "+fmt(st.deathT)+" (#"+s.place+") after "+st.earlyF+" early fight(s)."+(poi.heat>.2?" This hot drop was heavily contested. Try Safe Edge or Mid-Map Choke.":""));
 else b.push(poi.heat>.2?"Drop: "+poi.n+" gave you fast "+T+" gear and you survived the contested landing.":"Drop: "+poi.n+" kept off-drop fights low, but looting was slower. You finished with "+T+" armor ("+Math.round(s.gear)+"% gear).");
 if(c.macro=="early")b.push(st.storm<40?"Macro: Early Zone Rotate kept you ahead of the storm ("+Math.round(st.storm)+" storm damage) and claimed center-ring positions first.":"Macro: Early Zone Rotate got you moving, but "+Math.round(st.storm)+" storm damage shows rotations ran late or gear was thin ("+T+").");
 if(c.macro=="edge")b.push(st.third>0?"Macro: Edge Play created "+st.third+" third-party window(s)"+(s.kills>0?" and you cashed in on weakened squads.":", but none converted into kills."):"Macro: Edge Play found no third-party windows this ring pull. Few fights happened near you.");
 if(c.macro=="loot")b.push("Macro: Split & Loot reached "+T+" gear ("+Math.round(s.gear)+"%)."+(st.deathT&&st.deathT<150?" But you were caught before the ring game, and the gear never paid off.":" That fight power helped in the late rings."));
 b.push(c.rule=="passive"?"Rules: Passive took "+st.fights+" fights ("+st.init+" initiated) and disengaged "+st.dis+" time(s). "+(s.kills<2?"Safe, but it capped your kill points.":"You still found kills when forced."):c.rule=="calc"?"Rules: Calculated started "+st.init+" of "+st.fights+" fights, only on power advantage, and wiped "+st.wins+" squad(s).":"Rules: Hyper-Aggressive started "+st.init+" fights and wiped "+st.wins+" squad(s). "+(s.kills>0?(s.place>10?"Over-extending cost you the late game despite the kills.":"The pressure turned into kills."):s.pl.some(p=>p.knocks>0)?"Downs never converted into kills.":"The aggression produced no downs or kills."));
 if((s.agg??60)>=72&&c.rule=="passive")b.push("Tempo: High squad Aggr ("+Math.round(s.agg)+") clashed with Passive rules - your entry player wants fights.");
 else if((s.agg??60)<=50&&c.rule=="hyper")b.push("Tempo: Low squad Aggr ("+Math.round(s.agg)+") struggled to force Hyper-Aggressive full-sends.");
 b.push("Archetype: "+COMPS[c.comp].n+" gave "+(syn>=0?"+":"")+Math.round(syn*100)+"% plan synergy. Revives this match: "+s.pl.reduce((a,p)=>a+p.rev,0)+".");
 if(st.beacons||st.bridges||st.flanks||(st.roadT||0)>=4){const rt=[];if(st.beacons)rt.push("scanned "+st.beacons+" Recon Beacon");if(st.bridges)rt.push("routed over bridge choke");if(st.flanks)rt.push("curved "+st.flanks+" flank around pinch");if((st.roadT||0)>=4)rt.push("rode roads (+14% spd)");b.push("Rotations ("+(ROT_PRI.find(x=>x.k==(c.rotPri||"balanced"))?.n||"Standard")+"): "+rt.join(", ")+".")}
 const dd=(g.cfg.prep||[]).map((x,i)=>x.d!="none"&&DR[x.d]?ROSTER[i].n+" "+DR[x.d][0]+" ("+Math.round(s.pl[i].dmg)+" dmg, "+s.pl[i].kills+" K)":null).filter(Boolean);
 b.push(dd.length?"Prep: "+dd.join("; ")+". Drills cost form for the next game.":"Prep: no focus drills, so your squad rested and rebuilt form.");
 b.push("Landmarks: you dropped at "+s.lm+" ("+poi.n+"), sharing the structure with "+(s.cont||0)+" squad(s) and the zone with "+(s.zone||0)+"."+(st.deathT?" You were eliminated near "+st.deathAt+".":""));
 const ca=Object.entries(g.st.ab||{}),chp=(g.cfg.prep||[]).map(p=>CH.find(c=>c.id==p.ch)).filter(Boolean);
 if(chp.length){const cmf=(g.cfg.prep||[]).map((p,i)=>ROSTER[i]&&ROSTER[i].sig&&ROSTER[i].sig.includes(p.ch)?ROSTER[i].n:null).filter(Boolean);
  b.push("Champions: "+chp.map(c=>c.n).join("/")+" gave "+COMPS[g.cfg.comp].n+(cmf.length?"; +5% comfort for "+cmf.join(", "):"; no signature comfort")+"."+(ca.length?" Abilities: "+ca.map(([k,v])=>v.ch+" "+k+" x"+v.uses+" (~"+Math.round(v.imp)+" "+(v.imp?"impact":"")+")").join("; ")+".":" No abilities fired (no fights)."))}
 const nx=sr.done?"the next series":"Game "+(g.no+1);let adv;
 if(st.deathT&&st.deathT<90)adv="you died at "+fmt(st.deathT)+" off-drop. For "+nx+" try "+(poi.heat>.2?"a quieter drop like Safe Edge or Mid-Map Choke.":"a more defensive engagement rule or a higher-loot drop.");
 else if(st.storm>80)adv="the storm cost "+Math.round(st.storm)+" damage. For "+nx+" try Early Zone Rotate or a faster comp.";
 else if(s.kills<2)adv="only "+s.kills+" kill(s) were scored. For "+nx+" try Calculated or Hyper rules, or an Edge Play third-party plan.";
 else adv="the kills were there but the end-game slipped. For "+nx+" try a stronger-looting drop or Hard-Zone Defensive.";
 b.push(sr.done?"Series wrap: finished the circuit #"+sr.myRank+" of "+(sr.n||20)+" with "+sr.ctot+" Circuit Pts. "+(sr.myRank==1?"Circuit champions! Keep the core plan next series, or test a riskier setup.":"Last game #"+s.place+": "+adv):s.place==1?"Verdict: Champions! Your plan fit this ring pull. Run it back in "+nx+" or test a riskier setup.":s.place<=5?"Verdict: Top-5, "+adv:"Verdict: Placed #"+s.place+"; "+adv);
 return b}

const FA=[
{id:1,n:"Vex",role:"IGL",sub:"Shotcaller",aim:72,iq:92,com:90,clu:70,agg:45,cost:34,tr:"Zone reader. Fits Hard-Zone"},
{id:2,n:"Orion",role:"IGL",sub:"Rookie Caller",aim:60,iq:70,com:72,clu:55,agg:50,cost:20,tr:"Budget pick. Fits Balanced Flex"},
{id:3,n:"Sable",role:"IGL",sub:"Edge Reader",aim:68,iq:84,com:80,clu:66,agg:40,cost:28,tr:"Third-party eye. Fits Edge Play"},
{id:4,n:"Tycho",role:"IGL",sub:"Superstar Caller",aim:78,iq:96,com:92,clu:80,agg:55,cost:44,tr:"Elite all-round. Fits any plan"},
{id:5,n:"Juno",role:"IGL",sub:"Tempo Caller",aim:64,iq:78,com:76,clu:62,agg:60,cost:23,tr:"Fast rotations. Fits Early Rotate"},
{id:6,n:"Bram",role:"IGL",sub:"Veteran Anchor",aim:70,iq:80,com:82,clu:72,agg:35,cost:30,tr:"Calm veteran. Fits Hard-Zone"},
{id:7,n:"Kaze",role:"Fragger",sub:"Entry",aim:94,iq:58,com:60,clu:76,agg:90,cost:36,tr:"Hot-drop entry. Fits Dive"},
{id:8,n:"Rook",role:"Fragger",sub:"Rookie Entry",aim:66,iq:50,com:52,clu:58,agg:80,cost:20,tr:"Raw talent. Fits Dive"},
{id:9,n:"Zane",role:"Fragger",sub:"Second Entry",aim:84,iq:62,com:65,clu:70,agg:82,cost:30,tr:"Reliable slayer. Fits Balanced"},
{id:10,n:"Ash",role:"Fragger",sub:"Superstar Entry",aim:98,iq:66,com:70,clu:88,agg:95,cost:45,tr:"Game-breaker. Fits Dive"},
{id:11,n:"Lynx",role:"Fragger",sub:"Flex Fragger",aim:76,iq:60,com:64,clu:66,agg:70,cost:24,tr:"Steady hands. Fits Balanced"},
{id:12,n:"Dax",role:"Fragger",sub:"Pressure Entry",aim:88,iq:55,com:58,clu:74,agg:92,cost:33,tr:"Ape pusher. Fits Hyper rules"},
{id:13,n:"Mira",role:"Support",sub:"Anchor",aim:66,iq:74,com:82,clu:88,agg:38,cost:28,tr:"Clutch reviver. Fits Hard-Zone"},
{id:14,n:"Pip",role:"Support",sub:"Rookie Anchor",aim:52,iq:60,com:66,clu:58,agg:35,cost:20,tr:"Budget medic. Fits Passive"},
{id:15,n:"Nell",role:"Support",sub:"Utility Anchor",aim:72,iq:80,com:84,clu:80,agg:42,cost:31,tr:"Strong utility. Fits Edge Play"},
{id:16,n:"Kira",role:"Support",sub:"Superstar Anchor",aim:80,iq:88,com:90,clu:92,agg:50,cost:44,tr:"Elite closer. Fits any plan"},
{id:17,n:"Odo",role:"Support",sub:"Veteran Reset",aim:62,iq:70,com:74,clu:70,agg:40,cost:24,tr:"Reset specialist. Fits Hard-Zone"},
{id:18,n:"Wren",role:"Support",sub:"Flex Anchor",aim:70,iq:76,com:78,clu:76,agg:45,cost:27,tr:"Versatile. Fits Balanced"},
{id:19,n:"Pax",role:"IGL",sub:"Prospect Caller",aim:66,iq:80,com:78,clu:62,agg:50,cost:22,tr:"Scouted. Sharp read for the price",sc:2},
{id:20,n:"Vale",role:"Fragger",sub:"Prospect Entry",aim:82,iq:60,com:62,clu:68,agg:80,cost:25,tr:"Scouted. Raw aim, cheap",sc:2},
{id:21,n:"Ione",role:"Support",sub:"Prospect Anchor",aim:70,iq:80,com:80,clu:80,agg:42,cost:24,tr:"Scouted. Clutch upside",sc:3},
{id:22,n:"Sora",role:"Flex",sub:"Hybrid Entry",aim:82,iq:78,com:80,clu:78,agg:68,cost:32,tr:"Adapts to any comp or ban wave"},
{id:23,n:"Kestrel",role:"Flex",sub:"Rookie Flex",aim:70,iq:68,com:72,clu:70,agg:62,cost:21,tr:"Budget versatile prospect"},
{id:24,n:"Valk",role:"Flex",sub:"Superstar Flex",aim:88,iq:86,com:86,clu:88,agg:72,cost:43,tr:"Ban-proof superstar hybrid"},
{id:25,n:"Nyxon",role:"Flex",sub:"Tempo Flex",aim:80,iq:74,com:76,clu:74,agg:76,cost:27,tr:"Aggressive hybrid fragger/recon"},
{id:26,n:"Trix",role:"Flex",sub:"Utility Flex",aim:74,iq:78,com:82,clu:80,agg:52,cost:26,tr:"Support-leaning hybrid anchor"},
{id:27,n:"Vesper",role:"Flex",sub:"Prospect Flex",aim:78,iq:80,com:78,clu:78,agg:65,cost:24,tr:"Scouted. All-class champion comfort",sc:2}];
const ROLES=["IGL","Fragger","Support","Flex"],RC={IGL:"#d9ff00",Fragger:"#ff2a4b",Support:"#38e88c",Flex:"#00e5ff"},ovr=p=>(p.aim+p.iq+p.com+p.clu)/4;
const DEV_T={star:{n:"\u2605 Superstar",c:"#facc15"},up:{n:"\u2197 High Upside",c:"#34d399"},norm:{n:"\u2022 Normal",c:"#94a3b8"},vet:{n:"\u2550 Veteran",c:"#60a5fa"}};
const devOf=f=>(f&&ORG.sVar&&ORG.sVar.devMod&&ORG.sVar.devMod[f.id])||(f&&f.dev?f.dev:(f&&f.cost>=42?"star":f&&f.cost<=24?"up":f&&f.sub&&/Veteran/.test(f.sub)?"vet":"norm"));
const SIM_DIF={chill:{k:"chill",n:"Chill",rMod:-4,adM:.5,mpG:.04,d:"AI -4 rating, slower adaptation"},pro:{k:"pro",n:"Pro",rMod:0,adM:1,mpG:.1,d:"Balanced pro lobby & normal adaptation"},algs:{k:"algs",n:"ALGS",rMod:4,adM:1.5,mpG:.18,d:"AI +4 rating, aggressive counters & MP focus"}};
const REC_DIF={gen:{k:"gen",n:"Generous",sal:.85,negB:.1,payR:.12,d:"-15% salaries, easier portal, 12% payroll"},std:{k:"std",n:"Standard",sal:1,negB:0,payR:.15,d:"Balanced salaries, portal & 15% payroll"},cut:{k:"cut",n:"Cutthroat",sal:1.15,negB:-.1,payR:.18,d:"+15% salaries, stricter portal, 18% payroll"}};
const PATCH_FREQ={low:{k:"low",n:"Stable",d:"1 patch/season (Pre-GC only)",mult:.15,metaB:.04,nBuf:2,nNrf:1},std:{k:"std",n:"Standard",d:"2 patches/season (Split 2 & Pre-GC)",mult:.15,metaB:.04,nBuf:2,nNrf:1},high:{k:"high",n:"Chaotic",d:"Every stage • +20%/-20% swings & +6% meta",mult:.2,metaB:.06,nBuf:3,nNrf:2}};
const freshSet=()=>({sim:"pro",rec:"std",patch:"std",aging:true,skipBc:false});
const freshAdapt=()=>({poi:{},mac:{},rule:{},comp:{},heat:0,note:""});
const simCfg=()=>SIM_DIF[(ORG.set&&ORG.set.sim)||"pro"]||SIM_DIF.pro;
const recCfg=()=>REC_DIF[(ORG.set&&ORG.set.rec)||"std"]||REC_DIF.std;
const patchCfg=()=>PATCH_FREQ[(ORG.set&&ORG.set.patch)||"std"]||PATCH_FREQ.std;
function aiCounterStyles(ad,adM){if(!ad)return null;const thr=adM<1?3:2;
 const topM=Object.entries(ad.mac||{}).sort((a,b)=>b[1]-a[1])[0];
 const topR=Object.entries(ad.rule||{}).sort((a,b)=>b[1]-a[1])[0];
 const topC=Object.entries(ad.comp||{}).sort((a,b)=>b[1]-a[1])[0];
 if(topM&&topM[0]=="early"&&topM[1]>=thr)return["Edge","Rusher"];
 if((topR&&topR[0]=="hyper"&&topR[1]>=thr)||(topC&&topC[0]=="dive"&&topC[1]>=thr))return["Camper","Balanced"];
 if(topM&&topM[0]=="loot"&&topM[1]>=thr)return["Rusher","Edge"];
 return null}
function recTendency(g){if(!g||SE.sw||!g.cfg)return;const ad=ORG.aiAdapt||(ORG.aiAdapt=freshAdapt()),me=g.sq&&g.sq[0];if(!me||!me.ours)return;
 const mk2=String(g.mapId||0);ad.poi[mk2]=ad.poi[mk2]||{};const pk=String(g.cfg.poi||0);ad.poi[mk2][pk]=(ad.poi[mk2][pk]||0)+1;
 if(g.cfg.macro)ad.mac[g.cfg.macro]=(ad.mac[g.cfg.macro]||0)+1;
 if(g.cfg.rule)ad.rule[g.cfg.rule]=(ad.rule[g.cfg.rule]||0)+1;
 if(g.cfg.comp)ad.comp[g.cfg.comp]=(ad.comp[g.cfg.comp]||0)+1;
 const fl=Math.min(2,(ORG.career&&ORG.career.champs||0)*.5);
 const hd=me.place==1?.45:me.place<=5?.2:me.place>=14?-.25:0;
 ad.heat=Math.round(cl((ad.heat||0)+hd,fl,4)*10)/10;
 ad.note=aiRead(g.mapId)}
function aiRead(mapId){const ad=ORG.aiAdapt;if(!ad)return"Rivals still gathering tape on your tendencies.";
 const sc=simCfg(),parts=[];
 const mk2=String(mapId||0),pm=ad.poi&&ad.poi[mk2];
 if(pm){const top=Object.entries(pm).sort((a,b)=>b[1]-a[1])[0];if(top&&top[1]>=(sc.adM<1?3:2)){const pn=MAPS[+mk2]&&MAPS[+mk2].pois[+top[0]]?MAPS[+mk2].pois[+top[0]].n:"your POI";parts.push("contesting "+pn)}}
 const cs=aiCounterStyles(ad,sc.adM);
 if(cs)parts.push("running "+cs.join("/")+" counters");
 if(ad.heat>=1.5)parts.push("Dynasty Heat "+ad.heat.toFixed(1)+"/4 (+"+Math.round(ad.heat*sc.adM*10)/10+" AI)");
 return parts.length?"Rivals adapted: "+parts.join(" \u2022 ")+".":"Rivals still gathering tape — mix up your drops & macro to stay ahead."}
const ORG={region:"NA",season:1,name:"Gold Rush",origName:"",wSeed:0,c:"#facc15",mode:"c6",bank:100,tp:15,tpUndo:{},fans:2500,milestones:[],streak:0,sznCrowns:0,almanac:[],records:{bestPts:{v:0,who:"",szn:0},bestKills:{v:0,who:"",szn:0}},mapPoi:{0:0,1:0,2:0},mapFam:{0:0,1:0,2:0},coachRep:1,board:null,tips:{},presets:[null,null,null],own:[],career:{champs:0,splits:0,best:0},fac:{lab:1,rec:1,scout:1,acad:1},grow:{},statXp:{},world:{},mor:{},rooks:[],signed:{},scouted:{},ctr:{},clauses:{},awards:[],pStats:{},retired:[],ages:{},hof:[],rivalries:{},sVar:null,mastery:{},traits:{},sponsor:null,bench:null,acad:[],staff:{},set:freshSet(),aiAdapt:freshAdapt()};
const MPT=60,FACS=[["lab","Data & Vod Lab","Drills +1/+2 stat, -1/-2 TP discount & bonus Match TP"],["rec","Recovery Lounge","+3/+6 Form recovery"],["scout","Scouting Department","-10%/-15% salaries, trait intel & Prospect Discovery"],["acad","Academy Talent Lab","1/2/3 Youth slots, split growth & $0k Promote From Within"]];
const drb=(dr,k)=>dr&&dr[1]==k?dr[2]+ORG.fac.lab-1:0,rb=()=>(ORG.fac.rec-1)*3,fc=f=>Math.round(f.cost*(1-[0,.1,.15][ORG.fac.scout-1])*(1-(typeof fanTier=="function"?fanTier().disc:0))*recCfg().sal),vis=f=>(f.sc||1)<=ORG.fac.scout,facCost=lv=>lv==1?15:30;
const freshOrg=o=>({bank:100,origName:"",wSeed:0,tp:15,tpUndo:{},fans:2500,milestones:[],streak:0,sznCrowns:0,almanac:[],records:{bestPts:{v:0,who:"",szn:0},bestKills:{v:0,who:"",szn:0}},mapPoi:{0:0,1:0,2:0},mapFam:{0:0,1:0,2:0},coachRep:1,board:null,tips:{},tut:{step:0,done:false,skipped:false},runMeta:{comps:{},macros:{},rotPris:{},mapsWon:{},startTier:"B"},presets:[null,null,null],own:[],career:{champs:0,splits:0,best:0},fac:{lab:1,rec:1,scout:1,acad:1},grow:{},statXp:{},world:{},mor:{},rooks:[],signed:{},scouted:{},ctr:{},clauses:{},awards:[],pStats:{},retired:[],ages:{},hof:[],rivalries:{},sVar:null,mastery:{},traits:{},sponsor:null,bench:null,acad:[],staff:{},set:freshSet(),aiAdapt:freshAdapt(),region:"NA",season:1,...o});
const TUT_STEPS=[
 {k:"camp",scr:"camp",t:"1/5 • CAMP HUB",b:"Spend Training Points (+), react to the Social Feed, and pick a Season Sponsor before skipping or finishing Pre-Season."},
 {k:"vote",scr:"vote",t:"2/5 • DRAFT BAN BOARD",b:"Vote alongside the lobby on 1 Opening Champion Ban and the 3-Map Rotation Order before the stage begins."},
 {k:"prep",scr:"prep",t:"3/5 • MATCH PREP",b:"Pick your Drop POI, Macro, Rotate Priority (roads/bridges/beacons), and Champions — or tap Optimize Plan."},
 {k:"match",scr:"match",t:"4/5 • WATCH LIVE SIM",b:"ALGS rules prohibit live coach comms. Watch rotations unfold at 1x–8x, toggle Auto-1x endgame, or hit Instant."},
 {k:"report",scr:"report",t:"5/5 • COACH REPORT & MP",b:"Check post-match highlights, Morale Checks & Huddles. Reach 60 pts in Grand Finals to hit Match Point and win it all!"}
];
function mkSocialFeed(ctx,forceNew){
 const S=SE.ss;if(!S)return[];
 const store=ctx=="off"?S.off:S.camp;
 if(!store)return[];
 if(!forceNew&&Array.isArray(store.social)&&store.social.length)return store.social;
 const reg=S.region||ORG.region||"NA",regT=(S.teams&&S.teams[reg]||NAMES).filter(n=>n!=ORG.name);
 const rivEntries=Object.entries(ORG.rivalries||{}).sort((a,b)=>(b[1]?.heat||0)-(a[1]?.heat||0));
 const h=(ORG.season*31+(S.week||1)*17+(ORG.bank||100)*7+(ORG.name||"").length*13+(ctx=="off"?97:11))>>>0;
 const riv=(rivEntries[0]&&rivEntries[0][0])||regT[h%Math.max(1,regT.length)]||"Apex Wolves";
 const riv2=regT[(h+3)%Math.max(1,regT.length)]||"Iron Knights";
 const ourH="@"+(ORG.name||"Org").replace(/[^A-Za-z0-9]/g,"").slice(0,12)+"GG";
 const rivH="@"+riv.replace(/[^A-Za-z0-9]/g,"").slice(0,12)+"GG";
 const p0=ROSTER[0]||{n:"Vex"},p1=ROSTER[1]||p0,p2=ROSTER[2]||p0;
 const rk=ctx=="off"?(S.rank||0):((S.sp&&S.sp.s1)||0);
 const offPosts=[
  {id:"o1_"+h,handle:rivH,name:riv,badge:"RIVAL",tag:"TRASH TALK",rival:riv,likes:420+(h%900),rts:88+(h%180),
   txt:rk&&rk<=5?ourH+" really bragging about #"+rk+"? Run it back on "+MAPS[h%3].n+" next season \u2014 we're claiming center ring.":"Free agents calling "+riv+" first this portal. Meanwhile "+ourH+" still sorting out who's calling endgame."},
  {id:"o2_"+h,handle:"@"+p1.n.replace(/[^A-Za-z0-9]/g,"")+"FPS",name:p1.n,badge:"ROSTER",tag:"BANTER",rival:"",likes:610+(h%700),rts:112+(h%140),
   txt:ctx=="off"&&S.off&&S.off.poach?"DMs going crazy this break \ud83d\udc40 Just tell me if we're running it back or chasing rings somewhere else.":"Off-season aim grind hitting different. Tell "+riv2+" to stop ducking scrim blocks!"},
  {id:"o3_"+h,handle:"@DropIntel",name:"DropIntel",badge:"INSIDER",tag:"LEAK",rival:riv2,likes:1140+(h%1500),rts:290+(h%320),
   txt:"SOURCES: "+riv2+" eyeing a massive roster shakeup ahead of S"+(ORG.season+1)+". Word is "+ourH+"'s bank ($"+ORG.bank+"k) has rival GMs sweating in the portal."},
  {id:"o4_"+h,handle:"@RingChatter",name:"RingChatter",badge:"CASTER",tag:"DEBATE",rival:"",likes:530+(h%650),rts:74+(h%110),
   txt:"Hot take for S"+(ORG.season+1)+": teams running "+((ORG.aiAdapt&&ORG.aiAdapt.mac&&ORG.aiAdapt.mac.edge>1)?"Edge Play":"Beacon Rotates")+" clear the "+reg+" qualifier lobby. Agree or ratio?"}
 ];
 const campPosts=[
  {id:"c1_"+h,handle:rivH,name:riv,badge:"RIVAL",tag:"SUBTWEET",rival:riv,likes:310+(h%500),rts:64+(h%110),
   txt:"Hearing "+ourH+" is spending all week on VODs & scrims. Can't wait to contest "+MAPS[(S.week||1)%3].n+" bridge on match day \ud83d\ude0e"},
  {id:"c2_"+h,handle:"@"+p0.n.replace(/[^A-Za-z0-9]/g,"")+"FPS",name:p0.n,badge:"ROSTER",tag:"MORALE",rival:"",likes:490+(h%420),rts:78+(h%95),
   txt:(p2.n||"Squad")+" & "+p1.n+" locked in after film review. If we hit our Beacon timings early, "+reg+" isn't ready."}
 ];
 const out=(ctx=="off"?offPosts:campPosts).map(x=>({...x,replied:null,res:""}));
 store.social=out;return out}
function replySocial(ctx,idx,choice){
 const S=SE.ss;if(!S)return{ok:false,msg:"No active season"};
 const store=ctx=="off"?S.off:S.camp;
 if(!store||!Array.isArray(store.social)||!store.social[idx])return{ok:false,msg:"Post not found"};
 const p=store.social[idx];if(p.replied)return{ok:false,msg:"Already replied"};
 const goodFin=(S.rank&&S.rank<=10)||(S.sp&&S.sp.s1&&S.sp.s1<=10)||ORG.career.champs>0;
 p.replied=choice;
 if(choice=="cook"){addFans(1200);if(p.rival)addRivalry(p.rival,"Social media clapback",1);p.likes+=340;p.rts+=95;p.res="Cooked them! +1.2K Fans"+(p.rival?", +1 Heat vs "+p.rival:"")}
 else if(choice=="meme"){addFans(900);const dm=goodFin?2:-1;ROSTER.forEach(r=>{if(r.id)addMor(r.id,dm)});p.likes+=480;p.rts+=130;p.res="Posted the meme! +900 Fans, "+(dm>0?"+2 Morale (went viral)":"-1 Morale (got ratioed)")}
 else{addFans(400);ROSTER.forEach(r=>{if(r.id)addMor(r.id,3)});p.likes+=190;p.rts+=28;p.res="Kept it classy. +400 Fans, +3 Team Morale"}
 if(typeof HD_TELEM!="undefined"&&HD_TELEM.track)HD_TELEM.track("social_reply",{ctx,choice,tag:p.tag});
 return{ok:true,msg:p.res}}
function calcRunScore(){
 const rm=ORG.runMeta||{comps:{},macros:{},rotPris:{},mapsWon:{},startTier:"B"};
 const uC=Object.keys(rm.comps||{}).length,uM=Object.keys(rm.macros||{}).length,uR=Object.keys(rm.rotPris||{}).length;
 const vVar=Math.min(25,uC*4+uM*4+uR*3);
 const mWon=Object.keys(rm.mapsWon||{}).length,famAvg=Math.round((mapFamOf(0)+mapFamOf(1)+mapFamOf(2))/3);
 const vMap=Math.min(25,mWon*5+Math.round(famAvg*.1));
 const tB={C:14,B:10,A:5,S:2}[rm.startTier||"B"]||8;
 const dB=(ORG.set?.sim=="algs"?6:ORG.set?.sim=="pro"?3:0)+(ORG.set?.rec=="cut"?3:ORG.set?.rec=="std"?1:0)+(ORG.set?.patch=="high"?2:ORG.set?.patch=="std"?1:0);
 const vDif=Math.min(25,tB+dB);
 const cr=ORG.career||{champs:0,splits:0,best:0},ms=(ORG.milestones||[]).length;
 const vChm=Math.min(25,cr.champs*9+ms*2+(cr.best&&cr.best<=5?5:cr.best&&cr.best<=12?3:0)+Math.min(4,cr.splits));
 const total=cl(vVar+vMap+vDif+vChm,0,100);
 const grade=total>=90?"S+":total>=80?"S":total>=68?"A":total>=52?"B":"C";
 return{total,grade,pillars:[
  {k:"var",n:"Tactical Variety",v:vVar,max:25,d:uC+" comps • "+uM+" macros • "+uR+" rotates"},
  {k:"map",n:"Arena Mastery",v:vMap,max:25,d:mWon+"/3 maps won • "+famAvg+"% avg fam"},
  {k:"dif",n:"Underdog & Diff",v:vDif,max:25,d:(rm.startTier||"B")+"-Tier start • "+(simCfg().n)},
  {k:"chm",n:"Champ Pace",v:vChm,max:25,d:cr.champs+" titles • "+ms+"/"+DYNASTY_MS.length+" milestones"}
 ]}}
// Chunk 3 (v1.4): Node-safe anonymous Alpha telemetry & bug reporting
const HD_TELEM=(function(){
 const isWin=typeof window!="undefined";
 const cfg=()=>(isWin&&window.HOTDROP_ALPHA)||{version:"v1.4.0",endpoint:"",telemetryDefault:true};
 let _sid="",_opt=null,_crumbs=[],_errs=[],_q=[],_flushing=false;
 function getSid(){if(_sid)return _sid;try{if(isWin&&window.localStorage){let s=window.localStorage.getItem("hd_sid");if(!s){s="hd_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,8);window.localStorage.setItem("hd_sid",s)}_sid=s;return s}}catch(e){}_sid="hd_node_"+Math.random().toString(36).slice(2,8);return _sid}
 function isOn(){if(_opt!==null)return _opt;try{if(isWin&&window.localStorage){const v=window.localStorage.getItem("hd_telem_opt");if(v==="0")return false;if(v==="1")return true}}catch(e){}return cfg().telemetryDefault!==false}
 function setOn(v){_opt=!!v;try{if(isWin&&window.localStorage)window.localStorage.setItem("hd_telem_opt",_opt?"1":"0")}catch(e){}return _opt}
 function crumb(ev,d){_crumbs.push({t:Date.now(),ev,d:d||null});if(_crumbs.length>30)_crumbs.shift()}
 function recErr(msg,src,line){_errs.push({t:Date.now(),msg:String(msg||"error").slice(0,240),src:String(src||"").slice(0,80),line:line||0});if(_errs.length>10)_errs.shift()}
 function sendRaw(url,payload,useBeacon){
  if(!url||!isWin)return Promise.resolve({sent:false,reason:"offline"});
  const body=JSON.stringify(payload);
  try{if(useBeacon&&typeof navigator!="undefined"&&navigator.sendBeacon){const ok=navigator.sendBeacon(url,new Blob([body],{type:"text/plain;charset=utf-8"}));return Promise.resolve({sent:!!ok,via:"beacon"})}}catch(e){}
  try{if(typeof fetch=="function")return fetch(url,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body}).then(()=>({sent:true,via:"fetch"}),()=>({sent:false,reason:"network"}))}catch(e){}
  return Promise.resolve({sent:false,reason:"unsupported"})}
 function flush(useBeacon){
  const url=cfg().endpoint;if(!url||!_q.length||_flushing)return Promise.resolve({sent:false,count:0});
  const batch=_q.splice(0,20);_flushing=true;
  return sendRaw(url,{kind:"events",version:cfg().version||"v1.4.0",sid:getSid(),ts:Date.now(),events:batch},useBeacon).finally(()=>{_flushing=false})}
 function track(ev,data){
  crumb(ev,data);
  if(!isOn())return;
  _q.push({ev,t:Date.now(),data:data||null});
  if(_q.length>=12)flush(false)}
 function buildBugPayload(cat,note,curScr){
  const S=typeof SE!="undefined"&&SE.ss?SE.ss:null;
  const B=typeof SE!="undefined"&&SE.br?SE.br:null;
  return{
   kind:"bug",
   version:cfg().version||"v1.4.0",
   sid:getSid(),
   ts:new Date().toISOString(),
   category:String(cat||"Gameplay / Sim"),
   note:String(note||"").trim().slice(0,1200),
   screen:String(curScr||"menu"),
   ua:isWin&&typeof navigator!="undefined"?String(navigator.userAgent||"").slice(0,180):"node",
   vp:isWin?((window.innerWidth||0)+"x"+(window.innerHeight||0)):"0x0",
   state:{
    mode:typeof ORG!="undefined"?ORG.mode:"season",
    region:typeof ORG!="undefined"?ORG.region:"NA",
    season:typeof ORG!="undefined"?(ORG.season||1):1,
    bank:typeof ORG!="undefined"?(ORG.bank||0):0,
    phase:S?S.phase:"",
    week:S?S.week:0,
    stage:B?B.stage:"",
    gameInStage:B?B.g:0,
    org:typeof ORG!="undefined"?ORG.name:"",
    roster:typeof ROSTER!="undefined"?ROSTER.map(p=>p.n+"("+p.role+")"):[],
    set:typeof ORG!="undefined"&&ORG.set?ORG.set:null,
    tut:typeof ORG!="undefined"&&ORG.tut?ORG.tut:null
   },
   runScore:typeof calcRunScore=="function"?calcRunScore().total:0,
   breadcrumbs:_crumbs.slice(-20),
   errors:_errs.slice(-5)
  }}
 function sendBug(cat,note,curScr){
  const payload=buildBugPayload(cat,note,curScr);
  crumb("bug_report",{cat:payload.category});
  const url=cfg().endpoint;
  if(!url)return Promise.resolve({sent:false,savedLocal:true,reason:"no_endpoint",payload});
  return sendRaw(url,payload,false).then(r=>({...r,payload}))}
 if(isWin&&!window.__hdTelemBound){
  window.__hdTelemBound=1;
  try{
   window.addEventListener("error",e=>recErr(e.message,e.filename,e.lineno));
   window.addEventListener("unhandledrejection",e=>recErr(e.reason&&e.reason.message?e.reason.message:String(e.reason),"promise",0));
   window.addEventListener("beforeunload",()=>{try{flush(true)}catch(e){}});
  }catch(e){}
 }
 return{cfg,getSid,isOn,setOn,track,crumb,recErr,flush,buildBugPayload,sendBug,_getState:()=>({crumbs:_crumbs,errs:_errs,q:_q})};
})();
const allFA=(rks)=>[...FA,...(rks||ORG.rooks||[])];
const findFA=(id,rks)=>allFA(rks).find(x=>x.id==id);
const devKnown=f=>!f||!f.rookSzn||ORG.own.includes(f.id)||ORG.bench==f.id||(ORG.scouted&&ORG.scouted[f.id])||ORG.fac.scout>=3||(ORG.fac.scout==2&&(f.dev=="star"||f.dev=="up"));
const effPlayer=f=>{if(!f)return null;const g=ORG.grow&&ORG.grow[f.id]?ORG.grow[f.id]:{},sv=ORG.sVar&&ORG.sVar.statMod&&ORG.sVar.statMod[f.id]?ORG.sVar.statMod[f.id]:{},o={...f,gr:g,c:RC[f.role]||"#94a3b8"};for(const k of["aim","iq","com","clu"])o[k]=cl(f[k]+(sv[k]||0)+(g[k]||0),40,100);o.ovr=Math.round(ovr(o)*10)/10;return o};
// Chunk 2 (v1.4): Aging, Hall of Fame, Escalating Star Value & Rival Poaching
function ageOf(f){if(!f)return 21;if(ORG.ages&&typeof ORG.ages[f.id]=="number")return ORG.ages[f.id];if(f.rookSzn)return 18+(f.id%3);return f.sub&&/Veteran/.test(f.sub)?25+(f.id%3):20+(f.id%5)}
const ageStage=a=>a<=23?{t:"Growth",c:"#34d399"}:a<=27?{t:"Peak",c:"#facc15"}:a<=31?{t:"Veteran",c:"#60a5fa"}:a<=35?{t:"Declining",c:"#fb923c"}:{t:"Twilight",c:"#f87171"};
function starVal(f){if(!f)return 20;const base=fc(f),g=ORG.grow&&ORG.grow[f.id]?Object.values(ORG.grow[f.id]).reduce((a,b)=>a+b,0):0,cs=ORG.pStats&&ORG.pStats[f.id],aw=playerAwards(f.id).length;
 return Math.round(base+Math.floor(g/3)*2+(cs&&cs.titles?cs.titles*4:0)+aw*3)}
function inductHoF(f,age){if(!f)return"";if(!Array.isArray(ORG.hof))ORG.hof=[];const ep=effPlayer(f),cs=ORG.pStats&&ORG.pStats[f.id]?{...ORG.pStats[f.id]}:null,aw=playerAwards(f.id).length;
 ORG.hof.unshift({id:f.id,n:f.n,role:f.role,age,ovr:ep?ep.ovr:ovr(f),szn:ORG.season,stats:cs,awards:aw});if(ORG.hof.length>24)ORG.hof.length=24;
 ORG.own=ORG.own.filter(i=>i!=f.id);if(ORG.ctr)delete ORG.ctr[f.id];if(ORG.clauses)delete ORG.clauses[f.id];ORG.bank+=18;
 return f.n+" (Age "+age+") retired into your Hall of Fame (+$18k cap release)!"}
function advanceAges(){if(ORG.set&&ORG.set.aging===false)return[];if(!ORG.ages)ORG.ages={};if(!Array.isArray(ORG.hof))ORG.hof=[];
 const retLog=[],O=SE.ss&&SE.ss.off;if(O&&!Array.isArray(O.retWarn))O.retWarn=[];
 allFA().forEach(f=>{const a=ageOf(f)+1;ORG.ages[f.id]=a;
  if(!ORG.grow)ORG.grow={};const gr=ORG.grow[f.id]||(ORG.grow[f.id]={});
  const clampDown=(k,d)=>{const cur=cl(f[k]+(gr[k]||0),40,100),nxt=Math.max(45,cur-d);if(nxt<cur)gr[k]=nxt-f[k]};
  if(a>=28&&a<=31){clampDown("aim",1);const uk=a%2==0?"iq":"com";if(cl(f[uk]+(gr[uk]||0),40,100)<99)gr[uk]=(gr[uk]||0)+1}
  else if(a>=32&&a<=39){clampDown("aim",1);if(a>=35||R()<.55)clampDown("clu",1);
   if(ORG.own.includes(f.id)){const pRet=cl((a-31)*.08-(morOf(f.id)>=80?.06:0)-((ORG.career.champs||0)==0&&a<=35?.05:0),.04,.65);
    if(R()<pRet){if(O){O.retWarn.push({pid:f.id,n:f.n,role:f.role,age:a,ovr:effPlayer(f).ovr,done:false,stayed:false,res:""})}
     else{retLog.push(inductHoF(f,a))}}}}
  else if(a>=40&&ORG.own.includes(f.id)){retLog.push(inductHoF(f,a))}});
 ROSTER=rosterOf(ORG.own);return retLog}
function pitchLastDance(pid,mode){const O=SE.ss&&SE.ss.off;if(!O||!Array.isArray(O.retWarn))return{ok:false,msg:"No pending retirement decision"};
 const w=O.retWarn.find(x=>x.pid==pid&&!x.done);if(!w)return{ok:false,msg:"Retirement already resolved"};
 const f=findFA(pid);if(!f||!ORG.own.includes(pid)){w.done=true;w.res="Already departed.";return{ok:true,msg:w.res}}
 if(mode=="retire"){w.done=true;w.stayed=false;w.res=inductHoF(f,w.age);ROSTER=rosterOf(ORG.own);O.news.unshift("HALL OF FAME: "+w.res);return{ok:true,retired:true,msg:w.res}}
 if(mode=="bonus"){if(ORG.bank<6)return{ok:false,msg:"Need $6k for One Last Dance bonus"};
  ORG.bank-=6;const prob=morOf(pid)>=70?.85:.65;
  if(R()<prob){if(!ORG.ctr)ORG.ctr={};ORG.ctr[pid]=1;addMor(pid,8);w.done=true;w.stayed=true;w.res=f.n+" signed One Last Dance (1 yr, $6k bonus, +8 Morale)!";O.news.unshift(w.res);return{ok:true,stayed:true,msg:w.res}}
  w.done=true;w.stayed=false;w.res=f.n+" declined the bonus — "+inductHoF(f,w.age);ROSTER=rosterOf(ORG.own);O.news.unshift("HALL OF FAME: "+w.res);return{ok:true,retired:true,msg:w.res}}
 const prob=(morOf(pid)>=70?.65:.4)+(SE.rank&&SE.rank<=8?.12:0);
 if(R()<prob){if(!ORG.ctr)ORG.ctr={};ORG.ctr[pid]=1;addMor(pid,5);w.done=true;w.stayed=true;w.res=f.n+" bought into the Title Pitch (1 final yr)!";O.news.unshift(w.res);return{ok:true,stayed:true,msg:w.res}}
 w.done=true;w.stayed=false;w.res=f.n+" chose to hang up the mouse — "+inductHoF(f,w.age);ROSTER=rosterOf(ORG.own);O.news.unshift("HALL OF FAME: "+w.res);return{ok:true,retired:true,msg:w.res}}
function emergencyCallup(){if(ORG.own.length>=3)return{ok:false,msg:"Roster already has 3 starters"};
 const needIGL=!ORG.own.some(i=>{const x=findFA(i);return x&&x.role=="IGL"});
 const bf=ORG.bench&&findFA(ORG.bench);
 if(bf&&((needIGL&&bf.role=="IGL")||(!needIGL&&bf.role!="IGL"))){ORG.own.push(bf.id);ORG.own=rosterOf(ORG.own).map(p=>p.id);ORG.bench=null;if(!ORG.ctr)ORG.ctr={};ORG.ctr[bf.id]=2;ROSTER=rosterOf(ORG.own);return{ok:true,msg:"Promoted "+bf.n+" from Bench to starting lineup ($0k)!"}}
 if(!ORG.rooks)ORG.rooks=[];const nid=Math.max(500,...allFA().map(f=>f.id),...(ORG.retired||[]).map(r=>r.id||0))+1;
 const role=needIGL?"IGL":"Flex",nm="Acad"+(nid%99);
 const rk={id:nid,n:nm,role,sub:"Academy Call-Up",aim:64,iq:64,com:65,clu:64,agg:60,cost:12,tr:"Emergency $0k academy call-up.",dev:"up",rookSzn:ORG.season||1,sig:role=="IGL"?["beacon","gale"]:["volt","lumen"],look:(nid*2654435761)>>>0};
 ORG.rooks.push(rk);ORG.own.push(rk.id);ORG.own=rosterOf(ORG.own).map(p=>p.id);if(!ORG.ctr)ORG.ctr={};ORG.ctr[rk.id]=1;ROSTER=rosterOf(ORG.own);
 return{ok:true,msg:"Called up "+rk.n+" ("+role+", 64 OVR) from Academy for $0k!"}}
// Franchise Takeover, Deterministic 360-Pro World Rosters & Dynamic Roster Safeguards
const W_PRE=["Ka","Ze","Ry","Va","No","Lu","Dr","Si","Ta","Ko","Ve","Mi","Sa","Je","Or","Ly","Ax","Cy","Fe","Ra","Xi","Bo","Qu","Ne","Py","Da","Ma","El","Ki","To","Ar","Zo"];
const W_SUF=["x","n","k","r","s","v","z","on","ex","is","ar","en","ix","or","an","el","os","yn","ak","ir","um","al","et","in"];
const tierStartBank=t=>t=="S"?60:t=="A"?85:t=="B"?110:130;
function buildPreviewWorld(seed){
 let sd=(seed||((Date.now()^133791)>>>0))>>>0;const rn=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
 const teams={},world={},bands=[88,86,84,82,81,80,79,78,77,76,75,74,74,73,72,72,71,70,70,69,68,67,66,65,64,63,62,61,60,59];
 REGS.forEach(r=>{const list=ADJ.map(a=>a+" "+NOUN[r]);teams[r]=list;
  const idx=list.map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=(rn()*(i+1))|0;[idx[i],idx[j]]=[idx[j],idx[i]]}
  idx.forEach((li,rank)=>{const nm=list[li];world[nm]={r:cl(Math.round(((bands[rank]||70)+(rn()-.5)*3)*10)/10,56,94),d:0}})});
 return{seed:sd,teams,world}}
const W_CACHE=new Map();
function worldRosterOf(orgName,rating,seed){
 const base=cl(Math.round(rating||72),56,94),s0=((seed||ORG.wSeed||1337)>>>0);
 const ck=orgName+"|"+base+"|"+s0;if(W_CACHE.has(ck))return W_CACHE.get(ck);
 let h=s0^2166136261;for(let i=0;i<orgName.length;i++)h=Math.imul(h^orgName.charCodeAt(i),16777619)>>>0;
 const rn=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296};
 const roles=["IGL",rn()<.28?"Flex":"Fragger",rn()<.22?"Flex":"Support"];
 const sigsByRole={IGL:["beacon","gale","ward","echo","glitch"],Fragger:["strafe","cinder","nyx","volt"],Support:["sera","relay","dynamo","lumen","aegis"],Flex:["volt","echo","lumen","aegis","strafe","rime"]};
 const res=roles.map((role,idx)=>{
  const p1=W_PRE[(rn()*W_PRE.length)|0],p2=W_SUF[(rn()*W_SUF.length)|0];
  const nm=p1+p2+(idx==0?"":"");
  const jit=()=>Math.round((rn()-.5)*10);
  const aim=cl(base+(role=="Fragger"?8:role=="Flex"?3:role=="IGL"?-4:-5)+jit(),50,98);
  const iq=cl(base+(role=="IGL"?9:role=="Flex"?2:-4)+jit(),50,98);
  const com=cl(base+(role=="IGL"?8:role=="Support"?5:-4)+jit(),50,98);
  const clu=cl(base+(role=="Support"?7:role=="Fragger"?3:0)+jit(),50,98);
  const agg=cl(role=="Fragger"?78+Math.round(rn()*18):role=="Flex"?62+Math.round(rn()*16):role=="IGL"?42+Math.round(rn()*20):36+Math.round(rn()*18),30,96);
  const ov=Math.round((aim+iq+com+clu)/4);
  const dev=ov>=85?"star":ov<=70&&rn()<.55?"up":rn()<.22?"vet":"norm";
  const cost=cl(Math.round(14+Math.max(0,ov-58)*1.05),16,46);
  const pool=sigsByRole[role]||sigsByRole.Flex;
  const s1=pool[(rn()*pool.length)|0],s2=pool[(rn()*pool.length)|0];
  const sig=s1==s2?[s1]:[s1,s2];
  const look=(Math.imul(h^(idx+1)*2654435761,16777619))>>>0;
  return{id:100000+(look%800000)+idx,n:nm,role,sub:role=="IGL"?"Franchise Caller":role=="Fragger"?"Entry Fragger":role=="Support"?"Team Anchor":"Hybrid Flex",aim,iq,com,clu,agg,cost,dev,sig,look,ovr:ov,tr:orgName+" starter ("+role+")"}});
 if(W_CACHE.size>512)W_CACHE.delete(W_CACHE.keys().next().value);
 W_CACHE.set(ck,res);return res}
function ensureValidRoster(){
 const added=[];let cur=ORG.own.map(i=>findFA(i)).filter(Boolean);
 // Drop duplicate or extra IGLs if somehow corrupted
 if(cur.length!==ORG.own.length){ORG.own=cur.map(f=>f.id);ROSTER=rosterOf(ORG.own)}
 let guard=0;
 while((ORG.own.length<3||!validTrio(ORG.own.map(i=>findFA(i)).filter(Boolean)))&&guard++<6){
  const needIGL=!ORG.own.some(i=>{const x=findFA(i);return x&&x.role=="IGL"});
  const bf=ORG.bench&&findFA(ORG.bench);
  if(bf&&((needIGL&&bf.role=="IGL")||(!needIGL&&bf.role!="IGL"))){
   ORG.own.push(bf.id);ORG.own=rosterOf(ORG.own).map(p=>p.id);ORG.bench=null;if(!ORG.ctr)ORG.ctr={};ORG.ctr[bf.id]=2;added.push(bf.n+" (Bench $0k)");continue}
  const avail=allFA().filter(f=>!ORG.own.includes(f.id)&&!(ORG.signed&&ORG.signed[f.id])&&(needIGL?f.role=="IGL":f.role!="IGL")&&fc(f)<=ORG.bank).sort((a,b)=>fc(a)-fc(b)||ovr(b)-ovr(a));
  if(avail.length){const pick=avail[0],price=fc(pick);ORG.bank-=price;ORG.own.push(pick.id);ORG.own=rosterOf(ORG.own).map(p=>p.id);if(!ORG.ctr)ORG.ctr={};ORG.ctr[pick.id]=1;added.push(pick.n+" ($"+price+"k)");continue}
  const ec=emergencyCallup();if(ec.ok){added.push(ec.msg.replace(/^Called up /,"").split(" from")[0])}else break}
 ROSTER=rosterOf(ORG.own);
 return{fixed:added.length>0,added,msg:added.length?"Auto-filled open roster slot(s): "+added.join(", "):""}}
function takeOverFranchise({orgName,region,customName,color,set,previewWorld}){
 const reg=REGS.includes(region)?region:"NA";
 const pw=previewWorld||buildPreviewWorld((Date.now()^918273)>>>0);
 const list=pw.teams[reg]||ADJ.map(a=>a+" "+NOUN[reg]);
 const target=orgName&&list.includes(orgName)?orgName:list.find(n=>orgTier(pw.world[n]?.r||73)=="B")||list[10];
 const rat=(pw.world[target]&&pw.world[target].r)||73,tier=orgTier(rat),bank=tierStartBank(tier);
 const finalName=customName&&customName.trim()?safeName(customName):target;
 Object.assign(ORG,freshOrg({name:finalName,origName:target,wSeed:pw.seed,c:color||"#facc15",mode:"season",region:reg,bank,set:{...freshSet(),...(set||{})},runMeta:{comps:{},macros:{},rotPris:{},mapsWon:{},startTier:tier}}));
 // Preserve preview world ratings for all 119 rival orgs
 ORG.world={};Object.entries(pw.world).forEach(([k,v])=>{if(k!=target)ORG.world[k]={...v}});
 // Materialize the taken-over franchise's 3-man starting lineup into ORG.rooks & ORG.own
 const trio=worldRosterOf(target,rat,pw.seed);
 let nid=Math.max(500,...allFA().map(f=>f.id))+1;
 const ids=[];
 trio.forEach((pl,i)=>{const id=nid++;const obj={...pl,id,rookSzn:0};ORG.rooks.push(obj);ids.push(id);ORG.ctr[id]=i==1?1:2});
 ORG.own=rosterOf(ids).map(p=>p.id);ROSTER=rosterOf(ORG.own);
 ensureValidRoster();seriesReset();initSaveVariance();genBoardGoals();
 if(typeof HD_TELEM!="undefined"&&HD_TELEM.track)HD_TELEM.track("career_start",{region:reg,tier,sim:ORG.set?.sim});
 return{orgName:finalName,origName:target,tier,bank:ORG.bank,roster:ROSTER}}
function midSignFA(faId,replaceId){const S=SE.ss;
 if(!S||!S.camp||S.camp.after!="s1")return{ok:false,msg:"Mid-Season FA Window is only open during Split 1 \u2192 Split 2 Camp"};
 if(S.camp.midSigned)return{ok:false,msg:"Mid-Season signing already used (1/1)"};
 const f=findFA(faId),old=findFA(replaceId);
 if(!f)return{ok:false,msg:"Unknown free agent"};
 if(ORG.own.includes(faId)||ORG.bench==faId)return{ok:false,msg:f.n+" is already with your org"};
 if(ORG.signed&&ORG.signed[faId])return{ok:false,msg:f.n+" is under contract with "+ORG.signed[faId]};
 if(!old||!ORG.own.includes(replaceId))return{ok:false,msg:"Select a current starter to replace"};
 if((f.role=="IGL")!=(old.role=="IGL"))return{ok:false,msg:"Role mismatch: IGL can only replace IGL, Core/Flex can only replace Core/Flex"};
 const cost=fc(f)+5;if(ORG.bank<cost)return{ok:false,msg:"Need $"+cost+"k (incl. $5k buyout) — Bank $"+ORG.bank+"k"};
 ORG.bank-=cost;ORG.own=ORG.own.filter(i=>i!=replaceId);ORG.own.push(faId);ORG.own=rosterOf(ORG.own).map(p=>p.id);
 if(!ORG.ctr)ORG.ctr={};ORG.ctr[faId]=2;delete ORG.ctr[replaceId];
 if(ORG.signed)delete ORG.signed[faId];
 ROSTER=rosterOf(ORG.own);S.camp.midSigned=true;
 const msg="Mid-Season Signing: "+f.n+" replaced "+old.n+" ($"+cost+"k incl. $5k buyout)!";
 if(Array.isArray(S.camp.news))S.camp.news.unshift(msg);
 return{ok:true,cost,msg}}
function mkPoach(){if(!ORG.own.length||ORG.own.length<3)return null;const S=SE.ss;
 const cands=ORG.own.map(id=>findFA(id)).filter(Boolean).map(f=>({f,val:starVal(f),exp:ctrOf(f)<=0,ep:effPlayer(f)})).sort((a,b)=>(b.exp?6:0)+b.val-((a.exp?6:0)+a.val));
 const top=cands[0];if(!top)return null;
 const rc=recCfg(),trigger=ORG.season>=2||top.exp||top.val>fc(top.f)+4;if(!trigger)return null;
 const teams=S&&S.teams&&S.teams[ORG.region]?S.teams[ORG.region].filter(n=>n!=ORG.name):NAMES;
 const rival=[...teams].sort((a,b)=>orgRat(b)-orgRat(a))[R()*Math.min(6,teams.length)|0]||"Titan Tigers";
 const mult=rc.k=="cut"?1.28:rc.k=="gen"?1.08:1.18;
 const offer=Math.max(12,Math.round(top.val*mult)),buyout=Math.max(14,Math.round(top.val*.55));
 return{pid:top.f.id,pName:top.f.n,role:top.f.role,ovr:top.ep?top.ep.ovr:ovr(top.f),rival,offer,buyout,done:false,res:""}}
function resolvePoach(choice){const S=SE.ss;if(!S||!S.off||!S.off.poach||S.off.poach.done)return{ok:false,msg:"No active poach offer"};
 const P=S.off.poach,f=findFA(P.pid);if(!f||!ORG.own.includes(P.pid)){P.done=true;P.res="Player already moved.";return{ok:true,msg:P.res}}
 if(choice=="match"){const cost=Math.max(8,Math.round(P.offer*.85));if(ORG.bank<cost)return{ok:false,msg:"Need $"+cost+"k to match "+P.rival+"'s offer"};
  ORG.bank-=cost;if(!ORG.ctr)ORG.ctr={};ORG.ctr[P.pid]=2;addMor(P.pid,10);P.done=true;P.res="Matched "+P.rival+" ($"+cost+"k): "+P.pName+" locked for 2 yrs (+10 Morale)!";return{ok:true,msg:P.res}}
 if(choice=="loyalty"){const free=morOf(P.pid)>=85&&(ORG.career.champs||0)>0,cost=free?0:Math.max(5,Math.round(P.offer*.45));
  if(ORG.bank<cost)return{ok:false,msg:"Need $"+cost+"k for loyalty counter"};
  const prob=cl(.42+(morOf(P.pid)-65)*.012+(ORG.career.champs||0)*.08+(ORG.staff&&ORG.staff.psych?.1:0)+recCfg().negB,.15,.92);
  if(R()<prob){ORG.bank-=cost;if(!ORG.ctr)ORG.ctr={};ORG.ctr[P.pid]=2;addMor(P.pid,6);P.done=true;P.res=P.pName+" chose loyalty ("+(cost?"$"+cost+"k":"$0k Champ discount")+") and re-signed for 2 yrs!";return{ok:true,msg:P.res}}
  ORG.own=ORG.own.filter(i=>i!=P.pid);if(!ORG.signed)ORG.signed={};ORG.signed[P.pid]=P.rival;if(ORG.ctr)delete ORG.ctr[P.pid];ROSTER=rosterOf(ORG.own);addRivalry(P.rival,"Poached "+P.pName,3);
  P.done=true;P.res=P.pName+" rejected the discount and signed with "+P.rival+"! Roster slot OPEN.";return{ok:true,walked:true,msg:P.res}}
 ORG.bank+=P.buyout;ORG.own=ORG.own.filter(i=>i!=P.pid);if(!ORG.signed)ORG.signed={};ORG.signed[P.pid]=P.rival;if(ORG.ctr)delete ORG.ctr[P.pid];ROSTER=rosterOf(ORG.own);addRivalry(P.rival,"Bought out "+P.pName,2);
 P.done=true;P.res="Accepted +$"+P.buyout+"k buyout from "+P.rival+" for "+P.pName+". Slot OPEN!";return{ok:true,walked:true,msg:P.res}}
// Chunk 3 (v1.4): Player Personas, Rivalry Memory & Per-Save Variance
const PERSONAS=[{k:"vocal",n:"Vocal Leader",c:"#facc15",d:"High-energy comms & locker-room voice"},{k:"grinder",n:"Quiet Grinder",c:"#38bdf8",d:"Steady focus, low drama, consistent reps"},{k:"showman",n:"Showman",c:"#f472b6",d:"Thrives in spotlight & hype moments"},{k:"clutch",n:"Clutch Veteran",c:"#34d399",d:"Ice-cold under Ring 5 pressure"}];
const personaOf=f=>PERSONAS[((f&&f.id?f.id:1)*7+3)%PERSONAS.length];
function addRivalry(orgName,reason,pts){if(!orgName||orgName==ORG.name)return;if(!ORG.rivalries)ORG.rivalries={};
 const r=ORG.rivalries[orgName]||(ORG.rivalries[orgName]={heat:0,reason:""});
 r.heat=Math.min(10,(r.heat||0)+(pts||1));r.reason=reason||r.reason}
function topRival(){const entries=Object.entries(ORG.rivalries||{}).filter(([,v])=>v&&v.heat>0).sort((a,b)=>b[1].heat-a[1].heat);
 return entries.length?{name:entries[0][0],heat:entries[0][1].heat,reason:entries[0][1].reason}:null}
function initSaveVariance(){const statMod={},devMod={},devs=["star","up","norm","vet"];
 FA.forEach(f=>{const sm={};["aim","iq","com","clu"].forEach(k=>{sm[k]=Math.round((R()-.5)*6)});statMod[f.id]=sm;if(R()<.22)devMod[f.id]=devs[R()*devs.length|0]});
 const stPool=["Edge","Rusher","Camper","Balanced"].sort(()=>R()-.5);
 const regStyle={NA:stPool[0],EU:stPool[1],KR:stPool[2],CN:stPool[3]};
 ORG.sVar={statMod,devMod,regStyle};
 if(SE.ss&&!SE.ss.patch)SE.ss.patch=genBalancePatch("s1")}
function scoutPlayer(faId){const f=findFA(faId);if(!f)return{ok:false,msg:"Unknown player"};if(!ORG.scouted)ORG.scouted={};if(devKnown(f))return{ok:true,msg:"Already fully scouted"};
 const cost=ORG.fac.scout>=3?0:2;if(ORG.bank<cost)return{ok:false,msg:"Need $"+cost+"k to scout "+f.n};ORG.bank-=cost;ORG.scouted[faId]=true;return{ok:true,msg:"Scouted "+f.n+": "+DEV_T[devOf(f)].n}}
const playerAwards=id=>(ORG.awards||[]).flatMap(a=>Object.entries(a).filter(([k,v])=>k!="szn"&&v&&v.id==id).map(([k])=>({szn:a.szn,k})));
const ctrOf=id=>ORG.ctr&&typeof ORG.ctr[id]=="number"?ORG.ctr[id]:1;
const morOf=id=>ORG.mor&&typeof ORG.mor[id]=="number"?ORG.mor[id]:75;
const addMor=(id,d)=>{if(!id)return;if(!ORG.mor)ORG.mor={};const adj=d<0&&ORG.traits&&ORG.traits[id]=="ice"?Math.round(d*.5):d;ORG.mor[id]=cl(Math.round(morOf(id)+adj),25,100)};
const teamMor=()=>ORG.own.length?Math.round(ORG.own.reduce((a,id)=>a+morOf(id),0)/ORG.own.length):75;
// Chunk 3: Enhanced Player Training, Champion Mastery & Trainable Traits
const P_TRAITS={clutch:{n:"Clutch Gene",d:"+6% fight power in Rings 4-5",c:"#facc15",req:"3+ Career Wins or 85+ Clutch"},ice:{n:"Ice Veins",d:"Immune to in-match Tilt & -50% morale loss",c:"#38bdf8",req:"10+ Career Games or 85+ Comms"},entry:{n:"Entry Demon",d:"+8% opening fight burst",c:"#f87171",req:"25+ Career Kills or 90+ Aim"},anchor:{n:"Zone Anchor",d:"-15% storm damage taken",c:"#34d399",req:"85+ Ring IQ or 12+ Career Games"},aura:{n:"Shotcaller Aura",d:"+4 team Comms in matches",c:"#00e5ff",req:"1+ Title or 90+ Comms"}};
const champXp=(pid,chId)=>pid&&ORG.mastery&&ORG.mastery[pid]&&ORG.mastery[pid][chId]?ORG.mastery[pid][chId]:0;
function effSigs(p){if(!p)return[];const base=Array.isArray(p.sig)?[...p.sig]:[];if(p.id&&ORG.mastery&&ORG.mastery[p.id])Object.entries(ORG.mastery[p.id]).forEach(([cid,xp])=>{if(xp>=100&&!base.includes(cid))base.push(cid)});return base}
function traitStatus(faId,key){const f=findFA(faId),ep=effPlayer(f),cs=(ORG.pStats&&ORG.pStats[faId])||{g:0,k:0,w:0,titles:0};
 if(!ep)return{unlocked:false,pct:0,label:"Unknown"};
 if(key=="clutch"){const u=cs.w>=3||ep.clu>=85;return{unlocked:u,pct:u?100:Math.max(Math.round(cs.w/3*100),Math.round(ep.clu/85*100)),label:u?"Unlocked":"Wins "+cs.w+"/3 or Clu "+ep.clu+"/85"}}
 if(key=="ice"){const u=cs.g>=10||ep.com>=85;return{unlocked:u,pct:u?100:Math.max(Math.round(cs.g/10*100),Math.round(ep.com/85*100)),label:u?"Unlocked":"Games "+cs.g+"/10 or Com "+ep.com+"/85"}}
 if(key=="entry"){const u=cs.k>=25||ep.aim>=90;return{unlocked:u,pct:u?100:Math.max(Math.round(cs.k/25*100),Math.round(ep.aim/90*100)),label:u?"Unlocked":"Kills "+cs.k+"/25 or Aim "+ep.aim+"/90"}}
 if(key=="anchor"){const u=ep.iq>=85||cs.g>=12;return{unlocked:u,pct:u?100:Math.max(Math.round(ep.iq/85*100),Math.round(cs.g/12*100)),label:u?"Unlocked":"IQ "+ep.iq+"/85 or Games "+cs.g+"/12"}}
 if(key=="aura"){const u=(cs.titles||0)>=1||ep.com>=90;return{unlocked:u,pct:u?100:Math.max((cs.titles||0)*100,Math.round(ep.com/90*100)),label:u?"Unlocked":"Titles "+(cs.titles||0)+"/1 or Com "+ep.com+"/90"}}
 return{unlocked:false,pct:0,label:"Locked"}}
function tpCost(faId,kind,target){const lab=ORG.fac.lab||1,disc=Math.max(0,lab-1);
 if(kind=="trait")return 0;
 if(kind=="champ")return lab>=2?2:3;
 const f=findFA(faId),ep=effPlayer(f);if(!ep)return 5;
 const cur=target=="agg"?cl(f.agg+(ORG.grow&&ORG.grow[faId]&&ORG.grow[faId].agg||0),10,100):(ep[target]||75);
 const base=cur<75?3:cur<85?5:cur<93?7:10;
 return Math.max(2,base-disc)}
function trainPlayer(faId,kind,target){const f=findFA(faId);if(!f||(!ORG.own.includes(faId)&&ORG.bench!=faId))return{ok:false,msg:"Player not on your roster or bench"};
 const lab=ORG.fac.lab||1;if(typeof ORG.tp!="number")ORG.tp=15;
 if(kind=="stat"){if(!["aim","iq","com","clu","agg"].includes(target))return{ok:false,msg:"Invalid stat"};
  const cost=tpCost(faId,"stat",target);if(ORG.tp<cost)return{ok:false,msg:"Need "+cost+" TP (have "+ORG.tp+" TP). Play matches to earn more TP!"};
  const g=growOne(faId,target,1);if(!g)return{ok:false,msg:f.n+"'s "+target.toUpperCase()+" is already maxed (100)."};
  ORG.tp-=cost;if(!ORG.tpUndo)ORG.tpUndo={};const pu=ORG.tpUndo[faId]||(ORG.tpUndo[faId]={});(pu[target]||(pu[target]=[])).push(cost);ROSTER=rosterOf(ORG.own);
  return{ok:true,cost,msg:f.n+" +1 "+target.toUpperCase()+" (-"+cost+" TP, "+ORG.tp+" TP left)."}}
 if(kind=="champ"){const ch=CH.find(c=>c.id==target);if(!ch)return{ok:false,msg:"Unknown champion"};
  const cost=tpCost(faId,"champ",target);if(ORG.tp<cost)return{ok:false,msg:"Need "+cost+" TP for Champ Mastery (have "+ORG.tp+" TP)."};
  if(!ORG.mastery)ORG.mastery={};const pm=ORG.mastery[faId]||(ORG.mastery[faId]={});
  const gain=35+(lab-1)*15,prev=pm[target]||0,nxt=Math.min(100,prev+gain);pm[target]=nxt;ORG.tp-=cost;
  const unlocked=prev<100&&nxt>=100;
  return{ok:true,cost,xp:nxt,unlocked,msg:f.n+" drilled "+ch.n+" ("+nxt+"% Mastery, -"+cost+" TP"+(unlocked?" — NEW SIGNATURE \u2605 UNLOCKED!":nxt>=50?" — Comfortable +3%":"")+")."}}
 if(kind=="trait"){if(!P_TRAITS[target])return{ok:false,msg:"Unknown trait"};
  const st=traitStatus(faId,target);if(!st.unlocked)return{ok:false,locked:true,msg:"Locked ("+P_TRAITS[target].n+"): "+st.label};
  if(!ORG.traits)ORG.traits={};ORG.traits[faId]=target;
  return{ok:true,cost:0,msg:f.n+" equipped "+P_TRAITS[target].n+" ("+P_TRAITS[target].d+")."}}
 return{ok:false,msg:"Unknown training type"}}
const canUndoStat=(faId,k)=>ORG.tpUndo&&ORG.tpUndo[faId]&&Array.isArray(ORG.tpUndo[faId][k])?ORG.tpUndo[faId][k].length:0;
function undoTrainStat(faId,k){const f=findFA(faId);if(!f||!canUndoStat(faId,k))return{ok:false,msg:"No stat point added this week to undo"};
 const cost=ORG.tpUndo[faId][k].pop();const gr=ORG.grow[faId]||(ORG.grow[faId]={});gr[k]=Math.max(0,(gr[k]||0)-1);ORG.tp=(ORG.tp||0)+cost;ROSTER=rosterOf(ORG.own);
 return{ok:true,cost,msg:f.n+" -1 "+k.toUpperCase()+" refunded (+"+cost+" TP, "+ORG.tp+" TP left)."}}
// Chunk 4 & Fanbase / Dynasty Progression: Sponsors, Merch Income, Milestones & Payroll
const FAN_TIERS=[
 {k:"indie",n:"Indie Org",min:0,merch:2,disc:0,c:"#94a3b8",idx:0},
 {k:"regional",n:"Regional Contender",min:15000,merch:4,disc:0,c:"#38bdf8",idx:1},
 {k:"global",n:"Global Powerhouse",min:50000,merch:6,disc:.05,c:"#00e5ff",idx:2},
 {k:"dynasty",n:"World Dynasty",min:150000,merch:8,disc:.1,c:"#facc15",idx:3}];
function fanTier(n){const f=typeof n=="number"?n:(ORG.fans||2500);let t=FAN_TIERS[0];for(const x of FAN_TIERS)if(f>=x.min)t=x;return t}
const fmtFans=n=>{const v=Math.max(0,Math.round(n||0));return v>=1e6?(v/1e6).toFixed(1)+"M":v>=1000?(v>=1e4?Math.round(v/1000)+"K":(v/1000).toFixed(1)+"K"):String(v)};
const DYNASTY_MS=[
 {k:"auto_bid",n:"Split Auto-Bid",d:"Win a Split Regional Finals or LCQ",fans:5000},
 {k:"gc_qual",n:"World Stage",d:"Qualify for the 40-Team Grand Championship",fans:8000},
 {k:"champ_1",n:"World Champion",d:"Win a Grand Championship Title",fans:20000},
 {k:"b2b",n:"Back-to-Back Dynasty",d:"Win 2 consecutive Grand Championship Titles",fans:35000},
 {k:"triple",n:"Triple Crown",d:"Win Split 1, Split 2 & Grand Championship in 1 season",fans:40000},
 {k:"mvp_home",n:"Homegrown Star",d:"Have a signed player win a Season Award",fans:10000},
 {k:"fans_100k",n:"100K Fanbase",d:"Grow your org fanbase to 100,000+",fans:15000},
 {k:"hof_1",n:"Hall of Fame Legend",d:"Induct a retiring veteran into your Org HoF",fans:12000},
 {k:"szn_10",n:"10-Season Franchise",d:"Complete 10 full seasons",fans:25000}];
function checkMilestones(){if(!Array.isArray(ORG.milestones))ORG.milestones=[];const has=k=>ORG.milestones.includes(k),newly=[];
 const S=SE.ss,cr=ORG.career||{champs:0,splits:0,best:0},aw=ORG.awards||[];
 const cond={
  auto_bid:!!(S&&S.auto&&S.auto[ORG.region]&&S.auto[ORG.region].includes(ORG.name)),
  gc_qual:!!(S&&S.qual)||cr.champs>0,
  champ_1:cr.champs>=1,
  b2b:(ORG.streak||0)>=2,
  triple:(ORG.sznCrowns||0)>=3,
  mvp_home:aw.some(a=>Object.values(a).some(x=>x&&x.ours)),
  fans_100k:(ORG.fans||0)>=100000,
  hof_1:(ORG.hof||[]).length>=1,
  szn_10:(cr.splits||0)>=10};
 DYNASTY_MS.forEach(m=>{if(!has(m.k)&&cond[m.k]){ORG.milestones.push(m.k);ORG.fans=(ORG.fans||2500)+m.fans;newly.push(m)}});
 return newly}
function addFans(amt){if(!amt)return 0;ORG.fans=Math.max(0,Math.round((ORG.fans||2500)+amt));checkMilestones();return ORG.fans}
function orgLegacyRank(){const cr=ORG.career||{champs:0,splits:0},ms=(ORG.milestones||[]).length,ft=fanTier().idx;
 const sc=cr.champs*25+ms*8+ft*10+Math.min(20,cr.splits*2);
 if(sc>=95)return{r:"GOAT",c:"#facc15",label:"All-Time Esports Dynasty"};
 if(sc>=65)return{r:"S",c:"#d9ff00",label:"Global Championship Powerhouse"};
 if(sc>=38)return{r:"A",c:"#38bdf8",label:"Established Contender"};
 if(sc>=18)return{r:"B",c:"#34d399",label:"Rising Regional Org"};
 return{r:"C",c:"#94a3b8",label:"Challenger Org"}}
function collectMerch(){const m=fanTier().merch;ORG.bank+=m;return m}
function collectSplitStipend(){ORG.bank+=5;return 5}
function rememberMapPoi(mapId,poi){if(!ORG.mapPoi)ORG.mapPoi={0:0,1:0,2:0};ORG.mapPoi[mapId]=cl(poi|0,0,3)}
function savePreset(idx,cfg,prep){if(idx<0||idx>2)return{ok:false,msg:"Invalid preset slot"};
 if(!Array.isArray(ORG.presets)||ORG.presets.length!=3)ORG.presets=[null,null,null];
 const chs=(prep||[]).map(x=>x.ch||null),dc=chs.every(Boolean)?deriveComp(chs):(cfg.comp||"flex");
 const name=(COMPS[dc]?COMPS[dc].n.split(" ")[0]:"Flex")+" \u2022 "+(MACROS[cfg.macro]?MACROS[cfg.macro].n.split(" ")[0]:"Zone");
 ORG.presets[idx]={name,poi:cfg.poi|0,macro:cfg.macro||"early",rule:cfg.rule||"calc",pbDrop:cfg.pbDrop||"balanced",pbRing:cfg.pbRing||"far_rot",rotPri:cfg.rotPri||"balanced",chs};
 return{ok:true,msg:"Saved Preset P"+(idx+1)+" ("+name+")."}}
function loadPreset(idx,cfg,prep){const pr=Array.isArray(ORG.presets)&&ORG.presets[idx];if(!pr)return{ok:false,msg:"Preset P"+(idx+1)+" is empty"};
 const bns=curBans(),nextCfg={...cfg,poi:pr.poi|0,macro:pr.macro,rule:pr.rule,pbDrop:pr.pbDrop||"balanced",pbRing:pr.pbRing||"far_rot",rotPri:pr.rotPri||"balanced"};
 const fallback=autoPick(nextCfg,bns),used=new Set();let subbed=0;
 const nextChs=[0,1,2].map(i=>{const c=pr.chs&&pr.chs[i];if(c&&!bns.includes(c)&&!used.has(c)){used.add(c);return c}subbed++;const fb=fallback.find(x=>!used.has(x))||CH.find(x=>!bns.includes(x.id)&&!used.has(x.id))?.id;if(fb)used.add(fb);return fb});
 const nextPrep=(prep||[{d:"none",f:60},{d:"none",f:60},{d:"none",f:60}]).map((x,i)=>({...x,ch:nextChs[i]}));
 return{ok:true,cfg:nextCfg,prep:nextPrep,subbed,msg:"Loaded P"+(idx+1)+" ("+pr.name+")"+(subbed?" — auto-swapped "+subbed+" banned champ(s)!":".")}}
function optimizePlan(cfg,prep,mapId,field){const mp=MAPS[mapId]||MAPS[0],draft=curPoiDraft(mp.id,field),claims=draft.claims||{};
 const pois=mp.pois.slice(0,4).map((p,i)=>({i,loot:p.loot,heat:p.heat,open:!claims[i]})).sort((a,b)=>(b.open-a.open)||(b.loot-a.loot)||(a.heat-b.heat));
 const bestPoi=pois[0]?pois[0].i:0,meta=SE.ss&&SE.ss.patch?SE.ss.patch.meta:"flex";
 const macro=meta=="dive"?"edge":meta=="hard"?"early":"early",rule=meta=="dive"?"hyper":"calc";
 const pbDrop=pois[0]&&!pois[0].open?"bail":"balanced",pbRing="far_rot",rotPri=meta=="dive"?"flank":meta=="hard"?"beacon":"choke";
 const nextCfg={...cfg,poi:bestPoi,macro,rule,pbDrop,pbRing,rotPri};rememberMapPoi(mp.id,bestPoi);
 const chs=autoPick(nextCfg,curBans()),nextPrep=(prep||[{d:"none",f:60},{d:"none",f:60},{d:"none",f:60}]).map((x,i)=>({...x,ch:chs[i]}));
 return{cfg:nextCfg,prep:nextPrep,msg:"Optimized for "+mp.n+": "+mp.pois[bestPoi].n+(pois[0]?.open?" (OPEN)":"")+" \u2022 "+MACROS[macro].n+" \u2022 "+(ROT_PRI.find(x=>x.k==rotPri)?.n||"")+"!"}}
// Chunks 1-2: Per-Map Familiarity, Practice Scrims, Board Expectations & Coach Reputation
const mapFamOf=id=>ORG.mapFam&&typeof ORG.mapFam[id]=="number"?ORG.mapFam[id]:0;
function addMapFam(id,amt){if(!ORG.mapFam)ORG.mapFam={0:0,1:0,2:0};const prev=ORG.mapFam[id]||0,nxt=cl(prev+amt,0,100);ORG.mapFam[id]=nxt;return{prev,nxt,mastered:prev<100&&nxt>=100}}
function finishScrim(g){const s=g.sq[0],tpGain=s.place==1?4:s.place<=5?3:2;
 ORG.tp=(typeof ORG.tp=="number"?ORG.tp:15)+tpGain;g.tpEarned=tpGain;
 const fm=addMapFam(g.mapId,20);g.famGain=fm.nxt-fm.prev;g.famNow=fm.nxt;
 if(SE.ss&&SE.ss.camp){SE.ss.camp.scrimDone=true;SE.ss.camp.news.unshift("Scrim ("+g.mapName+"): Placed #"+s.place+" ("+s.kills+" K) \u2022 +"+tpGain+" TP, "+g.mapName+" Familiarity "+fm.nxt+"%"+(fm.mastered?" \u2605 MASTERED!":""))}
 return{place:s.place,kills:s.kills,tpGain,famNow:fm.nxt,mastered:fm.mastered,msg:"Scrim on "+g.mapName+": #"+s.place+" ("+s.kills+" K) \u2022 +"+tpGain+" TP & "+g.mapName+" "+fm.nxt+"% Fam"+(fm.mastered?" (\u2605 MAP MASTERY!)":"")}}
function simScrim(mapId,cfg,prep){if(ROSTER.length<3)return{ok:false,msg:"Complete your 3-player roster first"};
 if(SE.ss&&SE.ss.camp&&SE.ss.camp.scrimDone)return{ok:false,msg:"Scrim already completed for this camp"};
 const a=autoPick(cfg,[]),pp=(prep||newPrep(65)).map((x,i)=>({...x,ch:x.ch||a[i]}));
 const g=newMatch({...cfg,mapId,scrim:true,comp:deriveComp(pp.map(x=>x.ch)),prep:pp},1);
 SFX.muteSim=true;try{let n=0;while(!g.over&&n++<4000)tick(g)}finally{SFX.muteSim=false}
 const r=finishScrim(g);return{ok:true,g,...r}}
const COACH_REP=[
 {lv:1,n:"Rookie Coach",tp:0,lev:0,c:"#94a3b8"},
 {lv:2,n:"Tactical Caller",tp:1,lev:.03,c:"#34d399"},
 {lv:3,n:"Regional Mastermind",tp:2,lev:.06,c:"#38bdf8"},
 {lv:4,n:"World-Class Strategist",tp:3,lev:.09,c:"#d9ff00"},
 {lv:5,n:"Hall of Fame Coach",tp:4,lev:.12,c:"#facc15"}];
function coachRepInfo(){const lv=cl(ORG.coachRep||1,1,5);return COACH_REP[lv-1]||COACH_REP[0]}
function genBoardGoals(){const avg=ROSTER.length?ROSTER.reduce((a,p)=>a+ovr(p),0)/ROSTER.length:76;
 const tier=avg>=85?"super":avg>=78?"contend":"rebuild";
 const g1=tier=="super"?{t:"Top-4 in Split 1 or 2",r:4,b:12}:tier=="contend"?{t:"Top-8 in Split 1 or 2",r:8,b:10}:{t:"Top-15 in Split 1 or 2",r:15,b:8};
 const g2=tier=="super"?{t:"Top-8 at World GC",gcR:8,b:15}:tier=="contend"?{t:"Qualify for World GC",qual:true,b:12}:{t:"Top-10 in Split 2 or LCQ",r2:10,b:10};
 ORG.board={szn:ORG.season||1,tier,g1,g2,done1:false,done2:false,evalDone:false};return ORG.board}
function evalBoard(ph,rk,qual){const bd=ORG.board;if(!bd||bd.szn!=(ORG.season||1))return null;let note="";
 if((ph=="s1"||ph=="s2")&&!bd.done1&&rk&&rk<=bd.g1.r){bd.done1=true;ORG.bank+=bd.g1.b;note="Board Goal Met ("+bd.g1.t+"): +$"+bd.g1.b+"k!"}
 if(ph=="s2"&&!bd.done2&&bd.g2.r2&&rk&&rk<=bd.g2.r2){bd.done2=true;ORG.bank+=bd.g2.b;note=(note?note+" ":"")+"Board Goal Met ("+bd.g2.t+"): +$"+bd.g2.b+"k!"}
 if(ph=="lcq"&&!bd.done2&&bd.g2.r2&&rk&&rk<=bd.g2.r2){bd.done2=true;ORG.bank+=bd.g2.b;note=(note?note+" ":"")+"Board Goal Met ("+bd.g2.t+"): +$"+bd.g2.b+"k!"}
 if(ph=="gc"&&!bd.evalDone){bd.evalDone=true;
  if(!bd.done2&&((bd.g2.qual&&qual)||(bd.g2.gcR&&rk&&rk<=bd.g2.gcR)||(bd.g2.r2&&qual))){bd.done2=true;ORG.bank+=bd.g2.b;note=(note?note+" ":"")+"Board Goal Met ("+bd.g2.t+"): +$"+bd.g2.b+"k!"}
  const met=(bd.done1?1:0)+(bd.done2?1:0);
  if(met==2){ORG.coachRep=cl((ORG.coachRep||1)+1,1,5);note=(note?note+" ":"")+"Board Thrilled (2/2)! Coach Rep -> Lv."+ORG.coachRep+" ("+coachRepInfo().n+")."}
  else if(met==0){ORG.coachRep=cl((ORG.coachRep||1)-1,1,5);addFans(-1500);note=(note?note+" ":"")+"Board Disappointed (0/2): Coach Rep Lv."+ORG.coachRep+", -1.5K Fans."}}
 return note||null}
const SPONSORS=[
 {k:"apex",n:"Apex Energy",tier:"Safe",minIdx:0,up:8,m1:"Top-15 in Split 1 or 2 (+$10k)",m2:"Qualify for GC (+$8k)",b1:10,b2:8,r1:15},
 {k:"hyper",n:"HyperCore Gear",tier:"Balanced",minIdx:0,up:5,m1:"Top-8 in Split 1 or 2 (+$12k)",m2:"Qualify for GC (+$15k)",b1:12,b2:15,r1:8},
 {k:"valk",n:"Valkyrie Crypto",tier:"High-Risk",minIdx:0,up:2,m1:"Top-3 in Split 1 or 2 (+$22k)",m2:"Top-10 at World GC (+$25k)",b1:22,b2:25,r1:3},
 {k:"nova",n:"Nova Hardware",tier:"Regional+",minIdx:1,up:10,m1:"Top-8 in Split 1 or 2 (+$16k)",m2:"Qualify for GC (+$18k)",b1:16,b2:18,r1:8},
 {k:"obsidian",n:"Obsidian Global",tier:"Global+",minIdx:2,up:14,m1:"Top-5 in Split 1 or 2 (+$24k)",m2:"Top-8 at World GC (+$30k)",b1:24,b2:30,r1:5}];
function pickSponsor(key){const sp=SPONSORS.find(x=>x.k==key);if(!sp)return{ok:false,msg:"Unknown sponsor"};
 if(fanTier().idx<(sp.minIdx||0))return{ok:false,locked:true,msg:"Requires "+FAN_TIERS[sp.minIdx].n+" Fanbase ("+fmtFans(FAN_TIERS[sp.minIdx].min)+"+ Fans)"};
 if(ORG.sponsor&&ORG.sponsor.szn==ORG.season)return{ok:false,msg:"Sponsor already signed for Season "+ORG.season};
 ORG.bank+=sp.up;ORG.sponsor={k:sp.k,n:sp.n,szn:ORG.season,paid1:false,paid2:false};
 return{ok:true,msg:"Signed "+sp.n+" (+$"+sp.up+"k upfront)!"}}
function evalSponsor(ph,rk,qual){const cur=ORG.sponsor;if(!cur||cur.szn!=ORG.season)return null;const sp=SPONSORS.find(x=>x.k==cur.k);if(!sp)return null;
 let paid=0,note="";
 if((ph=="s1"||ph=="s2")&&!cur.paid1&&rk&&rk<=sp.r1){cur.paid1=true;paid+=sp.b1;note=sp.n+" milestone hit (Top-"+sp.r1+"): +$"+sp.b1+"k!"}
 if(ph=="gc"&&!cur.paid2){const hit=sp.k=="valk"?(rk&&rk<=10):sp.k=="obsidian"?(rk&&rk<=8):!!qual;if(hit){cur.paid2=true;paid+=sp.b2;note=(note?note+" ":"")+sp.n+" GC bonus: +$"+sp.b2+"k!"}}
 if(paid>0)ORG.bank+=paid;return note||null}
const STAFF_POOL={analyst:{k:"analyst",n:"Tactical Analyst",hire:6,up:3,d:"+2 team Ring IQ & +3% Playbook bonuses"},psych:{k:"psych",n:"Sports Psychologist",hire:6,up:3,d:"Prevents post-loss morale drops & +12 De-Tilt Huddle"}};
function hireStaff(key){const st=STAFF_POOL[key];if(!st)return{ok:false,msg:"Unknown staff"};if(!ORG.staff)ORG.staff={};if(ORG.staff[key])return{ok:false,msg:st.n+" already hired"};
 if(ORG.bank<st.hire)return{ok:false,msg:"Need $"+st.hire+"k to hire "+st.n};ORG.bank-=st.hire;ORG.staff[key]=true;return{ok:true,msg:"Hired "+st.n+" ($"+st.hire+"k, $"+st.up+"k/split upkeep)."}}
function fireStaff(key){if(!ORG.staff||!ORG.staff[key])return{ok:false,msg:"Staff not hired"};delete ORG.staff[key];return{ok:true,msg:"Released "+(STAFF_POOL[key]?.n||key)+"."}}
function payPayroll(){const rosSum=ORG.own.reduce((t,id)=>{const f=findFA(id);return t+(f?fc(f):0)},0)+(ORG.bench?Math.round(fc(findFA(ORG.bench)||{cost:0})*.5):0);
 const stSum=Object.keys(ORG.staff||{}).reduce((t,k)=>t+(ORG.staff[k]&&STAFF_POOL[k]?STAFF_POOL[k].up:0),0);
 const due=Math.round(rosSum*recCfg().payR)+stSum;const paid=Math.min(ORG.bank,due);ORG.bank=Math.max(0,ORG.bank-due);
 return{due,paid,short:paid<due}}
function genBalancePatch(ph){const pc=patchCfg(),sh=[...CH].sort(()=>R()-.5);const buffs=sh.slice(0,pc.nBuf).map(c=>c.id),nerfs=sh.slice(pc.nBuf,pc.nBuf+pc.nNrf).map(c=>c.id),meta=["dive","hard","flex"][R()*3|0];
 const tag=ph=="s1"?"Opening Meta":ph=="sf"?"Regional Finals Hotfix":ph=="s2"?"Mid-Season Patch":ph=="lcq"?"LCQ Meta Patch":"Pre-GC Finals Patch";
 return{ver:"Patch 1.4 ("+tag+")",buffs,nerf:nerfs[0],nerfs,meta,mult:pc.mult,metaB:pc.metaB}}
const INBOX_POOL=[
 {k:"media",t:"Press Desk: Championship Expectations",b:()=>"Analysts ask if "+ORG.name+" can win the whole "+ORG.region+" region.",a:"Talk trash (+$4k hype, -3 Morale)",bL:"Stay humble (+5 Morale all)"},
 {k:"shoot",t:"Sponsor Content Shoot Request",b:()=>"Your org partner wants the trio for a 1-day promo shoot.",a:"Film promo (+$6k bank, -4 Morale)",bL:"Decline to scrim (+4 Morale, +2 Comms)"},
 {k:"leak",t:"Rival Scrim Leak",b:()=>((topRival()&&topRival().name)||"A rival org")+" leaked your drop rotations on social media.",a:"Counter-prep (+2 Ring IQ buff, -$3k)",bL:"Ignore the noise (+4 Morale all)"},
 {k:"tamper",t:"Rival Tampering Rumor",b:()=>"Word leaked that a top org is DM'ing "+(ROSTER[1]?ROSTER[1].n:"your Fragger")+" about next season.",a:"Clear the air (+6 Morale, -$2k dinner)",bL:"File league complaint (+$4k fine payout, -2 Morale)"},
 {k:"duo",t:"Duo Chemistry Clash",b:()=>(ROSTER[0]?ROSTER[0].n:"IGL")+" and "+(ROSTER[1]?ROSTER[1].n:"Fragger")+" disagreed on late-ring entry timing in scrims.",a:"Run extra 2v2 comms reps (+3 Comms, -2 Morale)",bL:"Give them a night off (+6 Morale all)"},
 {k:"sleep",t:"Late-Night Ranked Grind",b:()=>(ROSTER[1]?ROSTER[1].n:"Your Fragger")+" stayed up until 4 AM grinding ranked before stage day.",a:"Enforce curfew (+2 Ring IQ, -3 Morale)",bL:"Let them ride the hot hand (+2 Aim, +3 Morale)"},
 {k:"boot",t:"Cross-Region Scrim Invite",b:()=>"An elite KR/EU squad invited "+ORG.name+" to private late-night customs.",a:"Accept invite (+3 Aim & +2 IQ, -$3k)",bL:"Stay on home ping (+5 Morale all)"},
 {k:"caster",t:"KodaLive Watch-Party Interview",b:()=>"KodaLive wants your IGL on stream for a 10-minute tactical Q&A.",a:"Send IGL on stream (+$5k hype, +3 Morale)",bL:"Keep strats private (+2 Ring IQ buff)"},
 {k:"merch",t:"Limited Jersey Drop",b:()=>"Fans are asking for a limited-edition "+ORG.name+" pro jersey drop.",a:"Launch merch run (+$7k bank, -3 Morale)",bL:"Wait for Grand Finals (+4 Morale all)"},
 {k:"tool",t:"Custom Zone Analytics Tool",b:()=>"A community analyst built a ring-pull heat map tailored to "+ORG.name+".",a:"License tool (-$4k, +3 Ring IQ buff)",bL:"Trust your IGL's instincts (+4 Morale)"},
 {k:"fans",t:"LAN Fan Meet & Greet",b:()=>"Supporters lined up outside the venue hoping to meet "+(ROSTER[2]?ROSTER[2].n:"the squad")+".",a:"Host 30-min signing (+$3k, +6 Morale)",bL:"Stay locked in warmups (+2 Clutch buff)"},
 {k:"charity",t:"Creator Charity Showmatch",b:()=>"Top streamers invited "+ORG.name+" to a weekend charity lobby.",a:"Play the showmatch (+$4k, +4 Morale)",bL:"Use weekend for VOD review (+2 Comms & +2 IQ)"},
 {k:"vet",t:"Veteran Film Session",b:()=>"A retired pro offered to mentor "+(ROSTER[0]?ROSTER[0].n:"your IGL")+" on Ring 5 micro-calls.",a:"Book session (-$3k, +3 Clutch buff)",bL:"Keep coaching in-house (+4 Morale)"},
 {k:"sponsor_q",t:"Sponsor Performance Check-In",b:()=>"Your sponsor rep wants an aggressive highlight reel this stage.",a:"Promise fireworks (+$5k bonus, -2 Morale)",bL:"Emphasize consistency (+2 Comms, +3 Morale)"},
 {k:"gear",t:"Sponsor Peripherals Upgrade",b:()=>"New prototype mice & headsets arrived at the team house.",a:"Switch immediately (+2 Aim buff, -2 Morale)",bL:"Test after the split (+5 Morale all)"}
];
function mkInboxItem(ph){const S=SE.ss,used=S&&Array.isArray(S.usedInbox)?S.usedInbox:[];
 const avail=INBOX_POOL.filter(x=>!used.includes(x.k));
 const p=(avail.length?avail:INBOX_POOL)[R()*(avail.length||INBOX_POOL.length)|0];
 if(S){if(!Array.isArray(S.usedInbox))S.usedInbox=[];S.usedInbox.push(p.k);if(S.usedInbox.length>12)S.usedInbox.shift()}
 return{id:p.k+"_"+ph,k:p.k,title:p.t,body:p.b(),aLbl:p.a,bLbl:p.bL,done:false,res:""}}
function resolveInbox(idx,choice){const S=SE.ss;if(!S||!Array.isArray(S.inbox)||!S.inbox[idx]||S.inbox[idx].done)return null;
 const it=S.inbox[idx],k=it.k||it.id.split("_")[0];const addB=(st,v)=>{S.buff=S.buff||{};S.buff[st]=Math.min(12,(S.buff[st]||0)+v)};let msg="";
 if(k=="media"){if(choice=="a"){ORG.bank+=4;ORG.own.forEach(i=>addMor(i,-3));msg="Viral clip! +$4k hype, -3 Morale."}else{ORG.own.forEach(i=>addMor(i,5));msg="Locker room loved the poise (+5 Morale)."}}
 else if(k=="shoot"){if(choice=="a"){ORG.bank+=6;ORG.own.forEach(i=>addMor(i,-4));msg="Promo wrapped: +$6k bank, -4 Morale."}else{ORG.own.forEach(i=>addMor(i,4));addB("com",2);msg="Extra scrim reps (+4 Morale, +2 Comms)."}}
 else if(k=="leak"||k=="rival"){if(choice=="a"){if(ORG.bank>=3)ORG.bank-=3;addB("iq",2);msg="New rotates installed (+2 Ring IQ buff)."}else{ORG.own.forEach(i=>addMor(i,4));msg="Ignored the noise (+4 Morale)."}}
 else if(k=="tamper"){if(choice=="a"){if(ORG.bank>=2)ORG.bank-=2;ORG.own.forEach(i=>addMor(i,6));msg="Team dinner cleared the air (+6 Morale)."}else{ORG.bank+=4;ORG.own.forEach(i=>addMor(i,-2));msg="League fined the rival (+$4k, -2 Morale)."}}
 else if(k=="duo"){if(choice=="a"){addB("com",3);ORG.own.forEach(i=>addMor(i,-2));msg="2v2 drills sharpened comms (+3 Comms)."}else{ORG.own.forEach(i=>addMor(i,6));msg="Night off reset chemistry (+6 Morale)."}}
 else if(k=="sleep"){if(choice=="a"){addB("iq",2);ORG.own.forEach(i=>addMor(i,-3));msg="Curfew kept macro sharp (+2 Ring IQ)."}else{addB("aim",2);ORG.own.forEach(i=>addMor(i,3));msg="Hot hand paid off (+2 Aim, +3 Morale)."}}
 else if(k=="boot"){if(choice=="a"){if(ORG.bank>=3)ORG.bank-=3;addB("aim",3);addB("iq",2);msg="International scrims leveled up the trio (+3 Aim, +2 IQ)."}else{ORG.own.forEach(i=>addMor(i,5));msg="Rested on home ping (+5 Morale)."}}
 else if(k=="caster"){if(choice=="a"){ORG.bank+=5;ORG.own.forEach(i=>addMor(i,3));msg="Stream popped off (+$5k hype, +3 Morale)!"}else{addB("iq",2);msg="Kept strats under wraps (+2 Ring IQ)."}}
 else if(k=="merch"){if(choice=="a"){ORG.bank+=7;ORG.own.forEach(i=>addMor(i,-3));msg="Jerseys sold out (+$7k bank, -3 Morale)."}else{ORG.own.forEach(i=>addMor(i,4));msg="Squad appreciated the focus (+4 Morale)."}}
 else if(k=="tool"){if(choice=="a"){if(ORG.bank>=4)ORG.bank-=4;addB("iq",3);msg="Heat maps installed (+3 Ring IQ buff)."}else{ORG.own.forEach(i=>addMor(i,4));msg="IGL appreciated the trust (+4 Morale)."}}
 else if(k=="fans"){if(choice=="a"){ORG.bank+=3;ORG.own.forEach(i=>addMor(i,6));msg="Fan energy lifted the squad (+$3k, +6 Morale)."}else{addB("clu",2);msg="Locked-in warmups (+2 Clutch buff)."}}
 else if(k=="charity"){if(choice=="a"){ORG.bank+=4;ORG.own.forEach(i=>addMor(i,4));msg="Great PR & vibes (+$4k, +4 Morale)."}else{addB("com",2);addB("iq",2);msg="Weekend VOD grind (+2 Comms, +2 IQ)."}}
 else if(k=="vet"){if(choice=="a"){if(ORG.bank>=3)ORG.bank-=3;addB("clu",3);msg="Ring 5 coaching paid off (+3 Clutch buff)."}else{ORG.own.forEach(i=>addMor(i,4));msg="In-house trust boosted morale (+4 Morale)."}}
 else if(k=="sponsor_q"){if(choice=="a"){ORG.bank+=5;ORG.own.forEach(i=>addMor(i,-2));msg="Sponsor bonus secured (+$5k, -2 Morale)."}else{addB("com",2);ORG.own.forEach(i=>addMor(i,3));msg="Steady approach (+2 Comms, +3 Morale)."}}
 else{if(choice=="a"){addB("aim",2);ORG.own.forEach(i=>addMor(i,-2));msg="New gear dialed in (+2 Aim buff)."}else{ORG.own.forEach(i=>addMor(i,5));msg="Comfort gear kept morale high (+5 Morale)."}}
 it.done=true;it.res=msg;return msg}
// Chunk 5: 4th Roster Slot (Bench / Academy Sub)
const acadCap=()=>ORG.fac&&ORG.fac.acad?ORG.fac.acad:1;
function runScoutDiscovery(role,region){const S=SE.ss,ctx=S&&S.camp&&S.camp.left>0?S.camp:(S&&S.off?S.off:null);
 if(!ctx)return{ok:false,msg:"Open during Camp or Off-Season"};
 if(ctx.discDone)return{ok:false,msg:"Scouting Discovery already used this window"};
 const sl=ORG.fac.scout||1,cost=sl>=3?0:sl==2?2:4;
 if(ORG.bank<cost)return{ok:false,msg:"Need $"+cost+"k to run Prospect Discovery"};
 ORG.bank-=cost;if(!ORG.rooks)ORG.rooks=[];if(!ORG.scouted)ORG.scouted={};
 const rPick=ROLES.includes(role)?role:"Flex",rg=REGS.includes(region)?region:ORG.region||"NA";
 const used=new Set([...allFA().map(f=>f.n.toLowerCase()),...(ORG.retired||[]).map(r=>(r.n||"").toLowerCase())]);
 const nm=R_NAMES.find(x=>!used.has(x.toLowerCase()))||("Scout"+Date.now()%999);
 const nid=Math.max(600,...allFA().map(f=>f.id),...(ORG.retired||[]).map(r=>r.id||0))+1;
 const lo=sl>=3?72:sl==2?68:64,span=sl>=3?14:sl==2?13:12;
 const rs=()=>cl(Math.round(lo+R()*span),56,92);
 const aim=rs()+(rPick=="Fragger"?3:0),iq=rs()+(rPick=="IGL"?3:0),com=rs()+(rPick=="IGL"||rPick=="Support"?3:0),clu=rs()+(rPick=="Support"?3:0);
 const dev=R()<(sl>=3?.45:sl==2?.3:.18)?"star":R()<.7?"up":"norm";
 const costFa=cl(Math.round(14+Math.max(0,(aim+iq+com+clu)/4-58)*.95),14,34);
 const chs=CH.map(c=>c.id).sort(()=>R()-.5).slice(0,rPick=="Flex"?3:2);
 const rk={id:nid,n:nm,role:rPick,sub:rg+" Scouted Youth",aim:cl(aim,52,95),iq:cl(iq,52,95),com:cl(com,52,95),clu:cl(clu,52,95),agg:cl(Math.round(52+R()*35),35,92),cost:costFa,tr:"Scout Dept discovery from "+rg+" ranked.",dev,rookSzn:ORG.season||1,disc:true,origin:rg,sig:chs,look:(nid*2654435761)>>>0};
 ORG.rooks.push(rk);ORG.scouted[nid]=true;if(!ORG.ages)ORG.ages={};ORG.ages[nid]=18+((nid+sl)%3);
 ctx.discDone=true;ctx.discId=nid;
 const msg="Discovered "+nm+" ("+rPick+", "+rg+", "+Math.round(ovr(rk))+" OVR, "+DEV_T[dev].n+")"+(cost?" (-$"+cost+"k)":" (Free Lv.3)")+"!";
 if(Array.isArray(ctx.news))ctx.news.unshift(msg);
 return{ok:true,id:nid,player:rk,cost,msg}}
function signToAcad(faId){const f=findFA(faId);if(!f)return{ok:false,msg:"Unknown prospect"};
 if(!Array.isArray(ORG.acad))ORG.acad=[];
 if(ORG.own.includes(faId)||ORG.bench==faId||ORG.acad.includes(faId))return{ok:false,msg:f.n+" is already with your org"};
 if(ORG.signed&&ORG.signed[faId])return{ok:false,msg:f.n+" is under contract with "+ORG.signed[faId]};
 if(ORG.acad.length>=acadCap())return{ok:false,msg:"Academy Talent Lab full ("+ORG.acad.length+"/"+acadCap()+"). Upgrade Lab or promote/sell a prospect."};
 if(ageOf(f)>22&&!f.disc&&!f.rookSzn)return{ok:false,msg:"Academy accepts youth prospects (Age ≤22 or Scouted)"};
 const fee=Math.max(4,Math.round(fc(f)*.35));if(ORG.bank<fee)return{ok:false,msg:"Need $"+fee+"k Academy signup fee (Bank $"+ORG.bank+"k)"};
 ORG.bank-=fee;ORG.acad.push(faId);if(!ORG.scouted)ORG.scouted={};ORG.scouted[faId]=true;if(ORG.signed)delete ORG.signed[faId];
 return{ok:true,fee,msg:"Signed "+f.n+" ("+f.role+") to Academy Talent Lab ($"+fee+"k)!"}}
function developAcademy(){if(!Array.isArray(ORG.acad)||!ORG.acad.length)return[];
 const PRI={IGL:["iq","com"],Fragger:["aim","clu"],Support:["clu","com"],Flex:["aim","iq"]},lv=ORG.fac.acad||1,out=[];
 ORG.acad.forEach(id=>{const f=findFA(id);if(!f)return;const dv=devOf(f),gain=lv>=3?2:lv==2&&(dv=="star"||dv=="up")?2:1;
  const ch=[];(PRI[f.role]||PRI.Flex).forEach(k=>{const g=growOne(id,k,gain);if(g)ch.push("+"+g+" "+k)});
  if(ch.length)out.push(f.n+" (Academy): "+ch.join(", "))});
 return out}
function promoteFromAcad(acadId,target,replaceId){if(!Array.isArray(ORG.acad)||!ORG.acad.includes(acadId))return{ok:false,msg:"Prospect not in Academy Lab"};
 const f=findFA(acadId);if(!f)return{ok:false,msg:"Unknown prospect"};
 if(target=="bench"){if(ORG.bench)return{ok:false,msg:"Bench slot is already occupied"};ORG.acad=ORG.acad.filter(i=>i!=acadId);ORG.bench=acadId;if(!ORG.ctr)ORG.ctr={};ORG.ctr[acadId]=2;return{ok:true,msg:"Promoted "+f.n+" from Academy to Pro Bench ($0k)!"}}
 const needSlot=f.role=="IGL"?!ORG.own.some(i=>{const x=findFA(i);return x&&x.role=="IGL"}):ORG.own.filter(i=>{const x=findFA(i);return x&&x.role!="IGL"}).length<2;
 if(needSlot){ORG.acad=ORG.acad.filter(i=>i!=acadId);ORG.own.push(acadId);ORG.own=rosterOf(ORG.own).map(p=>p.id);if(!ORG.ctr)ORG.ctr={};ORG.ctr[acadId]=2;ROSTER=rosterOf(ORG.own);return{ok:true,msg:"Promoted "+f.n+" from Academy to Starting Lineup ($0k)!"}}
 const old=findFA(replaceId);if(!old||!ORG.own.includes(replaceId))return{ok:false,msg:"Select a starter to swap out"};
 if((f.role=="IGL")!=(old.role=="IGL"))return{ok:false,msg:"Role mismatch: IGL can only replace IGL, Core/Flex can only replace Core/Flex"};
 ORG.acad=ORG.acad.filter(i=>i!=acadId);ORG.own=ORG.own.filter(i=>i!=replaceId);ORG.own.push(acadId);ORG.own=rosterOf(ORG.own).map(p=>p.id);
 if(!ORG.ctr)ORG.ctr={};ORG.ctr[acadId]=2;delete ORG.ctr[replaceId];ROSTER=rosterOf(ORG.own);
 return{ok:true,msg:"Promoted "+f.n+" from Academy replacing "+old.n+" ($0k buyout)!"}}
function sellAcadProspect(acadId){if(!Array.isArray(ORG.acad)||!ORG.acad.includes(acadId))return{ok:false,msg:"Prospect not in Academy Lab"};
 const f=findFA(acadId);if(!f)return{ok:false,msg:"Unknown prospect"};
 const ep=effPlayer(f),dv=devOf(f),fee=cl(Math.round((ep.ovr-55)*.9+(dv=="star"?10:dv=="up"?5:0)),8,42);
 const teams=SE.ss&&SE.ss.teams?REGS.flatMap(r=>SE.ss.teams[r]).filter(n=>n!=ORG.name):NAMES;
 const buyer=teams[R()*teams.length|0]||"Nova Wolves";
 ORG.acad=ORG.acad.filter(i=>i!=acadId);ORG.bank+=fee;if(!ORG.signed)ORG.signed={};ORG.signed[acadId]=buyer;
 return{ok:true,fee,buyer,msg:"Sold "+f.n+" to "+buyer+" for +$"+fee+"k transfer fee!"}}
function signToBench(faId){const f=findFA(faId);if(!f)return{ok:false,msg:"Unknown player"};
 if(ORG.own.includes(faId)||ORG.bench==faId)return{ok:false,msg:f.n+" is already with your org"};
 if(ORG.signed&&ORG.signed[faId])return{ok:false,msg:f.n+" is under contract with "+ORG.signed[faId]};
 const cost=Math.max(4,Math.round(fc(f)*.5));if(ORG.bank<cost)return{ok:false,msg:"Need $"+cost+"k to sign "+f.n+" to Bench"};
 ORG.bank-=cost;ORG.bench=faId;if(!ORG.ctr)ORG.ctr={};ORG.ctr[faId]=2;if(ORG.signed)delete ORG.signed[faId];
 return{ok:true,cost,msg:"Signed "+f.n+" ("+f.role+") to Bench / Academy Sub ($"+cost+"k)!"}}
function releaseBench(){if(!ORG.bench)return{ok:false,msg:"Bench slot is empty"};
 const f=findFA(ORG.bench);const reb=f?Math.max(2,Math.round(fc(f)*.2)):2;ORG.bench=null;ORG.bank+=reb;
 return{ok:true,reb,msg:"Released "+(f?f.n:"sub")+" from Bench (+$"+reb+"k)."}}
function swapBench(starterId,curPrep){if(!ORG.bench)return{ok:false,msg:"No Bench player signed"};
 if(!ORG.own.includes(starterId))return{ok:false,msg:"Starter not found"};
 const st=findFA(starterId),bn=findFA(ORG.bench);if(!st||!bn)return{ok:false,msg:"Invalid player"};
 if((st.role=="IGL")!=(bn.role=="IGL"))return{ok:false,msg:"IGL can only swap with an IGL sub (keep 1 IGL locked)"};
 const byId={};if(Array.isArray(curPrep))ROSTER.forEach((p,i)=>{if(p&&p.id&&curPrep[i])byId[p.id]={...curPrep[i]}});
 ORG.own=ORG.own.map(i=>i==starterId?bn.id:i);ORG.bench=st.id;ROSTER=rosterOf(ORG.own);
 const nextPrep=Array.isArray(curPrep)?ROSTER.map(p=>byId[p.id]||{d:"none",f:75,ch:null}):null;
 return{ok:true,prep:nextPrep,msg:"Subbed IN "+bn.n+" ("+bn.role+") for "+st.n+"!"}}
const R_NAMES="Kova Nyra Zeph Taro Lux Vane Solis Brix Kael Nyxie Orin Pyre Soren Talia Vero Wex Yara Zuri Draven Echo Faye Grix Haze Izzy Jett Kiro Luma Mako Nori Oryn Pex Quen Riven Syla Torq Ulric Vexi Wyrm Xeno Yori Zeke Aero Blip Cael Dori Erix Fynn Gael Hilo Ivar Jinx Kade Lyra Mylo Nera Otis Pryn Qira Rafe Syra Tove Ursa Vael Wrenx Xyla Yven Zora Alix Brio Cora Dexa Elan Fero Galea Halen Irix Jora Kaelo Lino Mavi Nilo Orla Penn Quin Rylo Sena Taroq Unai Vira Wylo Xavi Yael Zev Arlo Bryn Cyra Daxen Elow Fray Gino Hara Ilya Jace Kori Leta Milo Neva Oren Pila Qori Runa".split(" ");
function genRookies(szn){if(!ORG.rooks)ORG.rooks=[];const ret=ORG.retired||[];const used=new Set([...allFA().map(f=>f.n.toLowerCase()),...ret.map(r=>(r.n||"").toLowerCase())]);const usedLooks=new Set(allFA().map(f=>{const a=avatarOf(f);return a.sk+","+a.hs+","+a.hc+","+a.fh+","+a.ac}));let nid=Math.max(100,...allFA().map(f=>f.id),...ret.map(r=>r.id||0))+1;
 const added=[];const subs={IGL:["Rookie Caller","Macro Prodigy","Young Shotcaller"],Fragger:["Rookie Entry","Ranked Demon","Aim Prodigy"],Support:["Rookie Anchor","Clutch Prospect","Utility Specialist"],Flex:["Rookie Flex","Hybrid Prodigy","All-Rounder"]};
 const avail=R_NAMES.filter(x=>!used.has(x.toLowerCase())).sort(()=>R()-.5);
 const extraRole=R()<.45?ROLES[R()*4|0]:null;
 ROLES.forEach(role=>{const cnt=2+(role==extraRole?1:0);for(let k=0;k<cnt;k++){
  let nm=avail.pop();if(!nm)nm="Pro"+nid;used.add(nm.toLowerCase());
  let look=(R()*0x7fffffff)|0;for(let tr=0;tr<40;tr++){const a=avatarOf({look});const key=a.sk+","+a.hs+","+a.hc+","+a.fh+","+a.ac;if(!usedLooks.has(key)){usedLooks.add(key);break}look=(look+7919)>>>0}
  const roll=R(),tier=roll<.18?"phenom":roll<.62?"solid":"raw";
  const hi=tier=="phenom"?85+R()*11:tier=="solid"?72+R()*12:54+R()*15;
  const lo=tier=="phenom"?70+R()*14:tier=="solid"?58+R()*16:46+R()*16;
  const rn=v=>cl(Math.round(v),42,97),mid=(hi+lo)/2;
  const aim=rn(role=="Fragger"?hi:role=="Flex"?mid+3:lo),iq=rn(role=="IGL"?hi:role=="Flex"?mid:lo),com=rn(role=="IGL"||role=="Support"||role=="Flex"?mid:lo),clu=rn(role=="Support"?hi:mid),agg=rn(role=="Fragger"?75+R()*22:role=="Flex"?52+R()*28:35+R()*35);
  const dev=tier=="phenom"?(R()<.6?"star":"up"):tier=="solid"?(R()<.15?"star":R()<.55?"up":"norm"):(R()<.35?"up":R()<.8?"norm":"vet");
  const cost=tier=="phenom"?Math.round(34+R()*12):tier=="solid"?Math.round(23+R()*10):Math.round(16+R()*7);
  const chIds=CH.map(c=>c.id).sort(()=>R()-.5).slice(0,role=="Flex"?3:2);
  const sub=subs[role][R()*3|0],tr="S"+szn+" Rookie ("+(tier=="phenom"?"Blue-chip phenom":tier=="solid"?"Starter upside":"Raw project")+").";
  const rk={id:nid++,n:nm,role,sub,aim,iq,com,clu,agg,cost,tr,dev,rookSzn:szn,sig:chIds,look};
  ORG.rooks.push(rk);added.push(rk.id)}});return added}
function aiSignPool(){if(!ORG.signed)ORG.signed={};const S=SE.ss;
 const teams=S&&S.teams?REGS.flatMap(r=>S.teams[r]).filter(n=>n!=ORG.name):NAMES;
 // ~25% of previously AI-signed contracts expire and re-enter free agency
 Object.keys(ORG.signed).forEach(id=>{if(ORG.own.includes(+id)||ORG.bench==+id||(ORG.acad||[]).includes(+id)||R()<.25)delete ORG.signed[id]});
 // Unsigned players from existing pool (not on ORG.own/bench, not brand-new rookies this season) get signed by AI orgs (~82%)
 allFA().forEach(f=>{if(ORG.own.includes(f.id)||ORG.bench==f.id||(ORG.acad||[]).includes(f.id)||ORG.signed[f.id]||f.rookSzn==ORG.season)return;
  if(R()<.82&&teams.length)ORG.signed[f.id]=teams[R()*teams.length|0]})}
function pruneRetired(szn){if(!Array.isArray(ORG.rooks)||!ORG.rooks.length)return 0;if(!Array.isArray(ORG.retired))ORG.retired=[];
 const keep=[];let n=0;
 ORG.rooks.forEach(f=>{
  const protectedP=ORG.own.includes(f.id)||ORG.bench==f.id||(ORG.acad||[]).includes(f.id)||(ORG.signed&&ORG.signed[f.id])||f.rookSzn>=szn;
  if(protectedP){keep.push(f);return}
  // Log remnant stats/career summary before removing from active free-agent pool
  const st=ORG.pStats&&ORG.pStats[f.id]?{...ORG.pStats[f.id]}:null;
  ORG.retired.unshift({id:f.id,n:f.n,role:f.role,ovr:Math.round(ovr(f)*10)/10,rookSzn:f.rookSzn,retSzn:szn,stats:st});
  for(const bag of[ORG.mor,ORG.ctr,ORG.scouted,ORG.grow,ORG.statXp,ORG.mastery,ORG.traits,ORG.ages]){if(bag&&f.id in bag)delete bag[f.id]}
  n++});
 ORG.rooks=keep;if(ORG.retired.length>40)ORG.retired.length=40;return n}
const roleOrd=r=>r=="IGL"?0:r=="Fragger"?1:r=="Flex"?2:3;
const rosterOf=ids=>(ids||[]).map(i=>findFA(i)).filter(Boolean).sort((a,b)=>roleOrd(a.role)-roleOrd(b.role)).map(f=>{const g=ORG.grow[f.id]||{},sv=ORG.sVar&&ORG.sVar.statMod&&ORG.sVar.statMod[f.id]?ORG.sVar.statMod[f.id]:{},o={...f,c:RC[f.role]||"#94a3b8"};for(const k of["aim","iq","com","clu"])o[k]=cl(f[k]+(sv[k]||0)+(g[k]||0),40,100);if(g.agg)o.agg=cl(f.agg+g.agg,10,100);return o});
const validTrio=fs=>fs.length==3&&fs.every(Boolean)&&new Set(fs.map(f=>f.id)).size==3&&fs.filter(f=>f.role=="IGL").length==1;
const lineupTag=fs=>{const core=(fs||[]).filter(f=>f&&f.role!="IGL").map(f=>f.role).sort().join("+");return core=="Fragger+Fragger"?"Double Fragger":core=="Support+Support"?"Double Support":core=="Flex+Flex"?"Double Flex":core=="Fragger+Support"?"Classic Trio":core?core.replace("+"," + "):"Incomplete"};
function buyFac(k){const lv=ORG.fac[k];if(lv>=3)return false;const c=facCost(lv);if(ORG.bank<c)return false;ORG.bank-=c;ORG.fac[k]++;return true}
const SK="brm_v05",SV=4;let MEM=null,SC={t:null,v:null};const ACT={slot:0};
const seBlank=()=>({tbl:{},hist:[],mp:[],bans:[],lastBan:null,poiDraft:{},huddle:null,champ:null,done:false,rank:0,prize:0,pp:{},gl:[],br:null,ss:null,sw:false});
const orgTier=r=>r>=84?"S":r>=76?"A":r>=68?"B":"C";
const orgRat=n=>ORG.world&&ORG.world[n]&&typeof ORG.world[n].r=="number"?ORG.world[n].r:73;
function ensureWorld(teams,w){const M=w||(ORG.world||(ORG.world={}));if(!teams)return M;
 REGS.forEach(r=>{const list=(teams[r]||[]).filter(n=>n!=ORG.name);const bands=[88,86,84,82,81,80,79,78,77,76,75,74,74,73,72,72,71,70,70,69,68,67,66,65,64,63,62,61,60,59];
  const sh=[...list].sort(()=>R()-.5);sh.forEach((n,i)=>{if(!M[n]||typeof M[n].r!="number")M[n]={r:cl(Math.round(((bands[i]||70)+(R()-.5)*3)*10)/10,56,94),d:0}})});return M}
function scaleWorld(months=1,boost=null){const M=ORG.world;if(!M)return;const m=Math.max(1,months),sq=Math.sqrt(m);
 for(const n in M){if(n==ORG.name)continue;const o=M[n];if(!o||typeof o.r!="number")continue;const old=o.r;
  const pull=(74-old)*.03*m,drift=(R()-.45)*1.4*sq,bn=boost&&boost[n]?boost[n]:0;
  o.r=cl(Math.round((old+drift+pull+bn)*10)/10,56,96);o.d=Math.round((o.r-old)*10)/10}}
const isO=x=>!!x&&typeof x=="object"&&!Array.isArray(x);
const okBr=b=>isO(b)&&typeof b.stage=="string"&&(b.stage in SN)&&typeof b.g=="number"&&typeof b.h=="number"&&Array.isArray(b.LB)&&b.LB.every(l=>isO(l)&&Array.isArray(l.names)&&isO(l.tbl))&&isO(b.fin)&&Array.isArray(b.mp);
const okSs=x=>isO(x)&&REGS.includes(x.region)&&["s1","s2","lcq","gc","done"].includes(x.phase)&&isO(x.teams)&&REGS.every(r=>Array.isArray(x.teams[r])&&x.teams[r].length==30)&&isO(x.rsp)&&isO(x.auto)&&REGS.every(r=>Array.isArray(x.auto[r]));
const okSe=(se,org)=>(se.br==null||okBr(se.br))&&(org.mode!="season"||(okSs(se.ss)&&(se.ss.phase=="done"||se.ss.fin||okBr(se.br))));
// v2/v3 -> v4: clear stuck swap flag, stamp bracket kind, default region/season, backfill ORG.world, ORG.mor, rooks, signed, scouted, ctr, awards, pStats, retired, ages, hof, rivalries, statXp & split ranks. Never throws.
function migSlot(d){try{if(!d||!d.se||!d.org)return d;d.se.sw=false;if(d.org.mode=="season"&&!d.org.region)d.org.region=d.se.ss&&d.se.ss.region||"NA";if(!d.org.season)d.org.season=1;if(typeof d.org.wSeed!="number")d.org.wSeed=1337;if(typeof d.org.origName!="string")d.org.origName="";if(typeof d.org.tp!="number")d.org.tp=15;if(!isO(d.org.tpUndo))d.org.tpUndo={};if(typeof d.org.fans!="number")d.org.fans=2500;if(!Array.isArray(d.org.milestones))d.org.milestones=[];if(typeof d.org.streak!="number")d.org.streak=0;if(typeof d.org.sznCrowns!="number")d.org.sznCrowns=0;if(!Array.isArray(d.org.almanac))d.org.almanac=[];if(!isO(d.org.records))d.org.records={bestPts:{v:0,who:"",szn:0},bestKills:{v:0,who:"",szn:0}};if(!isO(d.org.mapPoi))d.org.mapPoi={0:0,1:0,2:0};if(!isO(d.org.mapFam))d.org.mapFam={0:0,1:0,2:0};if(typeof d.org.coachRep!="number")d.org.coachRep=1;if(d.org.board===undefined)d.org.board=null;if(!isO(d.org.tips))d.org.tips={};if(!Array.isArray(d.org.presets)||d.org.presets.length!=3)d.org.presets=[null,null,null];
  if(!isO(d.org.world))d.org.world={};if(!isO(d.org.mor))d.org.mor={};if(!isO(d.org.statXp))d.org.statXp={};if(!Array.isArray(d.org.rooks))d.org.rooks=[];if(!isO(d.org.signed))d.org.signed={};if(!isO(d.org.scouted))d.org.scouted={};if(!isO(d.org.ctr))d.org.ctr={};if(!isO(d.org.clauses))d.org.clauses={};if(!Array.isArray(d.org.awards))d.org.awards=[];if(!isO(d.org.pStats))d.org.pStats={};if(!Array.isArray(d.org.retired))d.org.retired=[];if(!isO(d.org.ages))d.org.ages={};if(!Array.isArray(d.org.hof))d.org.hof=[];if(!isO(d.org.rivalries))d.org.rivalries={};if(!isO(d.org.mastery))d.org.mastery={};if(!isO(d.org.traits))d.org.traits={};if(!isO(d.org.staff))d.org.staff={};if(!isO(d.org.set))d.org.set=freshSet();if(d.org.set.aging===undefined)d.org.set.aging=true;if(d.org.set.skipBc===undefined)d.org.set.skipBc=false;if(!isO(d.org.aiAdapt))d.org.aiAdapt=freshAdapt();if(d.org.bench===undefined)d.org.bench=null;if(!d.org.fac.acad)d.org.fac.acad=1;if(!Array.isArray(d.org.acad))d.org.acad=[];if(d.org.sponsor===undefined)d.org.sponsor=null;if(!Array.isArray(d.se.bans))d.se.bans=[];if(isO(d.se.ss)){if(!isO(d.se.ss.sr))d.se.ss.sr={s1:{},s2:{}};if(typeof d.se.ss.month!="number")d.se.ss.month=0;if(typeof d.se.ss.week!="number")d.se.ss.week=(d.se.ss.month||0)*4+1;if(!isO(d.se.ss.tel))d.se.ss.tel={};if(!isO(d.se.ss.buff))d.se.ss.buff={};if(d.se.ss.camp===undefined)d.se.ss.camp=null;if(!Array.isArray(d.se.ss.inbox))d.se.ss.inbox=[];if(!Array.isArray(d.se.ss.usedInbox))d.se.ss.usedInbox=[];if(!isO(d.se.ss.bcSeen))d.se.ss.bcSeen={s1:false,s2:false,lcq:false,gc:false};else{if(d.se.ss.bcSeen.s1===undefined)d.se.ss.bcSeen.s1=!!d.se.ss.bcSeen.pre;if(d.se.ss.bcSeen.s2===undefined)d.se.ss.bcSeen.s2=false;if(d.se.ss.bcSeen.lcq===undefined)d.se.ss.bcSeen.lcq=false;if(d.se.ss.bcSeen.gc===undefined)d.se.ss.bcSeen.gc=false}if(d.se.ss.press===undefined)d.se.ss.press=null;if(!Array.isArray(d.se.ss.drama))d.se.ss.drama=[];if(d.se.ss.patch===undefined)d.se.ss.patch=null;if(d.se.ss.phase=="done"&&!isO(d.se.ss.off))d.se.ss.off=mkOff();if(isO(d.se.ss.off)){if(!isO(d.se.ss.off.rneg))d.se.ss.off.rneg={};if(!Array.isArray(d.se.ss.off.retWarn))d.se.ss.off.retWarn=[]}if(isO(d.se.ss.teams))ensureWorld(d.se.ss.teams,d.org.world)}
  if(isO(d.se.br)&&!d.se.br.kind){const b=d.se.br;b.kind=b.stage=="sq"||b.stage=="sf"?"split":b.h<10?"lcq":d.org.mode=="season"?"gc":"algs"}return d}catch(e){return d}}
const okSlot=d=>!!(d&&d.org&&typeof d.org.name=="string"&&Array.isArray(d.org.own)&&(d.org.own.length==3||(d.phase=="off"&&d.org.own.length<=3))&&d.org.own.every(i=>!!findFA(i,d.org.rooks))&&d.org.career&&d.org.fac&&d.org.grow&&isO(d.org.world)&&d.se&&d.se.tbl&&typeof d.se.tbl=="object"&&Array.isArray(d.se.hist)&&Array.isArray(d.prep)&&d.prep.length==3&&typeof d.no=="number"&&typeof d.ts=="number"&&okSe(d.se,d.org));
function readSaves(){const fresh={v:SV,slots:[null,null,null],last:null};try{const t=localStorage.getItem(SK);if(t&&SC.t===t&&SC.v)return SC.v;const v=t?JSON.parse(t):MEM;if(!v||!Array.isArray(v.slots))return fresh;const sl=[0,1,2].map(i=>{let d=v.slots[i];if(d&&(v.v||1)<SV)d=migSlot(d);let ok=false;try{ok=okSlot(d)}catch(e){}return ok?d:null});let b=null;sl.forEach((d,j)=>{if(d&&(b==null||d.ts>sl[b].ts))b=j});const out={v:SV,slots:sl,last:sl[v.last]?v.last:b};if(t){SC.t=t;SC.v=out}return out}catch(e){return fresh}}
function resetAll(){MEM=null;SC={t:null,v:null};try{localStorage.removeItem(SK)}catch(e){}}
function writeSaves(v){MEM=v;try{const s=JSON.stringify(v);localStorage.setItem(SK,s);SC={t:s,v}}catch(e){SC={t:null,v:null}}}
function persist(phase,no,prep){const v=readSaves();v.v=SV;
 const snap=JSON.parse(JSON.stringify({org:ORG,se:SE,no,prep,phase,ts:Date.now()}));
 if(snap.se&&snap.se.ss&&snap.se.ss.votes){const curPh=snap.se.ss.phase;Object.entries(snap.se.ss.votes).forEach(([k,vt])=>{if(vt&&vt.done&&k!=curPh&&Array.isArray(vt.ballots))delete vt.ballots})}
 v.slots[ACT.slot]=snap;v.last=ACT.slot;writeSaves(v)}
function loadSlot(i){try{return loadSlot0(i)}catch(e){return null}}
function loadSlot0(i){const v=readSaves(),d=v.slots[i];if(!d)return null;const c=JSON.parse(JSON.stringify(d));for(const k in ORG)delete ORG[k];Object.assign(ORG,freshOrg({mode:"season"}),c.org);if(!c.org||!c.org.tut)ORG.tut={step:5,done:true,skipped:false};if(!ORG.runMeta)ORG.runMeta={comps:{},macros:{},rotPris:{},mapsWon:{},startTier:"B"};for(const k in SE)delete SE[k];Object.assign(SE,seBlank(),c.se);SE.sw=false;ROSTER=rosterOf(ORG.own);ACT.slot=i;v.last=i;writeSaves(v);return c}
function delSlot(i){const v=readSaves();v.slots[i]=null;let b=null;v.slots.forEach((d,j)=>{if(d&&(b==null||d.ts>v.slots[b].ts))b=j});v.last=b;writeSaves(v)}
function exportSave(){return JSON.stringify(readSaves())}
function importSave(raw){try{const v=JSON.parse(String(raw||""));if(!v||!Array.isArray(v.slots)||v.slots.length!=3)return"Invalid save format (expected 3 slots)";
 const sl=[0,1,2].map(i=>{let d=v.slots[i];if(!d)return null;if((v.v||1)<SV)d=migSlot(d);return okSlot(d)?d:null});
 if(sl.every(x=>x==null))return"No valid save slots found in JSON";
 let b=null;sl.forEach((d,j)=>{if(d&&(b==null||d.ts>sl[b].ts))b=j});
 writeSaves({v:SV,slots:sl,last:sl[v.last]?v.last:b});return null}catch(e){return"Invalid JSON: "+(e.message||"parse error")}}
function selFrom(ids){const fs=(ids||[]).map(i=>findFA(i)).filter(Boolean),igl=fs.find(f=>f.role=="IGL"),core=fs.filter(f=>f.role!="IGL");return{igl:igl?igl.id:null,c1:core[0]?core[0].id:null,c2:core[1]?core[1].id:null}}
const selIds=s=>[s.igl,s.c1,s.c2];
const newPrep=f=>[0,1,2].map(()=>({d:"none",f,ch:null}));
function autoFill(bank,own){let best=null;const avail=allFA().filter(f=>vis(f)&&(!ORG.signed||!ORG.signed[f.id]||own.includes(f.id)));
 const igls=avail.filter(f=>f.role=="IGL"),cores=avail.filter(f=>f.role!="IGL");
 for(const a of igls)for(let i=0;i<cores.length;i++)for(let j=i+1;j<cores.length;j++){const b=cores[i],c=cores[j];const sp=[a,b,c].filter(f=>!own.includes(f.id)).reduce((t,f)=>t+fc(f),0);if(sp>bank)continue;const v=ovr(a)+ovr(b)+ovr(c);if(!best||v>best.v)best={v,ids:[a.id,b.id,c.id]}}
 return best&&best.ids}
function lockRoster(ids){if(ids.some(i=>!i))return"Need 1 IGL + 2 Core/Flex players";const fs=ids.map(i=>findFA(i));if(!validTrio(fs))return"Need exactly 1 IGL + 2 distinct Core/Flex players";
 const sp=fs.filter(f=>!ORG.own.includes(f.id)).reduce((t,f)=>t+fc(f),0);if(sp>ORG.bank)return"Over budget by $"+(sp-ORG.bank)+"k";ORG.bank-=sp;ORG.own=rosterOf(ids).map(p=>p.id);if(!ORG.ctr)ORG.ctr={};ORG.own.forEach((id,i)=>{if(!ORG.ctr[id])ORG.ctr[id]=i==1?1:2});ROSTER=rosterOf(ORG.own);return null}

const CH=[
{id:"strafe",n:"Strafe",cls:"Duelist",a:[["Kinetic Pace","+8% speed, +4% damage"],["Blink Step","Team dash: +18% damage for 6s"],["Tempo Surge","Ult: +30% damage for 10s"]],p:{spd:1.08,dmg:1.04},t:{dmg:.18,d:6},u:{dmg:.3,d:10}},
{id:"cinder",n:"Cinder",cls:"Duelist",a:[["Close Quarters","+6% damage"],["Magma Lance","+20% damage for 6s"],["Scorch Ring","Ult: +35% damage, 10% less taken, 8s"]],p:{dmg:1.06},t:{dmg:.2,d:6},u:{dmg:.35,def:.1,d:8}},
{id:"nyx",n:"Nyx",cls:"Duelist",a:[["Low Profile","5% less damage taken"],["Dusk Shroud","15% less damage taken for 6s"],["Nightfall Strike","Ult: +40% damage for 6s"]],p:{def:.95},t:{def:.15,d:6},u:{dmg:.4,d:6}},
{id:"volt",n:"Volt",cls:"Duelist",a:[["Overclock","+7% speed, +3% damage"],["Arc Dash","+22% damage for 5s"],["Stormbreaker","Ult: +32% damage, +10% speed, 9s"]],p:{spd:1.07,dmg:1.03},t:{dmg:.22,d:5},u:{dmg:.32,d:9}},
{id:"beacon",n:"Beacon",cls:"Initiator",a:[["Topology Link","Better ring reads (+6 IQ)"],["Pulse Flare","+12% damage for 8s"],["Signal Jam","Ult: +15% damage, 15% less taken, 10s"]],p:{iq:6},t:{dmg:.12,d:8},u:{dmg:.15,def:.15,d:10}},
{id:"gale",n:"Gale",cls:"Initiator",a:[["Slipstream","+10% speed"],["Updraft","12% less damage taken for 6s"],["Cyclone Gate","Ult: 25% less taken, +10% damage, 10s"]],p:{spd:1.1},t:{def:.12,d:6},u:{def:.25,dmg:.1,d:10}},
{id:"glitch",n:"Glitch",cls:"Initiator",a:[["Cache Reader","+25% loot speed"],["Static Spike","+15% damage for 6s"],["System Wipe","Ult: +25% damage, 10% less taken, 10s"]],p:{loot:1.25},t:{dmg:.15,d:6},u:{dmg:.25,def:.1,d:10}},
{id:"echo",n:"Echo",cls:"Initiator",a:[["Threat Scan","+5 IQ, +4% damage"],["Sonic Ping","+16% damage for 6s"],["EMP Pulse","Ult: +25% damage, 12% less taken, 9s"]],p:{iq:5,dmg:1.04},t:{dmg:.16,d:6},u:{dmg:.25,def:.12,d:9}},
{id:"sera",n:"Sera",cls:"Support",a:[["Rapid Triage","+25% heal speed"],["Mender Pod","Heal 6 HP/s for 6s"],["Aegis Sanctuary","Ult: heal 10 HP/s, 20% less taken, 10s"]],p:{heal:1.25},t:{heal:6,d:6},u:{heal:10,def:.2,d:10}},
{id:"dynamo",n:"Dynamo",cls:"Support",a:[["Cell Efficiency","+15% heal, +10% loot"],["Charge Link","Heal 5 HP/s, 5% less taken, 6s"],["Overvolt Grid","Ult: heal 8 HP/s, +15% damage, 10s"]],p:{heal:1.15,loot:1.1},t:{heal:5,def:.05,d:6},u:{heal:8,dmg:.15,d:10}},
{id:"relay",n:"Relay",cls:"Support",a:[["Field Ration","+20% loot, +10% heal"],["Uplink Recall","Instantly revive a downed teammate"],["Rally Cry","Ult: +20% damage, 15% less taken, heal 5 HP/s, 10s"]],p:{loot:1.2,heal:1.1},t:{rez:1,d:1},u:{dmg:.2,def:.15,heal:5,d:10}},
{id:"lumen",n:"Lumen",cls:"Support",a:[["Beacon Meds","+18% heal, +4 comms"],["Prism Shield","Heal 4 HP/s, 12% less taken, 6s"],["Solar Well","Ult: heal 9 HP/s, 18% less taken, 10s"]],p:{heal:1.18,com:4},t:{heal:4,def:.12,d:6},u:{heal:9,def:.18,d:10}},
{id:"bulwark",n:"Bulwark",cls:"Defender",a:[["Heavy Plating","7% less damage taken"],["Barricade Wall","20% less damage taken for 6s"],["Fortress Dome","Ult: 35% less taken for 10s"]],p:{def:.93},t:{def:.2,d:6},u:{def:.35,d:10}},
{id:"rime",n:"Rime",cls:"Defender",a:[["Frostbite","4% less damage taken"],["Glacier Traps","15% less damage taken for 8s"],["Whiteout","Ult: 25% less taken, +10% damage, 10s"]],p:{def:.96},t:{def:.15,d:8},u:{def:.25,dmg:.1,d:10}},
{id:"ward",n:"Ward",cls:"Defender",a:[["Perimeter Alert","4% less damage taken, +6 comms"],["Snare Pylons","15% less damage taken for 8s"],["Lockdown Field","Ult: 30% less taken, heal 3 HP/s, 10s"]],p:{def:.96,com:6},t:{def:.15,d:8},u:{def:.3,heal:3,d:10}},
{id:"aegis",n:"Aegis",cls:"Defender",a:[["Anchor Stance","6% less damage taken, +5% heal"],["Cryo Barrier","22% less damage taken for 6s"],["Bastion Core","Ult: 30% less taken, heal 4 HP/s, 10s"]],p:{def:.94,heal:1.05},t:{def:.22,d:6},u:{def:.3,heal:4,d:10}}];
const SIG={1:["beacon","ward","echo"],2:["gale","rime"],3:["glitch","nyx","echo"],4:["beacon","gale","aegis"],5:["gale","strafe"],6:["bulwark","beacon","aegis"],7:["strafe","cinder","volt"],8:["cinder","nyx"],9:["nyx","strafe","volt"],10:["strafe","nyx","volt"],11:["cinder","glitch"],12:["cinder","strafe","volt"],13:["sera","ward","lumen"],14:["relay","dynamo"],15:["dynamo","rime","lumen"],16:["sera","bulwark","aegis"],17:["ward","relay","lumen"],18:["relay","sera"],19:["glitch","beacon","echo"],20:["cinder","nyx","volt"],21:["sera","dynamo","lumen"],22:["volt","echo","lumen"],23:["gale","dynamo","nyx"],24:["strafe","beacon","aegis"],25:["volt","glitch","cinder"],26:["lumen","rime","relay"],27:["echo","sera","ward"]};
FA.forEach(f=>f.sig=SIG[f.id]);
let PK=.35,ABF=.3,CDT=60;const AFF={IGL:["Initiator","Defender"],Fragger:["Duelist"],Support:["Support","Defender"],Flex:["Duelist","Initiator","Support","Defender"]};
const deriveComp=ids=>{const c=k=>ids.filter(i=>(CH.find(x=>x.id==i)||{}).cls==k).length;return c("Duelist")>=2?"dive":(c("Defender")>=1&&c("Defender")+c("Support")>=2)?"hard":"flex"};
const sgm=(p,x)=>x&&x.ch?(effSigs(p).includes(x.ch)?1.05:champXp(p.id,x.ch)>=50?1.03:1):1;
const curBans=()=>SE.br&&Array.isArray(SE.br.bans)?SE.br.bans:(Array.isArray(SE.bans)?SE.bans:[]);
function addStageBan(g){const bans=curBans();if(CH.length-bans.length<=5)return null;
 const picked=(g&&g.cfg&&g.cfg.prep?g.cfg.prep.map(p=>p.ch):[]).filter(id=>id&&!bans.includes(id));
 const mvpIdx=g&&g.sq&&g.sq[0]?g.sq[0].pl.indexOf(mvpOf(g.sq[0].pl)):-1;
 const mvpCh=mvpIdx>=0&&g.cfg.prep&&g.cfg.prep[mvpIdx]?g.cfg.prep[mvpIdx].ch:null;
 let banId=mvpCh&&!bans.includes(mvpCh)&&R()<.65?mvpCh:picked.length&&R()<.65?picked[R()*picked.length|0]:null;
 if(!banId){const pool=CH.filter(c=>!bans.includes(c.id));banId=pool.length?pool[R()*pool.length|0].id:null}
 if(!banId)return null;
 bans.push(banId);if(SE.br)SE.br.bans=bans;SE.bans=bans;SE.lastBan=banId;if(g)g.banAdded=banId;return banId}
function autoPick(cfg,bans){const bn=Array.isArray(bans)?bans:curBans(),pool=CH.filter(c=>!bn.includes(c.id));let best=null;
 const pt=SE.ss&&SE.ss.patch,nrfs=pt?(pt.nerfs||[pt.nerf]):[];
 for(const a of pool)for(const b of pool)for(const c of pool){if(a==b||a==c||b==c)continue;const ids=[a.id,b.id,c.id],sc=ids.reduce((t,id,i)=>{const p=ROSTER[i]||{},ch=CH.find(x=>x.id==id),af=AFF[p.role]||AFF.Flex,pb=pt?(pt.buffs.includes(id)?1.2:nrfs.includes(id)?-1.2:0):0;return t+(effSigs(p).includes(id)?3:champXp(p.id,id)>=50?1.5:0)+(af.includes(ch.cls)?1:0)+pb},0)+synergy({...cfg,comp:deriveComp(ids)})*40;if(!best||sc>best.sc)best={sc,ids}}
 return best?best.ids:pool.slice(0,3).map(c=>c.id)}
const bsum=(g,s,k)=>s.buffs?s.buffs.reduce((a,b)=>b.until>g.t?a+(b[k]||0):a,0):0;
function tally(g,s,k,v){if(!s.buffs||v<=0)return;const A=s.buffs.filter(b=>b.until>g.t&&b[k]),T=A.reduce((a,b)=>a+b[k],0);A.forEach(b=>{if(g.st.ab[b.n])g.st.ab[b.n].imp+=v*b[k]/T})}
function useAb(g,s,c,ult){const a=ult?c.u:c.t,name=ult?c.a[2][0]:c.a[1][0],pt=SE.ss&&SE.ss.patch,nrfs=pt?(pt.nerfs||[pt.nerf]):[],mt=pt&&(pt.mult||.15),pm=pt?(pt.buffs.includes(c.id)?1+mt:nrfs.includes(c.id)?1-mt:1):1;
 s.buffs.push({n:name,dmg:(a.dmg||0)*ABF*pm,def:(a.def||0)*ABF*pm,heal:(a.heal||0)*ABF*pm,until:g.t+(a.d||1)});const r=g.st.ab[name]||(g.st.ab[name]={ch:c.n,ult:!!ult,uses:0,imp:0});r.uses++;
 addVfx(g,{k:"ab",x:s.x,y:s.y,r:ult?34:22,c:AB_COL[c.cls]||"#38bdf8",ult:!!ult,lbl:ult?name.toUpperCase()+"!":""});
 if(a.rez){const d=s.pl.find(p=>p.st=="down");if(d&&s.pl.some(p=>p.st=="up")){d.st="up";d.hp=30;d.sh=0;d.by=null;r.imp+=30;addVfx(g,{k:"rez",x:s.x,y:s.y,c:"#34d399"})}}
 say(g,c.cls=="Support"||c.cls=="Defender"?"Support":"Fragger",c.n+": "+name+(ult?" ULT!":"")+"!")}

const NAMES2=["Aurora","Bastion","Cipher","Delta","Echo","Fury","Gravity","Helix","Ion","Jade","Kraken","Lumen","Mantis","Nebula","Orbit","Prism","Quartz","Rampart","Sentinel","Talon"];
const LAST={b:[],no:0};
const SE={tbl:{},hist:[],mp:[],bans:[],lastBan:null,poiDraft:{},huddle:null,champ:null,done:false,rank:0,prize:0,pp:{},gl:[],br:null};
const seriesReset=()=>{SE.tbl={};SE.hist=[];SE.mp=[];SE.bans=[];SE.lastBan=null;SE.poiDraft={};SE.huddle=null;SE.champ=null;SE.done=false;SE.rank=0;SE.prize=0;SE.pp={};SE.gl=[];SE.sw=false;SE.ss=ORG.mode=="season"?mkSeason():null;SE.br=SE.ss?null:(ORG.mode=="algs"?mkBracket():null);if(SE.ss){ssBuild();brRun()}};
const standings=()=>Object.entries(SE.tbl).map(([n,o])=>({n,...o})).sort((a,b)=>b.pts-a.pts||b.wins-a.wins||b.kills-a.kills);
const prize=r=>r==1?40:r==2?25:r==3?15:r<=10?8:r<=20?4:r<=30?2:1;
const SN={sq:"Qualifiers",sf:"Regional Finals",group:"Group Stage",r1:"Round 1",l2:"Losers Round 2",final:"Grand Finals"};
const ADV=[10,8,7,6,5,4,3,2,1,1],BRL={group:4,r1:3,l2:3,sq:3,sf:4},FINL=6;
// Bracket kind: split | lcq | gc | algs (legacy). Older saves have no kind, so derive it.
const bk=B=>B.kind||(B.stage=="sq"||B.stage=="sf"?"split":B.h<10?"lcq":SE.ss?"gc":"algs");
// Match Point exists ONLY in Grand Championship finals (and the legacy standalone 40-team bracket). LCQ finals = fixed FINL-game points final.
const mpOn=B=>{const k=bk(B);return k=="gc"||k=="algs"};
const finN=B=>mpOn(B)?8:FINL,stN=B=>B.stage=="final"?finN(B):BRL[B.stage];
const KN={split:"Split",lcq:"LCQ",gc:"Grand Championship",algs:"Bracket"},CROWN={split:"Split Champion",lcq:"LCQ Champion (Auto-Bid #3)",gc:"World Champion",algs:"Champion"};
const cutAt=B=>!B||B.done?0:B.stage=="sq"||B.stage=="final"?0:B.stage=="sf"?1:B.h;
const cmpR=(a,b)=>b.pts-a.pts||b.wins-a.wins||b.kills-a.kills;
const rankOf=lb=>Object.entries(lb.tbl).map(([n,o])=>({n,...o})).sort(cmpR);
const mkLb=(id,names,tbl)=>({id,names,tbl:tbl||{}});
const ourLb=()=>SE.br&&SE.br.LB.find(l=>l.names.includes(ORG.name));
function mkBracket(A,Bn,h,kind){return{kind:kind||"algs",stage:"group",g:0,h:h||10,LB:[mkLb("A",A||[ORG.name,...NAMES]),mkLb("B",Bn||[...NAMES2])],fin:{},mp:[],bans:[],poiDraft:{},adv:{},wTop:[],snap:{},prev:null,cum:{},path:{},note:"",champ:null,done:false}}
function simLobby(names){const g=newMatch({poi:0,macro:"early",rule:"calc",comp:"flex",prep:[]},0,names);let t=0;while(!g.over&&t++<4000)tick(g);return g}
function addG(lb,g){const n={...lb.tbl};const B0=SE.br;g.sq.forEach(q=>{const o=n[q.name]||{pts:0,kills:0,wins:0,gp:0};n[q.name]={pts:o.pts+pts(q),kills:o.kills+q.kills,wins:o.wins+(q.place==1?1:0),gp:o.gp+1};if(B0)B0.cum[q.name]=(B0.cum[q.name]||0)+pts(q)});lb.tbl=n;const w=g.sq.find(q=>q.place==1);return w&&w.name}
function brGameLb(lb,g){const B=SE.br,pre=B.mp.slice(),w=addG(lb,g);if(B.stage=="final"&&mpOn(B)){if(w&&pre.includes(w)&&!B.champ)B.champ=w;B.mp=Object.entries(lb.tbl).filter(([,o])=>o.pts>=MPT).map(([k])=>k)}}
function brResolve(){const B=SE.br,L=id=>B.LB.find(l=>l.id==id),me=ORG.name,ps=rk=>rk.findIndex(r=>r.n==me)+1;
 B.bans=[];B.poiDraft={};if(!SE.sw){SE.bans=[];SE.lastBan=null;SE.poiDraft={};SE.huddle=null}
 B.snap[B.stage]=Object.fromEntries(B.LB.map(l=>[l.id,{names:l.names,tbl:l.tbl}]));if(B.LB.some(l=>l.names.includes(me)))B.prev=B.stage=="r1"?(L("L1").names.includes(me)?"Losers Round 1":"Winners Round 1"):SN[B.stage];
 if(B.stage=="sq"){const rk=rankOf({tbl:{...B.LB[0].tbl,...B.LB[1].tbl}}),p=ps(rk);B.LB=[mkLb("SF",rk.slice(0,20).map(r=>r.n))];rk.slice(20).forEach((r,k)=>B.fin[r.n]=21+k);B.stage="sf";B.g=0;if(!SE.sw&&SE.ss&&ORG.set&&ORG.set.patch=="high")SE.ss.patch=genBalancePatch("sf");B.note="Qualifiers: #"+p+(p?(p<=20?" - into Regional Finals":" - OUT this split"):"")}
 else if(B.stage=="sf"){const rk=rankOf(L("SF"));rk.forEach((r,i)=>B.fin[r.n]=i+1);B.champ=rk[0].n;B.done=true;B.note="Regional Finals #"+(ps(rk)||"-")+", champion "+B.champ}
 else if(B.stage=="group"){const rA=rankOf(L("A")),rB=rankOf(L("B")),p=ps(rA);
  B.LB=[mkLb("W1",[...rA.slice(0,B.h),...rB.slice(0,B.h)].map(r=>r.n)),mkLb("L1",[...rA.slice(B.h),...rB.slice(B.h)].map(r=>r.n))];B.stage="r1";B.g=0;
  B.path.group=p<=B.h?"WB":"LR1";B.note="Groups done: #"+p+" in Group A, "+(p<=B.h?"Top "+B.h+" to Winners R1":"bottom "+B.h+" to Losers R1")}
 else if(B.stage=="r1"){const rW=rankOf(L("W1")),rL=rankOf(L("L1")),inW=L("W1").names.includes(me),p=ps(inW?rW:rL);
  B.wTop=rW.slice(0,B.h).map(r=>r.n);B.wTop.forEach((n,i)=>B.adv[n]=ADV[i]);rL.slice(B.h).forEach((r,k)=>B.fin[r.n]=3*B.h+1+k);
  B.LB=[mkLb("L2",[...rW.slice(B.h),...rL.slice(0,B.h)].map(r=>r.n))];B.stage="l2";B.g=0;
  B.path.r1=inW?(p<=B.h?"GF":"LR2"):(p<=B.h?"LR2":"OUT");B.note=inW?(p<=B.h?"Winners R1 #"+p+": Grand Finals with +"+ADV[p-1]+" advance pts":"Winners R1 #"+p+": dropped to Losers R2"):(p<=B.h?"Losers R1 #"+p+": survived to Losers R2":"Losers R1 #"+p+": ELIMINATED (overall #"+(2*B.h+p)+")")}
 else if(B.stage=="l2"){const rk=rankOf(L("L2")),p=ps(rk),fn=[...B.wTop,...rk.slice(0,B.h).map(r=>r.n)],tb={};
  rk.slice(B.h).forEach((r,k)=>B.fin[r.n]=2*B.h+1+k);fn.forEach(n=>tb[n]={pts:B.adv[n]||0,kills:0,wins:0,gp:0});
  B.LB=[mkLb("F",fn,tb)];B.stage="final";B.g=0;B.mp=[];
  if(p)B.path.l2=p<=B.h?"GF":"OUT";if(p)B.note=p<=B.h?"Losers R2 #"+p+": into Grand Finals (0 adv pts)":"Losers R2 #"+p+": ELIMINATED (overall #"+(2*B.h+p)+")"}
 else{const rk=rankOf(L("F")).map(r=>r.n),ord=B.champ?[B.champ,...rk.filter(n=>n!=B.champ)]:rk;ord.forEach((n,i)=>B.fin[n]=i+1);B.champ=B.champ||rk[0];B.done=true;B.note=(B.fin[ORG.name]>2*B.h?B.note+". ":"")+B.champ+" crowned "+CROWN[bk(B)]}}
function brRun(){const B=SE.br;while(!B.done){const fin=B.stage=="final",full=fin?(B.champ||B.g>=finN(B)):B.g>=BRL[B.stage];
 if(full){brResolve();continue}if(ourLb())break;B.LB.forEach(l=>brGameLb(l,simLobby(l.names)));B.g++}
 if(B.done&&SE.ss&&!SE.ss.fin&&!SE.sw)ssPhaseDone()}
function brGame(g){const B=SE.br,L=ourLb();brGameLb(L,g);B.LB.forEach(l=>{if(l!==L)brGameLb(l,simLobby(l.names))});B.g++;
 SE.tbl={...L.tbl};brRun();const Z=SE.br;SE.mp=Z.mp;if(SE.ss){SE.done=SE.ss.fin;SE.champ=SE.ss.champ;SE.rank=SE.ss.fin?SE.ss.rank:0}else{SE.done=B.done;SE.champ=B.champ;SE.rank=B.done?B.fin[ORG.name]:0}}
const brLabel=()=>{const B=SE.br,L=ourLb();const S=SE.ss,pp=S?(S.phase=="s1"?"S1 ":S.phase=="s2"?"S2 ":S.phase=="lcq"?"LCQ ":"GC "):"";return pp+(B.stage=="sq"?"QUAL":B.stage=="sf"?"RFIN":B.stage=="group"?"GRP":B.stage=="r1"?(L&&L.id=="L1"?"LR1":"WB"):B.stage=="l2"?"LR2":"GF")+" M"+Math.min(B.g+1,stN(B))+"/"+stN(B)};
function matchMeta(no){const S=SE.ss,B=SE.br,L=B&&ourLb();
 if(B){const mNo=Math.min(B.g+1,stN(B)),mTot=stN(B),ph=S?S.phase:"algs",st=B.stage;
  const pName=S?(ph=="s1"?"Split 1":ph=="s2"?"Split 2":ph=="lcq"?"LCQ":st=="final"?"Grand Finals":"Grand Champ"):"Bracket";
  const sName=st=="sq"?"Quals":st=="sf"?"Finals":st=="group"?"Groups":st=="r1"?(L&&L.id=="L1"?"Losers R1":"Winners R1"):st=="l2"?"Losers R2":(S&&ph=="gc"?"":"Finals");
  const pSh=S?(ph=="s1"?"S1":ph=="s2"?"S2":ph=="lcq"?"LCQ":"GC"):"BR";
  const sSh=st=="sq"?"Q":st=="sf"?"F":st=="group"?"G":st=="r1"?(L&&L.id=="L1"?"L1":"W"):st=="l2"?"L2":"GF";
  return{ph,st,mNo,mTot,mLbl:pName+(sName?" \u2022 "+sName:"")+" Match #"+mNo+"/"+mTot,mShort:pSh+" "+sSh+mNo}}
 return{ph:"c6",st:"c6",mNo:no||1,mTot:ORG.mode=="c6"?6:8,mLbl:"Game "+(no||1),mShort:"G"+(no||1)}}
const nxt=()=>{const B=SE.br,L=ourLb();return B.stage=="r1"?(L&&L.id=="L1"?"Losers Round 1":"Winners Round 1"):SN[B.stage]};
const brTag=()=>{const B=SE.br;return B.done||(B.g==0&&B.prev)?"Completed: "+B.prev+" Final":"In Progress: "+nxt()+" - Game "+B.g+" of "+stN(B)+" played"};
const rowsOf=t=>Object.entries(t).map(([n,o])=>({n,...o})).sort(cmpR);
function seedRows(){const B=SE.br,gs=B.snap.group||{A:B.LB.find(l=>l.id=="A"),B:B.LB.find(l=>l.id=="B")},seed={};
 ["A","B"].forEach(k=>{const l=gs[k];if(l)(l.names||[]).forEach(n=>seed[n]=k)});["A","B"].forEach(k=>{const l=gs[k];if(l)rowsOf(l.tbl).forEach((r,i)=>seed[r.n]=k+(i+1))});
 if(!gs.A||!gs.B)return[];const allN=[...gs.A.names,...gs.B.names];const cur=new Set(B.LB.flatMap(l=>l.names)),st=n=>B.fin[n]&&(B.done||B.fin[n]>2*B.h)?(B.fin[n]>2*B.h?"Eliminated (#"+B.fin[n]+")":"Overall #"+B.fin[n]):cur.has(n)?"Playing "+B.LB.find(l=>l.names.includes(n)).id:B.stage=="l2"&&B.wTop.includes(n)?"Finals (+"+(B.adv[n]||0)+" pts)":"Waiting";
 return allN.map(n=>({n,seed:seed[n]||"-",status:st(n),adv:B.adv[n]||0})).sort((a,b)=>(a.seed==b.seed?0:(parseInt(a.seed.slice(1))||99)-(parseInt(b.seed.slice(1))||99)))}
function brHud(){if(SE.ss)return seasonHud();const B=SE.br,P=B.path,st=B.stage,pastR1=st=="l2"||st=="final"||B.done,cs=(k,a,g,o,r)=>a?"bg-amber-400 text-slate-900 ring-2 ring-white":g?"bg-emerald-700 text-white":o?"bg-orange-700 text-white":r?"bg-red-800 text-white":"bg-slate-900 text-slate-500";
 const n0={t:"GRP",c:cs(0,st=="group"&&!B.done,st!="group"&&P.group=="WB",st!="group"&&P.group=="LR1",false)};
 const n1={t:P.group=="LR1"?"LR1":P.group=="WB"?"WB":"WB/LR1",c:cs(1,st=="r1"&&!B.done,pastR1&&P.r1=="GF",pastR1&&P.r1=="LR2",P.r1=="OUT")};
 const n2={t:"LR2",c:P.r1=="GF"&&pastR1?"bg-slate-800 text-slate-500":cs(2,st=="l2"&&!B.done,P.l2=="GF",false,P.l2=="OUT"||P.r1=="OUT")};
 const n3={t:"GF",c:cs(3,st=="final"&&!B.done,B.done&&B.fin[ORG.name]<=2*B.h,false,P.r1=="OUT"||P.l2=="OUT")};
 return html`<div class="grid grid-cols-4 gap-1">${[n0,n1,n2,n3].map(n=>html`<div class=${"rounded px-1 py-1 text-center text-[10px] font-bold "+n.c}>${n.t}</div>`)}</div>`}
function bannerInfo(){const B=SE.br,L=ourLb(),N=stN(B),g=Math.min(B.g+1,N),h=B.h,k=bk(B),T="Top "+h,O="#"+(h+1)+"-"+2*h;
  let c,t;if(B.done){c="bg-slate-700";t=KN[k].toUpperCase()+" COMPLETE - "+(B.fin[ORG.name]?"overall #"+B.fin[ORG.name]:"did not qualify")}
  else if(!L){c="bg-slate-700";t=(k=="gc"&&SE.ss&&!SE.ss.qual?"DID NOT QUALIFY":"ELIMINATED")+" - bracket simulating off-screen"}
  else if(B.stage=="sq"){c="bg-sky-700";t="QUALIFIERS / G"+g+"/"+N+" - Top 20 of both lobbies > Regional Finals, #21-30 OUT"}
  else if(B.stage=="sf"){c="bg-[#00e5ff] !text-[#09090b]";t="REGIONAL FINALS / G"+g+"/"+N+" - #1 earns an Auto-Bid, all earn Season Pts"}
  else if(B.stage=="group"){c="bg-sky-700";t="GROUP STAGE (GRP) / G"+g+"/"+N+" - "+T+" > Winners Bracket, "+O+" > Losers R1"}
  else if(B.stage=="r1"&&L.id=="W1"){c="bg-emerald-700";t="WINNERS BRACKET (WB) / G"+g+"/"+N+" - "+T+" > Grand Finals (+Adv Pts), "+O+" > Losers R2"}
  else if(B.stage=="r1"){c="bg-red-800";t="LOSERS R1 (ELIMINATION) (LR1) / G"+g+"/"+N+" - "+T+" > Losers R2, "+O+" OUT"}
  else if(B.stage=="l2"){c="bg-orange-700";t="LOSERS R2 (LAST CHANCE) (LR2) / G"+g+"/"+N+" - "+T+" > Grand Finals, "+O+" OUT"}
  else if(mpOn(B)){c="bg-[#d9ff00] !text-[#09090b]";t="GRAND FINALS (GF) / G"+g+"/"+N+" - Match Point @ "+MPT+" Finals Pts (must hold [MP] before the winning game)"}
  else{c="bg-[#ff2a4b] !text-white";t="LCQ FINALS (GF) / G"+g+"/"+N+" - "+N+"-game points final, #1 earns Auto-Bid #3 (no Match Point)"}
  return{c,t:(SE.ss?phaseTag()+" | ":"")+t}}
function brBanner(){const{c,t}=bannerInfo();return html`<div class=${"rounded-lg px-2 py-1.5 text-[11px] font-extrabold text-white "+c}>${t}</div>`}

const REGS=["NA","EU","KR","CN"],NOUN={NA:"Wolves",EU:"Knights",KR:"Tigers",CN:"Dragons"},ADJ="Iron Neon Crimson Silent Rapid Frost Ember Storm Shadow Solar Lunar Rogue Titan Cobalt Onyx Jade Vivid Arctic Primal Hollow Gilded Feral Cyber Mystic Rustic Savage Velvet Zenith Atomic Ancient".split(" ");
function safeName(raw){let n=(String(raw||"").trim()||"Gold Rush").slice(0,18);const L=x=>x.toLowerCase(),taken=new Set([...NAMES,...NAMES2,...REGS.flatMap(r=>ADJ.map(a=>a+" "+NOUN[r]))].map(L));if(taken.has(L(n)))n+=" (You)";return n}
const RSP=r=>r<=10?[40,32,26,22,19,16,14,12,10,9][r-1]:r<=20?Math.max(1,19-r):0;
const PH={pre:"PRE-SEASON",s1:"SPLIT 1",s2:"SPLIT 2",lcq:"LCQ",gc:"WORLD GRAND CHAMPIONSHIP"};
function worldTeams(){const w={};REGS.forEach(r=>w[r]=ADJ.map(a=>a+" "+NOUN[r]));const regL=w[ORG.region]||[];
 if(ORG.origName&&regL.includes(ORG.origName)){w[ORG.region]=[ORG.name,...regL.filter(x=>x!=ORG.origName)]}
 else{w[ORG.region]=[ORG.name,...regL.filter(x=>x!=ORG.name).slice(0,29)]}return w}
const MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],mName=m=>MONTHS[((m||0)%12+12)%12];
const wLabel=w=>"Wk "+(w||1);
const mkPreCamp=()=>({after:"pre",next:"s1",left:2,total:2,picks:[],news:[],deb:null,scouted:false,scrimDone:false,trDone:false,done:false});
function rivalsDossier(){const S=SE.ss;if(!S||!S.teams)return[];
 const reg=S.region||ORG.region||"NA";
 const top=(S.teams[reg]||[]).filter(n=>n!=ORG.name).map(n=>({n,r:orgRat(n),tier:orgTier(orgRat(n))})).sort((a,b)=>b.r-a.r).slice(0,3);
 return top.map((t,i)=>{let h=0;for(let k=0;k<t.n.length;k++)h=(h*31+t.n.charCodeAt(k))|0;const idx=Math.abs(h)%4;
  const signedStar=allFA().filter(f=>ORG.signed&&ORG.signed[f.id]==t.n).sort((a,b)=>ovr(b)-ovr(a))[0]||null;
  const wStar=signedStar||worldRosterOf(t.n,t.r,ORG.wSeed).sort((a,b)=>b.ovr-a.ovr)[0];
  return{...t,poi:MAPS[0].pois[idx].n,style:["Edge","Rusher","Camper","Balanced"][idx],star:wStar?{...wStar,_worldOrg:signedStar?null:t.n,id:wStar.id||0,ovr:Math.round((wStar.ovr||ovr(wStar))*10)/10}:null}})}
function scoutRivals(){const S=SE.ss;if(!S||!S.camp||S.camp.after!="pre")return{ok:false,msg:"Available during Pre-Season"};
 if(S.camp.scouted)return{ok:true,msg:"Split 1 opponents already scouted"};
 S.camp.scouted=true;if(!S.buff)S.buff={};S.buff.iq=Math.min(12,(S.buff.iq||0)+2);S.buff.storm=Math.min(.35,Math.round(((S.buff.storm||0)+.1)*100)/100);
 const dos=rivalsDossier();S.camp.news.unshift("Pre-Season Scouting: Mapped "+(dos.map(d=>d.n+" ("+d.poi+")").join(", ")||"regional contenders")+" (+2 IQ, -10% Storm for Split 1).");
 return{ok:true,msg:"Scouted Split 1 regional contenders! (+2 Ring IQ & -10% Storm for Split 1)"}}
const CAMP_ACTS=[
 {k:"rot",n:"VOD: Ring Rotations",d:"Ring IQ & -10% storm dmg/wk for next phase"},
 {k:"aim",n:"VOD: Entry & Fight Tape",d:"Aim & +3% opening fight burst/wk"},
 {k:"com",n:"VOD: Late-Game Comms",d:"Comms & Clutch/wk for endgame rings"},
 {k:"scrim",n:"Global Scrim Block",d:"All 4 combat stats up/wk, costs 3 Form"},
 {k:"reset",n:"Mental Reset & Recovery",d:"Rebuild squad Form (+14+) & +1 Comms"}
];
const blankTel=()=>({g:0,pts:0,k:0,pl:0,early:0,storm:0,f:0,w:0,tp:0,dis:0,cont:0});
function recTel(g){if(!SE.ss)return;const S=SE.ss,ph=S.phase;if(!S.tel)S.tel={};const t=S.tel[ph]||(S.tel[ph]=blankTel()),s=g.sq[0],st=g.st;
 t.g++;t.pts+=pts(s);t.k+=s.kills;t.pl+=s.place;if(st.deathT&&st.deathT<70)t.early++;t.storm+=st.storm||0;t.f+=st.fights||0;t.w+=st.wins||0;t.tp+=st.third||0;t.dis+=st.dis||0;if(s.cont>0)t.cont++}
function vodSummary(ph){const S=SE.ss,t=S&&S.tel&&S.tel[ph];if(!t||!t.g)return{ph,g:0,avgPl:0,ppg:0,avgK:0,early:0,avgStorm:0,fRate:0,notes:[ph=="pre"?"Pre-Season ramp-up: scout Split 1 opponents, pick your sponsor, and sharpen your trio weekly.":"No live tape recorded for this phase."]};
 const avgPl=+(t.pl/t.g).toFixed(1),ppg=+(t.pts/t.g).toFixed(1),avgK=+(t.k/t.g).toFixed(1),avgStorm=Math.round(t.storm/t.g),fRate=t.f?Math.round(t.w/t.f*100):0,notes=[];
 if(t.early/t.g>=.25)notes.push("Off-drop leaks: died before 1:10 in "+t.early+"/"+t.g+" games. Drill Entry Tape or shift to a safer POI.");
 if(avgStorm>=40)notes.push("Late rotations: averaged "+avgStorm+" storm dmg/game. VOD: Ring Rotations will cut storm bleed.");
 if(t.f>=3&&fRate<35)notes.push("Fight conversion dipped ("+t.w+" wipes in "+t.f+" fights, "+fRate+"%). Entry & Fight Tape or Scrim Block recommended.");
 if(avgK<2.2)notes.push("Low kill pace ("+avgK+" K/G). Look for more third-party windows or higher-tempo entry drills.");
 if(!notes.length)notes.push("Solid tape (#"+avgPl+" avg place, "+ppg+" PPG). Stack Late-Game Comms or Global Scrims for the next stage.");
 return{ph,g:t.g,avgPl,ppg,avgK,early:t.early,avgStorm,fRate,notes}}
function campBuf(k){const lb=ORG.fac.lab-1;
 if(k=="rot")return{iq:2+lb,storm:.1};
 if(k=="aim")return{aim:2+lb,open:.03};
 if(k=="com")return{com:2+lb,clu:2+lb};
 if(k=="scrim")return{aim:1+lb,iq:1+lb,com:1+lb,clu:1+lb,f:-3};
 return{com:1,f:14+rb()}}
const buffTags=b=>{if(!b)return[];const o=[];if(b.aim)o.push("Aim +"+b.aim);if(b.iq)o.push("IQ +"+b.iq);if(b.com)o.push("Com +"+b.com);if(b.clu)o.push("Clu +"+b.clu);if(b.storm)o.push("Storm -"+Math.round(b.storm*100)+"%");if(b.open)o.push("Burst +"+Math.round(b.open*100)+"%");return o};
function campStep(actKey,prep){const S=SE.ss;if(!S||!S.camp||S.camp.left<=0)return prep;
 const b=campBuf(actKey);if(!S.buff)S.buff={};const B=S.buff;
 if(b.aim)B.aim=Math.min(10,(B.aim||0)+b.aim);if(b.iq)B.iq=Math.min(12,(B.iq||0)+b.iq);if(b.com)B.com=Math.min(12,(B.com||0)+b.com);if(b.clu)B.clu=Math.min(12,(B.clu||0)+b.clu);
 if(b.storm)B.storm=Math.min(.35,Math.round(((B.storm||0)+b.storm)*100)/100);if(b.open)B.open=Math.min(.12,Math.round(((B.open||0)+b.open)*100)/100);
 const np=(prep||[]).map(x=>b.f?{...x,f:cl(x.f+b.f,30,100)}:x);
 S.week=(S.week||1)+1;S.month=Math.floor((S.week-1)/4);scaleWorld(.4);
 const regOf=n=>REGS.find(r=>S.teams[r]&&S.teams[r].includes(n))||"";
 const movers=Object.entries(ORG.world||{}).filter(([n,o])=>n!=ORG.name&&o&&Math.abs(o.d)>=.4).sort((a,b)=>Math.abs(b[1].d)-Math.abs(a[1].d)).slice(0,3);
 const line=wLabel(S.week-1)+": "+(CAMP_ACTS.find(a=>a.k==actKey)?.n||actKey)+(movers.length?" | World: "+movers.map(([n,o])=>n+" ("+regOf(n)+") "+(o.d>0?"+"+o.d+" \u25B2":o.d+" \u25BC")).join(", "):"");
 S.camp.picks.push(actKey);S.camp.news.unshift(line);S.camp.trDone=false;ORG.tpUndo={};S.camp.left--;if(S.camp.left<=0)S.camp.done=true;
 return np}
function simCampRest(actKey,prep){const S=SE.ss;let np=prep;if(!S||!S.camp)return np;while(S.camp&&S.camp.left>0)np=campStep(actKey||"rot",np);return np}
const mkOff=()=>{const S=SE.ss;if(S){if(!Array.isArray(S.drama))S.drama=[];const dr=mkDramaEvent("off");if(dr){S.drama.unshift(dr);if(S.drama.length>6)S.drama.length=6}}return{m:1,vod:null,acts:[],news:[],portal:false,neg:{},rneg:{},retWarn:[],lev:0,pb:false,locked:false,trDone:false,discDone:false,discId:null}};
const POST_VOD=[
 {k:"dev_aim",n:"Off-Season Aim Lab",d:"Permanent +2 Aim to your Fragger (cap 100)"},
 {k:"dev_iq",n:"Ring & Macro Film Room",d:"Permanent +2 Ring IQ to your IGL (cap 100)"},
 {k:"dev_com",n:"Team Comms Overhaul",d:"Permanent +1 Comms & +1 Clutch to all 3 signed players"},
 {k:"scout_edge",n:"Scouting & Portal Blitz",d:"+$8k bank & +15% negotiation leverage in Transfer Portal"},
 {k:"playbook",n:"Carry-Over Playbook",d:"Start next season with +10 bonus Form & +2 IQ/Comms camp buff"}
];
const OFF_ACTS=[
 {k:"stream",n:"Stream & Content Grind",d:"+$4k bank, +1.5K Fans & +4 Morale all (creator collabs & watch-parties)"},
 {k:"brand",n:"Brand Deals & Merch Drop",d:"+$6k bank & +2K Fans for facilities or Transfer Portal"},
 {k:"train",n:"Weekly Skill & Scrim Block",d:"Permanent +1 primary stat to a signed starter"},
 {k:"scout",n:"Prospect Scouting",d:"+8% negotiation leverage when Transfer Portal opens (Wk 5)"},
 {k:"rest",n:"Full Roster Recovery",d:"+5 next-season starting Form & +4 Morale all"}
];
function postVodSummary(){const S=SE.ss,T=S&&S.tel?S.tel:{};
 const sum=ks=>{const o=blankTel();ks.forEach(k=>{const t=T[k];if(!t)return;for(const f in o)o[f]+=t[f]||0});return o};
 const all=sum(["s1","s2","lcq","gc"]),gc=sum(["gc"]),reg=sum(["s1","s2","lcq"]),notes=[];
 const avgPl=all.g?+(all.pl/all.g).toFixed(1):0,ppg=all.g?+(all.pts/all.g).toFixed(1):0,gcPpg=gc.g?+(gc.pts/gc.g).toFixed(1):0,regPpg=reg.g?+(reg.pts/reg.g).toFixed(1):0;
 if(S&&S.qual&&gc.g){notes.push("Grand Championship tape ("+gc.g+"g): "+gcPpg+" PPG (#"+(S.rank||"-")+" overall)"+(reg.g?" vs "+regPpg+" PPG in regional qualifiers.":"."));
  if(reg.g&&gcPpg<regPpg-1.5)notes.push("International lobbies punished mistakes (-"+(regPpg-gcPpg).toFixed(1)+" PPG drop). Consider upgrading fragging or Ring IQ.");
  else notes.push("Squad held its own on the international stage. Building continuity or upgrading facilities pays off.")}
 else notes.push("Missed the World Grand Championship (DNQ). Use the 8-week Off-Season/Pre-Season break and Transfer Portal to retool.");
 if(all.g&&all.early/all.g>=.22)notes.push("Season trend: "+all.early+"/"+all.g+" early off-drop eliminations. Prioritize Fragger aim or drop discipline.");
 if(all.g&&all.storm/all.g>=35)notes.push("Season trend: "+Math.round(all.storm/all.g)+" avg storm dmg/game. Ring & Macro Film Room recommended.");
 return{g:all.g,gcG:gc.g,avgPl,ppg,gcPpg,regPpg,early:all.early,avgStorm:all.g?Math.round(all.storm/all.g):0,notes}}
function growOne(faId,key,amt){const f=findFA(faId);if(!f)return 0;const gr=ORG.grow[faId]||(ORG.grow[faId]={});const cur=Math.min(100,f[key]+(gr[key]||0)),nxt=Math.min(100,cur+amt);if(nxt>cur){gr[key]=nxt-f[key];return nxt-cur}return 0}
function applyPostVod(key){const S=SE.ss;if(!S||!S.off||S.off.vod)return"Already applied";
 const O=S.off;O.vod=key;
 const byRole=r=>ORG.own.find(id=>{const f=findFA(id);return f&&f.role==r});
 if(key=="dev_aim"){const id=byRole("Fragger")||byRole("Flex");if(id)growOne(id,"aim",2);ROSTER=rosterOf(ORG.own)}
 else if(key=="dev_iq"){const id=byRole("IGL");if(id)growOne(id,"iq",2);ROSTER=rosterOf(ORG.own)}
 else if(key=="dev_com"){ORG.own.forEach(id=>{growOne(id,"com",1);growOne(id,"clu",1)});ROSTER=rosterOf(ORG.own)}
 else if(key=="scout_edge"){ORG.bank+=8;O.lev=Math.round(((O.lev||0)+.15)*100)/100}
 else if(key=="playbook"){O.pb=true}
 return null}
function offStep(actKey){const S=SE.ss;if(!S||!S.off||S.off.m>=6)return null;
 const O=S.off;let note="";O.trDone=false;ORG.tpUndo={};
 if(O.m<5){
  if(actKey=="train"){const PRI={IGL:"iq",Fragger:"aim",Support:"clu",Flex:"aim"};const id=ORG.own.length?ORG.own[(O.m-1)%ORG.own.length]:null,f=id&&findFA(id);if(f){const k=PRI[f.role]||"com";const g=growOne(id,k,1);ROSTER=rosterOf(ORG.own);note=f.n+" "+(g?"+"+g+" "+k:"maxed "+k)}else note="No signed starters to train"}
  else if(actKey=="stream"){ORG.bank+=4;if(typeof addFans=="function")addFans(1500);ORG.own.forEach(id=>addMor(id,4));note="Stream & content grind: +$4k bank, +1.5K Fans, +4 Morale"}
  else if(actKey=="brand"||actKey=="sponsor"){ORG.bank+=6;if(typeof addFans=="function")addFans(2000);note="Brand deals & merch: +$6k bank, +2K Fans"}
  else if(actKey=="scout"){O.lev=Math.round(((O.lev||0)+.08)*100)/100;note="Scouting: +8% portal leverage"}
  else{O.restB=(O.restB||0)+5;ORG.own.forEach(id=>addMor(id,4));note="Roster recovery: +5 Form, +4 Morale"}
  O.acts.push("Wk "+O.m+": "+note);
 }
 S.week=(S.week||18)+1;S.month=Math.floor((S.week-1)/4);O.m++;if(O.m>=5)O.portal=true;
 scaleWorld(.4);
 const regOf=n=>REGS.find(r=>S.teams[r]&&S.teams[r].includes(n))||"";
 const movers=Object.entries(ORG.world||{}).filter(([n,o])=>n!=ORG.name&&o&&Math.abs(o.d)>=.4).sort((a,b)=>Math.abs(b[1].d)-Math.abs(a[1].d)).slice(0,2);
 const hl="Break Wk "+(O.m-1)+"/8: "+(O.m==5?"Transfer Portal OPEN! ":"")+(movers.length?movers.map(([n,o])=>n+" ("+regOf(n)+") "+(o.d>0?"+"+o.d+" \u25B2":o.d+" \u25BC")).join(", "):"Quiet market");
 O.news.unshift(hl);mkSocialFeed("off",true);return note}
const CONTRACT_CLAUSES={none:{k:"none",n:"Standard Deal",d:"No bonus clauses",askM:1,oddB:0,morB:0},title:{k:"title",n:"Title Bonus",d:"-10% ask; pays $8k if GC Champ",askM:.9,oddB:.04,morB:2},role:{k:"role",n:"Starter Lock",d:"+8% accept odds & +5 Morale",askM:1,oddB:.08,morB:5}};
const termMult=y=>y==1?.92:y==3?1.08:1;
function negotiateFA(faId,offer,opts){const S=SE.ss;if(!S||!S.off||!S.off.portal)return{ok:false,msg:"Transfer Portal opens in Break Week 5"};
 const f=findFA(faId);if(!f)return{ok:false,msg:"Unknown player"};
 if(ORG.own.includes(faId))return{ok:true,st:"accepted",deal:0,msg:"Already under contract"};
 if(ORG.signed&&ORG.signed[faId])return{ok:false,st:"signed",msg:f.n+" is under contract with "+ORG.signed[faId]};
 const O=S.off,op=opts||{},yrs=cl((op.yrs|0)||2,1,3),clK=CONTRACT_CLAUSES[op.clause]?op.clause:"none",clO=CONTRACT_CLAUSES[clK];
 const baseAsk=fc(f),rec=O.neg[faId]||(O.neg[faId]={st:"open",baseAsk,ask:baseAsk,offer:0,deal:0,yrs:2,clause:"none",tries:0,pat:3,log:[],msg:""});
 if(typeof rec.pat!="number")rec.pat=3;if(!Array.isArray(rec.log))rec.log=[];
 if(rec.st=="accepted")return{ok:true,st:"accepted",deal:rec.deal,yrs:rec.yrs,clause:rec.clause,msg:"Already agreed at $"+rec.deal+"k ("+(rec.yrs||2)+"yr)"};
 if(rec.st=="walked")return{ok:false,st:"walked",msg:f.n+" signed elsewhere this off-season"};
 const off=Math.max(1,Math.round(offer));if(off>ORG.bank)return{ok:false,st:rec.st,msg:"Offer exceeds current bank ($"+ORG.bank+"k)"};
 const effAsk=Math.max(3,Math.round(rec.ask*termMult(yrs)*clO.askM));
 rec.tries++;rec.offer=off;rec.yrs=yrs;rec.clause=clK;
 const isSlotOpen=f=>f.role=="IGL"?!ORG.own.some(i=>{const x=findFA(i);return x&&x.role=="IGL"}):ORG.own.filter(i=>{const x=findFA(i);return x&&x.role!="IGL"}).length<2;
 const finishAccept=lbl=>{rec.st="accepted";rec.deal=off;rec.log.push("YOU: $"+off+"k ("+yrs+"yr, "+clO.n+") -> ACCEPTED!");
  if(isSlotOpen(f)){const sg=signAgreedFA(faId);if(sg.ok){rec.msg=f.n+" accepted $"+off+"k ("+yrs+"yr) and joined your roster!";return{ok:true,st:"accepted",deal:off,yrs,clause:clK,signed:true,msg:rec.msg}}}
  rec.msg=lbl;return{ok:true,st:"accepted",deal:off,yrs,clause:clK,msg:rec.msg}};
 if(rec.st=="counter"&&off>=effAsk)return finishAccept("Accepted counter at $"+off+"k ("+yrs+"yr, "+clO.n+")");
 const prest=(S.rank&&S.rank<=5?.15:S.rank&&S.rank<=20?.08:!S.qual?-.05:0)+(ORG.career.champs>0?.05:0)+recCfg().negB;
 const scb=(ORG.fac.scout-1)*.06+(O.lev||0)+coachRepInfo().lev+clO.oddB;
 const ratio=off/Math.max(1,effAsk);
 const prob=ratio>=1.1?.98:ratio>=1?cl(.82+prest+scb,.55,.98):cl(.38+(ratio-.85)*2.4+prest+scb,.08,.9);
 if(R()<prob)return finishAccept(f.n+" accepted $"+off+"k ("+yrs+"yr, "+clO.n+")!");
 const patDrop=off<effAsk*.65?2:1;rec.pat=Math.max(0,rec.pat-patDrop);
 if(rec.pat<=0){rec.st="walked";rec.msg=f.n+" walked away and signed with a rival org.";rec.log.push("YOU: $"+off+"k -> WALKED AWAY");return{ok:false,st:"walked",pat:0,msg:rec.msg}}
 const ctr=Math.max(off+1,Math.round((off+effAsk)/2));rec.st="counter";rec.ask=ctr;
 rec.msg=f.n+" countered at $"+ctr+"k ("+rec.pat+"/3 patience left).";rec.log.push("YOU: $"+off+"k ("+yrs+"yr) -> Counter $"+ctr+"k");
 return{ok:false,st:"counter",ask:ctr,pat:rec.pat,msg:rec.msg}}
function negotiateResign(faId,offer,opts){const S=SE.ss;if(!S||!S.off)return{ok:false,msg:"Re-signing opens in the Off-Season"};
 if(!ORG.own.includes(faId))return{ok:false,msg:"Player is not on your roster"};
 const f=findFA(faId);if(!f)return{ok:false,msg:"Unknown player"};
 const O=S.off;if(!O.rneg)O.rneg={};
 const disc=morOf(faId)>=75?.8:morOf(faId)<55?1.05:.92,baseAsk=Math.max(5,Math.round(starVal(f)*disc));
 const op=opts||{},yrs=cl((op.yrs|0)||2,1,3),clK=CONTRACT_CLAUSES[op.clause]?op.clause:"none",clO=CONTRACT_CLAUSES[clK];
 const rec=O.rneg[faId]||(O.rneg[faId]={st:"open",baseAsk,ask:baseAsk,pat:3,tries:0,yrs:2,clause:"none",log:[],msg:""});
 if(rec.st=="accepted")return{ok:true,st:"accepted",deal:rec.deal,msg:"Already extended for "+(rec.yrs||2)+"yr"};
 const off=Math.max(1,Math.round(offer!=null?offer:baseAsk));if(off>ORG.bank)return{ok:false,st:rec.st,msg:"Offer exceeds current bank ($"+ORG.bank+"k)"};
 const effAsk=Math.max(4,Math.round((rec.st=="walked"?starVal(f):rec.ask)*termMult(yrs)*clO.askM));
 rec.tries++;rec.yrs=yrs;rec.clause=clK;
 const acceptProb=off>=effAsk?.98:off>=effAsk*.9?cl(.7+clO.oddB,.35,.95):cl(.28+(off/effAsk-.75)*1.5+clO.oddB,.05,.7);
 if(off>=effAsk||R()<acceptProb){ORG.bank-=off;if(!ORG.ctr)ORG.ctr={};ORG.ctr[faId]=yrs;if(!ORG.clauses)ORG.clauses={};ORG.clauses[faId]=clK;
  addMor(faId,6+clO.morB);rec.st="accepted";rec.deal=off;rec.msg=f.n+" extended "+yrs+"yr for $"+off+"k ("+clO.n+")!";rec.log.push("YOU: $"+off+"k ("+yrs+"yr) -> SIGNED!");
  O.news.unshift(rec.msg);return{ok:true,st:"accepted",deal:off,yrs,clause:clK,msg:rec.msg}}
 rec.pat=Math.max(0,rec.pat-(off<effAsk*.65?2:1));
 if(rec.pat<=0){rec.st="walked";rec.ask=starVal(f);addMor(faId,-8);rec.msg=f.n+" rejected talks (-8 Morale). Full ask $"+starVal(f)+"k now.";rec.log.push("YOU: $"+off+"k -> STALLED");return{ok:false,st:"walked",pat:0,msg:rec.msg}}
 const ctr=Math.max(off+1,Math.round((off+effAsk)/2));rec.st="counter";rec.ask=ctr;rec.msg=f.n+" countered at $"+ctr+"k ("+rec.pat+"/3 patience).";rec.log.push("YOU: $"+off+"k -> Counter $"+ctr+"k");
 return{ok:false,st:"counter",ask:ctr,pat:rec.pat,msg:rec.msg}}
function lockPortalRoster(ids){const S=SE.ss;if(!S||!S.off||!S.off.portal)return"Advance to Transfer Portal (Month 5-6) to lock roster";
 if(ids.some(i=>!i))return"Need 1 IGL + 2 Core/Flex players";
 const fs=ids.map(i=>findFA(i));if(!validTrio(fs))return"Need exactly 1 IGL + 2 distinct Core/Flex players";
 const O=S.off;let cost=0;
 for(const f of fs){if(ORG.own.includes(f.id))continue;const n=O.neg[f.id];if(!n||n.st!="accepted")return"Negotiate & agree terms with "+f.n+" before locking roster";cost+=n.deal}
 if(cost>ORG.bank)return"Total negotiated contracts ($"+cost+"k) exceed bank ($"+ORG.bank+"k)";
 ORG.bank-=cost;ORG.own=rosterOf(ids).map(p=>p.id);if(!ORG.ctr)ORG.ctr={};ORG.own.forEach(i=>{const nr=O.neg&&O.neg[i];if(!ORG.ctr[i]||ORG.ctr[i]<=0)ORG.ctr[i]=(nr&&nr.yrs)||2;if(nr&&nr.clause&&nr.clause!="none"){if(!ORG.clauses)ORG.clauses={};ORG.clauses[i]=nr.clause;if(nr.clause=="role")addMor(i,5)}});if(ORG.signed)ORG.own.forEach(i=>delete ORG.signed[i]);ROSTER=rosterOf(ORG.own);O.locked=true;return null}
function signAgreedFA(faId){const S=SE.ss;if(!S||!S.off)return{ok:false,msg:"Signing only available in Off-Season"};
 const f=findFA(faId);if(!f)return{ok:false,msg:"Unknown player"};
 if(ORG.own.includes(faId))return{ok:true,deal:0,msg:f.n+" is already on your roster"};
 const O=S.off,rec=O.neg&&O.neg[faId];if(!rec||rec.st!="accepted")return{ok:false,msg:"Negotiate & agree terms with "+f.n+" first"};
 const deal=rec.deal||0;if(deal>ORG.bank)return{ok:false,msg:"Need $"+deal+"k to sign "+f.n+" (Bank $"+ORG.bank+"k)"};
 let prevId=null;
 if(f.role=="IGL"){prevId=ORG.own.find(i=>{const x=findFA(i);return x&&x.role=="IGL"})||null}
 else{const cores=ORG.own.filter(i=>{const x=findFA(i);return x&&x.role!="IGL"});if(cores.length>=2){prevId=cores.find(i=>{const x=findFA(i);return x&&x.role==f.role})||cores.sort((a,b)=>ovr(findFA(a))-ovr(findFA(b)))[0]}}
 ORG.bank-=deal;if(prevId)ORG.own=ORG.own.filter(i=>i!=prevId);ORG.own.push(faId);ORG.own=rosterOf(ORG.own).map(p=>p.id);
 if(!ORG.ctr)ORG.ctr={};ORG.ctr[faId]=rec.yrs||2;if(rec.clause&&rec.clause!="none"){if(!ORG.clauses)ORG.clauses={};ORG.clauses[faId]=rec.clause;if(rec.clause=="role")addMor(faId,5)}if(prevId){delete ORG.ctr[prevId];if(ORG.clauses)delete ORG.clauses[prevId]}
 if(ORG.signed)delete ORG.signed[faId];rec.deal=0;ROSTER=rosterOf(ORG.own);
 O.news.unshift("Signed "+f.n+" ("+f.role+")"+(deal?" for $"+deal+"k":"")+(prevId?" replacing "+(findFA(prevId)?.n||"previous starter"):"")+".");
 return{ok:true,deal,msg:"Signed "+f.n+" to your roster!"}}
function releasePlayer(faId){const S=SE.ss;if(!S||!S.off)return{ok:false,msg:"Players can only be released during the Off-Season"};
 if(!ORG.own.includes(faId))return{ok:false,msg:"Player is not on your roster"};
 const f=findFA(faId);if(!f)return{ok:false,msg:"Unknown player"};
 const reb=Math.max(2,Math.round(fc(f)*.3));ORG.own=ORG.own.filter(id=>id!=faId);if(ORG.ctr)delete ORG.ctr[faId];if(ORG.signed)delete ORG.signed[faId];
 ORG.bank+=reb;ROSTER=rosterOf(ORG.own);S.off.news.unshift("Released "+f.n+" ("+f.role+") to Free Agency (+$"+reb+"k cap rebate).");
 return{ok:true,reb,msg:"Released "+f.n+" (+$"+reb+"k rebate). Slot open for Transfer Portal."}}
function resignPlayer(faId,offer){const S=SE.ss;if(!S||!S.off)return{ok:false,msg:"Re-signing opens in the Off-Season"};
 if(!ORG.own.includes(faId))return{ok:false,msg:"Player is not on your roster"};
 const f=findFA(faId);if(!f)return{ok:false,msg:"Unknown player"};
 if(!ORG.ctr)ORG.ctr={};if(ctrOf(faId)>=2)return{ok:true,msg:f.n+" is already locked for "+ctrOf(faId)+" seasons"};
 const disc=morOf(faId)>=75?.8:morOf(faId)<55?1.05:.92,ask=Math.max(5,Math.round(starVal(f)*disc));
 const off=Math.max(1,Math.round(offer!=null?offer:ask));
 if(off>ORG.bank)return{ok:false,msg:"Need $"+off+"k to re-sign "+f.n+" (Bank $"+ORG.bank+"k)"};
 if(off<Math.round(ask*.85)&&R()<.65){addMor(faId,-6);return{ok:false,msg:f.n+" rejected $"+off+"k (asking $"+ask+"k)."}}
 ORG.bank-=off;ORG.ctr[faId]=2;addMor(faId,8);S.off.news.unshift("Re-signed "+f.n+" on a 2-season extension ($"+off+"k, +8 Morale).");
 return{ok:true,deal:off,msg:"Re-signed "+f.n+" for 2 seasons ($"+off+"k)!"}}
const AWARD_META={mvp:{t:"Season MVP",b:10},gcMvp:{t:"Grand Finals MVP",b:10},roty:{t:"Rookie of the Year",b:6},igl:{t:"Best IGL",b:5},frg:{t:"Best Fragger",b:5},sup:{t:"Best Support",b:5},flx:{t:"Best Flex",b:5}};
function computeAwards(){const S=SE.ss;if(!S)return null;const szn=ORG.season||1,topAi=Object.entries(ORG.world||{}).filter(([n])=>n!=ORG.name).sort((a,b)=>(b[1].r||0)-(a[1].r||0)).map(([n])=>n);
 const ourSc=ROSTER.map((p,i)=>{const o=SE.pp[i]||{k:0,d:0,g:0},g=Math.max(1,o.g);return{p,sc:(o.k/g)*22+(o.d/g)/18+(S.rank&&S.rank<=5?22:S.rank&&S.rank<=15?10:0)+(S.champ==ORG.name?25:0)}}).sort((a,b)=>b.sc-a.sc);
 const bestOur=ourSc[0],ourWinMvp=bestOur&&((S.rank&&S.rank<=6)||bestOur.sc>=72);
 const pickAi=(role,team)=>{const pool=allFA().filter(f=>!ORG.own.includes(f.id)&&(!role||f.role==role));const f=pool.sort((a,b)=>ovr(b)-ovr(a))[0]||FA[0];return{id:f.id,n:f.n,team:team||(ORG.signed&&ORG.signed[f.id])||topAi[0]||"Nova",role:f.role,ours:false}};
 const mvp=ourWinMvp?{id:bestOur.p.id,n:bestOur.p.n,team:ORG.name,role:bestOur.p.role,ours:true}:pickAi(null,topAi[0]);
 const gcMvp=S.champ==ORG.name&&bestOur?{id:bestOur.p.id,n:bestOur.p.n,team:ORG.name,role:bestOur.p.role,ours:true}:pickAi("Fragger",S.champ||topAi[0]);
 const ourRook=ourSc.find(x=>x.p&&x.p.rookSzn);
 const roty=ourRook&&ourRook.sc>=42?{id:ourRook.p.id,n:ourRook.p.n,team:ORG.name,role:ourRook.p.role,ours:true}:(()=>{const rks=allFA().filter(f=>f.rookSzn||/Rookie/.test(f.sub));const f=rks.sort((a,b)=>ovr(b)-ovr(a))[0]||FA[1];return{id:f.id,n:f.n,team:(ORG.signed&&ORG.signed[f.id])||topAi[1]||"Hydra",role:f.role,ours:false}})();
 const roleWin=r=>{const x=ourSc.find(z=>z.p&&z.p.role==r);return x&&(S.rank&&S.rank<=8||x.sc>=64)?{id:x.p.id,n:x.p.n,team:ORG.name,role:r,ours:true}:pickAi(r,topAi[ROLES.indexOf(r)+1])};
 const aw={szn,mvp,gcMvp,roty,igl:roleWin("IGL"),frg:roleWin("Fragger"),sup:roleWin("Support"),flx:roleWin("Flex")};
 let bonus=0;const PRI={IGL:"iq",Fragger:"aim",Support:"clu",Flex:"aim"};
 Object.entries(aw).forEach(([k,v])=>{if(k=="szn"||!v||!v.ours)return;const bm=AWARD_META[k]?AWARD_META[k].b:5;bonus+=bm;addMor(v.id,10);growOne(v.id,PRI[v.role]||"com",1)});
 if(bonus>0){ORG.bank+=bonus;ROSTER=rosterOf(ORG.own)}
 if(!Array.isArray(ORG.awards))ORG.awards=[];ORG.awards.unshift(aw);aw.bonus=bonus;return aw}
function lobbyThreat(field){const names=(Array.isArray(field)&&field.length?field:(SE.br&&ourLb()?ourLb().names:[])).filter(n=>n&&n!=ORG.name);
 if(!names.length)return null;let best=null;
 names.forEach(n=>{const w=ORG.world&&ORG.world[n],r=w?w.r:70;if(!best||r>best.r)best={team:n,r,tier:orgTier(r)}});
 if(!best)return null;
 const star=allFA().filter(f=>ORG.signed&&ORG.signed[f.id]==best.team).sort((a,b)=>ovr(b)-ovr(a))[0]||null;
 best.star=star?{id:star.id,n:star.n,role:star.role,ovr:ovr(star)}:null;return best}
function preGameCast(g){const me=g.sq[0],mp=mapOf(g),poi=me?me.poi:mp.pois[0],tm=teamMor(),mpAlert=SE.mp&&SE.mp.length>0,thr=lobbyThreat(g.sq.map(q=>q.name)),rv=topRival(),rvIn=rv&&g.sq.some(q=>q.name==rv.name);
 const thrTxt=rvIn?" Bad blood in this lobby — rival "+rv.name+" ("+rv.reason+") is dropping in too!":thr?" Watch out for "+thr.tier+"-tier "+thr.team+(thr.star?" led by "+thr.star.n+" ("+thr.star.ovr+" OVR)":"")+".":"";
 const l1=mpAlert?"Welcome back to "+mp.n+" for "+g.mLbl+"! Match Point is LIVE ("+SE.mp.join(", ")+") — one win crowns the champion!"
  :"Live from "+mp.n+" for "+g.mLbl+"! "+ORG.name+" locks in "+poi.n+" ("+(me&&me.cont?me.cont+" squad contesting their building":"clean drop lane")+").";
 const l2=(tm>=80?"Morale is sky-high ("+tm+") and "+COMPS[g.cfg.comp].n+" looks razor sharp. Watch their Ring 2 rotate."
  :tm<55?"Locker-room tension ("+tm+" morale) is the storyline today — "+ORG.name+" needs clean early comms to settle in."
  :"With "+MACROS[g.cfg.macro].n+" and "+RULES.find(r=>r.k==g.cfg.rule).n+" rules, "+ORG.name+" is looking to stack placement and KP on "+mp.n+".")+thrTxt;
 return[{c:"Cole",r:"Play-by-Play",txt:l1},{c:"Mina",r:"Desk Analyst",txt:l2}]}
function postGameCast(g){const me=g.sq[0],mvp=mvpOf(me.pl),mp=mapOf(g);
 const l1=me.place==1?"WHAT A FINISH on "+mp.n+"! "+ORG.name+" closes out "+g.mLbl+" with "+me.kills+" kills and "+pts(me)+" points!"
  :me.place<=5?"Strong Top-5 (#"+me.place+") for "+ORG.name+" on "+mp.n+" — "+me.kills+" kills keep them right in the hunt."
  :me.place>=14?"Brutal early exit (#"+me.place+") for "+ORG.name+" near "+(g.st.deathAt||me.poi.n)+" — back to the drawing board."
  :ORG.name+" settles for #"+me.place+" ("+pts(me)+" pts) on "+mp.n+" after a gritty mid-game scrap.";
 const l2=mvp.kills>=3?mvp.n+" was the difference-maker ("+mvp.kills+" kills, "+Math.round(mvp.dmg)+" dmg) — absolute clinic."
  :g.st.storm>=60?"Storm damage ("+Math.round(g.st.storm)+") bled their heals dry. Earlier macro calls will flip their next lobby."
  :g.st.earlyF>=1&&me.place>=10?"That off-drop fight burned their shields before Ring 1 even closed. Clean spacing is key next game."
  :"Solid reps for "+mvp.n+" ("+Math.round(mvp.dmg)+" dmg) — let's see how "+ORG.name+" adjusts for the next ring pull.";
 return[{c:"Cole",r:"Play-by-Play",txt:l1},{c:"Mina",r:"Desk Analyst",txt:l2}]}
const phaseBcKind=ph=>ph=="gc"?"pregc":ph=="lcq"?"prelcq":ph=="s2"?"pres2":"preseason";
function buildBroadcast(kind){const S=SE.ss;if(!S)return null;const szn=ORG.season||1,reg=S.region||ORG.region||"NA",rv=topRival();
 const regTeams=(S.teams&&S.teams[reg]?S.teams[reg]:[]).filter(n=>n!=ORG.name).map(n=>({n,r:orgRat(n),tier:orgTier(orgRat(n))})).sort((a,b)=>b.r-a.r);
 const ourOvr=ROSTER.length?Math.round(ROSTER.reduce((a,p)=>a+ovr(p),0)/ROSTER.length*10)/10:75;
 const ourRank=regTeams.filter(t=>t.r>ourOvr).length+1;
 const pt=S.patch;
 const starOfOrg=nm=>{if(nm==ORG.name&&ROSTER[0])return{id:ROSTER[0].id,n:ROSTER[0].n,role:ROSTER[0].role,ovr:Math.round(ovr(ROSTER[0])),team:ORG.name,raw:null};
  const sg=allFA().filter(f=>ORG.signed&&ORG.signed[f.id]==nm).sort((a,b)=>ovr(b)-ovr(a))[0];
  if(sg)return{id:sg.id,n:sg.n,role:sg.role,ovr:Math.round(ovr(sg)),team:nm,raw:null};
  const wp=worldRosterOf(nm,orgRat(nm),ORG.wSeed).slice().sort((a,b)=>b.ovr-a.ovr)[0];
  return wp?{id:wp.id||0,n:wp.n,role:wp.role,ovr:wp.ovr,team:nm,raw:{...wp,_worldOrg:nm}}:null};
 const allStars=()=>allFA().map(f=>({f,ep:effPlayer(f)})).filter(x=>x.ep).sort((a,b)=>b.ep.ovr-a.ep.ovr);
 if(kind=="pregc"){
  const regions=REGS.map(r=>{const au=S.auto[r]||[],pb=S.pbid[r]||[],all=[...au,...pb].slice(0,10);
   return{r,teams:all.map((n,i)=>({n,auto:i<au.length?i+1:0,tier:n==ORG.name?"YOU":orgTier(orgRat(n)),r:n==ORG.name?ourOvr:orgRat(n),ours:n==ORG.name}))}});
  const allQ=regions.flatMap(x=>x.teams.map(t=>({...t,reg:x.r}))).sort((a,b)=>b.r-a.r);
  const fav=allQ[0]||{n:"Titan Tigers",reg:"NA",r:88,tier:"S"};
  const favPct=cl(Math.round(14+(fav.r-80)*1.3),14,32);
  const darkHorse=allQ.find((t,i)=>i>=5&&i<=14&&(t.ours||t.tier=="A"||t.tier=="B"))||allQ[Math.min(7,allQ.length-1)]||fav;
  const ourIdx=allQ.findIndex(t=>t.ours),ourGcRk=ourIdx>=0?ourIdx+1:0;
  const ourProj=!S.qual?"Missed Cut (DNQ)":ourGcRk<=5?"Title Contender (Top 3)":ourGcRk<=14?"Grand Finals Threat (Top 10)":"Playoff Underdog (Dark Horse)";
  const stars=allStars().map(x=>({...x,team:ORG.own.includes(x.f.id)?ORG.name:(ORG.signed&&ORG.signed[x.f.id])||"Free Agent"}));
  const mkAw=(k,title,x)=>x?{k,title,id:x.f.id,n:x.f.n,role:x.f.role,ovr:x.ep.ovr,team:x.team,ours:ORG.own.includes(x.f.id)}:null;
  const mvpPick=stars[0],gcMvpPick=stars.find(x=>(x.f.role=="Fragger"||x.f.role=="Flex")&&(S.qual?x.ours||x.team==fav.n:x.team==fav.n))||stars.find(x=>x.f.role=="Fragger")||stars[1]||stars[0];
  const rotyPick=stars.find(x=>x.f.rookSzn==szn)||stars.find(x=>x.f.rookSzn)||stars.slice().sort((a,b)=>ageOf(a.f)-ageOf(b.f)||b.ep.ovr-a.ep.ovr)[0];
  const iglPick=stars.find(x=>x.f.role=="IGL")||stars[0];
  const awards=[mkAw("mvp","Season MVP Favorite",mvpPick),mkAw("gcMvp","GC Finals MVP Pick",gcMvpPick),mkAw("roty","Rookie of the Year",rotyPick),mkAw("igl","Best IGL Spotlight",iglPick)].filter(Boolean);
  const hosts=[
   {c:"Cole",r:"Desk Host",txt:"Welcome to the Season "+szn+" World Grand Championship Analyst Desk! 40 squads from NA, EU, KR & CN are locked in for Match Point at "+MPT+" points. "+(S.qual?ORG.name+" enters seeded #"+ourGcRk+"/40 ("+ourOvr+" OVR) — "+ourProj+"!":ORG.name+" missed the cut this year as the 40-team field prepares for LAN.")},
   {c:"Mina",r:"Lead Analyst",txt:"Our #1 Title Favorite is "+fav.n+" ("+fav.reg+", "+fav.r+" rating, "+favPct+"% win odds). Watch "+darkHorse.n+" ("+darkHorse.reg+") as the Dark Horse — "+(rv?"and "+ORG.name+" vs "+rv.name+" ("+rv.reason+") is our rivalry to circle.":"Winners Bracket advance points into Grand Finals will decide this tournament.")},
   {c:"KodaLive",r:"Guest Analyst",txt:"My GC Finals MVP pick is "+(gcMvpPick?gcMvpPick.f.n+" ("+gcMvpPick.team+")":"a hot Fragger")+", and keep an eye on "+(rotyPick?rotyPick.f.n:"the rookies")+" for Rookie of the Year. Chat, drop your bracket predictions right now!"}];
  const beats=[
   {tag:"LAN OPENING",host:"Cole",role:"Desk Host",txt:hosts[0].txt,card:"gc_preds",ms:4000},
   {tag:"FAVORITES & ODDS",host:"Mina",role:"Lead Analyst",txt:hosts[1].txt,card:"gc_preds",ms:4000},
   {tag:"AWARD PICKS",host:"KodaLive",role:"Guest Analyst",txt:hosts[2].txt,card:"gc_awards",ms:4000},
   {tag:"40-TEAM FIELD",host:"Cole",role:"Desk Host",txt:"Four regions, 10 bids each, one World Trophy. Lock your opening legend ban vote — the Grand Championship starts now!",card:"gc_field",ms:4000}];
  const chat=[
   {u:"DropZone99",t:S.qual?ORG.name+" winning Finals in Game 6, bookmark it!!":fav.n+" is sweeping this LAN."},
   {u:"Ring5IGL",t:"Mina calling "+darkHorse.n+" as Dark Horse is actually cooking."},
   {u:"KodaMod",t:"!awards — MVP: "+(mvpPick?mvpPick.f.n:"TBD")+" | ROTY: "+(rotyPick?rotyPick.f.n:"TBD")+" | Match Point @ "+MPT+" pts!"},
   {u:"ApexAndy",t:fav.n+" vs "+(S.qual?ORG.name:darkHorse.n)+" in Ring 5 is gonna break viewership."}];
  return{kind:"pregc",title:"S"+szn+" Grand Championship Analyst Desk",sub:"Cole, Mina & KodaLive \u2022 40 Qualified Squads \u2022 Predictions & Awards",hosts,regions,fav,preds:{fav,favPct,darkHorse,ourProj,ourGcRk},awards,beats,chat}}
 if(kind=="pres2"){
  const s1Champ=(S.auto&&S.auto[reg]&&S.auto[reg][0])||(regTeams[0]&&regTeams[0].n)||"Titan Tigers";
  const s1Fin=S.sp&&S.sp.s1?S.sp.s1:0;
  const rspMap=(S.rsp&&S.rsp[reg])||{};
  const ptsAll=(S.teams&&S.teams[reg]?S.teams[reg]:[]).map(n=>({n,pts:rspMap[n]||0,tier:n==ORG.name?"YOU":orgTier(orgRat(n)),r:n==ORG.name?ourOvr:orgRat(n),ours:n==ORG.name})).sort((a,b)=>b.pts-a.pts||b.r-a.r);
  const ptsTop=ptsAll.slice(0,4),ourIdx=ptsAll.findIndex(x=>x.ours),ourPtsRk=ourIdx>=0?ourIdx+1:0;
  const cutPts=ptsAll[6]?ptsAll[6].pts:0,ourPts=rspMap[ORG.name]||0,gap=Math.max(0,cutPts-ourPts);
  const top3=regTeams.filter(t=>t.n!=s1Champ).slice(0,3);if(!top3.length)top3.push(...regTeams.slice(0,3));
  const watchPl=[s1Champ,...top3.map(t=>t.n)].slice(0,3).map(starOfOrg).filter(Boolean);
  const hosts=[
   {c:"KodaLive",r:"Watch-Party Streamer",txt:"SPLIT 2 IS HERE, CHAT! "+s1Champ+" took the Split 1 Crown in "+reg+" and locked Auto-Bid #1."+(s1Fin?" "+ORG.name+" finished #"+s1Fin+" and is "+(s1Fin<=5?"right in the mix!":"hungry to bounce back!"):"")},
   {c:"Mina",r:"Desk Analyst",txt:"Points Race is heating up: "+ptsTop.slice(0,3).map((t,i)=>"#"+(i+1)+" "+t.n+" ("+t.pts+"p)").join(", ")+". "+(ourPtsRk<=7?ORG.name+" sits safely inside Top-7 (#"+ourPtsRk+").":ORG.name+" is #"+ourPtsRk+", trailing the Top-7 cut by "+gap+" pts.")}];
  const beats=[
   {tag:"SPLIT 1 RECAP",host:"KodaLive",role:"Watch-Party Streamer",txt:hosts[0].txt,card:"s2_recap",ms:4000},
   {tag:"POINTS RACE",host:"Mina",role:"Desk Analyst",txt:hosts[1].txt,card:"s2_pts",ms:4000},
   {tag:"PATCH & META",host:"KodaLive",role:"Watch-Party Streamer",txt:pt?"Mid-Season Patch "+pt.ver+" just hit! Meta swings toward "+COMPS[pt.meta].n+" comps — expect wild legend bans in Split 2.":"No major hotfix this split — consistency and map mastery will separate the Top 7.",card:"s2_patch",ms:4000},
   {tag:"SPLIT 2 WATCH",host:"KodaLive",role:"Watch-Party Streamer",txt:"Watch "+watchPl.map(w=>w.n+" ("+w.team+")").join(", ")+" to pop off. Split 2 Auto-Bid #2 is on the line — let's vote bans and drop in!",card:"watch",ms:4000}];
  const chat=[
   {u:"Split2Andy",t:s1Champ+" going back-to-back? Nah, "+ORG.name+" taking Split 2."},
   {u:"PatchWatcher",t:pt?"Patch "+pt.ver+" just flipped the whole lobby!!":"Same meta means pure gunskill diff."},
   {u:"KodaMod",t:"!bids — Top 7 in "+reg+" Regional Points lock Grand Championship seats!"},
   {u:"HotdropMia",t:(watchPl[0]?watchPl[0].n:"The defending champ")+" is farming clips all split long."}];
  return{kind:"pres2",title:"S"+szn+" "+reg+" Split 2 Watch-Party",sub:"KodaLive \u2022 Split 1 Recap, Points Race & Mid-Season Patch",hosts,top3,ourRank,ourOvr,s1Champ,s1Fin,ptsTop,ourPtsRk,gap,patch:pt,watchPl,beats,chat}}
 if(kind=="prelcq"){
  const lockedAuto=[...((S.auto&&S.auto[reg])||[]),...((S.pbid&&S.pbid[reg])||[])].slice(0,9);
  const pool=(S.lcqPool&&S.lcqPool[reg]&&S.lcqPool[reg].length)?S.lcqPool[reg]:(S.teams&&S.teams[reg]||[]).filter(n=>!lockedAuto.includes(n));
  const lcqTop=pool.filter(n=>n!=ORG.name).map(n=>({n,r:orgRat(n),tier:orgTier(orgRat(n))})).sort((a,b)=>b.r-a.r).slice(0,4);
  const watchPl=lcqTop.slice(0,3).map(t=>starOfOrg(t.n)).filter(Boolean);
  const hosts=[
   {c:"KodaLive",r:"Watch-Party Streamer",txt:"LAST CHANCE QUALIFIER, CHAT! "+lockedAuto.length+" tickets from "+reg+" are already gone — 20 desperate squads fighting for ONE Golden Ticket to the Grand Championship!"},
   {c:"Mina",r:"Desk Analyst",txt:"Biggest threats in the bracket: "+lcqTop.slice(0,3).map(t=>t.n+" ("+t.tier+")").join(", ")+". "+(S.qual?ORG.name+" is already locked in — scouting who steals the final ticket.":"Win or go home for "+ORG.name+"!")}];
  const beats=[
   {tag:"1 TICKET LEFT",host:"KodaLive",role:"Watch-Party Streamer",txt:hosts[0].txt,card:"lcq_top",ms:4000},
   {tag:"LCQ THREATS",host:"KodaLive",role:"Watch-Party Streamer",txt:hosts[1].txt,card:"lcq_top",ms:4000},
   {tag:"BUBBLE STARS",host:"KodaLive",role:"Watch-Party Streamer",txt:"Watch "+watchPl.map(w=>w.n+" ("+w.team+")").join(", ")+". One clutch Ring 5 sends a roster to Worlds — everyone else starts the 8-week break tonight!",card:"watch",ms:4000}];
  const chat=[
   {u:"BubbleSzn",t:"LCQ is ALWAYS absolute chaos, someone drops a 20-pt game outta nowhere."},
   {u:"TicketWatch",t:(lcqTop[0]?lcqTop[0].n:"Top seed")+" is favored but pressure hits different in LCQ."},
   {u:"KodaMod",t:"!lcq — Winner takes Auto-Bid #3 to the 40-team Grand Championship!"}];
  return{kind:"prelcq",title:"S"+szn+" "+reg+" LCQ Bubble Watch",sub:"KodaLive \u2022 1 Golden Ticket Left \u2022 Dangerous Contenders",hosts,lcqTop,lockedAuto,ourInLcq:!S.qual,watchPl,beats,chat}}
 const top3=regTeams.slice(0,3);
 const stars=allStars();
 const watchPl=[...stars.filter(x=>ORG.own.includes(x.f.id)).slice(0,1),...stars.filter(x=>x.f.rookSzn).slice(0,1),...stars.filter(x=>!ORG.own.includes(x.f.id)).slice(0,2)].slice(0,3)
  .map(x=>({id:x.f.id,n:x.f.n,role:x.f.role,ovr:x.ep.ovr,team:ORG.own.includes(x.f.id)?ORG.name:(ORG.signed&&ORG.signed[x.f.id])||"Free Agent",rk:!!x.f.rookSzn}));
 const hosts=[
  {c:"KodaLive",r:"Watch-Party Streamer",txt:"YO CHAT! Welcome to the Season "+szn+" "+reg+" Split 1 Kickoff Watch-Party! "+ORG.name+" is projected #"+ourRank+" in "+reg+" ("+ourOvr+" OVR, "+lineupTag(ROSTER)+"). "+(top3[0]?top3[0].n+" ("+top3[0].tier+"-tier) is the team to beat!":"")},
  {c:"Mina",r:"Desk Analyst",txt:"Top contenders in "+reg+" are "+top3.map(t=>t.n+" ("+t.tier+")").join(", ")+". "+(pt?"Opening meta favors "+COMPS[pt.meta].n+" comps. ":"")+(rv?"Headline rivalry to circle: "+ORG.name+" vs "+rv.name+" ("+rv.reason+").":"Keep an eye on who locks Auto-Bid #1 in Split 1 Finals.")}];
 const beats=[
  {tag:"SEASON KICKOFF",host:"KodaLive",role:"Watch-Party Streamer",txt:hosts[0].txt,card:"ranks",ms:4000},
  {tag:"POWER RANKINGS",host:"KodaLive",role:"Watch-Party Streamer",txt:hosts[1].txt,card:"ranks",ms:4000},
  {tag:"PLAYERS TO WATCH",host:"KodaLive",role:"Watch-Party Streamer",txt:"Stars to circle on Day 1: "+watchPl.map(w=>w.n+" ("+w.team+")").join(", ")+". Tap any player card below to scout their stats!",card:"watch",ms:4000},
  {tag:"OPENING LOBBY",host:"KodaLive",role:"Watch-Party Streamer",txt:"30 orgs in "+reg+", 120 worldwide chasing 40 Grand Championship seats. Cast your ban vote and lock in for Split 1!",card:"ranks",ms:4000}];
 const chat=[
  {u:"FragOutGG",t:ORG.name+" projected #"+ourRank+"?! They're easily Top 5 this split!"},
  {u:"ZoneWatcher",t:(watchPl[0]?watchPl[0].n+" ("+watchPl[0].ovr+" OVR)":"That Fragger")+" is dropping 4+ kills a game, mark my words."},
  {u:"KodaMod",t:"!season — Split 1 -> Split 2 -> LCQ -> 40-Team Grand Championship!"},
  {u:"MetaNerd",t:(top3[0]?top3[0].n:"Top seed")+" looks scary on paper, let's see if they survive hotdrops."}];
 return{kind:"preseason",title:"S"+szn+" "+reg+" Pre-Season Watch-Party",sub:"KodaLive \u2022 Regional Power Rankings & Players to Watch",hosts,top3,ourRank,ourOvr,watchPl,beats,chat}}

// Chunk A: Smart Post-Match Morale Checks (Bad Games Only)
function mkMoraleCheck(g){if(!g||g.scrim||!g.sq||!g.sq[0])return null;
 const me=g.sq[0],cands=[];
 me.pl.forEach((p,i)=>{const rf=ROSTER[i];if(!rf||!rf.id)return;const mor=morOf(rf.id);
  const lowPerf=p.kills==0&&p.dmg<220,badTeam=me.place>=15,lowMor=mor<55;
  if(lowPerf||badTeam||lowMor){const sc=p.kills*120+p.dmg-(lowMor?150:0),f=findFA(rf.id)||rf,pers=personaOf(f);
   const reason=lowPerf?"Silent match (0 K / "+Math.round(p.dmg)+" dmg)":badTeam?"Early wipe (#"+me.place+")":"Carrying low morale ("+mor+")";
   cands.push({pid:rf.id,name:rf.n,role:rf.role,persona:pers.k,pName:pers.n,pCol:pers.c,mor,reason,sc})}});
 if(!cands.length)return null;cands.sort((a,b)=>a.sc-b.sc);
 const t=cands[0];return{pid:t.pid,name:t.name,role:t.role,persona:t.persona,pName:t.pName,pCol:t.pCol,reason:t.reason,done:false,res:""}}
function resolveMoraleCheck(g,choice){if(!g||!g.morCheck||g.morCheck.done)return null;
 const m=g.morCheck,pk=m.persona,igl=ROSTER[0];let dm=0,msg="";
 if(choice=="back"){dm=pk=="showman"||pk=="vocal"?9:pk=="grinder"?5:7;addMor(m.pid,dm);msg="Backed "+m.name+" ("+m.pName+"): +"+dm+" Morale — locker room stays loose."}
 else if(choice=="film"){if(pk=="grinder"||pk=="clutch"){dm=6;addMor(m.pid,dm);msg="Film check fired "+m.name+" up ("+m.pName+"): +"+dm+" Morale & locked-in prep!"}
  else{dm=-3;addMor(m.pid,dm);msg=m.name+" bristled at the blunt tape ("+dm+" Morale), but got the message."}
  if(SE.ss){if(!SE.ss.buff)SE.ss.buff={};SE.ss.buff.iq=Math.min(12,(SE.ss.buff.iq||0)+1)}}
 else{const iglCom=igl?igl.com:70,boost=iglCom>=82?6:4;addMor(m.pid,boost);if(igl&&igl.id&&igl.id!=m.pid)addMor(igl.id,3);
  msg="Let IGL handle it: "+m.name+" +"+boost+" Morale"+(igl&&igl.id!=m.pid?", "+igl.n+" +3 leadership!":".")}
 m.done=true;m.pick=choice;m.res=msg;return msg}

// Chunk A: Esports Journalists (Press Scrums) & External Player Drama
const PRESS_POOL={
 s1:[
  {r:"Marcus Hale",org:"HOTDROP Insider",q:rk=>rk<=3?"Top-3 finish in Split 1 — are you already eyeing the World Trophy, or staying humble?":"Split 1 ended #"+rk+". Critics say the roster lacks firepower — your response?"},
  {r:"Sora Kim",org:"Esports Desk",q:rk=>rk<=8?"Your rotates looked sharp in Split 1 (#"+rk+"). What's your message to regional rivals ahead of Split 2?":"Tough Split 1 (#"+rk+"). Is your coaching staff making changes in camp?"}],
 s2:[
  {r:"Marcus Hale",org:"HOTDROP Insider",q:rk=>rk<=5?"Heading into postseason red-hot (#"+rk+" in Split 2). Who scares you most at Worlds?":"Split 2 finish (#"+rk+") raised eyebrows. Do you still believe this trio can peak on LAN?"},
  {r:"Sora Kim",org:"Esports Desk",q:rk=>"Split 2 is in the books (#"+rk+"). How is locker room confidence heading into the break?"}],
 gc:[
  {r:"Marcus Hale",org:"HOTDROP Insider",q:rk=>rk==1?"WORLD CHAMPIONS! Take us inside that winning Match Point lobby — how do you run it back?":"Season wrapped (#"+rk+"). Will this roster stay together through the 8-week Transfer Portal?"},
  {r:"Sora Kim",org:"Esports Desk",q:rk=>rk&&rk<=10?"Top-10 finish at Worlds (#"+rk+"). What defined your season identity?":"Season complete — what's your pitch to fans and sponsors heading into next year?"}]
};
function mkPressScrum(ph,rank){const pool=PRESS_POOL[ph]||PRESS_POOL.s1,rk=rank||10,p=pool[((ORG.season||1)+rk+ph.length)%pool.length];
 return{ph,rank:rk,rep:p.r,outlet:p.org,q:p.q(rk),done:false,res:""}}
function resolvePress(choice){const S=SE.ss;if(!S||!S.press||S.press.done)return null;const P=S.press,rv=topRival();let msg="";
 if(choice=="trash"){addFans(1800);const rvName=rv?rv.name:(S.teams&&S.teams[S.region]?S.teams[S.region].find(n=>n!=ORG.name):null);if(rvName)addRivalry(rvName,"Spicy post-finals presser quote",2);
  const md=P.rank<=8?3:-2;ORG.own.forEach(id=>addMor(id,md));msg="Viral quote! +1.8K Fans, +2 Rivalry Heat"+(rvName?" vs "+rvName:"")+", "+(md>0?"+":"")+md+" Morale."}
 else if(choice=="protect"){ORG.own.forEach(id=>addMor(id,6));addFans(400);msg="Coached like a shield: +6 squad Morale & +400 Fans."}
 else{ORG.bank+=3;ORG.own.forEach(id=>addMor(id,1));addFans(300);msg="Clean PR spin: +$3k Sponsor Goodwill, +1 Morale."}
 P.done=true;P.pick=choice;P.res=msg;return msg}
const DRAMA_POOL=[
 {k:"clip_beef",t:"Viral Stream Clip Beef",b:(pl,rv)=>"A clip of "+pl+" joking about "+rv+"'s Ring 5 throw hit 400K views overnight.",a:"Lean into the beef (+Fans, +Heat)",bL:"Post apology (+Morale)",cL:"Ignore & mute (+Comms)"},
 {k:"scrim_leak",t:"Leaked Scrim VOD",b:(pl,rv)=>rv+"'s analyst posted a 40-second clip of "+pl+"'s secret drop rotate.",a:"Threaten league report (+$3k, -Mor)",bL:"Swap rotates in secret (+2 IQ)",cL:"Laugh it off on stream (+Fans, +Mor)"},
 {k:"pod_rumor",t:"Podcast Burnout Rumor",b:(pl)=>"A pro podcast claims "+pl+" is 'checked out' heading into the next stage.",a:"Send player on podcast (+Fans, +Mor)",bL:"Extra closed-door scrims (+2 Aim, -3 Mor)",cL:"Brief sponsor quietly (+$2k, +2 Mor)"},
 {k:"buyout_leak",t:"Insider Buyout Leak",b:(pl,rv)=>"Marcus Hale reports "+rv+" quietly inquired about "+pl+"'s buyout clause.",a:"Publicly lock him in (+6 Mor, +Heat)",bL:"Stay silent (+1 IQ)",cL:"Spin it for hype (+1.5K Fans, -2 Mor)"},
 {k:"ranked_drama",t:"Ranked Queue Meltdown",b:(pl)=>"A ranked teammate clipped "+pl+" raging at 2 AM during an off-night.",a:"Set stream curfew (+2 Com, -3 Mor)",bL:"Turn it into merch meme (+$4k, +1K Fans)",cL:"Private 1-on-1 (+5 Mor)"},
 {k:"tunnel_tension",t:"Backstage Tunnel Shade",b:(pl,rv)=>pl+" and "+rv+"'s Fragger bumped shoulders after stage checks — clip is trending.",a:"Hype the rivalry (+2K Fans, +2 Heat)",bL:"Cool the room (+5 Mor)",cL:"Focus on Game 1 (+2 Clu)"},
 {k:"sponsor_clip",t:"Sponsor Eyebrow Raise",b:(pl)=>"A hot-mic moment from "+pl+" caught the sponsor rep's attention.",a:"Film clean shoutout (+$3k, -2 Mor)",bL:"Back your player (+5 Mor, +500 Fans)",cL:"Media training (+2 Com, +2 Mor)"},
 {k:"tier_list",t:"Controversial Tier List",b:(pl,rv)=>rv+"'s IGL dropped "+ORG.name+" in D-Tier on a live watch-party.",a:"Pin it in scrim room (+2 Aim, +2 Heat)",bL:"Reply with trophy emoji (+1.5K Fans)",cL:"No comment (+4 Mor)"}
];
function mkDramaEvent(ph){const S=SE.ss,h=((ORG.season||1)*13+(ph||"").split("").reduce((a,c)=>a+c.charCodeAt(0),0)+(S&&S.drama?S.drama.length*3:0))>>>0,p=DRAMA_POOL[h%DRAMA_POOL.length];
 const pl=ROSTER.length?ROSTER[h%ROSTER.length].n:"Your star";
 const rv=topRival()?topRival().name:((S&&S.teams&&S.teams[S.region]?S.teams[S.region].filter(n=>n!=ORG.name):NAMES)[0]||"Titan Tigers");
 return{id:p.k+"_"+ph+"_"+(ORG.season||1),k:p.k,t:p.t,rv,b:p.b(pl,rv),a:p.a,bL:p.bL,cL:p.cL,done:false,res:""}}
function resolveDrama(idx,choice){const S=SE.ss;if(!S||!Array.isArray(S.drama)||!S.drama[idx]||S.drama[idx].done)return null;
 const D=S.drama[idx],addB=(st,v)=>{S.buff=S.buff||{};S.buff[st]=Math.min(12,(S.buff[st]||0)+v)};let msg="";
 if(D.k=="clip_beef"||D.k=="tunnel_tension"){if(choice=="a"){addFans(2000);addRivalry(D.rv,D.t,2);msg="+2K Fans & +2 Rivalry Heat vs "+D.rv+"!"}else if(choice=="b"){ORG.own.forEach(i=>addMor(i,5));msg="Calmed the waters (+5 Morale)."}else{addB("com",2);addB("clu",2);msg="Locked in on the game (+2 Comms/Clutch)."}}
 else if(D.k=="scrim_leak"){if(choice=="a"){ORG.bank+=3;ORG.own.forEach(i=>addMor(i,-2));msg="League fined rival (+$3k, -2 Morale)."}else if(choice=="b"){addB("iq",2);msg="Installed surprise rotates (+2 Ring IQ)."}else{addFans(1200);ORG.own.forEach(i=>addMor(i,3));msg="Owned the meme (+1.2K Fans, +3 Morale)."}}
 else if(D.k=="pod_rumor"){if(choice=="a"){addFans(1400);ORG.own.forEach(i=>addMor(i,4));msg="Cleared the air live (+1.4K Fans, +4 Morale)."}else if(choice=="b"){addB("aim",2);ORG.own.forEach(i=>addMor(i,-3));msg="Proved it on aim-labs (+2 Aim, -3 Morale)."}else{ORG.bank+=2;ORG.own.forEach(i=>addMor(i,2));msg="Sponsor reassured (+$2k, +2 Morale)."}}
 else if(D.k=="buyout_leak"){if(choice=="a"){ORG.own.forEach(i=>addMor(i,6));addRivalry(D.rv,"Tampering rumor",2);msg="Public vote of confidence (+6 Morale, +2 Heat)."}else if(choice=="b"){addB("iq",1);msg="Stayed laser-focused (+1 Ring IQ)."}else{addFans(1500);ORG.own.forEach(i=>addMor(i,-2));msg="Storyline popped off (+1.5K Fans, -2 Morale)."}}
 else if(D.k=="ranked_drama"){if(choice=="a"){addB("com",2);ORG.own.forEach(i=>addMor(i,-3));msg="Midnight curfew set (+2 Comms, -3 Morale)."}else if(choice=="b"){ORG.bank+=4;addFans(1000);msg="Meme hoodie sold out (+$4k, +1K Fans)!"}else{ORG.own.forEach(i=>addMor(i,5));msg="Talked it out privately (+5 Morale)."}}
 else if(D.k=="sponsor_clip"){if(choice=="a"){ORG.bank+=3;ORG.own.forEach(i=>addMor(i,-2));msg="Sponsor loved the shoutout (+$3k, -2 Morale)."}else if(choice=="b"){ORG.own.forEach(i=>addMor(i,5));addFans(500);msg="Squad loved having your back (+5 Morale, +500 Fans)."}else{addB("com",2);ORG.own.forEach(i=>addMor(i,2));msg="Media prep paid off (+2 Comms, +2 Morale)."}}
 else{if(choice=="a"){addB("aim",2);addRivalry(D.rv,"D-Tier bulletin board",2);msg="Bulletin board fuel (+2 Aim, +2 Heat vs "+D.rv+")."}else if(choice=="b"){addFans(1500);msg="Trophy reply ratioed chat (+1.5K Fans)!"}else{ORG.own.forEach(i=>addMor(i,4));msg="Unbothered (+4 Morale)."}}
 D.done=true;D.pick=choice;D.res=msg;return msg}
function mkSeason(){const teams=worldTeams();ensureWorld(teams);genBoardGoals();return{region:ORG.region,phase:"s1",week:1,month:0,teams,rsp:{},sr:{s1:{},s2:{}},tel:{},buff:{},camp:mkPreCamp(),off:null,comms:[],usedDeb:[],inbox:[],usedInbox:[],bcSeen:{s1:false,s2:false,lcq:false,gc:false},press:null,drama:[],votes:{},mapOrder:{},patch:null,auto:{NA:[],EU:[],KR:[],CN:[]},pbid:{},lcqPool:{},sp:{},fin:false,rank:0,champ:null,sprize:0,lcqW:null,qual:false}}
function lobbyVoteTeams(ph){const S=SE.ss,B=SE.br;if(!S)return[];
 if(ph=="gc"&&B&&Array.isArray(B.LB)){const all=B.LB.flatMap(l=>l.names||[]);return all.filter(n=>n&&n!=ORG.name)}
 if(ph=="lcq"&&S.lcqPool&&S.lcqPool[S.region])return S.lcqPool[S.region].filter(n=>n!=ORG.name);
 if(B&&ourLb()&&ourLb().names)return ourLb().names.filter(n=>n!=ORG.name);
 return(S.teams&&S.teams[S.region]||[]).filter(n=>n!=ORG.name).slice(0,19)}
function needsPhaseVote(){const S=SE.ss,B=SE.br;if(!S||!B||SE.done||(S.camp&&S.camp.left>0))return false;
 if(B.g!==0||!(B.stage=="sq"||B.stage=="group"))return false;
 if(!S.votes)S.votes={};return !(S.votes[S.phase]&&S.votes[S.phase].done)}
function submitPhaseVote(ph,myBanId,myOrderIdx){const S=SE.ss;if(!S)return null;
 if(!S.votes)S.votes={};if(!S.mapOrder)S.mapOrder={};
 const phase=ph||S.phase||"s1",banId=CH.some(c=>c.id==myBanId)?myBanId:CH[0].id,ordIdx=cl(myOrderIdx|0,0,2);
 const rivals=lobbyVoteTeams(phase),ourSigs=[...new Set(ROSTER.flatMap(p=>effSigs(p)))];
 const pt=S.patch,ptBuffs=pt&&Array.isArray(pt.buffs)?pt.buffs:[];
 const metaPool=ptBuffs.length?ptBuffs:["volt","strafe","bulwark","beacon","aegis","cinder"];
 const fams=[0,1,2].map(i=>({i,v:mapFamOf(i)})).sort((a,b)=>a.v-b.v);
 const weakMap=fams[0].i,adHeat=(ORG.aiAdapt&&ORG.aiAdapt.heat)||0;
 const ballots=[{n:ORG.name,ours:true,ban:banId,ord:ordIdx,target:false}];
 const banCounts={[banId]:1},ordCounts={[ordIdx]:1};
 rivals.forEach((tn,idx)=>{
  const h=Array.from(tn).reduce((a,c)=>((a*31+c.charCodeAt(0))>>>0),0)+(ORG.season||1)*131+idx*17;
  const rivHeat=ORG.rivalries&&ORG.rivalries[tn]?ORG.rivalries[tn].heat:0;
  const tgtChance=cl(.14+(rivHeat>0?.28:0)+(adHeat>=3?.16:0),.1,.62);
  let pickBan,isTgt=false;
  if(ourSigs.length&&((h%100)/100)<tgtChance){pickBan=ourSigs[h%ourSigs.length];isTgt=true}
  else if(((h>>>3)%100)<52){pickBan=metaPool[(h>>>5)%metaPool.length]}
  else{pickBan=CH[(h>>>7)%CH.length].id}
  const pickOrd=((h>>>4)%100)<42?weakMap:((h>>>9)%3);
  ballots.push({n:tn,ours:false,ban:pickBan,ord:pickOrd,target:isTgt});
  banCounts[pickBan]=(banCounts[pickBan]||0)+1;
  ordCounts[pickOrd]=(ordCounts[pickOrd]||0)+1});
 const banTally=Object.entries(banCounts).map(([id,v])=>({id,v})).sort((a,b)=>b.v-a.v||(b.id==banId?1:a.id==banId?-1:0));
 const orderTally=[0,1,2].map(i=>({i,v:ordCounts[i]||0})).sort((a,b)=>b.v-a.v||(b.i==ordIdx?1:a.i==ordIdx?-1:0));
 const winBan=banTally[0].id,winOrder=orderTally[0].i;
 const res={done:true,ph:phase,total:ballots.length,myBan:banId,myOrder:ordIdx,winBan,winOrder,banTally,orderTally,ballots};
 S.votes[phase]=res;S.mapOrder[phase]=[...MAP_ORDERS[winOrder]];
 const bns=curBans();if(!bns.includes(winBan)){bns.push(winBan);if(SE.br)SE.br.bans=bns;SE.bans=bns;SE.lastBan=winBan}
 return res}
const blank=o=>({g:0,h:10,fin:{},mp:[],bans:[],poiDraft:{},adv:{},wTop:[],snap:{},prev:null,cum:{},path:{},note:"",champ:null,done:false,...o});
function mkSplit(names){const a=[...names].sort(()=>R()-.5),i=a.indexOf(ORG.name);if(i>0){a.splice(i,1);a.unshift(ORG.name)}return blank({kind:"split",stage:"sq",LB:[mkLb("QA",a.slice(0,15)),mkLb("QB",a.slice(15))]})}
function mkLcq(r){const S=SE.ss,p=S.lcqPool[r];let A=p.filter((_,i)=>i%2==0),B2=p.filter((_,i)=>i%2==1);if(B2.includes(ORG.name))[A,B2]=[B2,A];return mkBracket(A,B2,5,"lcq")}
function simB(b,cb){const sv=SE.br;SE.sw=true;SE.br=b;let d;try{brRun()}finally{SE.sw=false;d=SE.br;SE.br=sv}cb(d)}
function ssRecord(r,fin,ph){const S=SE.ss,ord=Object.entries(fin).sort((a,b)=>a[1]-b[1]).map(e=>e[0]);
 if(!S.sr)S.sr={s1:{},s2:{}};const sr=S.sr[ph]||(S.sr[ph]={});
 ord.forEach((n,i)=>{S.rsp[n]=(S.rsp[n]||0)+RSP(i+1);sr[n]=i+1;if(n!=ORG.name&&ORG.world&&ORG.world[n]){const o=ORG.world[n],old=o.r,bn=i<3?1.2:i<10?.4:i>=20?-.5:0;o.r=cl(Math.round((old+bn)*10)/10,56,96);o.d=Math.round((o.r-old)*10)/10}});
 S.auto[r].push(ord.find(n=>!S.auto[r].includes(n)));if(r==ORG.region)S.sp[ph]=fin[ORG.name]||0}
function ssBuild(){const S=SE.ss,h=S.region,ph=S.phase,oth=REGS.filter(r=>r!=h);
 if(ph=="s1"||ph=="s2"){SE.br=mkSplit(S.teams[h]);oth.forEach(r=>simB(mkSplit(S.teams[r]),b=>ssRecord(r,b.fin,ph)))}
 else if(ph=="lcq"){REGS.forEach(r=>{const rest=S.teams[r].filter(n=>!S.auto[r].includes(n)).sort((a,b)=>(S.rsp[b]||0)-(S.rsp[a]||0));S.pbid[r]=rest.slice(0,7);S.lcqPool[r]=rest.slice(7,27)});
  oth.forEach(r=>simB(mkLcq(r),b=>S.auto[r].push(b.champ)));SE.br=mkLcq(h)}
 else if(ph=="gc"){const A=[],Bn=[];REGS.forEach(r=>{const q=[...S.auto[r],...S.pbid[r]].sort((a,b)=>(S.rsp[b]||0)-(S.rsp[a]||0));q.forEach((n,i)=>(i%2?Bn:A).push(n))});
  S.qual=A.includes(ORG.name)||Bn.includes(ORG.name);if(Bn.includes(ORG.name)){const k=A.findIndex(n=>n!=ORG.name&&S.teams[h].includes(n));if(k>=0){const t=A[k];A[k]=ORG.name;Bn[Bn.indexOf(ORG.name)]=t}else[A[0],Bn[Bn.indexOf(ORG.name)]]=[ORG.name,A[0]]}
  S.gcTeams=[...A,...Bn];SE.br=mkBracket(A,Bn,10,"gc")}}
function mkVodDebate(afterPh,nextPh){const S=SE.ss,v=vodSummary(afterPh),igl=ROSTER[0]||{id:0,n:"IGL",agg:50},frg=ROSTER[1]||{id:0,n:"Fragger",agg:75},sup=ROSTER[2]||{id:0,n:"Support",agg:50};
 const nx=PH[nextPh]||nextPh,used=S&&Array.isArray(S.usedDeb)?S.usedDeb:[];
 const lc=S&&S.comms&&S.comms[0]?S.comms[0]:null,lMap=lc?lc.map:"the arena",lPl=lc?lc.place:10;
 const hadTilt=!!(lc&&lc.evts&&lc.evts.some(e=>e.tag=="TILT"||e.tag=="FRICTION"));
 const hasRook=ROSTER.some(p=>p.rookSzn);
 const tm=teamMor();
 const pool=[
  {id:"early",sc:(v.early>=1?5:0)+(frg.agg>=82?2:0),title:"Film Room: Off-Drop & Entry Clash",
   lines:[{r:"Fragger",n:frg.n,txt:"On "+lMap+", we hesitated off-drop and got pinched. Let me full-send the first knock."},
    {r:"IGL",n:igl.n,txt:"Ego-peeking 1v3 before we looted costs us placement points every lobby."},
    {r:"Support",n:sup.n,txt:"If we pick one side and commit together, I can actually trade or rez."}],
   aId:frg.id,bId:igl.id,aName:frg.n,bName:igl.n,aStat:"aim",bStat:"iq",hardStat:"aim"},
  {id:"storm",sc:(v.avgStorm>=28?5:1),title:"Film Room: Rotation Timing Dispute",
   lines:[{r:"Support",n:sup.n,txt:"We burned heals in storm across "+v.g+" games ("+v.avgStorm+" dmg/g). We have to leave POIs earlier."},
    {r:"IGL",n:igl.n,txt:"Leaving on Tier 1 armor gets us wiped on the rotate. We needed those extra 20 seconds."},
    {r:"Fragger",n:frg.n,txt:"Just call it early and let's take a building fight inside ring 2."}],
   aId:sup.id,bId:igl.id,aName:sup.n,bName:igl.n,aStat:"clu",bStat:"iq",hardStat:"iq"},
  {id:"kills",sc:(v.avgK<2.6?4:1),title:"Film Room: Kill Pace vs. Placement",
   lines:[{r:"Fragger",n:frg.n,txt:"Playing pure placement won't win "+nx+" — we're only averaging "+v.avgK+" kills/game."},
    {r:"Support",n:sup.n,txt:"We're staying alive into endgame! Throwing top-5s for greedy third-parties misses the cut."},
    {r:"IGL",n:igl.n,txt:"Coach, set the identity. Are we hunting KP or locking zone?"}],
   aId:frg.id,bId:sup.id,aName:frg.n,bName:sup.n,aStat:"aim",bStat:"com",hardStat:"aim"},
  {id:"comms_tilt",sc:(hadTilt?6:1)+(tm<68?3:0),title:"Film Room: Heated Comms & Tilt Spiral",
   lines:[{r:"IGL",n:igl.n,txt:"Rewatch "+lMap+" (#"+lPl+"). Once someone got knocked, comms turned into finger-pointing."},
    {r:"Fragger",n:frg.n,txt:"I only snapped because calls went silent mid-fight. Tell me where to swing!"},
    {r:"Support",n:sup.n,txt:"Both of you talk over each other when shields crack. Keep comms crisp."}],
   aId:igl.id,bId:frg.id,aName:igl.n,bName:frg.n,aStat:"com",bStat:"aim",hardStat:"com"},
  {id:"third",sc:(v.early>=1?2:2)+(lPl>=10?2:0),title:"Film Room: Third-Party Tunnel Vision",
   lines:[{r:"Support",n:sup.n,txt:"We win the first knock on "+lMap+" and tunnel-vision the thirst while a third squad walks up."},
    {r:"Fragger",n:frg.n,txt:"If we don't finish the wipe fast we get zero KP and no armor swaps!"},
    {r:"IGL",n:igl.n,txt:"We need a clean rule: 10 seconds to finish or we disengage."}],
   aId:sup.id,bId:frg.id,aName:sup.n,bName:frg.n,aStat:"iq",bStat:"aim",hardStat:"iq"},
  {id:"loot",sc:(v.avgStorm>=18?3:1.5),title:"Film Room: Loot Greed vs. Early Zone",
   lines:[{r:"IGL",n:igl.n,txt:"We're still looting peripheral buildings on "+lMap+" while teams claim god-spot in ring 2."},
    {r:"Support",n:sup.n,txt:"Half our fights are lost because we enter mid-game with grey armor and no meds."},
    {r:"Fragger",n:frg.n,txt:"Give me one upgraded shield and I'll take the building from them myself."}],
   aId:igl.id,bId:sup.id,aName:igl.n,bName:sup.n,aStat:"iq",bStat:"clu",hardStat:"iq"},
  {id:"clutch",sc:(v.avgPl<=8&&v.avgPl>3?4:1.5),title:"Film Room: Endgame Nerves & Closing",
   lines:[{r:"IGL",n:igl.n,txt:"We're making Ring 4 consistently (avg #"+v.avgPl+") but freezing up when 5 squads are left."},
    {r:"Support",n:sup.n,txt:"Our ults get popped too early in Ring 3 instead of saving them for final circle."},
    {r:"Fragger",n:frg.n,txt:"Then let me take space in endgame instead of turtling in a corner."}],
   aId:igl.id,bId:frg.id,aName:igl.n,bName:frg.n,aStat:"clu",bStat:"aim",hardStat:"clu"},
  {id:"support_iso",sc:2,title:"Film Room: Trade Spacing & Support Isolation",
   lines:[{r:"Support",n:sup.n,txt:"You two push 40 meters ahead on "+lMap+" and leave me stranded when a flanker jumps backline."},
    {r:"Fragger",n:frg.n,txt:"If you trail behind looting, we miss the entry window!"},
    {r:"IGL",n:igl.n,txt:"Tighter triangle formation — nobody takes an isolated 1v1 before "+nx+"."}],
   aId:sup.id,bId:frg.id,aName:sup.n,bName:frg.n,aStat:"com",bStat:"aim",hardStat:"com"},
  {id:"comp_clash",sc:2,title:"Film Room: Champion Comfort vs. Meta Comp",
   lines:[{r:"Fragger",n:frg.n,txt:"Stop forcing defensive comps on "+lMap+". Put me on a duelist and we roll lobbies."},
    {r:"IGL",n:igl.n,txt:"Dive comps look great in scrims until Ring 5 pulls open field and we have zero cover."},
    {r:"Support",n:sup.n,txt:"Comfort matters — let's balance signature picks with zone utility."}],
   aId:frg.id,bId:igl.id,aName:frg.n,bName:igl.n,aStat:"aim",bStat:"iq",hardStat:"com"},
  {id:"ego_credit",sc:(v.avgK>=3?3:1.5),title:"Film Room: Kill Credit & Role Recognition",
   lines:[{r:"Fragger",n:frg.n,txt:"I'm topping damage every match on "+lMap+", we should play around my entry timings."},
    {r:"Support",n:sup.n,txt:"You only get those openings because I'm anchoring rez and soaking utility!"},
    {r:"IGL",n:igl.n,txt:"Nobody wins solo in "+nx+". Coach, remind everyone how the system works."}],
   aId:frg.id,bId:sup.id,aName:frg.n,bName:sup.n,aStat:"aim",bStat:"clu",hardStat:"com"},
  {id:"complacency",sc:(tm>=82||v.avgPl<=4?4.5:0.5),title:"Film Room: Post-Win Complacency Check",
   lines:[{r:"IGL",n:igl.n,txt:"Everyone's smiling after our top finish, but "+nx+" lobbies are way sharper than what we just played."},
    {r:"Fragger",n:frg.n,txt:"Relax, we're rolling right now — overthinking breaks our flow!"},
    {r:"Support",n:sup.n,txt:"Confidence is good, sloppy habits aren't. Let's stay locked in."}],
   aId:igl.id,bId:frg.id,aName:igl.n,bName:frg.n,aStat:"iq",bStat:"aim",hardStat:"iq"},
  {id:"rook_vet",sc:(hasRook?5:1.5),title:hasRook?"Film Room: Rookie Aggression vs. Structure":"Film Room: Prep Intensity & Scrim Burnout",
   lines:hasRook?[
    {r:"IGL",n:igl.n,txt:"Raw mechanics don't excuse ignoring the macro call in "+nx+". Trust the playbook."},
    {r:"Fragger",n:frg.n,txt:"Playbook calls are too slow! You brought young talent to make plays, not hide."},
    {r:"Support",n:sup.n,txt:"Channel the aggression into structured timings and we're unstoppable."}
   ]:[
    {r:"Support",n:sup.n,txt:"Back-to-back drills are draining our focus — we need cleaner comms, not more reps."},
    {r:"Fragger",n:frg.n,txt:"Other regions are grinding scrims right now. Slowing down before "+nx+" is soft."},
    {r:"IGL",n:igl.n,txt:"Both have a point. What's the call, Coach?"}],
   aId:hasRook?igl.id:sup.id,bId:frg.id,aName:hasRook?igl.n:sup.n,bName:frg.n,aStat:hasRook?"iq":"com",bStat:"aim",hardStat:"com"}
 ];
 const pick=pool.map(p=>({...p,w:p.sc+(used.includes(p.id)?-10:0)+R()*1.8})).sort((a,b)=>b.w-a.w)[0];
 if(S){if(!Array.isArray(S.usedDeb))S.usedDeb=[];S.usedDeb.push(pick.id);if(S.usedDeb.length>8)S.usedDeb.shift()}
 return{id:pick.id,title:pick.title,lines:pick.lines,aId:pick.aId,bId:pick.bId,aName:pick.aName,bName:pick.bName,aStat:pick.aStat,bStat:pick.bStat,hardStat:pick.hardStat,done:false,pick:null,res:""}}
function resolveVodDebate(choiceKey){const S=SE.ss;if(!S||!S.camp||!S.camp.deb||S.camp.deb.done)return"No active VOD debate";
 const D=S.camp.deb,lb=ORG.fac.lab-1;if(!S.buff)S.buff={};const B=S.buff;let msg="";
 const addB=(k,v)=>{B[k]=Math.min(k=="aim"?10:12,(B[k]||0)+v)};
 if(choiceKey=="back_a"){addMor(D.aId,10);addMor(D.bId,-8);addB(D.aStat,3);msg="Backed "+D.aName+": "+D.aName+" +10 Morale, "+D.bName+" -8 Morale, "+D.aStat.toUpperCase()+" +3."}
 else if(choiceKey=="back_b"){addMor(D.bId,10);addMor(D.aId,-8);addB(D.bStat,3);msg="Backed "+D.bName+": "+D.bName+" +10 Morale, "+D.aName+" -8 Morale, "+D.bStat.toUpperCase()+" +3."}
 else if(choiceKey=="mediate"){const m=5+lb*2,cb=2+lb;ORG.own.forEach(id=>addMor(id,m));addB("com",cb);msg="Mediated compromise (Lab Lv."+ORG.fac.lab+"): All +"+m+" Morale, Comms +"+cb+"."}
 else{ORG.own.forEach(id=>addMor(id,-4));addB(D.hardStat,4);msg="Hard accountability ('Tape doesn't lie'): All -4 Morale, "+D.hardStat.toUpperCase()+" +4."}
 D.done=true;D.pick=choiceKey;D.res=msg;if(!S.debLog)S.debLog=[];S.debLog.unshift({ph:S.camp.after,title:D.title,res:msg});return null}
function ssPhaseDone(){const S=SE.ss,B=SE.br,h=S.region,ph=S.phase;S.buff={};if(!Array.isArray(S.inbox))S.inbox=[];const econOn=!!(ORG.sponsor||ORG.bench||Object.keys(ORG.staff||{}).length),pf=(ORG.set&&ORG.set.patch)||"std";
 const capInbox=()=>{const op=S.inbox.filter(x=>!x.done),dn=S.inbox.filter(x=>x.done).slice(0,4);S.inbox=[...op,...dn]};
 if(ph=="s1"){ssRecord(h,B.fin,ph);evalSponsor("s1",S.sp.s1,false);developAcademy();if(econOn){evalBoard("s1",S.sp.s1,false);collectSplitStipend();collectMerch();payPayroll()}if(S.sp.s1==1){ORG.sznCrowns=(ORG.sznCrowns||0)+1;addFans(3500)}else if(S.sp.s1&&S.sp.s1<=5)addFans(1200);if(pf!="low")S.patch=genBalancePatch("s2");S.inbox.unshift(mkInboxItem("s2"));capInbox();S.press=mkPressScrum("s1",S.sp.s1);if(!Array.isArray(S.drama))S.drama=[];const dr1=mkDramaEvent("s1");if(dr1){S.drama.unshift(dr1);if(S.drama.length>6)S.drama.length=6}S.phase="s2";S.week=(S.week||3)+2;S.month=Math.floor((S.week-1)/4);S.camp={after:"s1",next:"s2",left:2,total:2,picks:[],news:[],deb:mkVodDebate("s1","s2"),scrimDone:false,midSigned:false,trDone:false,done:false}}
 else if(ph=="s2"){ssRecord(h,B.fin,ph);evalSponsor("s2",S.sp.s2,false);developAcademy();if(econOn){evalBoard("s2",S.sp.s2,false);collectSplitStipend();collectMerch();payPayroll()}if(S.sp.s2==1){ORG.sznCrowns=(ORG.sznCrowns||0)+1;addFans(3500)}else if(S.sp.s2&&S.sp.s2<=5)addFans(1200);if(pf=="high")S.patch=genBalancePatch("lcq");S.inbox.unshift(mkInboxItem("lcq"));capInbox();S.press=mkPressScrum("s2",S.sp.s2);if(!Array.isArray(S.drama))S.drama=[];const dr2=mkDramaEvent("s2");if(dr2){S.drama.unshift(dr2);if(S.drama.length>6)S.drama.length=6}S.phase="lcq";S.week=(S.week||7)+2;S.month=Math.floor((S.week-1)/4);S.camp={after:"s2",next:"lcq",left:1,total:1,picks:[],news:[],deb:mkVodDebate("s2","lcq"),scrimDone:false,trDone:false,done:false}}
 else if(ph=="lcq"){S.auto[h].push(B.champ);S.lcqW=B.champ;if(econOn)evalBoard("lcq",B.fin[ORG.name]||0,false);if(B.champ==ORG.name)addFans(3500);S.patch=genBalancePatch("gc");S.inbox.unshift(mkInboxItem("gc"));capInbox();S.phase="gc";S.week=(S.week||10)+1;S.month=Math.floor((S.week-1)/4);const src=S.tel&&S.tel.lcq&&S.tel.lcq.g?"lcq":"s2";S.camp={after:src,next:"gc",left:4,total:4,picks:[],news:[],deb:mkVodDebate(src,"gc"),scrimDone:false,trDone:false,done:false}}
 else{S.fin=true;S.champ=B.champ;S.rank=B.fin[ORG.name]||0;const spN=evalSponsor("gc",S.rank,S.qual),bdN=econOn?evalBoard("gc",S.rank,S.qual):null;const sp=r=>!r?0:r==1?12:r<=3?8:r<=10?4:r<=20?2:0;S.sprize=sp(S.sp.s1)+sp(S.sp.s2)+(S.lcqW==ORG.name?5:0)+(B.fin[ORG.name]?prize(S.rank):0);S.phase="done";S.week=(S.week||15)+2;S.month=Math.floor((S.week-1)/4);S.camp=null;S.press=mkPressScrum("gc",S.rank);S.off=mkOff();
  if(S.qual)addFans(4000);
  if(S.rank==1){ORG.streak=(ORG.streak||0)+1;ORG.sznCrowns=(ORG.sznCrowns||0)+1;addFans(15000);if(ORG.clauses){ORG.own.forEach(id=>{if(ORG.clauses[id]=="title"&&ORG.bank>=8){ORG.bank-=8;addMor(id,6);if(S.off&&S.off.news)S.off.news.unshift("Title Bonus Clause paid $8k to "+(findFA(id)?.n||"starter")+"!")}})}}else ORG.streak=0;
  if(B.champ&&B.champ!=ORG.name&&S.qual)addRivalry(B.champ,"Won S"+ORG.season+" Grand Championship",2);
  if(!ORG.ctr)ORG.ctr={};ORG.own.forEach((id,i)=>{ORG.ctr[id]=Math.max(0,(typeof ORG.ctr[id]=="number"?ORG.ctr[id]:(i==1?1:2))-1)});
  aiSignPool();const prCnt=pruneRetired(ORG.season);const rks=genRookies(ORG.season);S.off.newRooks=rks;S.off.awards=computeAwards();
  if(S.off.awards&&Object.values(S.off.awards).some(x=>x&&x.ours))addFans(2500);
  if(!Array.isArray(ORG.almanac))ORG.almanac=[];
  const chReg=REGS.find(r=>S.teams&&S.teams[r]&&S.teams[r].includes(B.champ))||S.region;
  ORG.almanac.unshift({szn:ORG.season,champ:B.champ||"TBD",champReg:chReg,mvp:S.off.awards&&S.off.awards.mvp?S.off.awards.mvp.n:"-",roty:S.off.awards&&S.off.awards.roty?S.off.awards.roty.n:"-",ourRank:S.rank||0,ourQual:!!S.qual});
  if(ORG.almanac.length>30)ORG.almanac.length=30;
  const acadNotes=developAcademy();const ageNotes=advanceAges();if(S.off&&Array.isArray(S.off.news))acadNotes.forEach(n=>S.off.news.unshift(n));S.off.poach=mkPoach();
  const newMs=checkMilestones();
  if(bdN)S.off.news.unshift(bdN);
  if(spN)S.off.news.unshift(spN);
  newMs.forEach(m=>S.off.news.unshift("DYNASTY MILESTONE UNLOCKED: "+m.n+" (+"+fmtFans(m.fans)+" Fans)!"));
  ageNotes.forEach(n=>S.off.news.unshift("HALL OF FAME: "+n));
  if(S.off.poach)S.off.news.unshift("POACH ALERT: "+S.off.poach.rival+" offered "+S.off.poach.pName+" $"+S.off.poach.offer+"k!");
  S.off.news.unshift("Season "+ORG.season+" Awards: MVP "+S.off.awards.mvp.n+" ("+S.off.awards.mvp.team+"), ROTY "+S.off.awards.roty.n+" ("+S.off.awards.roty.team+")."+(S.off.awards.bonus?" Award bonus +$"+S.off.awards.bonus+"k!":""));
  S.off.news.unshift("Season "+ORG.season+" Rookie Class: "+rks.length+" new prospects entered the pool!"+(prCnt?" "+prCnt+" unsigned prior-year prospect(s) retired to ledger.":""));
  const gb={};Object.entries(B.fin).forEach(([n,rk])=>{if(n!=ORG.name)gb[n]=rk==1?2.5:rk<=5?1.4:rk<=10?.7:rk>30?-.6:0});scaleWorld(2,gb);return}
 ssBuild();brRun()}
const phaseTag=()=>{const S=SE.ss,B=SE.br;if(S.phase=="s1"&&S.camp&&S.camp.after=="pre"&&S.camp.left>0&&(!B||(B.stage=="sq"&&B.g==0)))return"S"+ORG.season+" "+S.region+" PRE-SEASON";return"S"+ORG.season+" "+(S.phase=="done"?"SEASON COMPLETE":S.phase=="gc"?PH.gc:S.region+" "+PH[S.phase]+(S.phase[0]=="s"&&B?(B.stage=="sq"?" QUALS":" FINALS"):""))};
function seasonHud(){const S=SE.ss,inPre=!!(S.camp&&S.camp.after=="pre"&&S.camp.left>0),o=["pre","s1","s2","lcq","gc"],i=S.phase=="done"?5:inPre?0:o.indexOf(S.phase),cs=k=>k==i?"bg-amber-400 text-slate-900 ring-2 ring-white":k<i?(k>0&&k<3&&S.sp[o[k]]>20?"bg-orange-700 text-white":k==4&&S.fin&&!S.qual?"bg-red-800 text-white":"bg-emerald-700 text-white"):"bg-slate-900 text-slate-500";
 const cm=S.camp&&S.camp.left>0?" | "+(inPre?"Pre-Szn ":"Camp ")+"Wk "+((S.camp.total-S.camp.left)+1)+"/"+S.camp.total:"";
 return html`<div class="space-y-1"><div class="grid grid-cols-5 gap-1">${["PRE","S1","S2","LCQ","GC"].map((t,k)=>html`<div class=${"rounded px-1 py-1 text-center text-[10px] font-bold "+cs(k)}>${t}</div>`)}</div><div class="text-[10px] text-slate-400 flex justify-between px-1"><span>Season ${ORG.season} \u2022 ${wLabel(S.week)}${cm}</span><span>${buffTags(S.buff).length?"Buffs: "+buffTags(S.buff).join(", "):"No active camp buff"}</span></div></div>`}
const bidStatus=(i,au,cut)=>i<au?"Auto-Bid #"+(i+1)+" ("+["S1 Champ","S2 Champ","LCQ Champ"][i]+")":i<cut?"Points Bid":au>=3?"Eliminated":i<cut+20?"LCQ pool":"Outside LCQ";
function bidsRows(reg){const S=SE.ss,r=REGS.includes(reg)?reg:S.region,au=S.auto[r]||[],rest=(S.teams[r]||[]).filter(n=>!au.includes(n)).sort((a,b)=>(S.rsp[b]||0)-(S.rsp[a]||0)),list=[...au,...rest],cut=au.length+7,sr=S.sr||{s1:{},s2:{}};
 return{r,au:au.length,cut,rows:list.map((n,i)=>{const w=n!=ORG.name&&ORG.world&&ORG.world[n]?ORG.world[n]:null;return{i:i+1,n,pts:S.rsp[n]||0,s1:sr.s1&&sr.s1[n]||0,s2:sr.s2&&sr.s2[n]||0,tier:w?orgTier(w.r):"",r:w?w.r:0,d:w?w.d:0,st:bidStatus(i,au.length,cut)}})}}
const TC={S:"bg-amber-400 text-slate-900",A:"bg-emerald-700 text-white",B:"bg-sky-700 text-white",C:"bg-slate-700 text-slate-300"};
function bidsView(reg,setReg){const S=SE.ss,{r,cut,rows}=bidsRows(reg),G5={gridTemplateColumns:"1.3rem 1fr 2.6rem 1.8rem auto"};
 return html`<div class="grid grid-cols-4 gap-1">${REGS.map(k=>html`<button onClick=${()=>setReg&&setReg(k)} class=${"rounded py-1 text-[11px] font-bold "+(r==k?"bg-amber-400 text-slate-900":"bg-slate-800 text-slate-300")}>${k}${k==S.region?" \u2605":""}</button>`)}</div>
 <div class="text-xs font-bold text-amber-300">${r} Regional Qualification: 3 Auto-Bids + Top 7 Season Pts = 10 bids</div>
 <div class="text-[11px]"><div class="grid gap-1 px-1 text-[9px] text-slate-500" style=${G5}><span>#</span><span>Squad (Tier)</span><span class="text-right">S1/S2</span><span class="text-right">Pts</span><span class="text-right">Status</span></div>
 ${rows.map((x,i)=>html`<div class=${"grid gap-1 px-1 py-1 border-t border-slate-800 items-center "+(i==cut?"border-t-2 !border-amber-400 ":"")+(x.n==ORG.name?"font-bold":"")} style=${x.n==ORG.name?{...G5,color:ORG.c}:G5}><span>${x.i}</span><span class="truncate flex items-center gap-1">${x.tier&&html`<b class=${"px-1 rounded text-[9px] "+TC[x.tier]}>${x.tier}</b>`}<span class="truncate">${x.n==ORG.name?"YOU - ":""}${x.n}</span>${x.d>0.4?html`<span class="text-[9px] text-emerald-400">\u25B2</span>`:x.d<-0.4?html`<span class="text-[9px] text-red-400">\u25BC</span>`:""}</span><span class="text-right text-[10px] text-slate-400">${x.s1||"-"}/${x.s2||"-"}</span><span class="text-right">${x.pts}</span><span class="text-right text-[10px] text-slate-400">${x.st}</span></div>`)}</div>
 <div class="text-[10px] text-slate-500">Amber line = Points cut (Top 7 non-Auto). Tiers (S/A/B/C) & trends (\u25B2/\u25BC) persist and evolve across splits and seasons.</div>`}

function endGame(g,prep){const s=g.sq[0],prevSt=SE.br?SE.br.stage:null;if(!ORG.pStats)ORG.pStats={};s.pl.forEach((p,i)=>{const o=SE.pp[i]||(SE.pp[i]={k:0,d:0,g:0});o.k+=p.kills;o.d+=p.dmg;o.g++;const pid=(ROSTER[i]&&ROSTER[i].id)||p.id;if(pid){const cs=ORG.pStats[pid]||(ORG.pStats[pid]={g:0,k:0,d:0,w:0,titles:0});cs.g++;cs.k+=p.kills;cs.d+=Math.round(p.dmg);if(s.place==1)cs.w++}});
 if(!ORG.records)ORG.records={bestPts:{v:0,who:"",szn:0},bestKills:{v:0,who:"",szn:0}};
 const mpPts=pts(s);if(mpPts>(ORG.records.bestPts?.v||0))ORG.records.bestPts={v:mpPts,who:ORG.name,szn:ORG.season||1,map:g.mapName||"Verdant Basin"};
 if((s.kills||0)>(ORG.records.bestKills?.v||0))ORG.records.bestKills={v:s.kills||0,who:ORG.name,szn:ORG.season||1,map:g.mapName||"Verdant Basin"};
 const tpPl=s.place==1?4:s.place<=5?3:s.place<=10?2:1,tpK=Math.min(3,Math.floor((s.kills||0)/3)),tpLab=s.place<=10?(ORG.fac.lab>=3?2:ORG.fac.lab>=2?1:0):0;
 const tpEarned=tpPl+tpK+tpLab;ORG.tp=(typeof ORG.tp=="number"?ORG.tp:15)+tpEarned;g.tpEarned=tpEarned;
 const fanGain=(s.place==1?1200:s.place<=3?500:s.place<=5?200:0)+((s.kills||0)>=5?((s.kills-4)*100):0);if(fanGain>0)addFans(fanGain);g.fanGain=fanGain;
 SE.hist.push({no:g.no,place:s.place,k:s.kills,pts:pts(s),ph:g.ph,st:g.stName,mNo:g.mNo,mLbl:g.mLbl,mShort:g.mShort,map:g.mapName});
 const fm=addMapFam(g.mapId,8);g.famGain=fm.nxt-fm.prev;g.famNow=fm.nxt;
 if(!g.scrim){const rm=ORG.runMeta||(ORG.runMeta={comps:{},macros:{},rotPris:{},mapsWon:{},startTier:"B"});if(g.cfg&&g.cfg.comp)rm.comps[g.cfg.comp]=1;if(g.cfg&&g.cfg.macro)rm.macros[g.cfg.macro]=1;rm.rotPris[(g.cfg&&g.cfg.rotPri)||"balanced"]=1;if(s.place==1)rm.mapsWon[g.mapId]=1;if(typeof HD_TELEM!="undefined"&&HD_TELEM.track)HD_TELEM.track("match_complete",{ph:g.ph,place:s.place,kills:s.kills,pts:mpPts,map:g.mapId,rotPri:(g.cfg&&g.cfg.rotPri)||"balanced"})}
 recTel(g);recTendency(g);
 if(SE.ss){if(!Array.isArray(SE.ss.comms))SE.ss.comms=[];SE.ss.comms.unshift({mLbl:g.mLbl||("Game "+g.no),mShort:g.mShort||("G"+g.no),map:g.mapName||"Verdant Basin",place:s.place,kills:s.kills,pts:pts(s),emo:[...(g.emo||[0,0,0])],evts:(g.emoEvt||[]).slice(0,6),log:(g.log||[]).slice(0,14),vod:{mapId:g.mapId,trace:(g.trace||[]).slice(0,40),pins:(g.pins||[]).slice(0,12),ring:{cx:Math.round(g.ring.cx),cy:Math.round(g.ring.cy),r:Math.round(g.ring.r)}}});if(SE.ss.comms.length>6)SE.ss.comms.length=6}
 const n={...SE.tbl};g.sq.forEach(q=>{const o=n[q.name]||{pts:0,kills:0,wins:0,gp:0};n[q.name]={pts:o.pts+pts(q),kills:o.kills+q.kills,wins:o.wins+(q.place==1?1:0),gp:o.gp+1}});SE.tbl=n;
 const al=ORG.mode=="algs"||ORG.mode=="season",ch=ORG.mode=="champ";let champ=null;
 if(al){brGame(g)}else{const win=g.sq.find(q=>q.place==1);if(ch&&win&&SE.mp.includes(win.name))champ=win.name;SE.mp=Object.entries(n).filter(([,o])=>o.pts>=MPT).map(([k])=>k);SE.done=g.no>=(ch?8:6)||!!champ}
 if(!SE.done&&(!SE.br||(SE.br.stage==prevSt&&SE.br.g>0))){addStageBan(g)}
 if(SE.done){if(!al){const st=standings();if(ch&&!champ)champ=st[0].n;SE.champ=champ;const rk=st.findIndex(r=>r.n==ORG.name)+1;SE.rank=ch?(champ==ORG.name?1:Math.max(2,rk)):rk}SE.prize=ORG.mode=="season"?SE.ss.sprize:prize(SE.rank);ORG.bank+=SE.prize;const c=ORG.career;c.splits++;if(SE.rank)c.best=c.best?Math.min(c.best,SE.rank):SE.rank;if(SE.rank==1){c.champs++;ROSTER.forEach(p=>{if(p.id){const cs=ORG.pStats[p.id]||(ORG.pStats[p.id]={g:0,k:0,d:0,w:0,titles:0});cs.titles++}})}
  const PRI={IGL:["iq","com"],Fragger:["aim","clu"],Support:["clu","com"],Flex:["aim","iq"]};SE.gl=[];
  ROSTER.forEach((p,i)=>{const o=SE.pp[i];if(!o||!o.g||!p.id)return;const f=findFA(p.id);if(!f)return;const ad=o.d/o.g,ak=o.k/o.g,dv=devOf(f);
   let gn=(ad>=620||ak>=2.2)?2:1;if(dv=="star")gn=Math.min(3,gn+1);else if(dv=="up"&&(ad>=460||ak>=1.5||f.rookSzn))gn=Math.min(2,gn+1);else if(dv=="vet")gn=Math.min(1,gn);else if(f.cost<=24&&(ad>=460||ak>=1.5))gn=Math.min(2,gn+1);
   const gr=ORG.grow[f.id]||(ORG.grow[f.id]={}),ch=[];(PRI[p.role]||PRI.Flex).forEach(k=>{const b=Math.min(100,f[k]+(gr[k]||0)),n=Math.min(100,b+gn);if(n>b){gr[k]=n-f[k];ch.push("+"+(n-b)+" "+k)}});SE.gl.push(p.n+" "+(ch.join(", ")||"maxed"))});
  if(ORG.bench){const bf=findFA(ORG.bench);if(bf&&(devOf(bf)=="star"||devOf(bf)=="up")){const k=(PRI[bf.role]||PRI.Flex)[0];const gn=growOne(bf.id,k,1);if(gn)SE.gl.push(bf.n+" (Bench) +"+gn+" "+k)}}
  ROSTER=rosterOf(ORG.own)}
 const mv=mvpOf(s.pl);let md=s.place<=3?2:s.place>=16?-2:0;if(md<0&&ORG.staff&&ORG.staff.psych)md=0;if(!g.scrim)g.morCheck=mkMoraleCheck(g);
 ROSTER.forEach((p,i)=>{if(p.id){const ed=g.emo?cl(Math.round((g.emo[i]||0)/2),-2,2):0;addMor(p.id,md+(s.pl[i]==mv?2:0)+(ed<0&&ORG.staff&&ORG.staff.psych?0:ed))}});
 const bns=curBans();
 return prep.map((x,i)=>{const p=s.pl[i];return{...x,ch:x.ch&&bns.includes(x.ch)?null:x.ch,f:cl(x.f+(x.d=="rec"?12+rb():x.d=="none"?3+rb():-6)+(p.kills>=3?5:0)+(p==mv?3:0),30,100)}})}

function MiniMap({mapId,trace,pins,ring,sz=150}){
 const m=MAPS[typeof mapId=="number"?mapId:0]||MAPS[0],tr=Array.isArray(trace)?trace:[],ps=Array.isArray(pins)?pins:[],pr=mapProps(m);
 const ptsStr=tr.map(p=>p[0]+","+p[1]).join(" "),st=tr[0];
 const rv=m.riv&&m.riv.length>=6?`M${m.riv[0]} ${m.riv[1]} Q${m.riv[2]} ${m.riv[3]} ${m.riv[4]} ${m.riv[5]}`:"";
 return html`<div class="flex items-center gap-3 rounded-lg bg-slate-950/80 border border-slate-800 p-2">
  <svg viewBox="0 0 600 600" width=${sz} height=${sz} class="rounded-lg border border-slate-700 shrink-0" style=${{background:m.bg}}>
   ${(m.terr||[]).map(t=>t[0]=="w"?html`<ellipse cx=${t[1]} cy=${t[2]} rx=${t[3]} ry=${t[4]} fill=${m.w} opacity="0.65"/>`:html`<g><circle cx=${t[1]} cy=${t[2]} r=${t[3]} fill=${m.h} stroke="rgba(255,255,255,.15)" stroke-width="2" opacity="0.7"/><circle cx=${t[1]} cy=${t[2]} r=${Math.round(t[3]*.58)} fill=${m.h2} stroke="rgba(255,255,255,.14)" stroke-width="1.5" opacity="0.65"/></g>`)}
   ${(pr.feats||[]).slice(0,8).map(f=>html`<path d=${`M${f.x1} ${f.y1} Q${f.mx} ${f.my} ${f.x2} ${f.y2}`} fill="none" stroke=${m.id==1?"#f97316":m.id==2?"#38bdf8":"#94a3b8"} stroke-width="4" opacity=${m.id==0?"0.2":"0.45"} stroke-linecap="round"/>`)}
   ${rv&&html`<path d=${rv} fill="none" stroke=${m.w} stroke-width="26" stroke-linecap="round" opacity="0.72"/>`}
   ${m.pois.slice(0,4).map(p=>html`<circle cx=${p.x} cy=${p.y} r="9" fill="#0f172a" stroke="#64748b" stroke-width="2" opacity="0.75"/>`)}
   ${ring&&html`<circle cx=${ring.cx} cy=${ring.cy} r=${Math.max(12,ring.r)} fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="5" stroke-dasharray="14 8"/>`}
   ${tr.length>1&&html`<polyline points=${ptsStr} fill="none" stroke=${ORG.c||"#facc15"} stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="12 7"/>`}
   ${st&&html`<g><circle cx=${st[0]} cy=${st[1]} r="14" fill="#0f172a" stroke="#facc15" stroke-width="4"/><text x=${st[0]} y=${st[1]+5} text-anchor="middle" fill="#facc15" font-size="16" font-weight="900">S</text></g>`}
   ${ps.map(p=>p.k=="wipe"?html`<g><circle cx=${p.x} cy=${p.y} r="13" fill="#064e3b" stroke="#34d399" stroke-width="3"/><text x=${p.x} y=${p.y+5} text-anchor="middle" fill="#34d399" font-size="15" font-weight="900">\u2694</text></g>`
    :p.k=="win"?html`<g><circle cx=${p.x} cy=${p.y} r="16" fill="#78350f" stroke="#facc15" stroke-width="4"/><text x=${p.x} y=${p.y+6} text-anchor="middle" fill="#facc15" font-size="18" font-weight="900">\u2605</text></g>`
    :html`<g><circle cx=${p.x} cy=${p.y} r="15" fill="#7f1d1d" stroke="#f87171" stroke-width="4"/><text x=${p.x} y=${p.y+5} text-anchor="middle" fill="#fca5a5" font-size="16" font-weight="900">\u2715</text></g>`)}
  </svg>
  <div class="min-w-0 flex-1 space-y-1 text-[10px]">
   <div class="font-extrabold text-amber-300 truncate">${m.n} VOD Path</div>
   <div class="text-slate-400">Dashed line tracks your squad's drop-to-endgame rotation.</div>
   <div class="flex flex-wrap gap-x-2 gap-y-0.5 text-[9px] text-slate-300">
    <span><b class="text-amber-300">S</b> Drop</span>
    <span><b class="text-emerald-400">\u2694</b> Wipe (${ps.filter(x=>x.k=="wipe").length})</span>
    <span><b class="text-sky-400">\u25EF</b> Final Ring</span>
    ${ps.some(x=>x.k=="win")?html`<span><b class="text-amber-300">\u2605</b> Win</span>`:ps.some(x=>x.k=="death")?html`<span><b class="text-red-400">\u2715</b> Elim</span>`:""}
   </div>
  </div>
 </div>`}

const BZ={el:null};
// App0 holds all screens; App appends the global busy overlay to whichever screen rendered.
function App(){const r=App0();return html`<${React.Fragment}>${r}${BZ.el}<//>`}
function App0(){
 const [scr,setScr]=useState("menu"),[cfg,setCfg]=useState({poi:0,macro:"early",rule:"calc",comp:"flex",pbDrop:"balanced",pbRing:"far_rot",rotPri:"balanced"}),[sp,setSp]=useState(2),[autoSlow,setAutoSlow]=useState(true),[scrimMap,setScrimMap]=useState(0),[scrimMsg,setScrimMsg]=useState(""),[vBan,setVBan]=useState("volt"),[vOrd,setVOrd]=useState(0),[vRev,setVRev]=useState(0),[vRes,setVRes]=useState(null),[newMode,setNewMode]=useState("takeover"),[takeOrg,setTakeOrg]=useState(""),[rebrand,setRebrand]=useState(false),[paused,setPaused]=useState(false),[no,setNo]=useState(1),[hist,setHist]=useState([]),[rep,setRep]=useState(false),[mode,setMode]=useState("c6"),[tbl,setTbl]=useState({}),[showSt,setShowSt]=useState(false),[nm,setNm]=useState(""),[col,setCol]=useState("#facc15"),[md,setMd]=useState("NA"),[setForm,setSetForm]=useState(freshSet),[sel,setSel]=useState({}),[sm,setSm]=useState("new"),[bsv,setBsv]=useState("lobby"),[bv,setBv]=useState("next"),[bReg,setBReg]=useState(""),[cAct,setCAct]=useState("rot"),[pVod,setPVod]=useState("dev_aim"),[oAct,setOAct]=useState("train"),[negMsg,setNegMsg]=useState(""),[mapLbl,setMapLbl]=useState(false),[ioOpen,setIoOpen]=useState(""),[ioTxt,setIoTxt]=useState(""),[ioMsg,setIoMsg]=useState(""),[navOpen,setNavOpen]=useState(false),[navSec,setNavSec]=useState({s:true,t:true}),[prepTab,setPrepTab]=useState("squad"),[campTab,setCampTab]=useState("train"),[carTab,setCarTab]=useState("office"),[almReg,setAlmReg]=useState("NA"),[scSub,setScSub]=useState("dept"),[discRole,setDiscRole]=useState("Flex"),[discReg,setDiscReg]=useState("NA"),[acadMsg,setAcadMsg]=useState(""),[preMsg,setPreMsg]=useState(""),[bcKind,setBcKind]=useState("preseason"),[bcNext,setBcNext]=useState("camp"),[bcReg,setBcReg]=useState("NA"),[bcBeat,setBcBeat]=useState(0),[bcProg,setBcProg]=useState(0),[bcPaused,setBcPaused]=useState(false),[chatVis,setChatVis]=useState(4),[poachMsg,setPoachMsg]=useState(""),[negTgt,setNegTgt]=useState(null),[negOffer,setNegOffer]=useState(25),[negYrs,setNegYrs]=useState(2),[negClause,setNegClause]=useState("none"),[profId,setProfId]=useState(null),[profObj,setProfObj]=useState(null),[cmpIds,setCmpIds]=useState(null),[profMsg,setProfMsg]=useState(""),[midMsg,setMidMsg]=useState(""),[trPid,setTrPid]=useState(0),[trKind,setTrKind]=useState("stat"),[trTgt,setTrTgt]=useState("aim"),[trMsg,setTrMsg]=useState(""),[staffMsg,setStaffMsg]=useState(""),[benchMsg,setBenchMsg]=useState(""),[conf,setConf]=useState(null),[err,setErr]=useState(""),[prep,setPrep]=useState([{d:"none",f:60},{d:"none",f:60},{d:"none",f:60}]),[busy,setBusy]=useState(false),[bugOpen,setBugOpen]=useState(false),[bugCat,setBugCat]=useState("Gameplay / Sim"),[bugNote,setBugNote]=useState(""),[bugMsg,setBugMsg]=useState(""),[bugShowJson,setBugShowJson]=useState(false),[telemOn,setTelemOn]=useState(()=>typeof HD_TELEM!="undefined"?HD_TELEM.isOn():true),[,force]=useReducer(x=>x+1,0);
 const pwRef=useRef(null);if(!pwRef.current)pwRef.current=buildPreviewWorld((Date.now()^246813)>>>0);
 const heavy=fn=>{setBusy(true);setTimeout(()=>{try{fn()}finally{setBusy(false)}},16)};
 const openProf=id=>{setProfMsg("");setCmpIds(null);setProfObj(null);setProfId(id)};
 const openNeg=(mode,id)=>{const f=findFA(id);if(!f)return;const O=SE.ss&&SE.ss.off;const rec=mode=="resign"?(O&&O.rneg&&O.rneg[id]):(O&&O.neg&&O.neg[id]);const base=rec?rec.ask:(mode=="resign"?Math.max(5,Math.round(starVal(f)*(morOf(id)>=75?.8:morOf(id)<55?1.05:.92))):fc(f));setNegOffer(Math.max(4,base));setNegYrs((rec&&rec.yrs)||2);setNegClause((rec&&rec.clause)||"none");setNegMsg("");setNegTgt({mode,id})};
 const openWorldProf=(p,orgName)=>{if(!p)return;setProfMsg("");setCmpIds(null);setProfId(null);setProfObj({...p,_worldOrg:orgName||p._worldOrg||"Pro League"})};
 const openCmp=(aArg,bId)=>{const isObj=aArg&&typeof aArg=="object";const fa=isObj?aArg:findFA(aArg);if(!fa)return;let b=bId;if(!b){const st=ORG.own.find(i=>{const x=findFA(i);return x&&x.role==fa.role&&(isObj||x.id!=fa.id)});b=st||(allFA().find(x=>x.role==fa.role&&(isObj||x.id!=fa.id))||{}).id}setProfId(null);setProfObj(null);setCmpIds([isObj?fa:aArg,b||fa.id])};
 const openBroadcast=(kind,nxtScr)=>{setBcKind(kind||"preseason");setBcNext(nxtScr||"camp");setBcReg((SE.ss&&SE.ss.region)||ORG.region||"NA");setBcBeat(0);setBcProg(0);setBcPaused(false);setChatVis(2);setNavOpen(false);setScr("broadcast")};
 const Busy=()=>busy?html`<div class="fixed inset-0 z-[70] flex items-center justify-center bg-black/60" style=${{animation:"brmIn .2s .15s both"}}><div class="rounded-xl bg-slate-900 border border-slate-600 px-4 py-3 text-xs font-bold text-amber-300">Simulating other lobbies and regions...</div></div>`:null;
 const ProfModal=()=>{if(!profId&&!profObj)return null;const isW=!!(profObj&&profObj._worldOrg),raw=isW?profObj:findFA(profId);if(!raw)return null;
  const p=isW?{...raw,gr:{},c:RC[raw.role]||"#94a3b8",ovr:raw.ovr||Math.round(ovr(raw)*10)/10}:effPlayer(raw);if(!p)return null;
  const own=!isW&&ORG.own.includes(p.id),bnch=!isW&&ORG.bench==p.id,aiT=isW?profObj._worldOrg:(!own&&!bnch&&ORG.signed&&ORG.signed[p.id]),dk=isW?true:devKnown(raw),dv=DEV_T[devOf(raw)],aw=isW?[]:playerAwards(p.id),inOff=!!(SE.ss&&SE.ss.off),cy=isW?0:ctrOf(p.id),cs=isW?null:(ORG.pStats&&ORG.pStats[p.id]);
  const age=isW?(20+(raw.id%7)):ageOf(raw),stg=ageStage(age),pers=personaOf(raw),reAsk=isW?0:Math.max(5,Math.round(starVal(raw)*(morOf(p.id)>=75?.8:morOf(p.id)<55?1.05:.92)));
  const trKey=!isW&&ORG.traits&&ORG.traits[p.id],trObj=trKey?P_TRAITS[trKey]:null,sigs=isW?(Array.isArray(raw.sig)?raw.sig:[]):effSigs(raw),mast=!isW&&ORG.mastery&&ORG.mastery[p.id]?Object.entries(ORG.mastery[p.id]).filter(([,v])=>v>0&&v<100):[];
  const closeProf=()=>{setProfId(null);setProfObj(null)};
  const doScout=()=>{const r=scoutPlayer(p.id);setProfMsg(r.msg);if(r.ok&&scr!="draft"&&scr!="menu")persist(SE.done?"off":(SE.ss&&SE.ss.camp&&SE.ss.camp.left>0?"camp":"prep"),no,prep);force()};
  const doRel=()=>{const r=releasePlayer(p.id);setProfMsg(r.msg);if(r.ok){setSel(selFrom(ORG.own));persist("off",no,prep)}force()};
  const doRes=()=>{const r=resignPlayer(p.id);setProfMsg(r.msg);if(r.ok)persist("off",no,prep);force()};
  const scCost=ORG.fac.scout>=3?0:2;
  return html`<div class="fixed inset-0 z-[68] bg-black/85 overflow-y-auto p-3" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 56px)",paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 28px)"}}>
   <div class="max-w-md mx-auto hd-tc p-0" style=${{borderColor:p.c,boxShadow:"6px 6px 0 #000"}}>
    <div class="px-3 py-1.5 flex items-center justify-between gap-2" style=${{background:p.c,color:"#09090b"}}>
     <span class="hd-mono text-[10px] font-black uppercase tracking-widest">${p.role} \u2022 ${p.sub}</span>
     <button onClick=${closeProf} class="p-0.5 bg-[#09090b] text-[#f4f1ea] border border-black"><${Icon} n="x" c="w-3.5 h-3.5"/></button>
    </div>
    <div class="p-4 space-y-3 hd-halftone">
     <div class="flex items-center gap-3 min-w-0">
      <${Avatar} p=${raw} sz=${68} own=${own||bnch}/>
      <div class="min-w-0 flex-1">
       <div class="flex items-center gap-2 flex-wrap"><span class="hd-disp text-3xl text-[#f4f1ea] leading-none truncate">${p.n}</span><${OvrPill} v=${p.ovr}/></div>
       <div class="hd-mono text-[10px] text-[#c7c3b9] mt-1">${own?(cy<=0?"YOUR ORG (EXPIRING)":"YOUR ORG ("+cy+" YR"+(cy>1?"S":"")+")"):bnch?"BENCH / ACADEMY":aiT?"ON "+aiT:"FREE AGENT ($"+fc(raw)+"K)"}</div>
       <div class="flex items-center gap-1.5 flex-wrap mt-1.5"><span class="hd-mono px-1.5 py-0.5 text-[9px] font-bold bg-[#09090b] border border-[#2f2f3d]" style=${{color:stg.c}}>AGE ${age} \u2022 ${stg.t}</span><span class="hd-mono px-1.5 py-0.5 text-[9px] font-bold bg-[#09090b] border border-[#2f2f3d]" style=${{color:pers.c}}>${pers.n}</span></div>
      </div>
     </div>
     <div class="bg-[#09090b] border-2 border-[#2f2f3d] p-2.5 flex items-center justify-between gap-2 text-xs">
      <div><div class="hd-mono text-[9px] text-slate-400 uppercase">Developmental Trait</div><div class="font-black uppercase" style=${{color:dk?dv.c:"#9a98a6"}}>${dk?dv.n:"Hidden (Unscouted Rookie)"}</div></div>
      ${!dk?html`<button onClick=${doScout} class="hd-cta px-2.5 py-1.5 text-[10px] font-black">Scout (${scCost?"$"+scCost+"K":"Free"})</button>`:html`<span class="hd-stamp hd-mono px-1.5 py-0.5 text-[9px] font-black" style=${{background:"#38e88c",color:"#09090b"}}><span>${isW?"INTEL":"SCOUTED"}</span></span>`}
     </div>
     ${trObj&&html`<div class="bg-[#09090b] border-2 px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs" style=${{borderColor:trObj.c}}><span class="font-black uppercase" style=${{color:trObj.c}}>\u26a1 ${trObj.n}</span><span class="text-[10px] text-[#c7c3b9]">${trObj.d}</span></div>`}
     <div class="bg-[#09090b] border-2 border-[#2f2f3d] p-2 space-y-1.5">
      <div class="hd-mono text-[9px] font-extrabold uppercase tracking-wider text-[#d9ff00]">// Career Stats Ledger</div>
      ${cs&&cs.g>0?html`<div class="grid grid-cols-5 gap-1 text-center hd-mono">${[["GP",cs.g],["K",cs.k],["DMG",Math.round(cs.d/cs.g)],["W",cs.w],["T",cs.titles||0]].map(([l,val])=>html`<div class="bg-[#14141b] border border-[#2f2f3d] py-1"><div class="text-xs font-extrabold text-[#f4f1ea]">${val}</div><div class="text-[8px] text-slate-400">${l}</div></div>`)}</div>`:html`<div class="text-[10px] text-slate-500">${isW?"Active starter for "+aiT+" (stats tracked with your org).":"No career matches logged with your org yet."}</div>`}
     </div>
     <div class="space-y-1">
      <${Bar} l="Aim" v=${p.aim} b=${p.gr.aim||0} c="#ff2a4b"/><${Bar} l="Ring IQ" v=${p.iq} b=${p.gr.iq||0} c="#00e5ff"/><${Bar} l="Comms" v=${p.com} b=${p.gr.com||0} c="#38e88c"/><${Bar} l="Clutch" v=${p.clu} b=${p.gr.clu||0} c="#d9ff00"/><${Bar} l="Aggr" v=${p.agg} c="#ff7a00"/>
      ${own&&html`<${Bar} l="Morale" v=${morOf(p.id)} c="#fb7185"/>`}
     </div>
     <div class="text-[11px] text-[#c7c3b9]"><b class="text-[#d9ff00] uppercase">Scout:</b> ${p.tr} <span class="text-slate-400">(${pers.d})</span></div>
     <div class="text-[11px] text-[#c7c3b9]"><b class="text-[#00e5ff] uppercase">Sigs:</b> ${sigs.map(id=>{const c=CH.find(x=>x.id==id);return c?c.n+" ("+c.cls+")":id}).join(", ")}</div>
     ${mast.length>0&&html`<div class="flex flex-wrap gap-1 text-[10px] hd-mono"><span class="text-slate-400 font-bold">MASTERY:</span>${mast.map(([cid,xp])=>html`<span class="px-1.5 py-0.5 bg-[#09090b] border border-[#00e5ff] text-[#00e5ff] font-bold">${(CH.find(x=>x.id==cid)||{}).n||cid} ${xp}%</span>`)}</div>`}
     ${aw.length>0&&html`<div class="flex flex-wrap gap-1">${aw.map(x=>html`<span class="hd-stamp hd-mono px-2 py-0.5 text-[9px] font-black" style=${{background:"#d9ff00",color:"#09090b"}}><span>\u2605 S${x.szn} ${AWARD_META[x.k]?AWARD_META[x.k].t:x.k}</span></span>`)}</div>`}
     ${profMsg&&html`<div class="bg-[#09090b] border border-[#d9ff00] p-2 hd-mono text-[11px] text-[#d9ff00] font-bold">${profMsg}</div>`}
     <div class="grid grid-cols-2 gap-2">
      <button onClick=${()=>openCmp(isW?raw:p.id)} class="hd-btn py-2 text-[10px] font-black">${isW?"Compare vs Starter":"Compare Player"}</button>
      <button onClick=${closeProf} class="hd-btn py-2 text-[10px] font-black">Close</button>
     </div>
     ${own&&inOff&&html`<div class="grid grid-cols-2 gap-2 pt-2 border-t-2 border-[#2f2f3d]">
      ${cy<2?html`<button onClick=${()=>{closeProf();openNeg("resign",p.id)}} class="py-2 text-[10px] font-black uppercase border-2 border-black" style=${{background:"#38e88c",color:"#09090b",borderRadius:"2px"}}>Negotiate ($${reAsk}K)</button>`:html`<div class="bg-[#09090b] border border-[#38e88c] py-2 text-center hd-mono text-[10px] text-[#38e88c] font-bold">LOCKED (${cy} YRS)</div>`}
      <button onClick=${doRel} class="py-2 text-[10px] font-black uppercase border-2 border-black text-white" style=${{background:"#ff2a4b",borderRadius:"2px"}}>Release (+$${Math.max(2,Math.round(fc(raw)*.3))}K)</button>
     </div>`}
    </div>
   </div></div>`};
 const CmpModal=()=>{if(!cmpIds)return null;const isAW=cmpIds[0]&&typeof cmpIds[0]=="object",fa=isAW?cmpIds[0]:findFA(cmpIds[0]),fb=cmpIds[1]&&typeof cmpIds[1]=="object"?cmpIds[1]:findFA(cmpIds[1]);if(!fa||!fb)return null;
  const a=isAW?{...fa,gr:{},c:RC[fa.role]||"#94a3b8",ovr:fa.ovr||Math.round(ovr(fa)*10)/10}:effPlayer(fa),b=effPlayer(fb);if(!a||!b)return null;
  const peers=allFA().filter(f=>f.role==a.role&&vis(f));
  const row=(lbl,va,vb,inv)=>{const d=Math.round((va-vb)*10)/10,good=inv?d<0:d>0,bad=inv?d>0:d<0;
   return html`<div class="grid grid-cols-3 items-center py-1.5 border-t border-[#2f2f3d] text-xs text-center hd-mono"><span class=${"font-extrabold "+(good?"text-[#38e88c]":bad?"text-[#ff2a4b]":"text-[#f4f1ea]")}>${va}${d!=0?" ("+(d>0?"+":"")+d+")":""}</span><span class="text-[9px] font-bold uppercase text-slate-400">${lbl}</span><span class="font-bold text-[#c7c3b9]">${vb}</span></div>`};
  return html`<div class="fixed inset-0 z-[68] bg-black/85 overflow-y-auto p-3" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 56px)",paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 28px)"}}>
   <div class="max-w-md mx-auto hd-card-volt p-0 overflow-hidden">
    <div class="hd-stripe"></div>
    <div class="p-4 space-y-3">
     <div class="flex items-center justify-between"><div class="hd-disp text-xl text-[#d9ff00] leading-none">Tale of the Tape (${a.role})</div><button onClick=${()=>setCmpIds(null)} class="p-1 bg-[#09090b] border border-[#2f2f3d] text-[#f4f1ea]"><${Icon} n="x" c="w-4 h-4"/></button></div>
     <div class="relative grid grid-cols-2 gap-3 text-xs items-stretch">
      <div class="bg-[#09090b] p-2 border-2 border-[#d9ff00] flex items-center gap-2"><${Avatar} p=${fa} sz=${40} own=${!isAW&&ORG.own.includes(fa.id)}/><div class="min-w-0"><div class="font-black uppercase truncate" style=${{color:a.c}}>${a.n}</div><div class="hd-mono text-[9px] text-slate-400 truncate">${isAW?fa._worldOrg:a.sub}</div><div class="hd-mono text-[8px] text-slate-400">${isAW||devKnown(fa)?DEV_T[devOf(fa)].n:"DEV: ?"}</div></div></div>
      <div class="bg-[#09090b] p-2 border-2 border-[#2f2f3d] flex items-center gap-2"><${Avatar} p=${fb} sz=${40} own=${ORG.own.includes(fb.id)}/><div class="min-w-0 flex-1"><select value=${b.id} onChange=${e=>setCmpIds([cmpIds[0],+e.target.value])} class="w-full border p-1 text-xs font-black">${peers.map(x=>html`<option value=${x.id}>${x.n}${ORG.own.includes(x.id)?" (Yours)":""}</option>`)}</select><div class="hd-mono text-[8px] text-slate-400 mt-1 truncate">${devKnown(fb)?DEV_T[devOf(fb)].n:"DEV: ?"}</div></div></div>
      <div class="pointer-events-none absolute inset-0 flex items-center justify-center"><span class="hd-stamp px-1.5 py-0.5 text-[11px] font-black text-white" style=${{background:"#ff2a4b"}}><span>VS</span></span></div>
     </div>
     <div>${row("OVR",a.ovr,b.ovr)}${row("Aim",a.aim,b.aim)}${row("Ring IQ",a.iq,b.iq)}${row("Comms",a.com,b.com)}${row("Clutch",a.clu,b.clu)}${row("Aggr",a.agg,b.agg)}${row("Salary $k",fc(fa),fc(fb),true)}</div>
     <div class="grid grid-cols-2 gap-2 text-[10px] text-[#c7c3b9] bg-[#09090b] border border-[#2f2f3d] p-2"><div><b class="text-[#d9ff00]">${a.n}:</b> ${(a.sig||[]).map(id=>CH.find(x=>x.id==id)?.n||id).join(", ")}</div><div><b class="text-[#00e5ff]">${b.n}:</b> ${(b.sig||[]).map(id=>CH.find(x=>x.id==id)?.n||id).join(", ")}</div></div>
     <button onClick=${()=>setCmpIds(null)} class="w-full hd-btn py-2.5 text-xs font-black">Close Comparison</button>
    </div>
   </div></div>`};
 const NegModal=()=>{if(!negTgt)return null;const f=findFA(negTgt.id),O=SE.ss&&SE.ss.off;if(!f||!O)return null;
  const isRes=negTgt.mode=="resign",rec=isRes?(O.rneg&&O.rneg[f.id]):(O.neg&&O.neg[f.id]);
  const pat=rec&&typeof rec.pat=="number"?rec.pat:3,clO=CONTRACT_CLAUSES[negClause]||CONTRACT_CLAUSES.none;
  const rawAsk=rec?rec.ask:(isRes?Math.max(5,Math.round(starVal(f)*(morOf(f.id)>=75?.8:morOf(f.id)<55?1.05:.92))):fc(f));
  const estAsk=Math.max(4,Math.round(rawAsk*termMult(negYrs)*clO.askM));
  const done=rec&&(rec.st=="accepted"||(!isRes&&rec.st=="walked"));
  const submit=()=>{const r=isRes?negotiateResign(f.id,negOffer,{yrs:negYrs,clause:negClause}):negotiateFA(f.id,negOffer,{yrs:negYrs,clause:negClause});setNegMsg(r.msg);if(r.ok&&r.signed)setSel(selFrom(ORG.own));else if(r.ok&&!isRes&&!isSel(f.id))toggleSel(f);persist("off",no,prep);force()};
  return html`<div class="fixed inset-0 z-[69] bg-black/85 overflow-y-auto p-3" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 56px)",paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 28px)"}}>
   <div class="max-w-md mx-auto hd-card-volt p-0 overflow-hidden">
    <div class="px-3 py-1.5 flex items-center justify-between" style=${{background:"#d9ff00",color:"#09090b"}}>
     <span class="hd-mono text-[10px] font-black uppercase tracking-widest">${isRes?"CONTRACT EXTENSION TABLE":"FREE AGENT TALKS"}</span>
     <button onClick=${()=>setNegTgt(null)} class="p-0.5 bg-[#09090b] text-[#f4f1ea] border border-black"><${Icon} n="x" c="w-3.5 h-3.5"/></button>
    </div>
    <div class="p-4 space-y-3">
     <div class="flex items-center gap-2.5 min-w-0"><${Avatar} p=${f} sz=${50} own=${isRes}/><div class="min-w-0"><div class="flex items-center gap-1.5"><span class="hd-disp text-2xl leading-none truncate" style=${{color:RC[f.role]}}>${f.n}</span><${OvrPill} v=${ovr(f)}/></div><div class="hd-mono text-[10px] text-slate-400 mt-0.5">AGE ${ageOf(f)} (${ageStage(ageOf(f)).t}) \u2022 ${personaOf(f).n}</div></div></div>
     <div class="flex items-center justify-between text-[11px] bg-[#09090b] border-2 border-[#2f2f3d] px-2.5 py-1.5">
      <span class="hd-mono text-[10px] font-black uppercase text-[#c7c3b9]">Patience</span>
      <span class="flex items-center gap-1">${[0,1,2].map(i=>html`<span class="w-6 h-2.5 border border-black" style=${{background:i<pat?"#38e88c":"#23232e"}}></span>`)}<b class="ml-1 hd-mono text-[#f4f1ea]">${pat}/3</b></span>
     </div>
     <div class="space-y-1">
      <div class="hd-mono text-[9px] font-extrabold text-slate-400 uppercase">// Contract Length</div>
      <div class="grid grid-cols-3 gap-1.5">${[1,2,3].map(y=>html`<button disabled=${done} onClick=${()=>setNegYrs(y)} class="py-1.5 text-[11px] font-black uppercase border-2" style=${negYrs==y?{background:"#d9ff00",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#09090b",color:"#c7c3b9",borderColor:"#2f2f3d",borderRadius:"2px"}}>${y} Yr${y>1?"s":""} (${y==1?"-8%":y==3?"+8%":"Std"})</button>`)}</div>
     </div>
     <div class="space-y-1">
      <div class="hd-mono text-[9px] font-extrabold text-slate-400 uppercase">// Contract Clause</div>
      <div class="grid grid-cols-3 gap-1.5">${Object.values(CONTRACT_CLAUSES).map(c=>html`<button disabled=${done} onClick=${()=>setNegClause(c.k)} class="p-1.5 text-left border-2" style=${negClause==c.k?{background:"rgba(0,229,255,.15)",borderColor:"#00e5ff",borderRadius:"2px"}:{background:"#09090b",borderColor:"#2f2f3d",borderRadius:"2px"}}><div class="text-[10px] font-black uppercase text-[#f4f1ea] truncate">${c.n.split(" ")[0]}</div><div class="text-[8px] text-slate-400 leading-tight">${c.d}</div></button>`)}</div>
     </div>
     <div class="bg-[#09090b] border-2 border-[#2f2f3d] p-2.5 space-y-2">
      <div class="flex items-center justify-between text-xs"><span class="text-slate-400">Your Offer (Ask: <b class="text-[#d9ff00] hd-mono">$${estAsk}K</b>)</span><b class="hd-disp text-2xl text-[#38e88c] leading-none">$${negOffer}K</b></div>
      <div class="flex items-center gap-2">
       <button disabled=${done} onClick=${()=>setNegOffer(v=>Math.max(4,v-2))} class="hd-btn px-3 py-1.5 text-xs font-black">-$2K</button>
       <input disabled=${done} type="range" min="4" max=${Math.max(estAsk+25,60)} value=${negOffer} onInput=${e=>setNegOffer(+e.target.value)} class="flex-1 accent-[#d9ff00]"/>
       <button disabled=${done} onClick=${()=>setNegOffer(v=>Math.min(Math.max(ORG.bank,estAsk+25),v+2))} class="hd-btn px-3 py-1.5 text-xs font-black">+$2K</button>
      </div>
      <div class="hd-mono text-[10px] text-slate-400 flex justify-between"><span>BANK: <b class="text-[#d9ff00]">$${ORG.bank}K</b></span><span>${rec&&rec.st=="counter"?"COUNTER $"+rec.ask+"K":"UP TO 3 ROUNDS"}</span></div>
     </div>
     ${rec&&rec.log&&rec.log.length>0&&html`<div class="bg-[#09090b] border border-[#2f2f3d] p-2 space-y-0.5 hd-mono text-[10px] text-[#c7c3b9]">${rec.log.slice(-3).map(l=>html`<div>${l}</div>`)}</div>`}
     ${negMsg&&html`<div class="bg-[#09090b] border border-[#d9ff00] p-2 hd-mono text-[11px] font-bold text-[#d9ff00]">${negMsg}</div>`}
     <div class="flex gap-2">
      ${!done&&html`<button onClick=${submit} class="flex-1 hd-cta py-3 text-xs font-black">Submit Offer ($${negOffer}K / ${negYrs}YR)</button>`}
      <button onClick=${()=>setNegTgt(null)} class="hd-btn px-4 py-3 text-xs font-black">${done?"Done":"Close"}</button>
     </div>
    </div>
   </div></div>`};
 const openBug=()=>{setBugMsg("");setBugShowJson(false);setBugOpen(true)};
 const BugModal=()=>{if(!bugOpen)return null;const cats=["Gameplay / Sim","UI / Mobile","Save / Load","Balance","Idea"];
  const payload=typeof HD_TELEM!="undefined"?HD_TELEM.buildBugPayload(bugCat,bugNote,scr):{};
  const jsonStr=JSON.stringify(payload,null,2);
  const doSend=()=>{if(typeof HD_TELEM=="undefined"){setBugMsg("Telemetry unavailable");return}
   HD_TELEM.sendBug(bugCat,bugNote,scr).then(r=>{
    if(r&&r.sent)setBugMsg("Report sent to Alpha log! Thanks for testing.");
    else if(r&&r.reason=="no_endpoint")setBugMsg("Saved locally (no live webhook configured yet). Use Copy JSON or Download .json below.");
    else setBugMsg("Network offline — use Copy JSON or Download .json to share this report.");
    force()})};
  const doCopy=()=>{try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(jsonStr).then(()=>setBugMsg("Copied diagnostic JSON to clipboard!"),()=>setBugMsg("Copy blocked — expand JSON and select manually."))}else setBugMsg("Clipboard API unavailable — download .json instead.")}catch(e){setBugMsg("Copy failed — download .json instead.")}};
  const doDl=()=>{try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([jsonStr],{type:"application/json"}));a.download="hotdrop-bug-"+Date.now()+".json";a.click();setBugMsg("Downloaded diagnostic .json file!")}catch(e){setBugMsg("Download failed")}};
  return html`<div class="fixed inset-0 z-50 bg-black/80 overflow-y-auto p-3 flex items-start justify-center" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 48px)",paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 32px)"}}>
   <div class="w-full max-w-md hd-card-crim p-0 overflow-hidden">
    <div class="hd-stripe-crim"></div>
    <div class="p-4 space-y-3">
     <div class="flex items-center justify-between gap-2">
      <div><div class="hd-mono text-[9px] font-extrabold text-[#ff2a4b] uppercase tracking-widest">// PUBLIC ALPHA LOG</div><h2 class="hd-disp text-2xl text-[#f4f1ea] leading-none mt-0.5">Report Bug / Feedback</h2></div>
      <button onClick=${()=>setBugOpen(false)} class="hd-btn px-2.5 py-1 text-[10px] font-black">CLOSE</button>
     </div>
     <div class="flex flex-wrap gap-1.5">${cats.map(c=>html`<button onClick=${()=>setBugCat(c)} class="px-2 py-1 text-[9px] font-black uppercase border-2" style=${bugCat==c?{background:"#ff2a4b",color:"#fff",borderColor:"#000",borderRadius:"2px"}:{background:"#09090b",color:"#c7c3b9",borderColor:"#2f2f3d",borderRadius:"2px"}}>${c}</button>`)}</div>
     <textarea rows="3" value=${bugNote} onInput=${e=>setBugNote(e.target.value)} placeholder="What happened? Steps to reproduce, screen, or balance feedback..." class="w-full p-2.5 text-xs border-2 bg-[#09090b] text-[#f4f1ea] border-[#2f2f3d] focus:border-[#d9ff00] outline-none"></textarea>
     <button onClick=${()=>setBugShowJson(v=>!v)} class="hd-mono text-[9px] font-bold text-[#00e5ff] underline">${bugShowJson?"Hide":"Preview"} Diagnostic JSON (${(payload.breadcrumbs||[]).length} events, ${(payload.errors||[]).length} errs)</button>
     ${bugShowJson&&html`<pre class="bg-[#09090b] border border-[#2f2f3d] p-2 text-[9px] hd-mono text-[#c7c3b9] max-h-36 overflow-auto whitespace-pre-wrap break-all">${jsonStr}</pre>`}
     ${bugMsg&&html`<div class="bg-[#09090b] border-2 border-[#38e88c] p-2 hd-mono text-[10px] text-[#38e88c] font-bold">${bugMsg}</div>`}
     <div class="grid gap-2">
      <button onClick=${doSend} class="w-full hd-cta py-2.5 text-xs font-black">Send Report</button>
      <div class="grid grid-cols-2 gap-2">
       <button onClick=${doCopy} class="hd-btn py-2 text-[10px] font-black">Copy JSON</button>
       <button onClick=${doDl} class="hd-btn py-2 text-[10px] font-black">Download .json</button>
      </div>
     </div>
    </div>
   </div>
  </div>`};
 BZ.el=html`<${React.Fragment}>${Busy()}${ProfModal()}${CmpModal()}${NegModal()}${BugModal()}<//>`;
 useEffect(()=>{if(typeof HD_TELEM!="undefined"&&HD_TELEM.track)HD_TELEM.track("screen_view",{scr})},[scr]);
 const G=useRef(null),acc=useRef(0),cv=useRef(null),PR=useRef(null);PR.current=prep;
 const go=(n=no)=>{if(ROSTER.length<3)ensureValidRoster();let pp=prep;const bns=curBans();if(pp.some(x=>!x.ch||bns.includes(x.ch))||new Set(pp.map(x=>x.ch)).size<3){const a=autoPick(cfg,bns);pp=pp.map((x,i)=>({...x,ch:a[i]}));setPrep(pp)}G.current=newMatch({...cfg,comp:deriveComp(pp.map(x=>x.ch)),prep:pp.map(p=>({...p}))},n,SE.br&&ourLb()?ourLb().names:undefined);acc.current=0;setPaused(false);setRep(false);setNavOpen(false);setScr("match")};
 const goScrim=mapId=>{if(ROSTER.length<3)ensureValidRoster();if(SE.ss&&SE.ss.camp&&SE.ss.camp.scrimDone){setScrimMsg("Scrim already completed this camp");return}const a=autoPick(cfg,[]),pp=prep.map((x,i)=>({...x,ch:x.ch||a[i]}));G.current=newMatch({...cfg,mapId,scrim:true,comp:deriveComp(pp.map(x=>x.ch)),prep:pp.map(p=>({...p}))},1);acc.current=0;setPaused(false);setRep(false);setNavOpen(false);setScr("match")};
 const simQuals=()=>{if(!SE.br||SE.br.stage!="sq")return;if(ROSTER.length<3)ensureValidRoster();heavy(()=>{SFX.muteSim=true;try{let curP=PR.current,curN=no,guard=0;
  while(SE.br&&SE.br.stage=="sq"&&!SE.done&&!(SE.ss&&SE.ss.camp&&SE.ss.camp.left>0)&&guard++<6){
   const bns=curBans();if(curP.some(x=>!x.ch||bns.includes(x.ch))||new Set(curP.map(x=>x.ch)).size<3){const a=autoPick(cfg,bns);curP=curP.map((x,i)=>({...x,ch:a[i]}))}
   const g=newMatch({...cfg,comp:deriveComp(curP.map(x=>x.ch)),prep:curP.map(p=>({...p}))},curN,ourLb()?ourLb().names:undefined);
   let t=0;while(!g.over&&t++<4000)tick(g);curP=endGame(g,curP);curN++}
  setPrep(curP);setHist([...SE.hist]);setTbl({...SE.tbl});setNo(curN);
  const ph=SE.done?"off":(SE.ss&&SE.ss.camp&&SE.ss.camp.left>0?"camp":"prep");persist(ph,curN,curP);setScr(ph)}finally{SFX.muteSim=false}})};
 const end=()=>{const g=G.current;if(g&&g.over&&!g.rec){g.rec=1;
  if(g.scrim){const r=finishScrim(g);setScrimMsg(r.msg);persist("camp",no,PR.current);LAST.b=analysis(g,{done:false,myRank:g.sq[0].place,n:20,ctot:0});LAST.no=1;setRep(true);force();return}
  heavy(()=>{const np=endGame(g,PR.current);setPrep(np);setHist([...SE.hist]);setTbl({...SE.tbl});const ph=SE.done?"off":(SE.ss&&SE.ss.camp&&SE.ss.camp.left>0?"camp":"prep");persist(ph,SE.done?g.no:g.no+1,np);{const tt=Object.entries(SE.tbl).map(([n,o])=>({n,...o})).sort(cmpR);LAST.b=analysis(g,{done:SE.done,myRank:tt.findIndex(r=>r.n==ORG.name)+1,n:tt.length,ctot:SE.hist.reduce((a,h)=>a+h.pts,0)});LAST.no=g.no}setRep(true)})}};
 useEffect(()=>{if(scr!="match"||paused)return;const id=setInterval(()=>{const g=G.current;if(!g||g.over)return;acc.current+=sp*.6;while(acc.current>=1&&!g.over){tick(g);acc.current--}
  if(autoSlow&&sp>=4&&!g._slowed&&!g.over&&g.sq[0].alive){const al=g.sq.filter(q=>q.alive).length;if((g.ring.ph>=3&&al<=6)||(SE.mp.includes(ORG.name)&&al<=5)){g._slowed=1;setSp(1);g.toast={tag:"\u23F1 ENDGAME CLUTCH",txt:"Auto-slowed to 1x for Ring "+(g.ring.ph+1)+" ("+al+" left)!",c:"#38bdf8",until:g.t+18}}}
  force();end()},100);return()=>clearInterval(id)},[scr,paused,sp,autoSlow]);
 useEffect(()=>{if(scr=="match"&&cv.current&&G.current)draw(cv.current,G.current,mapLbl)});
 useEffect(()=>{if(scr!="broadcast"||bcPaused||profId||profObj||cmpIds)return;const bc0=buildBroadcast(bcKind),bLen=bc0&&bc0.beats?bc0.beats.length:4;const id=setInterval(()=>{setBcProg(p=>{if(p+2.5>=100){if(bcBeat<bLen-1){setBcBeat(b=>{const nb=Math.min(bLen-1,b+1);setChatVis(Math.min(6,nb+2));return nb});return 0}return 100}return p+2.5})},100);return()=>clearInterval(id)},[scr,bcKind,bcBeat,bcPaused,profId,profObj,cmpIds]);
 useEffect(()=>{if((scr!="camp"&&scr!="prep")||!SE.ss||SE.done)return;
  if(!SE.ss.bcSeen)SE.ss.bcSeen={s1:false,s2:false,lcq:false,gc:false};
  const atPhaseStart=scr=="prep"&&!(SE.ss.camp&&SE.ss.camp.left>0)&&SE.br&&SE.br.g===0&&(SE.br.stage=="sq"||SE.br.stage=="group");
  if(atPhaseStart&&!(ORG.set&&ORG.set.skipBc)&&!SE.ss.bcSeen[SE.ss.phase]){SE.ss.bcSeen[SE.ss.phase]=true;persist("prep",no,prep);openBroadcast(phaseBcKind(SE.ss.phase),"prep")}
  else if(scr=="prep"&&needsPhaseVote()){
   const sigs=new Set(ROSTER.flatMap(p=>effSigs(p)));
   const defBan=(CH.find(c=>!sigs.has(c.id))||CH[0]).id;
   const bestMap=[0,1,2].sort((a,b)=>mapFamOf(b)-mapFamOf(a))[0]||0;
   setVBan(defBan);setVOrd(bestMap);setVRes(null);setVRev(0);setScr("vote")}},[scr,no]);
 useEffect(()=>{if(scr!="vote"||!vRes)return;if(vRev>=vRes.ballots.length)return;
  const step=Math.max(1,Math.ceil(vRes.ballots.length/18));
  const id=setTimeout(()=>setVRev(v=>Math.min(vRes.ballots.length,v+step)),60);
  return()=>clearTimeout(id)},[scr,vRes,vRev]);
 const inst=()=>{const g=G.current;SFX.muteSim=true;try{let n=0;while(!g.over&&n++<4000)tick(g)}finally{SFX.muteSim=false}force();end()};
 const set=(k,v)=>{if(k=="poi")rememberMapPoi(curMap(no).id,v);setCfg(c=>({...c,[k]:v}))};
 useEffect(()=>{if(scr!="prep")return;const mid=curMap(no).id,mem=ORG.mapPoi&&typeof ORG.mapPoi[mid]=="number"?ORG.mapPoi[mid]:null;if(mem!=null)setCfg(c=>c.poi==mem?c:{...c,poi:mem})},[no,scr]);
 const dcomp=prep.every(x=>x.ch)?deriveComp(prep.map(x=>x.ch)):cfg.comp,syn=synergy({...cfg,comp:dcomp}),total=hist.reduce((a,h)=>a+h.pts,0),best=hist.length?hist.reduce((a,h)=>h.pts>a.pts?h:a,hist[0]):null;
 const tr=Object.entries(tbl).map(([n,o])=>({n,...o})).sort((a,b)=>b.pts-a.pts||b.wins-a.wins||b.kills-a.kills),myRank=tr.findIndex(r=>r.n==ORG.name)+1,ctot=total,c6=mode=="c6",lim=c6?6:8,done=SE.done,champ=SE.champ,you=hist.length>0;
 const cbOf=k=>SE.ss&&SE.ss.buff&&SE.ss.buff[k]?SE.ss.buff[k]:0;
 const ef=(i,k)=>{const x=prep[i]||{d:"none",f:60},dr=DR[x.d],q=ROSTER[i];if(!q)return 70;if(k=="agg")return q.agg;return Math.round(Math.min(110,cl(q[k]*(.9+(x.f+(x.d=="rec"?10:0))*.002)*sgm(q,x),1,100)+(drb(dr,k))+cbOf(k)))};
 const eb=(i,k)=>{const dr=DR[(prep[i]||{d:"none"}).d];return drb(dr,k)+cbOf(k)};
 const hasCamp=!SE.done&&!!(SE.ss&&SE.ss.camp&&SE.ss.camp.left>0);
 const resetSeries=()=>heavy(()=>{seriesReset();setHist([]);setTbl({});setNo(1);setPrep([{d:"none",f:60},{d:"none",f:60},{d:"none",f:60}]);setRep(false);setShowSt(false);setNavOpen(false);setScr(SE.ss&&SE.ss.camp&&SE.ss.camp.left>0?"camp":"prep")});
 const stBetween=!!(SE.br&&SE.br.g==0&&SE.br.prev&&!SE.br.done);
 const stL=SE.br&&ourLb();
 const stRows=stBetween&&bv!="prev"?(stL?stL.names.map(n=>({n,...(stL.tbl[n]||{pts:0,kills:0,wins:0,gp:0})})).sort(cmpR):[]):tr;
 const stTitle=SE.br?(stBetween&&bv!="prev"?"Up Next: "+nxt()+" (0 Games)":brTag()):c6?"Circuit Standings":"Series Leaderboard";
 const stCut=SE.br&&!(stBetween&&bv=="prev")?cutAt(SE.br):0;
 const stModal=showSt&&html`<div class="fixed inset-0 z-[60] bg-black/80 overflow-y-auto p-3" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 64px)",paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 32px)"}}><div class="max-w-md mx-auto rounded-2xl bg-slate-900 border border-slate-600 p-3 space-y-2"><div class="flex items-center justify-between"><div class="flex items-center gap-2 text-amber-300 font-extrabold text-sm"><${Icon} n="trophy" c="w-5 h-5"/>${stTitle}</div><button onClick=${()=>setShowSt(false)} class="text-xs text-slate-400 px-2 py-1">Close</button></div>${SE.br&&brHud()}${stBetween&&html`<div class="flex gap-1"><button onClick=${()=>setBv("next")} class=${"flex-1 rounded py-1 text-[11px] font-bold "+(bv!="prev"?"bg-amber-400 text-slate-900":"bg-slate-800 text-slate-300")}>Up Next</button><button onClick=${()=>setBv("prev")} class=${"flex-1 rounded py-1 text-[11px] font-bold "+(bv=="prev"?"bg-amber-400 text-slate-900":"bg-slate-800 text-slate-300")}>Completed</button></div>`}<div class="text-[11px] text-slate-400">${c6?"Game "+hist.length+" of "+lim+" played":"Season: "+hist.length+" game(s) played"}${you?" / You: #"+myRank+", "+ctot+" Circuit Pts":""}</div>${stRows.length?html`<div class="text-[11px]"><div class="grid grid-cols-[1.5rem_1fr_2.5rem_2rem_2rem_2.5rem] gap-1 text-slate-500 px-1"><span>#</span><span>Squad</span><span class="text-right">Pts</span><span class="text-right">W</span><span class="text-right">K</span><span class="text-right">PPG</span></div>${stRows.map((r,i)=>html`<div class=${"grid grid-cols-[1.5rem_1fr_2.5rem_2rem_2rem_2.5rem] gap-1 px-1 py-1 border-t border-slate-800 "+(stCut&&i==stCut?"border-t-2 !border-amber-400 ":"")+(r.n==ORG.name?"font-bold":"")} style=${r.n==ORG.name?{background:ORG.c+"22",color:ORG.c}:{}}><span>${i+1}</span><span class="truncate">${r.n==ORG.name?"YOU - ":""}${r.n}${SE.mp.includes(r.n)?" [MP]":""}</span><span class="text-right">${r.pts}</span><span class="text-right">${r.wins}</span><span class="text-right">${r.kills}</span><span class="text-right">${(r.pts/(r.gp||1)).toFixed(1)}</span></div>`)}</div>`:html`<div class="text-xs text-slate-400 py-4 text-center">No games played yet. Standings build as matches finish.</div>`}${SE.ss&&html`<button onClick=${()=>{setShowSt(false);setBsv("bids");setScr("bracket")}} class="w-full rounded-xl bg-slate-800 py-2 text-xs font-bold">Regional Qualification / Bids</button>`}${(done||hist.length>0)&&html`<button onClick=${resetSeries} class="w-full rounded-xl bg-slate-800 py-2 text-xs font-bold">${done?"Start Next Series / Reset Standings":"Reset Standings"}</button>`}</div></div>`;

 const PT={paddingTop:"calc(env(safe-area-inset-top,0px) + 56px)",paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 24px)"},SB={paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 16px)"},cr=ORG.career;
 const isSel=id=>sel.igl==id||sel.c1==id||sel.c2==id;
 const toggleSel=f=>{if(!f)return;setSel(x=>{if(f.role=="IGL")return{...x,igl:x.igl==f.id?null:f.id};if(x.c1==f.id)return{...x,c1:null};if(x.c2==f.id)return{...x,c2:null};if(!x.c1)return{...x,c1:f.id};if(!x.c2)return{...x,c2:f.id};return{...x,c2:f.id}})};
 const openDraft=k=>{setSel(k=="off"?selFrom(ORG.own):{igl:null,c1:null,c2:null});setErr("");setNegMsg("");setPoachMsg("");setRep(false);setShowSt(false);setNavOpen(false);setScr(k)};
 const begin=()=>heavy(()=>{const n=safeName(nm),reg=REGS.includes(md)?md:"NA";Object.assign(ORG,freshOrg({name:n,wSeed:pwRef.current.seed,c:col,mode:"season",region:reg,bank:120,set:{...setForm}}));seriesReset();initSaveVariance();setBReg("");setMode("season");openDraft("draft")});
 const launchTaken=(opts)=>heavy(()=>{takeOverFranchise({...opts,previewWorld:pwRef.current});setBReg("");setHist([]);setTbl({});setNo(1);const np=newPrep(65);setPrep(np);setMode("season");setCampTab("train");const ph=SE.ss&&SE.ss.camp&&SE.ss.camp.left>0?"camp":"prep";if(SE.ss)SE.ss.bcSeen={s1:false,s2:false,lcq:false,gc:false};persist(ph,1,np);setScr(ph)});
 const startTakeover=()=>{const reg=REGS.includes(md)?md:"NA";launchTaken({orgName:takeOrg,region:reg,customName:rebrand?nm:"",color:col,set:{...setForm}})};
 const quick=()=>{const reg=REGS.includes(md)?md:"NA";launchTaken({orgName:"",region:reg,customName:"",color:col,set:{...setForm}})};
 const lock=()=>{const off=scr=="off",useP=off&&ORG.mode=="season"&&SE.ss&&SE.ss.off;const ids=selIds(sel);const e=useP?lockPortalRoster(ids):lockRoster(ids);if(e){setErr(e);return}
  const pb=useP&&SE.ss.off.pb,rb0=useP?(SE.ss.off.restB||0):0;
  heavy(()=>{if(off&&ORG.mode=="season"){ORG.season++;ORG.tp=(ORG.tp||0)+6+coachRepInfo().tp;ORG.sznCrowns=0}ORG.tpUndo={};seriesReset();if(pb&&SE.ss)SE.ss.buff={iq:2,com:2};setHist([]);setTbl({});setNo(1);setRep(false);setCampTab("train");const f0=off?Math.min(100,75+rb()+rb0+(pb?10:0)):60,np=newPrep(f0);setPrep(np);setMode(ORG.mode);const ph=SE.ss&&SE.ss.camp&&SE.ss.camp.left>0?"camp":"prep";if(SE.ss)SE.ss.bcSeen={s1:false,s2:false,lcq:false,gc:false};persist(ph,1,np);setScr(ph)})};
 const spend=selIds(sel).filter(i=>i&&!ORG.own.includes(i)).reduce((t,i)=>{const n=scr=="off"&&SE.ss&&SE.ss.off&&SE.ss.off.neg[i],f=findFA(i);return t+(n&&n.st=="accepted"?n.deal:f?fc(f):0)},0),rem=ORG.bank-spend;
 const selFs=selIds(sel).map(i=>i&&findFA(i)).filter(Boolean);
 const SV=(scr=="menu"||scr=="slots"||scr=="career")?readSaves():{v:4,slots:[null,null,null],last:null};
 const enter=c=>{if(c.phase!="off"&&ROSTER.length<3)ensureValidRoster();setNo(c.no);setPrep(c.prep);setHist([...SE.hist]);setTbl({...SE.tbl});setMode(ORG.mode);setBReg("");setRep(false);setShowSt(false);setNavOpen(false);if(c.phase=="off")openDraft("off");else if(c.phase=="camp"&&SE.ss&&SE.ss.camp&&SE.ss.camp.left>0)setScr("camp");else setScr("prep")};
 const navGo=(sc,opt)=>{setShowSt(false);setNavOpen(false);if(opt&&opt.bsv)setBsv(opt.bsv);if(opt&&opt.pt)setPrepTab(opt.pt);if(sc=="off")openDraft("off");else setScr(sc)};
 const orgInit=(ORG.name||"GR").split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase()||"GR";
 const debPending=hasCamp&&!!(SE.ss.camp.deb&&!SE.ss.camp.deb.done);
 const vodBadge=(hasCamp?SE.ss.camp.left:0)+(debPending?1:0);
 const CoachTip=(k,title,body,savePh)=>{if(ORG.tips&&ORG.tips[k])return null;
  const dismiss=()=>{if(!ORG.tips)ORG.tips={};ORG.tips[k]=true;if(savePh)persist(savePh,no,prep);force()};
  return html`<div class="rounded-xl bg-sky-950/60 border border-sky-400/45 px-3 py-2 flex items-start justify-between gap-2 text-[11px]">
   <div class="min-w-0"><b class="text-sky-300">\u{1F4A1} ${title}:</b> <span class="text-slate-200">${body}</span></div>
   <button onClick=${dismiss} class="rounded bg-sky-500/20 border border-sky-400/40 px-2 py-0.5 text-[10px] font-bold text-sky-200 shrink-0">Got it</button>
  </div>`};
 const SocialFeedCard=(ctx,maxShow=4)=>{const posts=mkSocialFeed(ctx);if(!posts||!posts.length)return null;const show=posts.slice(0,maxShow||posts.length);
  const reply=(idx,ch)=>{const r=replySocial(ctx,idx,ch);if(r.ok)persist(ctx=="off"?"off":"camp",no,prep);force()};
  const bCol=b=>b=="RIVAL"?"#ff2a4b":b=="INSIDER"?"#00e5ff":b=="CASTER"?"#facc15":"#38e88c";
  return html`<div class="hd-card p-0 overflow-hidden" style=${{borderColor:"#f4f1ea",boxShadow:"4px 4px 0 #000"}}>
   <div class="px-3 py-2 flex items-center justify-between border-b-2 border-[#2f2f3d]" style=${{background:"#09090b"}}>
    <span class="hd-disp text-base text-[#d9ff00] leading-none">HOTDROP FEED // SOCIAL BANTER</span>
    <span class="hd-stamp hd-mono px-1.5 py-0.5 text-[8px] font-black" style=${{background:"#ff2a4b",color:"#fff"}}><span>${ctx=="off"?"PORTAL":"CAMP"}</span></span>
   </div>
   <div class="p-2.5 space-y-2">${show.map((p,i)=>html`<div class="bg-[#09090b] border-2 border-[#2f2f3d] p-2.5 space-y-1.5" style=${{borderRadius:"2px"}}>
    <div class="flex items-center justify-between gap-2">
     <div class="flex items-center gap-1.5 min-w-0">
      <span class="px-1 py-0.5 hd-mono text-[8px] font-black text-[#09090b] shrink-0" style=${{background:bCol(p.badge),borderRadius:"2px"}}>${p.badge}</span>
      <span class="text-[11px] font-black text-[#f4f1ea] truncate">${p.name}</span>
      <span class="hd-mono text-[9px] text-slate-400 truncate">${p.handle}</span>
     </div>
     <span class="hd-mono text-[8px] font-bold text-slate-500 shrink-0">${p.tag}</span>
    </div>
    <div class="text-[11px] text-[#e6e2d8] leading-snug">${p.txt}</div>
    <div class="flex items-center gap-3 hd-mono text-[9px] text-slate-500"><span>\u2665 ${p.likes}</span><span>\u21bb ${p.rts}</span></div>
    ${p.replied?html`<div class="border-l-4 border-[#38e88c] bg-[#14141b] px-2 py-1 hd-mono text-[10px] text-[#38e88c] font-bold">\u2705 ${p.res}</div>`
    :html`<div class="grid grid-cols-3 gap-1">${[["cook","Cook Back","#ff2a4b"],["meme","Meme / Ratio","#00e5ff"],["classy","Classy GG","#38e88c"]].map(([k,lbl,col])=>html`<button onClick=${()=>reply(i,k)} class="py-1.5 px-1 text-[9px] font-black uppercase border-2 bg-[#14141b]" style=${{borderColor:col,color:col,borderRadius:"2px"}}>${lbl}</button>`)}</div>`}
   </div>`)}</div>
  </div>`};
 const TutBanner=curScr=>{const T=ORG.tut;if(!T||T.done)return null;const idx=TUT_STEPS.findIndex(x=>x.scr==curScr);const stepIdx=idx>=0?idx:Math.min(TUT_STEPS.length-1,T.step||0);if(curScr=="match"&&T.step>3)return null;const st=TUT_STEPS[stepIdx];if(!st)return null;
  const ph=SE.done?"off":hasCamp?"camp":"prep";
  const tutNext=()=>{const nx=Math.max((T.step||0),stepIdx)+1;if(nx>=TUT_STEPS.length){ORG.tut={step:TUT_STEPS.length,done:true,skipped:false}}else{ORG.tut={step:nx,done:false,skipped:false}}if(SE.ss)persist(ph,no,prep);if(typeof HD_TELEM!="undefined")HD_TELEM.track("tutorial_event",{act:"next",step:stepIdx+1});force()};
  const tutSkip=()=>{ORG.tut={step:TUT_STEPS.length,done:true,skipped:true};if(SE.ss)persist(ph,no,prep);if(typeof HD_TELEM!="undefined")HD_TELEM.track("tutorial_event",{act:"skip",step:stepIdx+1});force()};
  return html`<div class="hd-card p-0 overflow-hidden" style=${{borderColor:"#00e5ff",boxShadow:"4px 4px 0 #d9ff00"}}>
   <div class="hd-stripe-cyan"></div>
   <div class="p-2.5 flex flex-col gap-2">
    <div class="flex items-start justify-between gap-2">
     <div class="min-w-0">
      <div class="hd-mono text-[9px] font-extrabold text-[#00e5ff] tracking-widest uppercase">COACH TUTORIAL \u2022 ${st.t}</div>
      <div class="text-[11px] text-[#f4f1ea] leading-snug mt-0.5">${st.b}</div>
     </div>
     <button onClick=${tutSkip} class="hd-mono text-[9px] font-bold text-slate-400 hover:text-[#ff2a4b] underline shrink-0">Skip Tutorial</button>
    </div>
    <div class="flex items-center justify-between gap-2">
     <div class="flex gap-1">${TUT_STEPS.map((_,j)=>html`<span class="w-4 h-1.5" style=${{background:j<stepIdx?"#38e88c":j==stepIdx?"#d9ff00":"#2f2f3d"}}></span>`)}</div>
     <button onClick=${tutNext} class="hd-cta px-3 py-1 text-[10px] font-black">${stepIdx>=TUT_STEPS.length-1?"Got It":"Next"}</button>
    </div>
   </div>
  </div>`};
 const RunScoreCard=()=>{const rs=calcRunScore();const gc=rs.grade.startsWith("S")?"#d9ff00":rs.grade=="A"?"#38e88c":rs.grade=="B"?"#00e5ff":"#ff2a4b";
  return html`<section class="hd-card p-3 space-y-2" style=${{borderColor:gc,boxShadow:"4px 4px 0 "+gc}}>
   <div class="flex items-center justify-between gap-2">
    <div><div class="hd-mono text-[9px] font-extrabold tracking-widest text-slate-400 uppercase">// REPLAYABILITY SCORE</div><div class="hd-disp text-2xl text-[#f4f1ea] leading-none mt-0.5">${rs.total}<span class="text-sm text-slate-400"> / 100</span></div></div>
    <span class="hd-stamp px-3 py-1 text-lg font-black" style=${{background:gc,color:"#09090b"}}><span>${rs.grade}</span></span>
   </div>
   <div class="grid grid-cols-2 gap-2">${rs.pillars.map(p=>html`<div class="bg-[#09090b] border border-[#2f2f3d] p-2 space-y-1">
    <div class="flex items-center justify-between hd-mono text-[9px] font-bold"><span class="text-[#c7c3b9] uppercase">${p.n}</span><span style=${{color:gc}}>${p.v}/${p.max}</span></div>
    <div class="h-1.5 bg-[#14141b] border border-[#2f2f3d]"><div class="h-full" style=${{width:Math.round((p.v/p.max)*100)+"%",background:gc}}></div></div>
    <div class="hd-mono text-[8px] text-slate-500 truncate">${p.d}</div>
   </div>`)}</div>
  </section>`};
 const PressCard=ctx=>{const P=SE.ss&&SE.ss.press;if(!P)return null;const phL=P.ph=="gc"?"Post-Championship":P.ph=="s2"?"Post-Split 2":"Post-Split 1";
  return html`<div class="hd-card p-0 overflow-hidden" style=${{borderColor:"#00e5ff",boxShadow:"4px 4px 0 #00e5ff"}}>
   <div class="hd-stripe-cyan"></div>
   <div class="p-3 space-y-2">
    <div class="flex items-center justify-between gap-2"><span class="hd-disp text-base text-[#00e5ff] leading-none">\ud83c\udfa4 ${phL} PRESS SCRUM</span><span class="hd-mono text-[9px] font-bold text-slate-400 shrink-0">${P.rep} \u2022 ${P.outlet}</span></div>
    <div class="text-[11px] text-[#f4f1ea] italic leading-snug bg-[#09090b] border-l-4 border-[#00e5ff] px-2.5 py-1.5">"${P.q}"</div>
    ${P.done?html`<div class="bg-[#09090b] border-2 border-[#38e88c] p-2 hd-mono text-[10px] text-[#38e88c] font-bold">\u2705 ${P.res}</div>`
    :html`<div class="grid grid-cols-3 gap-1.5">${[["trash","Trash Talk","+1.8K Fans/+Heat"],["protect","Shield Squad","+6 Morale"],["corp","Clean PR","+$3k Goodwill"]].map(([k,t,d])=>html`<button onClick=${()=>{resolvePress(k);persist(ctx||"camp",no,prep);force()}} class="border-2 border-[#2f2f3d] bg-[#09090b] p-1.5 text-left hover:border-[#d9ff00]" style=${{borderRadius:"2px"}}><div class="text-[10px] font-black uppercase text-[#f4f1ea]">${t}</div><div class="hd-mono text-[8px] text-slate-400">${d}</div></button>`)}</div>`}
   </div>
  </div>`};
 const DramaCard=ctx=>{const list=(SE.ss&&Array.isArray(SE.ss.drama)?SE.ss.drama:[]).map((d,i)=>({d,i})).filter(x=>!x.d.done).slice(0,1);
  if(!list.length)return null;const {d,i}=list[0];
  return html`<div class="hd-card-crim p-0 overflow-hidden">
   <div class="hd-stripe-crim"></div>
   <div class="p-3 space-y-2">
    <div class="flex items-center justify-between gap-2"><span class="hd-disp text-base text-[#ff2a4b] leading-none truncate">\ud83d\udd25 ${d.t}</span><span class="hd-stamp px-1.5 py-0.5 text-[9px] font-black text-white shrink-0" style=${{background:"#ff2a4b"}}><span>TRENDING</span></span></div>
    <div class="text-[11px] text-[#f4f1ea] leading-snug">${d.b}</div>
    <div class="grid gap-1.5">${[["a",d.a],["b",d.bL],["c",d.cL]].map(([k,lbl])=>html`<button onClick=${()=>{resolveDrama(i,k);persist(ctx||"camp",no,prep);force()}} class="w-full text-left border-2 border-[#2f2f3d] bg-[#09090b] px-2.5 py-2 text-[10px] font-black text-[#f4f1ea] hover:border-[#ff2a4b]" style=${{borderRadius:"2px",boxShadow:"2px 2px 0 #000"}}>${lbl}</button>`)}</div>
   </div>
  </div>`};
 const AcadCard=ctx=>{const list=(ORG.acad||[]).map(id=>findFA(id)).filter(Boolean),cap=acadCap(),alv=ORG.fac.acad||1;
  return html`<div class="rounded-xl hd-card border-cyan-500/45 p-3 space-y-2.5">
   <div class="flex items-center justify-between gap-2"><div><div class="text-xs font-extrabold text-cyan-300">Academy Talent Lab (${list.length}/${cap})</div><div class="text-[10px] text-slate-400">Lab Lv.${alv} • Passive split growth • $0k Promote From Within</div></div>${alv<3&&html`<button onClick=${()=>{if(buyFac("acad")){persist(ctx||"camp",no,prep);setAcadMsg("Upgraded Academy Talent Lab to Lv."+(alv+1)+"!");force()}else setAcadMsg("Need $"+facCost(alv)+"k for Academy Lv."+(alv+1))}} class="rounded bg-cyan-400 text-slate-950 px-2 py-1 text-[9px] font-black shrink-0">Lv.${alv+1} $${facCost(alv)}k</button>`}</div>
   ${acadMsg&&html`<div class="rounded bg-slate-900 border border-slate-700 p-1.5 text-[10px] font-bold text-amber-300">${acadMsg}</div>`}
   ${list.length?list.map(f=>{const ep=effPlayer(f),dv=DEV_T[devOf(f)],sellFee=cl(Math.round((ep.ovr-55)*.9+(devOf(f)=="star"?10:devOf(f)=="up"?5:0)),8,42),compat=ROSTER.filter(st=>(st.role=="IGL")==(f.role=="IGL")),needSlot=f.role=="IGL"?!ORG.own.some(i=>findFA(i)?.role=="IGL"):ORG.own.filter(i=>findFA(i)?.role!="IGL").length<2;
    return html`<div class="rounded-lg bg-slate-900/90 border border-slate-800 p-2 space-y-1.5 text-[11px]">
     <div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2 min-w-0"><button onClick=${()=>openProf(f.id)} class="shrink-0"><${Avatar} p=${f} sz=${36} own=${true}/></button><div class="min-w-0"><div class="flex items-center gap-1.5"><button onClick=${()=>openProf(f.id)} class="font-bold hover:underline truncate" style=${{color:RC[f.role]}}>${f.n}</button><${OvrPill} v=${ep.ovr}/></div><div class="text-[9px] text-slate-400">${f.role} • Age ${ageOf(f)} • <b style=${{color:dv.c}}>${dv.n}</b></div></div></div>
      <button onClick=${()=>{const r=sellAcadProspect(f.id);setAcadMsg(r.msg);persist(ctx||"camp",no,prep);force()}} class="rounded bg-emerald-800 text-white px-2 py-1 text-[9px] font-extrabold shrink-0">Sell +$${sellFee}k</button>
     </div>
     <div class="flex flex-wrap gap-1">
      ${needSlot?html`<button onClick=${()=>{const r=promoteFromAcad(f.id,"starter");setAcadMsg(r.msg);if(ctx=="off"&&r.ok)setSel(selFrom(ORG.own));persist(ctx||"camp",no,prep);force()}} class="rounded bg-amber-400 text-slate-900 px-2 py-1 text-[9px] font-extrabold">Promote Starter ($0k)</button>`
      :compat.map(st=>html`<button onClick=${()=>{const r=promoteFromAcad(f.id,"starter",st.id);setAcadMsg(r.msg);if(ctx=="off"&&r.ok)setSel(selFrom(ORG.own));persist(ctx||"camp",no,prep);force()}} class="rounded bg-amber-400 text-slate-900 px-2 py-1 text-[9px] font-extrabold">Swap for ${st.n} ($0k)</button>`)}
      ${!ORG.bench&&html`<button onClick=${()=>{const r=promoteFromAcad(f.id,"bench");setAcadMsg(r.msg);persist(ctx||"camp",no,prep);force()}} class="rounded bg-sky-700 text-white px-2 py-1 text-[9px] font-bold">To Bench ($0k)</button>`}
     </div>
    </div>`})
   :html`<div class="text-[10px] text-slate-400">No youth prospects yet. Use Scouting Dept → Prospect Discovery to uncover 18–20 yr olds and sign them cheap!</div>`}
   ${list.length<cap&&(()=>{const youth=allFA().filter(f=>!ORG.own.includes(f.id)&&ORG.bench!=f.id&&!(ORG.acad||[]).includes(f.id)&&!(ORG.signed&&ORG.signed[f.id])&&(ageOf(f)<=22||f.disc||f.rookSzn)).sort((a,b)=>(b.disc?1:0)-(a.disc?1:0)||ovr(b)-ovr(a)).slice(0,4);
    return youth.length?html`<div class="space-y-1 pt-1 border-t border-slate-800"><div class="text-[9px] font-extrabold text-cyan-300 uppercase">Youth & Scouted Signups</div>${youth.map(y=>{const fee=Math.max(4,Math.round(fc(y)*.35));return html`<div class="flex items-center justify-between gap-2 text-[10px] bg-slate-950/70 rounded px-2 py-1"><span class="truncate"><button onClick=${()=>openProf(y.id)} class="font-bold hover:underline" style=${{color:RC[y.role]}}>${y.n}</button> (${y.role}, ${Math.round(ovr(y))} OVR, Age ${ageOf(y)})${y.disc&&html` <b class="text-cyan-300">★</b>`}</span><button onClick=${()=>{const r=signToAcad(y.id);setAcadMsg(r.msg);persist(ctx||"camp",no,prep);force()}} class="rounded bg-cyan-600 text-white px-2 py-0.5 text-[9px] font-extrabold shrink-0">Sign $${fee}k</button></div>`})}</div>`:""})()}
  </div>`};
 const BoardCard=()=>{const rep=coachRepInfo(),bd=ORG.board&&ORG.board.szn==(ORG.season||1)?ORG.board:null;
  return html`<div class="rounded-xl hd-card border-amber-400/40 p-3 space-y-2 text-[11px]">
   <div class="flex items-center justify-between gap-2">
    <div><div class="text-[10px] font-extrabold uppercase tracking-wider" style=${{color:rep.c}}>Coach Rep Lv.${rep.lv} \u2022 ${rep.n}</div><div class="text-[10px] text-slate-400">${rep.tp||rep.lev?"+"+rep.tp+" TP/szn \u2022 +"+Math.round(rep.lev*100)+"% Portal Leverage":"Hit 2/2 Board Goals to level up Coach Rep"}</div></div>
    <span class="rounded-lg px-2 py-0.5 text-[10px] font-black text-slate-950 shrink-0" style=${{background:rep.c}}>LV.${rep.lv}</span>
   </div>
   ${bd&&html`<div class="border-t border-slate-800 pt-1.5 space-y-1">
    <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Season ${bd.szn} Owner Board Goals (${bd.tier=="super"?"Superteam":bd.tier=="contend"?"Contender":"Rebuild"})</div>
    <div class="flex items-center justify-between"><span class=${bd.done1?"text-emerald-300 font-bold":"text-slate-200"}>${bd.done1?"\u2705 ":"\u25cb "}${bd.g1.t}</span><span class="text-emerald-400 font-bold tabular-nums">+$${bd.g1.b}k</span></div>
    <div class="flex items-center justify-between"><span class=${bd.done2?"text-emerald-300 font-bold":"text-slate-200"}>${bd.done2?"\u2705 ":"\u25cb "}${bd.g2.t}</span><span class="text-emerald-400 font-bold tabular-nums">+$${bd.g2.b}k</span></div>
   </div>`}
  </div>`};
 const DebateBox=D=>{if(!D)return null;const lb=ORG.fac.lab-1;const pick=k=>{resolveVodDebate(k);persist(hasCamp?"camp":"prep",no,prep);force()};
  return html`<div class="rounded-xl hd-card border-amber-400/70 p-3 space-y-2">
   <div class="flex items-center justify-between"><div class="text-xs font-extrabold text-amber-300">${D.title}</div><span class="rounded-full px-2 py-0.5 text-[10px] font-bold text-white" style=${{background:D.done?"#047857":"#ef4444"}}>${D.done?"Resolved":"Needs Call"}</span></div>
   <div class="space-y-1.5">${D.lines.map(l=>{const sp=ROSTER.find(x=>x.n==l.n)||ROSTER.find(x=>x.role==l.r);return html`<div class="rounded-lg bg-slate-900/80 p-2 text-[11px] border-l-2 flex items-start gap-2" style=${{borderColor:RC[l.r]||"#94a3b8"}}>${sp&&html`<${Avatar} p=${sp} sz=${28} own=${true}/>`}<div class="min-w-0"><b style=${{color:RC[l.r]||"#fff"}}>${l.n} (${l.r}):</b> <span class="text-slate-300">"${l.txt}"</span></div></div>`})}</div>
   ${D.done?html`<div class="rounded-lg bg-slate-900 border border-slate-700 p-2 text-[11px] text-emerald-400 font-bold">${D.res}</div>`
   :html`<div class="grid gap-1.5">
    <button onClick=${()=>pick("back_a")} class="w-full text-left rounded-lg p-2 border border-slate-700 bg-slate-800/70 text-[11px]"><div class="font-bold text-slate-100">Back ${D.aName}</div><div class="text-[10px] text-slate-400">${D.aName} +10 Morale, ${D.bName} -8 Morale, ${D.aStat.toUpperCase()} +3</div></button>
    <button onClick=${()=>pick("back_b")} class="w-full text-left rounded-lg p-2 border border-slate-700 bg-slate-800/70 text-[11px]"><div class="font-bold text-slate-100">Back ${D.bName}</div><div class="text-[10px] text-slate-400">${D.bName} +10 Morale, ${D.aName} -8 Morale, ${D.bStat.toUpperCase()} +3</div></button>
    <button onClick=${()=>pick("mediate")} class="w-full text-left rounded-lg p-2 border border-amber-400 bg-amber-400/10 text-[11px]"><div class="font-bold text-amber-300">Mediate Team Compromise (Lab Lv.${ORG.fac.lab})</div><div class="text-[10px] text-slate-300">All +${5+lb*2} Morale, Comms +${2+lb}</div></button>
    <button onClick=${()=>pick("hard")} class="w-full text-left rounded-lg p-2 border border-slate-700 bg-slate-800/70 text-[11px]"><div class="font-bold text-slate-100">Hard Accountability ("Tape doesn't lie")</div><div class="text-[10px] text-slate-400">All -4 Morale, ${D.hardStat.toUpperCase()} +4</div></button>
   </div>`}</div>`};
 const TrainBox=(doneFlag,onDone,savePh)=>{const pool=[...ORG.own,...(ORG.bench?[ORG.bench]:[])].map(id=>findFA(id)).filter(Boolean);if(!pool.length)return null;
  const tp=typeof ORG.tp=="number"?ORG.tp:15,chGain=35+((ORG.fac.lab||1)-1)*15,chCost=tpCost(pool[0].id,"champ",CH[0].id);
  const doPlus=(pid,kind,tgt)=>{const r=trainPlayer(pid,kind,tgt);setTrMsg(r.msg);if(r.ok){if(onDone)onDone();persist(savePh,no,prep)}force()};
  const doMinus=(pid,k)=>{const r=undoTrainStat(pid,k);setTrMsg(r.msg);if(r.ok)persist(savePh,no,prep);force()};
  const statDefs=[["aim","Aim","#f87171"],["iq","IQ","#60a5fa"],["com","Comms","#34d399"],["clu","Clutch","#d9ff00"],["agg","Aggr","#fb923c"]];
  return html`<div class="rounded-xl hd-card border-sky-500/40 p-3 space-y-2.5">
   <div class="flex items-center justify-between gap-2"><div><div class="text-xs font-extrabold text-sky-300">Player Training Lab (Lv.${ORG.fac.lab})</div><div class="text-[10px] text-slate-400">Tap (+) to spend TP, (-) to undo this week</div></div><span class="rounded-full px-2.5 py-0.5 text-xs font-black tabular-nums shrink-0" style=${{background:"rgba(250,204,21,0.18)",color:"#facc15",border:"1px solid rgba(250,204,21,0.45)"}}>${tp} TP</span></div>
   <div class="grid grid-cols-3 gap-1">${[["stat","Stat Sliders"],["champ","Champ Mastery"],["trait","Milestone Traits"]].map(([k,l])=>html`<button onClick=${()=>setTrKind(k)} class=${"rounded-lg py-1.5 text-[10px] font-bold "+(trKind==k?"bg-sky-400 text-slate-900":"bg-slate-800 text-slate-300")}>${l}</button>`)}</div>
   ${trMsg&&html`<div class="rounded bg-slate-900 border border-slate-700 p-1.5 text-[11px] text-emerald-400 font-bold">${trMsg}</div>`}
   <div class="space-y-2.5">${pool.map(p=>{const ep=effPlayer(p),isSub=ORG.bench==p.id,sigs=effSigs(p),curTr=ORG.traits&&ORG.traits[p.id],trO=curTr?P_TRAITS[curTr]:null;
    return html`<div class="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5 space-y-2" style=${{borderLeft:"3px solid "+(RC[p.role]||"#94a3b8")}}>
     <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2 min-w-0">
       <button onClick=${()=>openProf(p.id)} class="shrink-0"><${Avatar} p=${p} sz=${36} own=${true}/></button>
       <div class="min-w-0">
        <div class="flex items-center gap-1.5 flex-wrap text-xs font-extrabold"><button onClick=${()=>openProf(p.id)} class="hover:underline text-left truncate" style=${{color:RC[p.role]||"#fff"}}>${p.n}</button><${OvrPill} v=${ep?ep.ovr:ovr(p)}/><span class="rounded px-1 py-0.5 text-[9px] font-bold text-slate-900" style=${{background:RC[p.role]||"#94a3b8"}}>${isSub?"SUB":p.role}</span></div>
        <div class="text-[9px] text-slate-400 truncate">${trO?html`<span style=${{color:trO.c}}>\u26a1 ${trO.n}</span>`:p.sub||"Active Roster"}</div>
       </div>
      </div>
      <div class="flex gap-1 shrink-0"><button onClick=${()=>openProf(p.id)} class="rounded bg-slate-800 border border-slate-700 px-1.5 py-0.5 text-[9px] font-bold text-slate-200">Profile</button><button onClick=${()=>openCmp(p.id)} class="rounded bg-slate-800 border border-slate-700 px-1.5 py-0.5 text-[9px] font-bold text-slate-200">Cmp</button></div>
     </div>
     ${trKind=="stat"&&ep&&html`<div class="space-y-1.5">${statDefs.map(([k,l,col])=>{const v=k=="agg"?cl(p.agg+(ORG.grow&&ORG.grow[p.id]&&ORG.grow[p.id].agg||0),10,100):(ep[k]||75),c=tpCost(p.id,"stat",k),und=canUndoStat(p.id,k),canP=tp>=c&&v<100;
      return html`<div class="flex items-center gap-1.5 text-[10px]">
       <span class="w-11 text-slate-400 font-bold shrink-0">${l}</span>
       <div class="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden relative"><div class="h-full rounded-full transition-all" style=${{width:v+"%",background:col}}></div></div>
       <span class="w-10 text-right font-black tabular-nums text-slate-100 shrink-0">${v}${und>0&&html`<span class="text-emerald-400 text-[9px] ml-0.5">+${und}</span>`}</span>
       <button disabled=${und<=0} onClick=${()=>doMinus(p.id,k)} aria-label=${"Undo "+p.n+" "+l} class=${"w-6 h-6 rounded-md font-black text-xs flex items-center justify-center shrink-0 "+(und>0?"bg-slate-700 text-amber-300 border border-amber-400/50":"bg-slate-800/60 text-slate-600")}>-</button>
       <button disabled=${!canP} onClick=${()=>doPlus(p.id,"stat",k)} aria-label=${"Add "+p.n+" "+l} class=${"px-1.5 h-6 rounded-md font-black text-[10px] tabular-nums flex items-center justify-center shrink-0 "+(canP?"bg-sky-400 text-slate-900":"bg-slate-800/60 text-slate-600")}>${v>=100?"MAX":"+"+c}</button>
      </div>`})}</div>`}
     ${trKind=="champ"&&html`<div class="space-y-1"><div class="text-[9px] text-slate-400">Tap any champ to drill (+${chGain}% Mastery, <b class="text-amber-300">-${chCost} TP</b>)</div><div class="flex flex-wrap gap-1">${CH.map(c=>{const isSig=sigs.includes(c.id),xp=champXp(p.id,c.id),canD=!isSig&&tp>=chCost;return html`<button disabled=${!canD} onClick=${()=>doPlus(p.id,"champ",c.id)} class=${"px-1.5 py-0.5 rounded text-[10px] font-bold border "+(isSig?"border-amber-400/60 bg-amber-400/15 text-amber-300":canD?"border-slate-700 bg-slate-950 text-slate-200 hover:border-sky-400":"border-slate-800 bg-slate-950/50 text-slate-500")}>${isSig?"\u2605 ":""}${c.n}${!isSig&&xp>0?" "+xp+"%":""}</button>`})}</div></div>`}
     ${trKind=="trait"&&html`<div class="grid gap-1">${Object.entries(P_TRAITS).map(([k,t])=>{const st=traitStatus(p.id,k),eq=curTr==k;return html`<div class="rounded-lg p-1.5 border border-slate-800 bg-slate-950/80 text-[10px] space-y-1"><div class="flex items-center justify-between gap-1"><span class="font-bold" style=${{color:st.unlocked?t.c:"#94a3b8"}}>${st.unlocked?"\u26a1 ":"\ud83d\udd12 "}${t.n}</span>${eq?html`<span class="rounded px-1.5 py-0.5 text-[9px] font-extrabold bg-emerald-900/70 text-emerald-300">EQUIPPED</span>`:st.unlocked?html`<button onClick=${()=>doPlus(p.id,"trait",k)} class="rounded px-2 py-0.5 text-[9px] font-extrabold bg-sky-400 text-slate-900">Equip (Free)</button>`:html`<span class="text-[9px] text-slate-400 font-bold">${st.pct}%</span>`}</div><div class="text-[9px] text-slate-400">${t.d} \u2022 ${st.label}</div><div class="h-1 rounded bg-slate-800 overflow-hidden"><div class="h-full rounded" style=${{width:st.pct+"%",background:st.unlocked?"#10b981":"#facc15"}}></div></div></div>`})}</div>`}
    </div>`})}</div>
  </div>`};
 const InboxBox=(savePh)=>{const list=SE.ss&&Array.isArray(SE.ss.inbox)?SE.ss.inbox:[];const open=list.map((it,idx)=>({it,idx})).filter(x=>!x.it.done);if(!open.length)return null;
  const pick=(idx,ch)=>{resolveInbox(idx,ch);persist(savePh,no,prep);force()};
  return html`<div class="space-y-2">${open.map(({it,idx})=>html`<div class="rounded-xl hd-card border-amber-400/60 p-3 space-y-2">
   <div class="flex items-center justify-between"><div class="text-xs font-extrabold text-amber-300">Coach Inbox: ${it.title}</div><span class="rounded-full px-2 py-0.5 text-[9px] font-bold bg-amber-400 text-slate-900">Decision</span></div>
   <div class="text-[11px] text-slate-300">${it.body}</div>
   <div class="grid gap-1.5"><button onClick=${()=>pick(idx,"a")} class="w-full text-left rounded-lg p-2 border border-slate-700 bg-slate-800/80 text-[11px] font-bold text-slate-100">${it.aLbl}</button><button onClick=${()=>pick(idx,"b")} class="w-full text-left rounded-lg p-2 border border-slate-700 bg-slate-800/80 text-[11px] font-bold text-slate-100">${it.bLbl}</button></div>
  </div>`)}</div>`};
 const PatchBanner=()=>{const pt=SE.ss&&SE.ss.patch;if(!pt)return null;const cn=id=>(CH.find(c=>c.id==id)||{}).n||id,nrfs=pt.nerfs||[pt.nerf],pct=Math.round((pt.mult||.15)*100),mpct=Math.round((pt.metaB||.04)*100);
  return html`<div class="hd-card p-0 overflow-hidden" style=${{borderColor:"#00e5ff",boxShadow:"4px 4px 0 #00e5ff"}}>
   <div class="hd-stripe-cyan"></div>
   <div class="p-2.5 text-[11px] space-y-1">
    <div class="hd-mono text-[10px] font-extrabold text-[#00e5ff] uppercase tracking-wider">// LIVE BALANCE PATCH: ${pt.ver}</div>
    <div class="text-[#c7c3b9]"><span class="text-[#38e88c] font-bold">Buffed (+${pct}%):</span> ${pt.buffs.map(cn).join(", ")} \u2022 <span class="text-[#ff2a4b] font-bold">Nerfed (-${pct}%):</span> ${nrfs.map(cn).join(", ")} \u2022 <span class="text-[#d9ff00] font-bold">Meta (+${mpct}%):</span> ${COMPS[pt.meta]?COMPS[pt.meta].n:pt.meta}</div>
   </div>
  </div>`};
 const StaffBox=(savePh)=>{const st=ORG.staff||{};
  const doHire=k=>{const r=hireStaff(k);setStaffMsg(r.msg);if(r.ok)persist(savePh,no,prep);force()};
  const doFire=k=>{const r=fireStaff(k);setStaffMsg(r.msg);if(r.ok)persist(savePh,no,prep);force()};
  return html`<div class="rounded-xl hd-card p-2.5 space-y-2">
   <div class="flex items-center justify-between"><div class="text-xs font-bold">Coaching Staff</div><span class="text-[10px] text-slate-400">Upkeep paid each split</span></div>
   ${Object.values(STAFF_POOL).map(s=>{const on=!!st[s.k];return html`<div class="flex items-center justify-between gap-2 text-[11px] border-t border-slate-800/80 pt-1.5">
    <div><b class=${on?"text-emerald-400":"text-slate-100"}>${s.n}</b> <span class="text-[10px] text-slate-400">($${s.up}k/split)</span><div class="text-[10px] text-slate-400">${s.d}</div></div>
    ${on?html`<button onClick=${()=>doFire(s.k)} class="rounded bg-slate-800 border border-slate-700 text-red-300 px-2 py-1 text-[10px] font-bold shrink-0">Release</button>`:html`<button onClick=${()=>doHire(s.k)} class="rounded bg-amber-400 text-slate-900 px-2 py-1 text-[10px] font-extrabold shrink-0">Hire $${s.hire}k</button>`}
   </div>`})}
   ${staffMsg&&html`<div class="text-[10px] text-amber-300 font-bold">${staffMsg}</div>`}
  </div>`};
 const SettingsBox=(val,onChg)=>{const cur={...freshSet(),...(val||{})};
  const grp=(title,field,opts)=>html`<div class="space-y-1"><div class="flex items-center justify-between text-[11px]"><span class="font-bold text-slate-200">${title}</span><span class="text-[10px] text-amber-300">${opts[cur[field]]?.d||""}</span></div>
   <div class="grid grid-cols-3 gap-1">${Object.values(opts).map(o=>html`<button onClick=${()=>onChg(field,o.k)} class=${"rounded-lg py-1.5 text-[11px] font-bold border "+(cur[field]==o.k?"border-amber-400 bg-amber-400/15 text-amber-300":"border-slate-700 bg-slate-900 text-slate-300")}>${o.n}</button>`)}</div></div>`;
  return html`<div class="rounded-xl hd-card p-3 space-y-2.5"><div class="flex items-center justify-between"><div class="text-xs font-extrabold text-amber-300">League Difficulty & Patch Settings</div><span class="text-[10px] text-slate-400">Live Tuning</span></div>
   ${grp("Sim & AI Difficulty","sim",SIM_DIF)}${grp("Recruiting & Economy","rec",REC_DIF)}${grp("Patch Frequency","patch",PATCH_FREQ)}
   <div class="space-y-1"><div class="flex items-center justify-between text-[11px]"><span class="font-bold text-slate-200">Player Aging & Hall of Fame</span><span class="text-[10px] text-amber-300">${cur.aging!==false?"Regression 28-39, retire by Age 40":"Ageless careers"}</span></div>
    <div class="grid grid-cols-2 gap-1">${[[true,"Aging On"],[false,"Aging Off"]].map(([v,l])=>html`<button onClick=${()=>onChg("aging",v)} class=${"rounded-lg py-1.5 text-[11px] font-bold border "+((cur.aging!==false)==v?"border-amber-400 bg-amber-400/15 text-amber-300":"border-slate-700 bg-slate-900 text-slate-300")}>${l}</button>`)}</div></div>
   <div class="space-y-1"><div class="flex items-center justify-between text-[11px]"><span class="font-bold text-slate-200">Transition Broadcasts</span><span class="text-[10px] text-amber-300">${cur.skipBc?"Instant skip to Vote/Prep":"12-16s hype show before phases"}</span></div>
    <div class="grid grid-cols-2 gap-1">${[[false,"Auto-Play (15s)"],[true,"Auto-Skip"]].map(([v,l])=>html`<button onClick=${()=>onChg("skipBc",v)} class=${"rounded-lg py-1.5 text-[11px] font-bold border "+((!!cur.skipBc)==v?"border-amber-400 bg-amber-400/15 text-amber-300":"border-slate-700 bg-slate-900 text-slate-300")}>${l}</button>`)}</div></div>
  </div>`};
 const Hub=(mx="-mx-3 px-3")=>{const B=SE.br,S=SE.ss,pct=hasCamp?Math.round(((S.camp.total-S.camp.left)/S.camp.total)*100):B?Math.round((B.g/Math.max(1,stN(B)))*100):0;
  const stTag=hasCamp?(S.camp.after=="pre"?"PRE W":"CAMP W")+((S.camp.total-S.camp.left)+1)+"/"+S.camp.total:SE.done?"BREAK":B?brLabel():"G"+no;
  const stagePts=B&&ourLb()?(ourLb().tbl[ORG.name]?ourLb().tbl[ORG.name].pts:0):total;
  const navRow=(id,ic,lbl,on,fn,dis,badge)=>html`<button disabled=${dis} onClick=${fn} class=${"w-full flex items-center gap-3 px-4 py-2.5 text-left text-xs font-black uppercase tracking-wider transition-all "+(dis?"opacity-30":"")} style=${on?{borderLeft:"5px solid #09090b",background:"#d9ff00",color:"#09090b",paddingLeft:"11px"}:{borderLeft:"5px solid transparent",color:"#f4f1ea"}}><${Icon} n=${ic} c="w-4 h-4"/><span class="flex-1 truncate">${lbl}</span>${badge>0&&html`<span class="hd-stamp hd-mono text-[10px] font-extrabold text-white px-2 py-0.5" style=${{background:"#ff2a4b"}}><span>${badge}</span></span>`}</button>`;
  return html`<div class="fixed inset-x-0 top-0 z-30 border-b-2 border-[#d9ff00]" style=${{paddingTop:"env(safe-area-inset-top,0px)",background:"#0a0a0d",boxShadow:"0 4px 0 #000"}}>
   <div class="max-w-xl mx-auto px-3 py-2 flex items-center gap-2">
    <button onClick=${()=>setNavOpen(true)} aria-label="Menu" class="p-1.5 border-2 border-[#2f2f3d] text-[#f4f1ea] relative" style=${{background:"#14141b",borderRadius:"2px",boxShadow:"2px 2px 0 #000"}}><${Icon} n="menu" c="w-4 h-4"/>${vodBadge>0&&html`<span class="absolute -top-1 -right-1 w-2.5 h-2.5 border border-black" style=${{background:"#ff2a4b"}}></span>`}</button>
    <div class="hd-stamp w-7 h-7 text-[11px] font-black shrink-0" style=${{background:ORG.c,color:"#09090b"}}><span>${orgInit}</span></div>
    <span class="hd-mono px-1.5 py-0.5 text-[10px] font-extrabold border border-[#38e88c] text-[#38e88c] shrink-0" style=${{background:"rgba(56,232,140,.10)",borderRadius:"2px"}}>${S?"S"+ORG.season+" "+S.region:"S"+ORG.season}</span>
    <div class="flex-1 flex items-center gap-1.5 min-w-0"><div class="flex-1 h-2 bg-[#14141b] border border-[#2f2f3d] overflow-hidden"><div class="h-full" style=${{width:Math.min(100,Math.max(8,pct))+"%",background:"#d9ff00"}}></div></div><span class="hd-mono text-[10px] font-bold text-[#c7c3b9] shrink-0">${stTag}</span></div>
    <button onClick=${()=>setShowSt(true)} class="hd-stamp hd-mono px-2 py-0.5 text-[11px] font-extrabold shrink-0" style=${{background:"#d9ff00",color:"#09090b"}}><span>${stagePts} PTS</span></button>
   </div>
  </div>
  ${navOpen&&html`<div class="fixed inset-0 z-[65] flex" style=${{animation:"brmFade .15s ease-out"}}>
   <div class="h-full flex flex-col overflow-y-auto border-r-2 border-[#d9ff00]" style=${{width:"288px",maxWidth:"84vw",background:"#0d0d13",paddingTop:"env(safe-area-inset-top,0px)",paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 20px)",animation:"brmSlide .18s ease-out",boxShadow:"6px 0 0 #000"}}>
    <div class="hd-stripe shrink-0"></div>
    <div class="px-4 py-3 border-b-2 border-[#2f2f3d] flex items-start justify-between gap-2 hd-halftone">
     <div class="min-w-0"><div class="flex items-center gap-2"><div class="hd-stamp w-8 h-8 text-xs font-black shrink-0" style=${{background:ORG.c,color:"#09090b"}}><span>${orgInit}</span></div><div class="hd-disp text-xl text-[#f4f1ea] leading-none truncate">${ORG.name}</div></div>
     <div class="hd-mono text-[10px] font-bold text-[#d9ff00] mt-1.5">S${ORG.season} \u2022 ${ORG.region} \u2022 $${ORG.bank}K BANK</div></div>
     <button onClick=${()=>setNavOpen(false)} class="p-1.5 border border-[#2f2f3d] text-[#f4f1ea] bg-[#1b1b24]"><${Icon} n="x" c="w-4 h-4"/></button>
    </div>
    <div class="py-2 space-y-1">
     <button onClick=${()=>setNavSec(x=>({...x,s:!x.s}))} class="w-full flex items-center justify-between px-4 py-1.5 hd-mono text-[10px] font-extrabold tracking-widest text-[#d9ff00]"><span>// SEASON</span><${Icon} n="chev" c="w-3.5 h-3.5"/></button>
     ${navSec.s&&html`<div class="space-y-0.5">
      ${navRow("dash","home",hasCamp?"Camp & Dashboard":"Dashboard",scr=="prep"||scr=="camp",()=>navGo(hasCamp?"camp":"prep"),false,hasCamp?SE.ss.camp.left:0)}
      ${navRow("match","play","Live Sim",scr=="match",()=>navGo("match"),!G.current,0)}
      ${navRow("br","bar","Bracket & Standings",scr=="bracket"&&bsv!="bids",()=>navGo("bracket",{bsv:"lobby"}),false,0)}
      ${SE.ss&&navRow("bids","trophy","Regional Bids & Tiers",scr=="bracket"&&bsv=="bids",()=>navGo("bracket",{bsv:"bids"}),false,0)}
      ${SE.ss&&navRow("bc","radio","Watch-Party Desk",scr=="broadcast",()=>openBroadcast(phaseBcKind(SE.ss.camp&&SE.ss.camp.left>0?SE.ss.camp.next:SE.ss.phase),scr=="broadcast"?bcNext:scr),false,0)}
     </div>`}
     <button onClick=${()=>setNavSec(x=>({...x,t:!x.t}))} class="w-full flex items-center justify-between px-4 py-1.5 hd-mono text-[10px] font-extrabold tracking-widest text-[#00e5ff] mt-2"><span>// TEAM</span><${Icon} n="chev" c="w-3.5 h-3.5"/></button>
     ${navSec.t&&html`<div class="space-y-0.5">
      ${navRow("ros","users","Roster & Drills",scr=="prep"&&prepTab=="squad",()=>navGo("prep",{pt:"squad"}),false,0)}
      ${navRow("vod","chat","Morale & VOD Room",scr=="vod",()=>navGo("vod"),false,debPending?1:0)}
      ${navRow("car","gear",SE.done?"Off-Season & Portal":"Front Office & Career",scr=="career"||scr=="off",()=>navGo(SE.done?"off":"career"),false,SE.done?1:0)}
      ${navRow("menu","x","Main Menu",false,()=>navGo("menu"),false,0)}
     </div>`}
     <div class="px-3 pt-3 mt-2 border-t border-[#2f2f3d] space-y-1.5">
      <div class="hd-mono text-[9px] font-extrabold tracking-widest text-slate-500 px-1">// ALPHA TOOLS</div>
      <button onClick=${()=>{ORG.tut={step:0,done:false,skipped:false};if(SE.ss)persist(SE.done?"off":hasCamp?"camp":"prep",no,prep);if(typeof HD_TELEM!="undefined")HD_TELEM.track("tutorial_event",{act:"replay"});setNavOpen(false);force()}} class="w-full flex items-center justify-between px-2.5 py-2 text-[11px] font-bold uppercase border-2 border-[#2f2f3d] bg-[#09090b] text-[#d9ff00] hover:border-[#d9ff00]"><span>Replay Tutorial</span><span class="hd-mono text-[9px]">5 STEPS</span></button>
      <button onClick=${()=>{setNavOpen(false);openBug()}} class="w-full flex items-center justify-between px-2.5 py-2 text-[11px] font-bold uppercase border-2 border-[#2f2f3d] bg-[#09090b] text-[#ff2a4b] hover:border-[#ff2a4b]"><span>Report Bug / Feedback</span><span class="hd-mono text-[9px]">LOG</span></button>
      <button onClick=${()=>{const nv=typeof HD_TELEM!="undefined"?HD_TELEM.setOn(!telemOn):!telemOn;setTelemOn(nv);force()}} class="w-full flex items-center justify-between px-2.5 py-2 text-[11px] font-bold uppercase border-2 border-[#2f2f3d] bg-[#09090b]" style=${{color:telemOn?"#38e88c":"#9a98a6"}}><span>Alpha Telemetry</span><span class="hd-mono text-[9px] px-1.5 py-0.5 border border-black" style=${{background:telemOn?"#38e88c":"#2f2f3d",color:telemOn?"#09090b":"#f4f1ea"}}>${telemOn?"ON":"OFF"}</span></button>
     </div>
    </div>
    <div class="mt-auto px-4 pt-3 border-t border-[#2f2f3d] flex items-center justify-between hd-mono text-[9px] text-slate-500"><span>HOTDROP ZINE</span><span>v1.4.0</span></div>
   </div>
   <div onClick=${()=>setNavOpen(false)} class="flex-1 bg-black/75"></div>
  </div>`}`};
 const Rows=(rows,cut)=>{const fin=SE.br&&SE.br.stage=="final",G7="grid grid-cols-[1.4rem_1fr_2.6rem_2.4rem_1.5rem_1.5rem_2.2rem] gap-1 px-1 ";return html`<div class="text-[11px] hd-mono"><div class=${G7+"text-slate-400 text-[9px] uppercase font-bold pb-1"}><span>#</span><span>Squad</span><span class="text-right">${fin?"FIN":"PTS"}</span><span class="text-right">ALL</span><span class="text-right">W</span><span class="text-right">K</span><span class="text-right">PPG</span></div>${rows.map((r,i)=>html`<div class=${G7+"py-1.5 border-t border-[#2f2f3d] "+(cut&&i==cut?"border-t-2 !border-[#d9ff00] ":"")+(r.n==ORG.name?"font-extrabold":"")} style=${r.n==ORG.name?{background:"#d9ff00",color:"#09090b"}:{}}><span>${i+1}</span><span class="truncate">${r.n==ORG.name?"\u25b6 ":""}${r.n}${fin&&SE.mp.includes(r.n)?" [MP]":""}</span><span class="text-right">${r.pts}</span><span class="text-right opacity-75">${SE.br?(SE.br.cum[r.n]||0):r.pts}</span><span class="text-right">${r.wins}</span><span class="text-right">${r.kills}</span><span class="text-right">${(r.pts/(r.gp||1)).toFixed(1)}</span></div>`)}</div>`};
 const Btn=({fn,t,pri})=>html`<button onClick=${fn} class=${"w-full py-3.5 text-sm font-black "+(pri?"hd-cta":"hd-btn")}>${t}</button>`;
 if(scr=="menu"){const SV0=SV.last!=null&&SV.slots[SV.last],svInit=SV0&&SV0.org?((SV0.org.name||"GR").split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase()||"GR"):"";
  return html`<div class="max-w-xl mx-auto p-4 space-y-4" style=${PT}>
   <div class="hd-card p-0 overflow-hidden relative">
    <div class="hd-stripe"></div>
    <div class="p-5 hd-halftone relative">
     <div class="flex items-center justify-between gap-2 mb-3">
      <span class="hd-stamp px-2.5 py-0.5 text-[10px] font-black text-[#f4f1ea]" style=${{background:"#ff2a4b"}}><span>PRO BR ESPORTS MANAGER</span></span>
      <span class="hd-mono text-[10px] font-extrabold text-[#d9ff00] border border-[#d9ff00] px-1.5 py-0.5">v1.4.0</span>
     </div>
     <div class="flex items-center gap-3">
      <div class="w-14 h-14 flex items-center justify-center shrink-0 border-2 border-black" style=${{background:"#d9ff00",boxShadow:"4px 4px 0 #ff2a4b",borderRadius:"2px"}}>
       <svg viewBox="0 0 24 24" class="w-8 h-8" fill="none" stroke="#09090b" stroke-width="2.6"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5" fill="#09090b"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>
      </div>
      <div class="min-w-0">
       <h1 class="hd-disp text-6xl leading-[0.88] text-[#f4f1ea] select-none" style=${{textShadow:"4px 4px 0 #ff2a4b"}}>HOTDROP</h1>
      </div>
     </div>
     <p class="text-xs text-[#c7c3b9] mt-3 font-medium leading-relaxed">Draft your trio, call rotations across 3 arenas, survive 4-region qualifiers, and chase Match Point in the Grand Championship.</p>
     <div class="grid grid-cols-3 gap-2 mt-4 pt-3 border-t-2 border-[#2f2f3d] hd-mono">
      <div class="bg-[#09090b] border border-[#2f2f3d] p-2 text-center"><div class="hd-disp text-xl text-[#d9ff00] leading-none">120</div><div class="text-[9px] text-slate-400 mt-1">ORGS</div></div>
      <div class="bg-[#09090b] border border-[#2f2f3d] p-2 text-center"><div class="hd-disp text-xl text-[#00e5ff] leading-none">4</div><div class="text-[9px] text-slate-400 mt-1">REGIONS</div></div>
      <div class="bg-[#09090b] border border-[#2f2f3d] p-2 text-center"><div class="hd-disp text-xl text-[#ff2a4b] leading-none">MP 60</div><div class="text-[9px] text-slate-400 mt-1">FINALS</div></div>
     </div>
    </div>
   </div>
   ${SV0&&html`<div class="hd-card-volt p-0 overflow-hidden">
    <div class="flex items-stretch">
     <div class="w-16 flex flex-col items-center justify-center shrink-0 border-r-2 border-dashed border-[#09090b] px-1" style=${{background:SV0.org.c||"#d9ff00",color:"#09090b"}}>
      <div class="hd-disp text-2xl leading-none">${svInit}</div>
      <div class="hd-mono text-[8px] font-extrabold mt-0.5">${SV0.org.region||"NA"}</div>
     </div>
     <div class="flex-1 min-w-0 p-3 flex items-center justify-between gap-2">
      <div class="min-w-0">
       <div class="hd-mono text-[9px] font-extrabold tracking-widest text-[#d9ff00]">// TICKET: CONTINUE CAREER</div>
       <div class="hd-disp text-xl text-[#f4f1ea] truncate leading-tight mt-0.5">${SV0.org.name}</div>
       <div class="hd-mono text-[10px] text-slate-400 mt-0.5">S${SV0.org.season||1} \u2022 $${SV0.org.bank}K \u2022 ${SV0.org.career?SV0.org.career.champs:0} TITLES</div>
      </div>
      <span class="hd-stamp px-2 py-0.5 text-[9px] font-black shrink-0" style=${{background:"#38e88c",color:"#09090b"}}><span>LIVE</span></span>
     </div>
    </div>
   </div>`}
   <button disabled=${!SV0} onClick=${()=>{const c=loadSlot(SV.last);if(c)enter(c)}} class="w-full py-4 text-base font-black hd-cta">RESUME CAREER</button>
   <div class="grid grid-cols-2 gap-2.5">
    <${Btn} fn=${()=>{setSm("new");setConf(null);setScr("slots")}} t="NEW FRANCHISE"/>
    <${Btn} fn=${()=>{setSm("load");setConf(null);setScr("slots")}} t="LOAD SLOT"/>
   </div>
   <div class="hd-card px-3 py-2 flex items-center justify-between gap-2" style=${{borderColor:"#00e5ff",boxShadow:"3px 3px 0 #000"}}>
    <div class="min-w-0">
     <div class="hd-mono text-[9px] font-extrabold text-[#00e5ff] uppercase tracking-wider">// PUBLIC ALPHA NOTICE</div>
     <div class="text-[10px] text-[#c7c3b9] leading-tight mt-0.5">Anon gameplay stats ${telemOn?"ON":"OFF"} (zero PII) • Toggle anytime in Menu Drawer.</div>
    </div>
    <button onClick=${()=>openBug()} class="hd-btn px-2.5 py-1.5 text-[9px] font-black shrink-0" style=${{borderColor:"#ff2a4b",color:"#ff2a4b"}}>Report Bug</button>
   </div>
   <div class="text-center hd-mono text-[9px] text-slate-500 pt-0.5">WATCH-ONLY ALGS SIM \u2022 OFFLINE READY \u2022 3 SAVE SLOTS</div>
  </div>`}
 if(scr=="slots"){const nw=sm=="new";return html`<div class="max-w-xl mx-auto p-4 space-y-3" style=${PT}>
  <div class="hd-card p-3 flex justify-between items-center"><h1 class="hd-disp text-2xl text-[#f4f1ea] leading-none">${nw?"NEW FRANCHISE: PICK SLOT":"LOAD SAVE SLOT"}</h1><button onClick=${()=>setScr("menu")} class="hd-btn px-3 py-1.5 text-[10px] font-black">BACK</button></div>
  ${[0,1,2].map(i=>{const d=SV.slots[i],o=d&&d.org,cf=conf&&conf.i==i?conf.k:"";return html`<div class=${"p-0 overflow-hidden "+(o?"hd-card-volt":"hd-card")}>
   <div class="flex items-stretch">
    <div class="w-14 flex items-center justify-center border-r-2 border-[#2f2f3d] shrink-0" style=${{background:o?"#d9ff00":"#09090b",color:o?"#09090b":"#525263"}}><span class="hd-disp text-3xl leading-none">0${i+1}</span></div>
    <div class="flex-1 p-3 space-y-2 min-w-0">
     <div class="flex justify-between items-center gap-2"><span class="hd-mono text-[10px] font-extrabold text-slate-400">SLOT 0${i+1}</span>${o&&html`<span class="hd-stamp px-2 py-0.5 text-[10px] font-black" style=${{background:o.c,color:"#09090b"}}><span>${o.name}</span></span>`}</div>
     ${o?html`<div class="hd-mono text-[10px] text-[#c7c3b9]">${o.mode=="season"?"S"+(o.season||1)+(d.phase=="off"?" (OFF-SEASON)":""):"SPLIT "+(o.career.splits+(d.phase=="off"?0:1))} \u2022 $${o.bank}K \u2022 ${o.career.champs}T</div>`:html`<div class="hd-mono text-[11px] text-slate-500">EMPTY CARTRIDGE</div>`}
     <div class="flex gap-2">${nw&&html`<button onClick=${()=>{if(o&&cf!="ow"){setConf({i,k:"ow"});return}ACT.slot=i;setConf(null);setNm("");setScr("setup")}} class="flex-1 hd-cta py-2 text-[11px] font-black">${cf=="ow"?"CONFIRM OVERWRITE":o?"OVERWRITE":"USE SLOT 0"+(i+1)}</button>`}
     ${!nw&&o&&html`<button onClick=${()=>{const c=loadSlot(i);if(c)enter(c)}} class="flex-1 hd-cta py-2 text-[11px] font-black">LOAD</button>`}
     ${!nw&&o&&html`<button onClick=${()=>{if(cf!="del"){setConf({i,k:"del"});return}delSlot(i);setConf(null)}} class="flex-1 hd-btn py-2 text-[11px] font-black" style=${cf=="del"?{background:"#ff2a4b",color:"#fff",borderColor:"#000"}:{}}>${cf=="del"?"CONFIRM DELETE":"DELETE"}</button>`}</div>
    </div>
   </div>
  </div>`})}
  ${!nw&&html`<button onClick=${()=>{if(conf&&conf.k=="reset"){resetAll();setConf(null)}else setConf({k:"reset"})}} class="w-full hd-btn py-2.5 text-[10px] font-black" style=${conf&&conf.k=="reset"?{background:"#ff2a4b",color:"#fff",borderColor:"#000"}:{}}>${conf&&conf.k=="reset"?"CONFIRM: ERASE ALL SAVES":"CLEAR CORRUPT CACHE / RESET ALL SAVES"}</button>`}</div>`}
 if(scr=="setup"){const reg=REGS.includes(md)?md:"NA",pw=pwRef.current;
  const orgList=(pw.teams[reg]||[]).map(n=>{const r=(pw.world[n]&&pw.world[n].r)||72,tier=orgTier(r),trio=worldRosterOf(n,r,pw.seed);return{n,r,tier,bank:tierStartBank(tier),trio}}).sort((a,b)=>b.r-a.r);
  const curOrg=orgList.find(o=>o.n==takeOrg)||orgList.find(o=>o.tier=="B")||orgList[0];
  return html`<div class="max-w-xl mx-auto p-4 space-y-3" style=${PT}>
   <div class="hd-card p-0 overflow-hidden"><div class="hd-stripe"></div><div class="p-3 flex items-center justify-between"><h1 class="hd-disp text-2xl text-[#f4f1ea] leading-none">START NEW CAREER</h1><button onClick=${()=>setScr("slots")} class="hd-btn px-3 py-1.5 text-[10px] font-black">BACK</button></div></div>
   <div class="hd-tabbar">
    <button onClick=${()=>setNewMode("takeover")} class="flex-1 py-2 text-[11px] font-black uppercase tracking-wider transition-all" style=${newMode=="takeover"?{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}:{color:"#9a98a6"}}>FRANCHISE TAKEOVER</button>
    <button onClick=${()=>setNewMode("draft")} class="flex-1 py-2 text-[11px] font-black uppercase tracking-wider transition-all" style=${newMode=="draft"?{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}:{color:"#9a98a6"}}>EXPANSION DRAFT</button>
   </div>
   <div class="space-y-1.5"><div class="hd-mono text-[10px] font-extrabold text-[#d9ff00]">// HOME REGION (30 ORGS EACH \u2022 120 TOTAL)</div>
    <div class="grid grid-cols-4 gap-1.5">${REGS.map(r=>html`<button onClick=${()=>{setMd(r);setTakeOrg("")}} class="py-2 text-xs font-black border-2" style=${reg==r?{background:"#d9ff00",color:"#09090b",borderColor:"#000",boxShadow:"3px 3px 0 #ff2a4b",borderRadius:"2px"}:{background:"#14141b",color:"#f4f1ea",borderColor:"#2f2f3d",borderRadius:"2px"}}>${r}</button>`)}</div>
   </div>
   ${newMode=="takeover"?html`<div class="space-y-3">
    <div class="hd-card p-2.5 space-y-2">
     <div class="flex items-center justify-between text-[11px]"><span class="font-black uppercase text-[#d9ff00]">Pick a ${reg} Franchise</span><span class="hd-mono text-[10px] text-slate-400">PRE-SET TRIOS</span></div>
     <div class="space-y-1.5 max-h-60 overflow-y-auto pr-0.5">${orgList.map((o,i)=>{const on=curOrg&&curOrg.n==o.n;return html`<button onClick=${()=>setTakeOrg(o.n)} class="w-full text-left p-2 border-2 transition-all" style=${on?{background:"rgba(217,255,0,.11)",borderColor:"#d9ff00",borderRadius:"2px"}:{background:"#0d0d13",borderColor:"#2f2f3d",borderRadius:"2px"}}>
      <div class="flex items-center justify-between gap-2 text-xs font-bold"><span class="flex items-center gap-1.5 truncate"><span class="hd-mono text-[10px] text-slate-500">#${i+1}</span><b class=${"px-1 text-[9px] font-black "+TC[o.tier]} style=${{borderRadius:"2px"}}>${o.tier}</b><span class="truncate text-[#f4f1ea]">${o.n}</span></span><span class="shrink-0 hd-mono text-[10px]"><span class="text-[#c7c3b9] mr-1.5">${o.r}</span><b class="text-[#38e88c]">$${o.bank}K</b></span></div>
      <div class="text-[10px] text-slate-400 truncate mt-0.5 hd-mono">${o.trio.map(p=>p.n+" ("+p.role.slice(0,3)+" "+p.ovr+")").join(" \u2022 ")}</div>
     </button>`})}</div>
    </div>
    ${curOrg&&html`<div class="hd-card-volt p-3 space-y-2">
     <div class="flex items-center justify-between text-xs font-black"><span class="flex items-center gap-1.5"><b class=${"px-1.5 py-0.5 text-[10px] "+TC[curOrg.tier]} style=${{borderRadius:"2px"}}>${curOrg.tier}-TIER</b><span class="hd-disp text-lg leading-none text-[#f4f1ea]">${curOrg.n}</span></span><span class="hd-mono text-[#38e88c]">$${curOrg.bank}K</span></div>
     <div class="grid grid-cols-3 gap-1.5">${curOrg.trio.map(p=>html`<div class="bg-[#09090b] border-2 p-1.5 text-center" style=${{borderColor:RC[p.role]||"#2f2f3d",borderRadius:"2px"}}><div class="text-[11px] font-black truncate" style=${{color:RC[p.role]||"#f4f1ea"}}>${p.n}</div><div class="hd-mono text-[9px] text-slate-400">${p.role.slice(0,3).toUpperCase()} \u2022 <b>${p.ovr}</b></div></div>`)}</div>
     <label class="flex items-center gap-2 text-[11px] text-[#c7c3b9] cursor-pointer pt-1"><input type="checkbox" checked=${rebrand} onChange=${e=>setRebrand(e.target.checked)}/> Rebrand franchise name & team color</label>
     ${rebrand&&html`<div class="space-y-2 pt-1"><input value=${nm} onInput=${e=>setNm(e.target.value)} maxLength="18" placeholder=${curOrg.n} class="w-full border-2 p-2 text-xs font-bold"/>
      <div class="flex gap-1.5">${[["#d9ff00","Volt"],["#ff2a4b","Crim"],["#38e88c","Mint"],["#00e5ff","Cyan"],["#ff7a00","Blaze"]].map(([c,l])=>html`<button onClick=${()=>setCol(c)} class="flex-1 py-1.5 text-[10px] font-black uppercase border-2" style=${{background:c,color:"#09090b",borderColor:col==c?"#f4f1ea":"#000",boxShadow:col==c?"2px 2px 0 #000":"none",borderRadius:"2px"}}>${l}</button>`)}</div></div>`}
    </div>`}
    ${SettingsBox(setForm,(k,v)=>setSetForm(x=>({...x,[k]:v})))}
    <${Btn} pri=${true} fn=${()=>launchTaken({orgName:curOrg?curOrg.n:"",region:reg,customName:rebrand?nm:"",color:col,set:{...setForm}})} t=${"TAKE OVER "+(rebrand&&nm.trim()?nm.trim():(curOrg?curOrg.n:"FRANCHISE"))}/>
    <${Btn} fn=${quick} t="QUICK START (B-TIER TAKEOVER)"/>
   </div>`
   :html`<div class="space-y-3">
    <input value=${nm} onInput=${e=>setNm(e.target.value)} maxLength="18" placeholder="Gold Rush" class="w-full border-2 p-3 text-sm font-black uppercase"/>
    <div class="flex gap-2">${[["#d9ff00","Volt"],["#ff2a4b","Crim"],["#38e88c","Mint"],["#00e5ff","Cyan"],["#ff7a00","Blaze"]].map(([c,l])=>html`<button onClick=${()=>setCol(c)} class="flex-1 py-2 text-[11px] font-black uppercase border-2" style=${{background:c,color:"#09090b",borderColor:col==c?"#f4f1ea":"#000",boxShadow:col==c?"2px 2px 0 #000":"none",borderRadius:"2px"}}>${l}</button>`)}</div>
    <div class="hd-card p-2.5 text-[11px] text-[#c7c3b9]">Start an expansion org with <b class="text-[#d9ff00]">$120K</b> and draft 3 starters from the 27-player Free Agent pool (all 119 rival orgs start with full pre-set lineups).</div>
    ${SettingsBox(setForm,(k,v)=>setSetForm(x=>({...x,[k]:v})))}
    <div class="hd-disp text-xl" style=${{color:col}}>${(nm.trim()||"Gold Rush")}</div>
    <${Btn} pri=${true} fn=${begin} t="CONTINUE TO EXPANSION DRAFT ($120K)"/>
    <${Btn} fn=${quick} t="QUICK START (B-TIER TAKEOVER)"/>
   </div>`}
  </div>`}
 if(scr=="off"&&ORG.mode=="season"&&SE.ss&&SE.ss.off){const S=SE.ss,O=S.off,pv=postVodSummary(),aw=O.awards;
  const doVod=()=>{applyPostVod(pVod);persist("off",no,prep);force()};
  const doMonth=()=>{offStep(oAct);setTrMsg("");persist("off",no,prep);force()};
  const skipPortal=()=>{while(O.m<5)offStep(oAct);setTrMsg("");persist("off",no,prep);force()};
  const tryNeg=(id,amt)=>{const r=negotiateFA(id,amt);setNegMsg(r.msg);if(r.ok){if(r.signed)setSel(selFrom(ORG.own));else{const f=findFA(id);if(f&&!isSel(id))toggleSel(f)}}persist("off",no,prep);force()};
  const trySwap=id=>{const r=signAgreedFA(id);setNegMsg(r.msg);if(r.ok)setSel(selFrom(ORG.own));persist("off",no,prep);force()};
  const tryRel=id=>{const r=releasePlayer(id);setNegMsg(r.msg);if(r.ok)setSel(selFrom(ORG.own));persist("off",no,prep);force()};
  const tryRes=id=>{const r=resignPlayer(id);setNegMsg(r.msg);persist("off",no,prep);force()};
  const pOrd=f=>ORG.own.includes(f.id)?0:f.rookSzn==ORG.season?1:!(ORG.signed&&ORG.signed[f.id])?2:3;
  const ownS=selFrom(ORG.own),ownSlots=[["IGL (Locked)",ownS.igl],["Core / Flex 1",ownS.c1],["Core / Flex 2",ownS.c2]];
  return html`<div class="max-w-xl mx-auto p-3 pb-2 space-y-3" style=${PT}>${Hub()}
   <div class="hd-card-volt p-0 overflow-hidden">
    <div class="hd-stripe"></div>
    <div class="p-3 flex items-center justify-between gap-2">
     <div class="min-w-0"><div class="hd-mono text-[9px] font-extrabold tracking-widest" style=${{color:ORG.c}}>${ORG.name.toUpperCase()} \u2022 8-WEEK BREAK</div><h1 class="hd-disp text-2xl text-[#f4f1ea] leading-none mt-0.5">Week ${O.m}/8${O.portal?" \u2022 Transfer Portal":" \u2022 Brand & Rest"}</h1></div>
     <div class="bg-[#09090b] border-2 border-[#38e88c] px-2.5 py-1 text-right shrink-0"><div class="hd-mono text-[8px] text-slate-400">BANK</div><div class="hd-disp text-lg text-[#38e88c] leading-none">$${ORG.bank}K</div></div>
    </div>
   </div>
   <div class="grid gap-1" style=${{gridTemplateColumns:"repeat(8,minmax(0,1fr))"}}>${[1,2,3,4,5,6,7,8].map(k=>html`<div class="py-1.5 text-center hd-mono text-[9px] font-black border-2" style=${k==O.m?{background:"#d9ff00",color:"#09090b",borderColor:"#000",boxShadow:"2px 2px 0 #ff2a4b"}:k<O.m?{background:"#38e88c",color:"#09090b",borderColor:"#000"}:k>=7?{background:"#09090b",color:"#00e5ff",borderColor:"#00e5ff"}:k>=5?{background:"#09090b",color:"#ff2a4b",borderColor:"#ff2a4b"}:{background:"#14141b",color:"#9a98a6",borderColor:"#2f2f3d"}}>${k>=7?"PR"+k:k>=5?"P"+k:"W"+k}</div>`)}</div>
   <div class="hd-card p-2.5 text-xs text-[#c7c3b9]">Season ${ORG.season} done: ${SE.rank?"GC rank #"+SE.rank:"DNQ for GC"}, prize <b class="text-[#d9ff00] hd-mono">+$${SE.prize}K</b>. Titles ${cr.champs} / Seasons ${cr.splits} / Best ${cr.best?"#"+cr.best:"-"}.${SE.gl.length?" Growth: "+SE.gl.join("; ")+".":""}</div>
   ${aw&&html`<div class="hd-card-volt p-3 space-y-2">
    <div class="flex items-center justify-between"><div class="hd-disp text-base text-[#d9ff00] leading-none">\u2605 Season ${aw.szn} Awards</div>${aw.bonus>0&&html`<span class="hd-stamp hd-mono px-2 py-0.5 text-[9px] font-black" style=${{background:"#38e88c",color:"#09090b"}}><span>+$${aw.bonus}K</span></span>`}</div>
    <div class="grid grid-cols-2 gap-1.5">${Object.entries(AWARD_META).map(([k,m])=>{const w=aw[k];if(!w)return null;return html`<button onClick=${()=>openProf(w.id)} class="text-left p-2 border-2" style=${w.ours?{background:"rgba(217,255,0,.11)",borderColor:"#d9ff00",borderRadius:"2px"}:{background:"#09090b",borderColor:"#2f2f3d",borderRadius:"2px"}}><div class="hd-mono text-[8px] text-slate-400 uppercase font-bold">${m.t}</div><div class="text-xs font-black uppercase truncate" style=${{color:w.ours?ORG.c:"#f4f1ea"}}>${w.n}</div><div class="hd-mono text-[9px] text-slate-400 truncate">${w.team} \u2022 ${w.role}</div></button>`})}</div>
   </div>`}
   <div class="hd-card p-2.5 space-y-2">
    <div class="flex items-center justify-between"><div class="hd-disp text-base text-[#f4f1ea] leading-none">Your Roster & Contracts</div><span class="hd-mono px-2 py-0.5 text-[9px] font-extrabold bg-[#09090b] text-[#d9ff00] border border-[#d9ff00]">${lineupTag(ROSTER)}</span></div>
    ${ownSlots.map(([lbl,id])=>{const f=id&&findFA(id),cy=id?ctrOf(id):0,reCost=f?Math.max(5,Math.round(starVal(f)*(morOf(id)>=75?.8:morOf(id)<55?1.05:.92))):0,reb=f?Math.max(2,Math.round(fc(f)*.3)):0;
     return html`<div class="flex items-center justify-between gap-2 text-[11px] border-t border-[#2f2f3d] pt-2">
      <div class="flex items-center gap-2 min-w-0">${f?html`<${Avatar} p=${f} sz=${34} own=${true}/><div class="min-w-0"><div class="flex items-center gap-1.5"><button onClick=${()=>openProf(f.id)} class="font-black uppercase text-left hover:underline truncate" style=${{color:RC[f.role]}}>${f.n}</button><${OvrPill} v=${ovr(f)}/></div><div class="hd-mono text-[9px] text-slate-400">${f.role} \u2022 ${ageOf(f)}Y \u2022 ${cy<=0?html`<b class="text-[#d9ff00]">EXP</b>`:cy+"Y"}</div></div>`:html`<span class="font-bold text-slate-300">${lbl}</span> <span class="text-[#ff2a4b] font-black uppercase">OPEN</span>`}</div>
      ${f&&html`<div class="flex gap-1 shrink-0"><button onClick=${()=>openProf(f.id)} class="hd-btn px-1.5 py-1 text-[9px] font-black">CARD</button>${cy<2&&html`<button onClick=${()=>openNeg("resign",f.id)} class="px-1.5 py-1 text-[9px] font-black uppercase border-2 border-black" style=${{background:"#38e88c",color:"#09090b",borderRadius:"2px"}}>$${reCost}K</button>`}<button onClick=${()=>tryRel(f.id)} class="px-1.5 py-1 text-[9px] font-black uppercase border-2 border-black text-white" style=${{background:"#ff2a4b",borderRadius:"2px"}}>+$${reb}K</button></div>`}
     </div>`})}
    ${(()=>{const bf=ORG.bench&&findFA(ORG.bench);return html`<div class="flex items-center justify-between gap-2 text-[11px] border-t border-[#2f2f3d] pt-2">
     <div class="flex items-center gap-2 min-w-0">${bf?html`<${Avatar} p=${bf} sz=${34} own=${true}/><div class="min-w-0"><div class="flex items-center gap-1.5"><button onClick=${()=>openProf(bf.id)} class="font-black uppercase text-left hover:underline truncate" style=${{color:RC[bf.role]}}>${bf.n}</button><${OvrPill} v=${ovr(bf)}/></div><div class="hd-mono text-[9px] text-[#00e5ff]">BENCH / ACADEMY (${bf.role})</div></div>`:html`<span class="font-bold text-slate-400">4th Slot (Bench / Academy)</span> <span class="hd-mono text-[9px] text-slate-500">EMPTY</span>`}</div>
     ${bf&&html`<div class="flex gap-1 shrink-0"><button onClick=${()=>openProf(bf.id)} class="hd-btn px-1.5 py-1 text-[9px] font-black">CARD</button><button onClick=${()=>{const r=releaseBench();setNegMsg(r.msg);persist("off",no,prep);force()}} class="px-1.5 py-1 text-[9px] font-black uppercase border-2 border-black text-white" style=${{background:"#ff2a4b",borderRadius:"2px"}}>REL</button></div>`}
    </div>`})()}
   </div>
   ${O.retWarn&&O.retWarn.length>0&&html`<div class="hd-card-volt p-0 overflow-hidden">
    <div class="hd-stripe"></div>
    <div class="p-3 space-y-2">
     <div class="flex items-center justify-between"><span class="hd-disp text-base text-[#d9ff00] leading-none">Veteran Retirement Decision</span><span class="hd-stamp hd-mono px-1.5 py-0.5 text-[9px] font-black" style=${{background:"#d9ff00",color:"#09090b"}}><span>HALL OF FAME</span></span></div>
     ${O.retWarn.map(w=>html`<div class="bg-[#09090b] border border-[#2f2f3d] p-2 space-y-1.5 text-[11px]">
      <div class="flex items-center justify-between"><b class="uppercase" style=${{color:RC[w.role]}}>${w.n} (Age ${w.age} \u2022 ${w.role})</b><${OvrPill} v=${w.ovr}/></div>
      ${w.done?html`<div class="hd-mono text-[10px] font-bold text-[#38e88c]">${w.res}</div>`
      :html`<div class="grid grid-cols-3 gap-1"><button onClick=${()=>{const r=pitchLastDance(w.pid,"bonus");setNegMsg(r.msg);if(r.retired)setSel(selFrom(ORG.own));persist("off",no,prep);force()}} class="py-1.5 px-1 text-[9px] font-black uppercase border-2 border-black" style=${{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}}>Last Dance $6k</button><button onClick=${()=>{const r=pitchLastDance(w.pid,"ring");setNegMsg(r.msg);if(r.retired)setSel(selFrom(ORG.own));persist("off",no,prep);force()}} class="py-1.5 px-1 text-[9px] font-black uppercase border-2 border-black" style=${{background:"#00e5ff",color:"#09090b",borderRadius:"2px"}}>Title Pitch $0k</button><button onClick=${()=>{const r=pitchLastDance(w.pid,"retire");setNegMsg(r.msg);setSel(selFrom(ORG.own));persist("off",no,prep);force()}} class="hd-btn py-1.5 px-1 text-[9px] font-black">HoF +$18k</button></div>`}
     </div>`)}
    </div>
   </div>`}
   ${DramaCard("off")}
   ${SocialFeedCard("off",4)}
   ${O.poach&&(()=>{const P=O.poach,mCost=Math.max(8,Math.round(P.offer*.85)),lFree=morOf(P.pid)>=85&&(ORG.career.champs||0)>0,lCost=lFree?0:Math.max(5,Math.round(P.offer*.45));
    const doPoach=ch=>{const r=resolvePoach(ch);setPoachMsg(r.msg);if(r.walked)setSel(selFrom(ORG.own));persist("off",no,prep);force()};
    return html`<div class="hd-card-crim p-0 overflow-hidden">
     <div class="hd-stripe-crim"></div>
     <div class="p-3 space-y-2">
      <div class="flex items-center justify-between"><div class="hd-disp text-base text-[#ff2a4b] leading-none">Rival Poach \u2022 ${P.rival}</div><span class="hd-stamp hd-mono px-2 py-0.5 text-[9px] font-black" style=${{background:P.done?"#38e88c":"#ff2a4b",color:P.done?"#09090b":"#fff"}}><span>${P.done?"RESOLVED":"URGENT"}</span></span></div>
      <div class="text-[11px] text-[#f4f1ea]"><b>${P.rival}</b> is trying to poach <b>${P.pName}</b> (${P.role}, ${P.ovr} OVR) with a <b class="text-[#d9ff00] hd-mono">$${P.offer}K</b> offer.</div>
      ${P.done?html`<div class="bg-[#09090b] border border-[#38e88c] p-2 hd-mono text-[10px] text-[#38e88c] font-bold">${P.res}</div>`
      :html`<div class="grid gap-1.5">
       <button onClick=${()=>doPoach("match")} class="w-full text-left p-2 border-2 border-[#38e88c] bg-[#09090b] text-[11px]"><div class="font-black uppercase text-[#38e88c]">Match & Extend 2yr ($${mCost}k)</div><div class="text-[10px] text-slate-400">Guaranteed retention +10 Morale</div></button>
       <button onClick=${()=>doPoach("loyalty")} class="w-full text-left p-2 border-2 border-[#d9ff00] bg-[#09090b] text-[11px]"><div class="font-black uppercase text-[#d9ff00]">Pitch Loyalty (${lCost?"$"+lCost+"k":"$0k Champ Discount"})</div><div class="text-[10px] text-slate-400">Odds scale with Morale (${morOf(P.pid)}) & Titles — risk of walkaway</div></button>
       <button onClick=${()=>doPoach("buyout")} class="w-full text-left p-2 border-2 border-[#2f2f3d] bg-[#09090b] text-[11px]"><div class="font-black uppercase text-[#f4f1ea]">Accept Buyout (+$${P.buyout}k Bank)</div><div class="text-[10px] text-slate-400">${P.pName} joins ${P.rival}; slot opens for Transfer Portal</div></button>
      </div>`}
      ${poachMsg&&!P.done&&html`<div class="hd-mono text-[10px] text-[#d9ff00] font-bold">${poachMsg}</div>`}
     </div>
    </div>`})()}
   ${negMsg&&!O.portal&&html`<div class="bg-[#09090b] border border-[#d9ff00] p-2 hd-mono text-xs text-[#d9ff00] font-bold">${negMsg}</div>`}
   ${!O.vod?html`<div class="hd-card-volt p-3 space-y-2">
    <div class="hd-disp text-base text-[#d9ff00] leading-none">Post-Season VOD Review (${pv.g}G${pv.gcG?", "+pv.gcG+" GC":""})</div>
    ${pv.g>0&&html`<div class="grid grid-cols-4 gap-1 text-center hd-mono">${[["Avg Pl","#"+pv.avgPl],["Szn PPG",pv.ppg],["GC PPG",pv.gcG?pv.gcPpg:"DNQ"],["Storm/G",pv.avgStorm]].map(([l,val])=>html`<div class="bg-[#09090b] border border-[#2f2f3d] py-1"><div class="text-xs font-extrabold">${val}</div><div class="text-[8px] text-slate-400 uppercase">${l}</div></div>`)}</div>`}
    <ul class="space-y-1 text-[11px] text-[#c7c3b9] list-disc pl-4">${pv.notes.map(t=>html`<li>${t}</li>`)}</ul>
    <div class="space-y-1">${POST_VOD.map(v=>html`<button onClick=${()=>setPVod(v.k)} class="w-full text-left p-2 border-2" style=${pVod==v.k?{background:"rgba(217,255,0,.11)",borderColor:"#d9ff00",borderRadius:"2px"}:{background:"#09090b",borderColor:"#2f2f3d",borderRadius:"2px"}}><div class="text-xs font-black uppercase">${v.n}</div><div class="text-[10px] text-slate-400">${v.d}</div></button>`)}</div>
    <button onClick=${doVod} class="w-full hd-cta py-2.5 text-xs font-black">Apply Post-Season VOD Directive</button>
   </div>`:html`<div class="bg-[#09090b] border border-[#38e88c] p-2 hd-mono text-[11px] text-[#38e88c] font-bold">VOD APPLIED: ${POST_VOD.find(x=>x.k==O.vod)?.n||O.vod}</div>`}
   <div class="hd-card p-2.5 space-y-2"><div class="hd-disp text-base text-[#f4f1ea] leading-none">Org Facilities</div>${FACS.map(([k,l,d])=>{const lv=ORG.fac[k];return html`<div class="flex items-center justify-between gap-2 text-[11px] border-t border-[#2f2f3d] pt-1.5"><div><b class="uppercase">${l}</b> <span class="hd-mono text-[#00e5ff]">Lv.${lv}</span><div class="text-slate-400">${d}</div></div>${lv<3?html`<button onClick=${()=>{if(buyFac(k)){persist("off",no,prep);setErr("")}else setErr("Not enough bank for "+l)}} class="px-2 py-1 font-black border-2 border-black shrink-0" style=${{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}}>Lv.${lv+1} $${facCost(lv)}k</button>`:html`<span class="hd-stamp hd-mono px-1.5 py-0.5 text-[9px] font-black" style=${{background:"#d9ff00",color:"#09090b"}}><span>MAX</span></span>`}</div>`})}</div>
   ${StaffBox("off")}
   ${AcadCard("off")}
   ${!O.portal?html`<div class="space-y-2">${TrainBox(!!O.trDone,()=>{O.trDone=true},"off")}<h2 class="hd-mono text-[10px] font-extrabold text-[#d9ff00] uppercase">// Break Week ${O.m}/8 Focus (Portal opens Wk 5)</h2>
    ${OFF_ACTS.map(a=>html`<button onClick=${()=>setOAct(a.k)} class="w-full text-left p-2.5 border-2" style=${oAct==a.k?{background:"rgba(217,255,0,.11)",borderColor:"#d9ff00",borderRadius:"2px"}:{background:"#14141b",borderColor:"#2f2f3d",borderRadius:"2px"}}><div class="text-xs font-black uppercase">${a.n}</div><div class="text-[10px] text-slate-400">${a.d}</div></button>`)}
    <div class="grid grid-cols-2 gap-2"><button onClick=${doMonth} class="hd-cta py-2.5 text-xs font-black">Advance (W${O.m}\u2192W${O.m+1})</button><button onClick=${skipPortal} class="hd-btn py-2.5 text-xs font-black">Sim to Portal (W5)</button></div>
   </div>`:html`<div class="space-y-2">
    <div class="hd-card-volt p-2 text-[11px] font-black uppercase text-[#d9ff00]">TRANSFER PORTAL ${O.m==6?"(WEEK 6/8 \u2022 LOCK DEADLINE)":"(WEEK 5 OF 8)"} \u2022 1 IGL + 2 Core/Flex.${O.lev?" Leverage +"+Math.round(O.lev*100)+"%.":""}</div>
    ${O.newRooks&&O.newRooks.length>0&&html`<div class="bg-[#09090b] border border-[#38e88c] p-2 text-[10px] text-[#c7c3b9]"><b class="text-[#38e88c] uppercase">S${ORG.season} Rookie Class:</b> ${O.newRooks.length} new prospects added. Tap <b>CARD</b> to scout hidden Dev traits.</div>`}
    ${negMsg&&html`<div class="bg-[#09090b] border border-[#d9ff00] p-2 hd-mono text-xs text-[#d9ff00] font-bold">${negMsg}</div>`}
    ${O.m==5&&html`<button onClick=${doMonth} class="w-full hd-btn py-2 text-xs font-black">Advance to Final Portal Week (Week 6/8)</button>`}
    ${ROLES.map(r=>html`<section><h2 class="hd-disp text-base mb-1" style=${{color:RC[r]}}>${r}${r=="IGL"?" (1 Required)":r=="Flex"?" (All-Class)":""}</h2><div class="grid gap-2">${allFA().filter(f=>f.role==r&&vis(f)).sort((a,b)=>pOrd(a)-pOrd(b)||ovr(b)-ovr(a)).map(f=>{const own=ORG.own.includes(f.id),bnch=ORG.bench==f.id,aiT=!own&&!bnch&&ORG.signed&&ORG.signed[f.id],ng=O.neg[f.id],ask=ng?ng.ask:fc(f),ag=own||(ng&&ng.st=="accepted"),wk=ng&&ng.st=="walked",on=isSel(f.id),dv=DEV_T[devOf(f)],dk=devKnown(f),isRk=f.rookSzn==ORG.season,bCost=Math.max(4,Math.round(fc(f)*.5));
     return html`<div class=${"p-2.5 space-y-1.5 "+(on?"hd-card-volt":"hd-card")+(wk||aiT?" opacity-45":"")}>
      <div class="flex items-center gap-2.5">
       <${Avatar} p=${f} sz=${38} own=${own||bnch}/>
       <div class="flex-1 min-w-0">
        <div class="flex justify-between items-center gap-1 text-sm font-black"><span class="flex items-center gap-1 flex-wrap"><button onClick=${()=>openProf(f.id)} class="hover:underline uppercase text-left">${f.n}</button><${OvrPill} v=${ovr(f)}/>${isRk&&html`<span class="hd-stamp px-1 py-0.5 text-[8px] font-black" style=${{background:"#38e88c",color:"#09090b"}}><span>NEW</span></span>`}<span class="hd-mono text-[9px] font-bold" style=${{color:dk?dv.c:"#64748b"}}>${dk?dv.n:"DEV: ?"}</span></span><span class="hd-mono text-[11px] shrink-0">${own?html`<span class="text-[#38e88c]">SIGNED</span>`:bnch?html`<span class="text-[#00e5ff]">BENCH</span>`:aiT?html`<span class="text-slate-400">${aiT}</span>`:ng&&ng.st=="accepted"?html`<span class="text-[#38e88c]">$${ng.deal}K OK</span>`:wk?html`<span class="text-[#ff2a4b]">WALKED</span>`:ng&&ng.st=="counter"?html`<span class="text-[#d9ff00]">$${ask}K</span>`:"$"+ask+"K"}</span></div>
        <div class="flex items-center justify-between gap-1 hd-mono text-[10px] text-slate-400 mt-0.5"><span>A${f.aim} I${f.iq} C${f.com} L${f.clu} G${f.agg}</span><span class="flex gap-1 shrink-0"><button onClick=${()=>openProf(f.id)} class="hd-btn px-1.5 py-0.5 text-[8px] font-black">CARD</button><button onClick=${()=>openCmp(f.id)} class="hd-btn px-1.5 py-0.5 text-[8px] font-black">VS</button>${!own&&!bnch&&!aiT&&!(ng&&ng.st=="accepted")&&!(ng&&ng.st=="walked")?html`<button onClick=${()=>openNeg("fa",f.id)} class="px-1.5 py-0.5 text-[8px] font-black uppercase border border-black" style=${{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}}>TALK</button>`:""}</span></div>
       </div>
      </div>
      ${ag?html`<div class="flex gap-1">${!own&&ng&&ng.st=="accepted"&&html`<button onClick=${()=>trySwap(f.id)} class="flex-1 py-1 text-[10px] font-black uppercase border-2 border-black" style=${{background:"#38e88c",color:"#09090b",borderRadius:"2px"}}>Swap & Sign ($${ng.deal}k)</button>`}<button onClick=${()=>toggleSel(f)} class="flex-1 py-1 text-[10px] font-black uppercase border-2" style=${on?{background:"#d9ff00",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#14141b",color:"#f4f1ea",borderColor:"#2f2f3d",borderRadius:"2px"}}>${on?"Selected S"+(ORG.season+1):"Select "+f.n}</button></div>`
      :!wk&&!aiT&&!bnch&&html`<div class="flex gap-1">${ng&&ng.st=="counter"?html`<button onClick=${()=>tryNeg(f.id,ask)} class="flex-1 py-1 text-[10px] font-black uppercase border-2 border-black" style=${{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}}>Accept $${ask}k</button><button onClick=${()=>tryNeg(f.id,Math.max(1,ask-2))} class="flex-1 hd-btn py-1 text-[10px] font-black">Push $${Math.max(1,ask-2)}k</button>`:html`<button onClick=${()=>tryNeg(f.id,Math.max(1,Math.round(ask*.85)))} class="flex-1 hd-btn py-1 text-[10px] font-black">Low $${Math.max(1,Math.round(ask*.85))}k</button><button onClick=${()=>tryNeg(f.id,ask)} class="flex-1 py-1 text-[10px] font-black uppercase border-2 border-black" style=${{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}}>Fair $${ask}k</button><button onClick=${()=>tryNeg(f.id,Math.round(ask*1.15))} class="flex-1 py-1 text-[10px] font-black uppercase border-2 border-black" style=${{background:"#38e88c",color:"#09090b",borderRadius:"2px"}}>+$${Math.round(ask*1.15)}k</button>`}${!ORG.bench&&html`<button onClick=${()=>{const r=signToBench(f.id);setNegMsg(r.msg);if(r.ok)persist("off",no,prep);force()}} class="px-2 py-1 text-[10px] font-black uppercase border-2 border-black shrink-0" style=${{background:"#00e5ff",color:"#09090b",borderRadius:"2px"}}>B $${bCost}k</button>`}</div>`}
     </div>`})}</div></section>`)}
   </div>`}
   ${O.news.length>0&&html`<div class="hd-card p-2.5 space-y-1"><div class="hd-mono text-[10px] font-extrabold text-[#d9ff00]">// OFF-SEASON WIRE</div>${O.news.slice(0,5).map(l=>html`<div class="text-[10px] text-[#c7c3b9]">${l}</div>`)}</div>`}
   ${O.portal&&html`<div class="sticky bottom-0 z-10 -mx-3 px-3 pt-2 hd-dock space-y-2" style=${SB}><div class="flex items-center justify-between gap-2 hd-mono text-[11px] font-extrabold"><span class=${rem<0?"text-[#ff2a4b]":"text-[#38e88c]"}>BANK $${ORG.bank}K \u2022 SPEND $${spend}K \u2022 REM $${rem}K</span><span class="text-[#d9ff00]">${validTrio(selFs)?lineupTag(selFs):"1 IGL + 2"}</span></div>${err&&html`<div class="text-xs text-[#ff2a4b] font-bold">${err}</div>`}
   <div class="flex gap-2"><button onClick=${()=>{setSel(selFrom(ORG.own));setErr("")}} class="flex-1 hd-btn py-2 text-[10px] font-black">Keep Current ($0k)</button>${ORG.own.length<3&&html`<button onClick=${()=>{const r=emergencyCallup();setNegMsg(r.msg);if(r.ok){setSel(selFrom(ORG.own));persist("off",no,prep)}force()}} class="px-2.5 py-2 text-[10px] font-black uppercase border-2 border-black shrink-0" style=${{background:"#00e5ff",color:"#09090b",borderRadius:"2px"}}>Call-Up ($0k)</button>`}</div>
   <${Btn} pri=${true} fn=${lock} t=${"Lock Roster & Start Season "+(ORG.season+1)}/></div>`}</div>`}
 if(scr=="draft"||scr=="off"){const off=scr=="off";return html`<div class="max-w-xl mx-auto p-3 pb-2 space-y-3" style=${PT}>${scr=="off"&&Hub()}
  <div><div class="text-[11px] tracking-widest" style=${{color:ORG.c}}>${ORG.name.toUpperCase()}</div><h1 class="text-xl font-extrabold">${off?"Off-Season / Transfer Window":"Roster Draft"}</h1><div class="text-[11px] text-slate-400 mt-0.5">Pick 1 IGL + any 2 Core/Flex players (Classic, Double Fragger, Double Support, or Flex).</div></div>
  ${!off&&CoachTip("draft","Roster Draft","Pick 1 IGL + 2 Core/Flex players within your $120k budget \u2014 or tap Auto-Fill Roster below to jump right in.",null)}
  ${off&&html`<div class="rounded-xl hd-card p-2.5 text-xs">${ORG.mode=="season"?"Season "+ORG.season:"Split "+cr.splits} done: ${SE.rank?"rank #"+SE.rank:"did not qualify for the GC"}, prize <b class="text-amber-300">+$${SE.prize}k</b>. Titles ${cr.champs} / ${ORG.mode=="season"?"Seasons":"Splits"} ${cr.splits} / Best ${cr.best?"#"+cr.best:"-"}. Keeping everyone restores Form to ${Math.min(100,75+rb())}.${SE.gl.length?" Growth: "+SE.gl.join("; ")+".":""}</div>`}
  ${off&&html`<div class="rounded-xl hd-card p-2.5 space-y-2"><div class="text-xs font-bold">Org Facilities</div>${FACS.map(([k,l,d])=>{const lv=ORG.fac[k];return html`<div class="flex items-center justify-between gap-2 text-[11px]"><div><b>${l}</b> Lv.${lv}<div class="text-slate-400">${d}</div></div>${lv<3?html`<button onClick=${()=>{if(buyFac(k)){persist("off",no,prep);setErr("")}else setErr("Not enough bank for "+l)}} class="rounded bg-amber-400 text-slate-900 px-2 py-1 font-bold">Lv.${lv+1} $${facCost(lv)}k</button>`:html`<span class="text-amber-300 font-bold">MAX</span>`}</div>`})}</div>`}
  ${ROLES.map(r=>html`<section><h2 class="text-sm font-bold mb-1" style=${{color:RC[r]}}>${r}${r=="IGL"?" (1 Required)":r=="Flex"?" (All-Class Comfort)":""}</h2><div class="grid gap-2">${allFA().filter(f=>f.role==r&&vis(f)&&(!ORG.signed||!ORG.signed[f.id]||ORG.own.includes(f.id))).map(f=>{const dv=DEV_T[devOf(f)],on=isSel(f.id);return html`<div onClick=${()=>toggleSel(f)} class=${"cursor-pointer text-left rounded-xl hd-card p-2.5 flex items-center gap-2.5 "+(on?"!border-amber-400":"")}><${Avatar} p=${f} sz=${38} own=${ORG.own.includes(f.id)}/><div class="flex-1 min-w-0"><div class="flex justify-between items-center text-sm font-bold"><span class="flex items-center gap-1.5 flex-wrap">${f.n} <${OvrPill} v=${ovr(f)}/> <span class="text-[10px]" style=${{color:dv.c}}>${dv.n}</span></span><span class="tabular-nums shrink-0">$${fc(f)}k${ORG.own.includes(f.id)?" (signed)":""}</span></div><div class="flex items-center justify-between gap-1 text-[11px] text-slate-300 mt-0.5"><span>Aim ${f.aim} / IQ ${f.iq} / Com ${f.com} / Clu ${f.clu} / Agg ${f.agg}</span><span class="flex gap-1 shrink-0"><button onClick=${e=>{e.stopPropagation();openProf(f.id)}} class="rounded bg-slate-800 border border-slate-700 px-1.5 py-0.5 text-[9px] font-bold">Profile</button><button onClick=${e=>{e.stopPropagation();openCmp(f.id)}} class="rounded bg-slate-800 border border-slate-700 px-1.5 py-0.5 text-[9px] font-bold">Compare</button></span></div><div class="text-[10px] text-slate-500 truncate">${f.tr}</div></div></div>`})}</div></section>`)}
  <div class="sticky bottom-0 z-10 -mx-3 px-3 pt-2 hd-dock space-y-2" style=${SB}><div class="flex items-center justify-between gap-2 text-xs font-bold tabular-nums"><span class=${rem<0?"text-red-400":"text-emerald-400"}>Bank $${ORG.bank}k / Spend $${spend}k / Rem $${rem}k</span><span class="text-amber-300">${validTrio(selFs)?lineupTag(selFs):"1 IGL + 2 Core"}</span></div>${err&&html`<div class="text-xs text-red-400">${err}</div>`}
  <div class="grid grid-cols-2 gap-2"><button onClick=${()=>{const a=autoFill(ORG.bank,ORG.own);if(a)setSel(selFrom(a))}} class="rounded-lg bg-slate-800 border border-slate-700 py-2 text-xs font-bold">Auto-Fill Roster</button><button onClick=${()=>setSel(off?selFrom(ORG.own):{igl:null,c1:null,c2:null})} class="rounded-lg bg-slate-800 border border-slate-700 py-2 text-xs font-bold">Reset</button></div>
  <${Btn} pri=${true} fn=${lock} t=${off?(ORG.mode=="season"?"Start Season "+(ORG.season+1):"Start Split "+(cr.splits+1)):"Lock In Roster"}/></div></div>`}

 if(scr=="bracket"){const B=SE.br,L=B&&ourLb(),spl=B&&bk(B)=="split",sv=spl&&(bsv=="B"||bsv=="all")?"lobby":bsv,nAll=B&&!spl?4*B.h:0,cut=B&&!(sv=="lobby"&&B.g==0&&B.prev&&bv=="prev")?cutAt(B):0;let rows=[],lab="",all=false,bids=false;
  if(!B){lab="Standings";rows=rowsOf(SE.tbl)}
  else if(sv=="B"){const bl=B.LB.find(l=>l.id=="B");lab="Group B (off-screen)"+(bl?" - In Progress":" - Completed: Group Stage Final");rows=rowsOf(bl?bl.tbl:(B.snap.group?B.snap.group.B.tbl:{}))}
  else if(sv=="bids")bids=true;else if(sv=="all")all=true;
  else if(B.done){lab="Completed: "+(B.prev||SN[B.stage])+" Final";rows=rowsOf(SE.tbl)}
  else if(B.g==0&&B.prev&&bv=="prev"){lab="Completed: "+B.prev+" Final";rows=rowsOf(SE.tbl)}
  else if(B.g==0&&B.prev){lab=L?"Up Next: "+nxt()+" - 0 Games Played":"Eliminated - bracket simulated off-screen";rows=L?L.names.map(n=>({n,...(L.tbl[n]||{pts:0,kills:0,wins:0,gp:0})})).sort(cmpR):[]}
  else{lab=brTag();rows=L?rowsOf(L.tbl):[]}
  const tb=(k,l,cur,fn)=>html`<button onClick=${()=>fn(k)} class=${"flex-1 rounded py-1.5 text-[11px] font-bold "+(cur==k?"bg-amber-400 text-slate-900":"bg-slate-800 text-slate-300")}>${l}</button>`;
  return html`<div class="max-w-xl mx-auto p-3 pb-6 space-y-3" style=${PT}>${Hub()}<h1 class="text-xl font-extrabold">Bracket & Standings</h1>${B&&brHud()}
  ${B&&html`<div class="flex gap-1">${tb("lobby","Our Lobby",sv,setBsv)}${!spl&&tb("B","Group B",sv,setBsv)}${!spl&&tb("all","All "+nAll,sv,setBsv)}${SE.ss&&tb("bids","Bids",sv,setBsv)}</div>`}
  ${B&&sv=="lobby"&&B.g==0&&B.prev&&!B.done&&html`<div class="flex gap-1">${tb("prev","Completed",bv,setBv)}${tb("next","Up Next",bv,setBv)}</div>`}
  ${bids&&SE.ss&&bidsView(bReg,setBReg)}${!all&&!bids&&html`<div class="text-xs font-bold text-amber-300">${lab}</div>${rows.length?Rows(rows,cut):html`<div class="text-xs text-slate-400">No games played yet.</div>`}${B&&html`<div class="text-[10px] text-slate-500">${cut?"Amber line = "+(B.stage=="sf"?"Auto-Bid (#1)":"Top "+cut+" cut")+". ":""}Stage/Finals Pts reset to 0 every bracket (Finals start with Winners advance pts); ${mpOn(B)?"Match Point ("+MPT+") uses Finals Pts only.":"no Match Point in this bracket."} All-Stage = cumulative match points across brackets.</div>`}`}
  ${all&&html`<div class="text-xs font-bold text-amber-300">All ${nAll} squads (${KN[bk(B)]}): group seed and bracket status</div><div class="text-[11px]">${seedRows().map(r=>html`<div class="grid grid-cols-[2.5rem_1fr_auto] gap-2 px-1 py-1 border-t border-slate-800" style=${r.n==ORG.name?{color:ORG.c,fontWeight:700}:{}}><span>${r.seed}</span><span class="truncate">${r.n==ORG.name?"YOU - ":""}${r.n}</span><span class="text-slate-400">${r.status}${r.adv?" / +"+r.adv+" adv":""}</span></div>`)}</div>`}</div>`}
 if(scr=="career"){const cr2=ORG.career,awList=ORG.awards||[],hofList=ORG.hof||[],retList=ORG.retired||[],rivList=Object.entries(ORG.rivalries||{}).filter(([,v])=>v&&v.heat>0).sort((a,b)=>b[1].heat-a[1].heat),spCur=ORG.sponsor&&ORG.sponsor.szn==ORG.season?ORG.sponsor:null,spObj=spCur&&SPONSORS.find(x=>x.k==spCur.k),ft=fanTier(),leg=orgLegacyRank(),msSet=new Set(ORG.milestones||[]);
  return html`<div class="max-w-xl mx-auto p-3 pb-6 space-y-3" style=${PT}>${Hub()}
   <div class="flex items-center justify-between"><div class="flex items-center gap-2"><h1 class="text-xl font-extrabold">Front Office & Career</h1><span class="rounded-md px-2 py-0.5 text-[10px] font-black text-slate-950" style=${{background:leg.c}}>${leg.r}</span></div><span class="text-xs font-bold text-amber-300 tabular-nums">$${ORG.bank}k</span></div>
   <div class="grid grid-cols-4 gap-1 text-center">${[["Titles",cr2.champs],[ORG.mode=="season"?"Seasons":"Splits",cr2.splits],["Fans",fmtFans(ORG.fans||2500)],["Milestones",msSet.size+"/"+DYNASTY_MS.length]].map(([l,v])=>html`<div class="rounded bg-slate-800 py-2"><div class="font-bold text-sm">${v}</div><div class="text-[9px] text-slate-400">${l}</div></div>`)}</div>
   <div class="grid grid-cols-4 gap-1 p-1 rounded-xl hd-card">${[["office","Office"],["hof","Dynasty"],["almanac","Almanac"],["saves","Saves"]].map(([k,l])=>html`<button onClick=${()=>setCarTab(k)} class=${"rounded-lg py-1.5 text-[10px] font-bold "+(carTab==k?"bg-amber-400 text-slate-900":"text-slate-400")}>${l}</button>`)}</div>
    ${carTab=="office"&&html`<div class="space-y-3">
    <div class="rounded-xl hd-card p-3 flex items-center justify-between gap-2 text-[11px]"><div><div class="text-[10px] font-extrabold uppercase tracking-wider" style=${{color:ft.c}}>${ft.n} \u2022 ${fmtFans(ORG.fans||2500)} Fans</div><div class="text-slate-300">Split Merch: <b class="text-emerald-400">+$${ft.merch}k</b> + <b class="text-sky-300">$5k Bcast</b>/split${ft.disc?html` \u2022 FA Prestige: <b class="text-amber-300">-${Math.round(ft.disc*100)}% salaries</b>`:""}</div></div><span class="rounded-lg px-2 py-1 text-[10px] font-black text-slate-950 shrink-0" style=${{background:leg.c}}>Rank ${leg.r}</span></div>
    ${RunScoreCard()}
    ${BoardCard()}
    ${spObj&&html`<div class="rounded-xl hd-card border-emerald-500/40 p-2.5 text-[11px] space-y-1"><div class="flex items-center justify-between"><span class="font-extrabold text-emerald-400">Season ${ORG.season} Sponsor: ${spObj.n}</span><span class="rounded px-1.5 py-0.5 text-[9px] font-bold bg-slate-800 text-slate-300">${spObj.tier}</span></div><div class="text-slate-300">${spCur.paid1?"\u2705":"\u25cb"} ${spObj.m1}</div><div class="text-slate-300">${spCur.paid2?"\u2705":"\u25cb"} ${spObj.m2}</div></div>`}
    ${StaffBox(SE.done?"off":hasCamp?"camp":"prep")}
    ${SettingsBox(ORG.set,(k,v)=>{ORG.set={...freshSet(),...(ORG.set||{}),[k]:v};persist(SE.done?"off":hasCamp?"camp":"prep",no,prep);force()})}
    <button onClick=${()=>{ORG.tips={};persist(SE.done?"off":hasCamp?"camp":"prep",no,prep);setErr("Coach onboarding tips reset!");force()}} class="w-full rounded-lg bg-slate-800 border border-slate-700 py-2 text-[11px] font-bold text-sky-300">Reset Coach Onboarding Tips</button>
    <section class="rounded-xl hd-card p-3 space-y-1.5"><h2 class="text-xs font-extrabold text-red-400">Org Rivalries (${rivList.length})</h2>
     ${rivList.length?rivList.slice(0,5).map(([rn,rv])=>html`<div class="flex items-center justify-between text-[11px] border-t border-slate-800 pt-1"><div><b class="text-slate-100">${rn}</b><div class="text-[10px] text-slate-400">${rv.reason}</div></div><span class="rounded px-1.5 py-0.5 text-[10px] font-extrabold bg-red-950/60 border border-red-700/50 text-red-300">Heat ${rv.heat}/10</span></div>`)
     :html`<div class="text-[11px] text-slate-500">No active rivalries yet. Endgame wipes, poaching, and Grand Finals clashes ignite org rivalries.</div>`}
    </section>
    ${SE.done&&html`<${Btn} pri=${true} fn=${()=>openDraft("off")} t="Open Off-Season / Transfers & Facilities"/>`}
   </div>`}
   ${carTab=="hof"&&html`<div class="space-y-3">
    <section class="rounded-xl hd-card border-amber-400/50 p-3 space-y-2">
     <div class="flex items-center justify-between"><h2 class="text-xs font-extrabold text-amber-300">\u2605 Dynasty Milestones (${msSet.size}/${DYNASTY_MS.length})</h2><span class="text-[10px] font-bold" style=${{color:leg.c}}>${leg.label}</span></div>
     <div class="grid gap-1.5">${DYNASTY_MS.map(m=>{const done=msSet.has(m.k);return html`<div class=${"rounded-lg p-2 border flex items-center justify-between gap-2 text-[11px] "+(done?"border-emerald-500/50 bg-emerald-950/25":"border-slate-800 bg-slate-900/70 opacity-75")}><div><div class=${"font-bold "+(done?"text-emerald-300":"text-slate-300")}>${done?"\u2705 ":"\ud83d\udd12 "}${m.n}</div><div class="text-[10px] text-slate-400">${m.d}</div></div><span class=${"rounded px-1.5 py-0.5 text-[9px] font-extrabold shrink-0 "+(done?"bg-emerald-800 text-emerald-100":"bg-slate-800 text-amber-300")}>+${fmtFans(m.fans)}</span></div>`})}</div>
    </section>
    <section class="rounded-xl hd-card border-amber-400/50 p-3 space-y-2"><h2 class="text-xs font-extrabold text-amber-300">\u2605 Org Hall of Fame (${hofList.length})</h2>
     ${hofList.length?hofList.map(h=>html`<div class="flex items-center justify-between text-[11px] border-t border-slate-800 pt-1.5"><div><b style=${{color:RC[h.role]||"#facc15"}}>${h.n}</b> <span class="text-[10px] text-slate-400">(${h.role} \u2022 Ret S${h.szn}, Age ${h.age})</span><div class="text-[10px] text-slate-400">${h.stats?h.stats.g+"g / "+h.stats.k+" K / "+(h.stats.titles||0)+" Titles":"Org Legend"}${h.awards?" \u2022 "+h.awards+" Award(s)":""}</div></div><${OvrPill} v=${h.ovr}/></div>`)
     :html`<div class="text-[11px] text-slate-500">No inductees yet. Signed veterans who retire (Ages 32-40) are immortalized here.</div>`}
    </section>
    ${awList.length>0&&html`<section class="rounded-xl border border-slate-700 bg-slate-900 p-3 space-y-2"><h2 class="text-xs font-extrabold text-amber-300">\u2605 League Awards & Trophy Case</h2>${awList.slice(0,6).map(a=>html`<div class="border-t border-slate-800 pt-1.5 text-[11px] space-y-0.5"><div class="font-bold text-slate-200">Season ${a.szn}</div><div class="text-slate-400">MVP: <b style=${{color:a.mvp&&a.mvp.ours?ORG.c:"#e2e8f0"}}>${a.mvp&&a.mvp.n}</b> (${a.mvp&&a.mvp.team}) \u2022 GC MVP: <b style=${{color:a.gcMvp&&a.gcMvp.ours?ORG.c:"#e2e8f0"}}>${a.gcMvp&&a.gcMvp.n}</b> \u2022 ROTY: <b style=${{color:a.roty&&a.roty.ours?ORG.c:"#e2e8f0"}}>${a.roty&&a.roty.n}</b></div></div>`)}</section>`}
    <section class="rounded-xl hd-card p-3 space-y-1.5"><h2 class="text-xs font-bold text-slate-200">Last Match Breakdown ${LAST.no?"(Game "+LAST.no+")":""}</h2>${LAST.b.length?html`<ul class="space-y-1 text-xs text-slate-300 list-disc pl-4">${LAST.b.map(t=>html`<li>${t}</li>`)}</ul>`:html`<div class="text-xs text-slate-400">Play a match to see your tactical breakdown.</div>`}</section>
    ${retList.length>0&&html`<details class="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-[11px]"><summary class="cursor-pointer font-bold text-slate-400">Retired Prospects Archive (${retList.length})</summary><div class="mt-1.5 space-y-1">${retList.slice(0,10).map(r=>html`<div class="flex justify-between text-[10px] text-slate-400 border-t border-slate-800/70 pt-1"><span>${r.n} (${r.role}, S${r.rookSzn}\u2013S${r.retSzn})</span><span>${r.ovr} OVR</span></div>`)}</div></details>`}
   </div>`}
   ${carTab=="almanac"&&(()=>{const alm=ORG.almanac||[],rec=ORG.records||{bestPts:{v:0},bestKills:{v:0}};
    const topK=Object.entries(ORG.pStats||{}).map(([id,s])=>{const f=findFA(+id);return f?{id:+id,n:f.n,k:s.k||0,g:s.g||0}:null}).filter(Boolean).sort((a,b)=>b.k-a.k)[0];
    const topWorld=Object.entries(ORG.world||{}).filter(([,w])=>w&&typeof w.r=="number").sort((a,b)=>b[1].r-a[1].r)[0];
    const regTeams=(SE.ss&&SE.ss.teams&&SE.ss.teams[almReg])||(worldTeams()[almReg]||[]);
    const dirRows=regTeams.map(n=>{const ours=n==ORG.name,w=!ours&&ORG.world&&ORG.world[n]?ORG.world[n]:null,r=ours?(ROSTER.length?Math.round(ROSTER.reduce((a,p)=>a+ovr(p),0)/ROSTER.length*10)/10:75):(w?w.r:70),d=w?w.d:0;
     const signed=allFA().filter(f=>ORG.signed&&ORG.signed[f.id]==n).sort((a,b)=>ovr(b)-ovr(a)).slice(0,3).map(f=>({id:f.id,n:f.n,role:f.role,ovr:Math.round(ovr(f))}));
     const wBase=ours?ROSTER.map(p=>({id:p.id,n:p.n,role:p.role,ovr:Math.round(ovr(p))})):(signed.length>=3?signed:[...signed,...worldRosterOf(n,r,ORG.wSeed).slice(0,3-signed.length).map(p=>({id:p.id||0,n:p.n,role:p.role,ovr:p.ovr,raw:p}))]);
     const riv=ORG.rivalries&&ORG.rivalries[n]&&ORG.rivalries[n].heat>0?ORG.rivalries[n].heat:0;
     return{n,ours,r,d,tier:ours?"YOU":orgTier(r),stars:wBase,riv}}).sort((a,b)=>b.r-a.r);
    return html`<div class="space-y-3">
     <section class="rounded-xl hd-card border-amber-400/40 p-3 space-y-2">
      <h2 class="text-xs font-extrabold text-amber-300">\ud83c\udfc6 All-Time League Records</h2>
      <div class="grid grid-cols-2 gap-1.5 text-[11px]">
       <div class="rounded-lg bg-slate-900/90 p-2 border border-slate-800"><div class="text-[9px] text-slate-400 uppercase font-bold">Best Single-Match Pts</div><div class="text-sm font-black text-amber-300 tabular-nums">${rec.bestPts&&rec.bestPts.v?rec.bestPts.v+" pts":"-"}</div><div class="text-[9px] text-slate-400 truncate">${rec.bestPts&&rec.bestPts.v?"S"+rec.bestPts.szn+" \u2022 "+(rec.bestPts.map||""):"Play matches to set"}</div></div>
       <div class="rounded-lg bg-slate-900/90 p-2 border border-slate-800"><div class="text-[9px] text-slate-400 uppercase font-bold">Most Match Squad Kills</div><div class="text-sm font-black text-sky-300 tabular-nums">${rec.bestKills&&rec.bestKills.v?rec.bestKills.v+" K":"-"}</div><div class="text-[9px] text-slate-400 truncate">${rec.bestKills&&rec.bestKills.v?"S"+rec.bestKills.szn+" \u2022 "+(rec.bestKills.map||""):"Play matches to set"}</div></div>
       <div class="rounded-lg bg-slate-900/90 p-2 border border-slate-800"><div class="text-[9px] text-slate-400 uppercase font-bold">Career Kills Leader</div><div class="text-xs font-extrabold text-white truncate">${topK?topK.n+" ("+topK.k+" K)":"-"}</div><div class="text-[9px] text-slate-400">${topK?topK.g+" games played":"No career kills yet"}</div></div>
       <div class="rounded-lg bg-slate-900/90 p-2 border border-slate-800"><div class="text-[9px] text-slate-400 uppercase font-bold">Top Rated World Org</div><div class="text-xs font-extrabold text-emerald-300 truncate">${topWorld?topWorld[0]:"-"}</div><div class="text-[9px] text-slate-400">${topWorld?"Rating "+topWorld[1].r+" ("+orgTier(topWorld[1].r)+"-tier)":"World initialized"}</div></div>
      </div>
     </section>
     <section class="rounded-xl hd-card p-3 space-y-2">
      <h2 class="text-xs font-extrabold text-sky-300">Past Season Champions (${alm.length})</h2>
      ${alm.length?alm.map(a=>html`<div class="rounded-lg bg-slate-900/80 border border-slate-800 p-2 text-[11px] flex items-center justify-between gap-2"><div class="min-w-0"><div class="font-extrabold truncate"><span class="text-amber-300 mr-1">S${a.szn}</span><span style=${{color:a.champ==ORG.name?ORG.c:"#f1f5f9"}}>${a.champ}</span> <span class="text-[9px] text-slate-400">(${a.champReg})</span></div><div class="text-[10px] text-slate-400 truncate">MVP: ${a.mvp} \u2022 ROTY: ${a.roty}</div></div><span class="rounded px-1.5 py-0.5 text-[9px] font-bold bg-slate-800 text-slate-300 shrink-0">${a.ourRank?"You #"+a.ourRank:"DNQ"}</span></div>`)
      :html`<div class="text-[11px] text-slate-500">Complete Season 1 to record the first World Champion in the Almanac.</div>`}
     </section>
     <section class="rounded-xl hd-card p-3 space-y-2">
      <div class="flex items-center justify-between"><h2 class="text-xs font-extrabold text-slate-200">120-Org World Directory</h2><span class="text-[10px] text-slate-400">30 Orgs / Region</span></div>
      <div class="grid grid-cols-4 gap-1">${REGS.map(r=>html`<button onClick=${()=>setAlmReg(r)} class=${"rounded-lg py-1.5 text-[11px] font-extrabold "+(almReg==r?"bg-amber-400 text-slate-900":"bg-slate-800 text-slate-300")}>${r}</button>`)}</div>
      <div class="space-y-1.5 max-h-80 overflow-y-auto pr-0.5">${dirRows.map((o,i)=>html`<div class=${"rounded-lg p-2 border text-[11px] "+(o.ours?"border-amber-400/60 bg-amber-400/10":"border-slate-800 bg-slate-900/70")}>
       <div class="flex items-center justify-between gap-2"><span class="font-bold truncate" style=${o.ours?{color:ORG.c}:{}}><span class="text-slate-500 mr-1">#${i+1}</span>${o.ours?"\u2605 ":""}${o.n}</span><span class="flex items-center gap-1.5 shrink-0">${o.riv>0&&html`<span class="rounded px-1 py-0.5 text-[9px] font-bold bg-red-950 text-red-300">Rival ${o.riv}</span>`}<b class=${"px-1 rounded text-[9px] "+(TC[o.tier]||"bg-amber-400 text-slate-900")}>${o.tier}</b><span class="text-[10px] text-slate-300 tabular-nums">${o.r}</span>${o.d>0.4?html`<span class="text-[9px] text-emerald-400">\u25B2</span>`:o.d<-0.4?html`<span class="text-[9px] text-red-400">\u25BC</span>`:""}</span></div>
       ${o.stars.length>0&&html`<div class="flex flex-wrap gap-1 mt-1">${o.stars.map(st=>html`<button onClick=${()=>st.raw&&!o.ours&&!findFA(st.id)?openWorldProf(st.raw,o.n):st.id&&openProf(st.id)} class="rounded bg-slate-950/90 border border-slate-700/80 px-1.5 py-0.5 text-[9px] font-bold text-slate-200 hover:border-amber-400">${st.n} (${st.ovr})</button>`)}</div>`}
      </div>`)}</div>
     </section>
    </div>`})()}
   ${carTab=="saves"&&html`<section class="space-y-2"><h2 class="text-sm font-bold">Save Slots</h2><div class="space-y-2">${[0,1,2].map(i=>{const d=SV.slots[i],o=d&&d.org,cf=conf&&conf.i==i?conf.k:"";return html`<div class="rounded-lg border border-slate-700 bg-slate-800/60 p-2 text-[11px]"><div class="flex justify-between font-bold"><span>Slot ${i+1}${ACT.slot==i?" (active)":""}</span>${o?html`<span style=${{color:o.c}}>${o.name}</span>`:html`<span class="text-slate-500">Empty</span>`}</div>${o&&html`<div class="text-slate-400">${o.mode=="season"?"Season "+(o.season||1):"Split "+(o.career.splits+(d.phase=="off"?0:1))} / $${o.bank}k / Titles ${o.career.champs}</div><div class="flex gap-2 mt-1"><button onClick=${()=>{const c=loadSlot(i);if(c)enter(c)}} class="flex-1 rounded bg-slate-700 py-1.5 font-bold">Load</button><button onClick=${()=>{if(cf!="del"){setConf({i,k:"del"});return}delSlot(i);setConf(null)}} class="flex-1 rounded bg-slate-700 py-1.5 font-bold">${cf=="del"?"Confirm delete":"Delete"}</button></div>`}</div>`})}
   <button onClick=${()=>{persist(SE.done?"off":hasCamp?"camp":"prep",no,prep);setErr("Saved to slot "+(ACT.slot+1))}} class="w-full rounded-lg bg-slate-800 py-2 text-[11px] font-bold">Save now to active slot</button>${err&&html`<div class="text-[11px] text-emerald-400">${err}</div>`}
   <div class="grid grid-cols-2 gap-2"><button onClick=${()=>{setIoTxt(exportSave());setIoOpen("exp");setIoMsg("Copy this JSON to back up all 3 save slots.")}} class="rounded-lg bg-slate-800 py-2 text-[11px] font-bold">Export Save JSON</button><button onClick=${()=>{setIoTxt("");setIoOpen("imp");setIoMsg("")}} class="rounded-lg bg-slate-800 py-2 text-[11px] font-bold">Import Save JSON</button></div>
   ${ioOpen&&html`<div class="rounded-lg border border-slate-700 bg-slate-900 p-2 space-y-2"><textarea value=${ioTxt} onInput=${e=>setIoTxt(e.target.value)} rows="4" placeholder="Paste exported save JSON here..." class="w-full rounded bg-slate-800 border border-slate-700 p-2 text-[10px] text-slate-300"></textarea>${ioMsg&&html`<div class="text-[11px] text-amber-300">${ioMsg}</div>`}<div class="flex gap-2">${ioOpen=="imp"&&html`<button onClick=${()=>{const e=importSave(ioTxt);if(e)setIoMsg(e);else{setIoMsg("Saves imported! Select a slot above to load.");force()}}} class="flex-1 rounded bg-amber-400 text-slate-900 py-1 text-xs font-bold">Apply Import</button>`}<button onClick=${()=>setIoOpen("")} class="flex-1 rounded bg-slate-700 py-1 text-xs font-bold">Close</button></div></div>`}
   <button onClick=${()=>{if(conf&&conf.k=="reset"){resetAll();setConf(null)}else setConf({k:"reset"})}} class="w-full rounded-lg bg-slate-800 py-2 text-[11px] font-bold text-slate-300">${conf&&conf.k=="reset"?"Confirm: erase ALL saves":"Clear Corrupt Cache / Reset All Saves"}</button></div></section>`}
  </div>`}
 
 if(scr=="vod"){const tm=teamMor(),eff=tm>=80?"+3 Comms & Clutch Cohesion":tm<50?"-4 Comms & Clutch Friction":"Balanced Chemistry",cmList=SE.ss&&Array.isArray(SE.ss.comms)?SE.ss.comms:[];
  return html`<div class="max-w-xl mx-auto p-3 pb-6 space-y-3" style=${PT}>${Hub()}
   <div class="flex items-center justify-between"><h1 class="text-xl font-extrabold">Morale & VOD Film Room</h1><span class="rounded-full px-2.5 py-0.5 text-xs font-extrabold" style=${{background:tm>=80?"rgba(16,185,129,0.18)":tm<50?"rgba(239,68,68,0.18)":"rgba(250,204,21,0.15)",color:tm>=80?"#34d399":tm<50?"#f87171":"#facc15"}}>${tm} avg</span></div>
   <div class="rounded-xl border border-slate-800 p-3 space-y-2" style=${{background:"#0d1117"}}><div class="text-xs font-bold text-slate-300">Team Chemistry: <b class="text-amber-300">${eff}</b></div>
    ${ROSTER.map(p=>html`<${Bar} l=${p.n} v=${p.id?morOf(p.id):75} c="#f472b6"/>`)}
   </div>
   ${hasCamp&&SE.ss.camp.deb?DebateBox(SE.ss.camp.deb):html`<div class="rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs text-slate-400">No active locker-room dispute right now. Player VOD debates trigger during between-split and pre-GC camps based on your match tape.</div>`}
   <div class="rounded-xl border border-slate-800 bg-slate-900 p-3 space-y-2">
    <div class="text-xs font-bold text-amber-300">Recent Match Comms Tape (${cmList.length})</div>
    ${cmList.length?cmList.map((m,idx)=>html`<details open=${idx==0} class="rounded-lg border border-slate-800 bg-slate-950/70 p-2">
     <summary class="cursor-pointer flex items-center justify-between gap-2 text-[11px] font-bold text-slate-200"><span class="truncate">${m.mLbl} \u2022 ${m.map}</span><span class="shrink-0 text-amber-300">#${m.place} (${m.pts}pts)</span></summary>
     <div class="mt-1.5 flex gap-1 flex-wrap">${ROSTER.map((p,k)=>{const ei=emoInfo((m.emo||[])[k]||0);return html`<span class="rounded px-1.5 py-0.5 text-[9px] font-bold bg-slate-900" style=${{color:ei.c}}>${p.n}: ${ei.t}</span>`})}</div>
     ${m.vod&&html`<div class="mt-1.5"><${MiniMap} mapId=${m.vod.mapId} trace=${m.vod.trace} pins=${m.vod.pins} ring=${m.vod.ring} sz=${116}/></div>`}
     <div class="mt-1.5 space-y-0.5 max-h-36 overflow-y-auto text-[10px]">${(m.evts&&m.evts.length?m.evts:m.log||[]).map(l=>html`<div><span class="text-slate-500">${fmt(l.t)}</span> ${l.tag&&html`<b class="px-1 rounded text-[9px] mr-1" style=${{color:EMO_TAG[l.tag]||"#cbd5e1",background:"rgba(30,41,59,.9)"}}>${l.tag}</b>`}<b class=${l.w=="IGL"?"text-yellow-300":l.w=="Fragger"?"text-cyan-300":"text-lime-300"}>${l.w}:</b> <span class="text-slate-300">${l.txt}</span></div>`)}</div>
    </details>`):html`<div class="text-[11px] text-slate-500">Play a match to record emotional comms highlights and review them here.</div>`}
   </div>
   ${SE.ss&&SE.ss.debLog&&SE.ss.debLog.length>0&&html`<div class="rounded-xl border border-slate-800 bg-slate-900 p-3 space-y-2"><div class="text-xs font-bold text-slate-300">Film Room History</div>${SE.ss.debLog.map(x=>html`<div class="border-t border-slate-800 pt-1.5 text-[11px]"><div class="font-bold text-amber-300">${x.title}</div><div class="text-slate-400">${x.res}</div></div>`)}</div>`}
  </div>`}
 if(scr=="vote"&&SE.ss){const S=SE.ss,ph=S.phase||"s1",rivals=lobbyVoteTeams(ph),totTeams=rivals.length+1;
  const ourSigs=new Set(ROSTER.flatMap(p=>effSigs(p))),pt=S.patch,ptBuffs=new Set((pt&&pt.buffs)||[]);
  const ordName=i=>MAP_ORDERS[i].map(id=>MAPS[id].n.split(" ")[0]).join(" \u2192 ");
  const castVote=()=>{const r=submitPhaseVote(ph,vBan,vOrd);if(typeof HD_TELEM!="undefined"&&HD_TELEM.track)HD_TELEM.track("vote_cast",{ph,ban:vBan,ord:vOrd});setVRes(r);setVRev(1);
   const bns=curBans();setPrep(pp=>pp.map(x=>({...x,ch:x.ch&&bns.includes(x.ch)?null:x.ch})));
   persist("prep",no,PR.current);force()};
  const visBallots=vRes?vRes.ballots.slice(0,vRev):[];
  const revealDone=!!(vRes&&vRev>=vRes.ballots.length);
  const liveBans={},liveOrds={0:0,1:0,2:0};
  visBallots.forEach(b=>{liveBans[b.ban]=(liveBans[b.ban]||0)+1;liveOrds[b.ord]=(liveOrds[b.ord]||0)+1});
  const liveBanRows=Object.entries(liveBans).map(([id,v])=>({id,v})).sort((a,b)=>b.v-a.v||(b.id==vBan?1:a.id==vBan?-1:0)).slice(0,5);
  const liveOrdRows=[0,1,2].map(i=>({i,v:liveOrds[i]||0})).sort((a,b)=>b.v-a.v||(b.i==vOrd?1:a.i==vOrd?-1:0));
  const tgtCount=visBallots.filter(b=>b.target).length;
 return html`<div class="max-w-xl mx-auto p-3 pb-2 space-y-3" style=${PT}>${Hub()}
  ${TutBanner("vote")}
  <div class="hd-card-volt p-0 overflow-hidden">
   <div class="hd-stripe-crim"></div>
   <div class="p-3 space-y-1.5">
    <div class="flex items-center justify-between gap-2">
     <div class="min-w-0"><div class="hd-mono text-[10px] font-extrabold tracking-widest text-[#d9ff00] uppercase">S${ORG.season} \u2022 ${PH[ph]||ph} \u2022 DRAFT BAN BOARD</div><h1 class="hd-disp text-2xl text-[#f4f1ea] leading-none mt-0.5">Opening Ban & Map Order</h1></div>
     <span class="hd-stamp hd-mono px-2 py-0.5 text-[10px] font-black shrink-0" style=${{background:"#d9ff00",color:"#09090b"}}><span>${totTeams} TEAMS</span></span>
    </div>
    <div class="text-[11px] text-[#c7c3b9]">All ${totTeams} lobby squads vote on <b>1 Opening Stage Ban</b> (stacks with ALGS post-match bans) and the <b>3-Map Rotation Order</b>.</div>
   </div>
  </div>
  ${!vRes?html`<div class="space-y-3">
   <section class="hd-card p-3 space-y-2">
    <div class="flex items-center justify-between"><h2 class="hd-disp text-base text-[#ff2a4b] leading-none">1. Vote Opening Champion Ban</h2><span class="hd-mono text-[9px] text-[#d9ff00]">\u2605 YOUR SIG</span></div>
    <div class="grid grid-cols-4 gap-1.5">${CH.map(c=>{const on=vBan==c.id,sig=ourSigs.has(c.id),bf=ptBuffs.has(c.id);
     return html`<button onClick=${()=>setVBan(c.id)} class="p-1.5 text-left border-2 text-[10px] transition-all" style=${on?{background:"#ff2a4b",color:"#09090b",borderColor:"#000",boxShadow:"3px 3px 0 #d9ff00",borderRadius:"2px"}:{background:"#09090b",color:"#f4f1ea",borderColor:"#2f2f3d",borderRadius:"2px"}}>
      <div class="font-black uppercase truncate leading-tight">${on?"\u2715 ":""}${c.n}</div>
      <div class="hd-mono text-[8px] flex items-center justify-between mt-0.5"><span class=${on?"font-bold opacity-80":"text-slate-400"}>${c.cls.slice(0,4)}</span><span>${sig?html`<b style=${{color:on?"#09090b":"#d9ff00"}}>\u2605</b>`:""}${bf?html`<b style=${{color:on?"#09090b":"#38e88c"}}>\u2191</b>`:""}</span></div>
     </button>`})}</div>
   </section>
   <section class="hd-card p-3 space-y-2">
    <div class="flex items-center justify-between"><h2 class="hd-disp text-base text-[#00e5ff] leading-none">2. Vote Map Rotation Order</h2><span class="hd-mono text-[9px] text-slate-400">OPENS G1</span></div>
    <div class="grid gap-1.5">${[0,1,2].map(i=>{const openMap=MAPS[MAP_ORDERS[i][0]],fm=mapFamOf(openMap.id),on=vOrd==i;
     return html`<button onClick=${()=>setVOrd(i)} class="w-full text-left p-2.5 border-2 flex items-center justify-between gap-2 transition-all" style=${on?{background:"rgba(0,229,255,.14)",borderColor:"#00e5ff",boxShadow:"3px 3px 0 #00e5ff",borderRadius:"2px"}:{background:"#09090b",borderColor:"#2f2f3d",borderRadius:"2px"}}>
      <div class="min-w-0"><div class="text-xs font-black uppercase text-[#f4f1ea] truncate">${ordName(i)}</div><div class="hd-mono text-[10px] text-slate-400">G1: <b class="text-[#d9ff00]">${openMap.n}</b></div></div>
      <span class="hd-stamp hd-mono px-1.5 py-0.5 text-[9px] font-black shrink-0" style=${{background:fm>=100?"#d9ff00":fm>=50?"#38e88c":"#2f2f3d",color:fm>=50?"#09090b":"#f4f1ea"}}><span>${fm>=100?"\u2605 MAX":fm+"% FAM"}</span></span>
     </button>`})}</div>
   </section>
   <div class="sticky bottom-0 z-10 -mx-3 px-3 pt-2 hd-dock" style=${SB}>
    <button onClick=${castVote} class="w-full hd-cta font-black py-3.5 text-sm">Cast Vote & Reveal Lobby Tally</button>
   </div>
  </div>`
  :html`<div class="space-y-3">
   <div class="hd-card-volt p-3 space-y-2">
    <div class="flex items-center justify-between"><div class="hd-disp text-base text-[#d9ff00] leading-none">${revealDone?"\u2705 OFFICIAL LOBBY VOTE LOCKED":"COUNTING BALLOTS ("+vRev+"/"+vRes.total+")"}</div>${!revealDone&&html`<button onClick=${()=>setVRev(vRes.ballots.length)} class="hd-btn px-2.5 py-1 text-[10px] font-black">SKIP</button>`}</div>
    <div class="h-2.5 bg-[#09090b] border border-[#2f2f3d] overflow-hidden"><div class="h-full transition-all" style=${{width:Math.round(vRev/Math.max(1,vRes.total)*100)+"%",background:"#d9ff00"}}></div></div>
    ${revealDone&&html`<div class="grid grid-cols-2 gap-2 pt-1 text-[11px]">
     <div class="bg-[#09090b] border-2 border-[#ff2a4b] p-2"><div class="hd-mono text-[9px] font-extrabold text-[#ff2a4b] uppercase">Opening Ban</div><div class="hd-disp text-lg text-[#f4f1ea] leading-tight">\u2715 ${(CH.find(c=>c.id==vRes.winBan)||{}).n||vRes.winBan}</div><div class="text-[9px] text-[#c7c3b9]">${ourSigs.has(vRes.winBan)?"Rivals target-banned your sig!":"Banned all stage"}</div></div>
     <div class="bg-[#09090b] border-2 border-[#00e5ff] p-2"><div class="hd-mono text-[9px] font-extrabold text-[#00e5ff] uppercase">Map Order</div><div class="text-xs font-black uppercase text-[#f4f1ea] truncate mt-0.5">${ordName(vRes.winOrder)}</div><div class="text-[9px] text-[#c7c3b9]">Opens ${MAPS[MAP_ORDERS[vRes.winOrder][0]].n}</div></div>
    </div>`}
   </div>
   <div class="hd-card p-3 space-y-2">
    <div class="flex items-center justify-between"><h2 class="hd-disp text-base text-[#ff2a4b] leading-none">Champion Ban Tally</h2>${tgtCount>0&&html`<span class="hd-stamp px-1.5 py-0.5 text-[9px] font-black text-white" style=${{background:"#ff2a4b"}}><span>${tgtCount} TARGET-BAN${tgtCount>1?"S":""}</span></span>`}</div>
    <div class="space-y-1.5">${liveBanRows.map((row,idx)=>{const ch=CH.find(c=>c.id==row.id)||{n:row.id},pct=Math.round(row.v/Math.max(1,vRev)*100);
     return html`<div class="space-y-0.5"><div class="flex justify-between text-[11px]"><span class=${idx==0?"font-black uppercase text-[#f4f1ea]":"text-[#c7c3b9]"}>${ch.n}${row.id==vBan?" (YOU)":""}${ourSigs.has(row.id)?" \u2605":""}</span><span class="hd-mono font-extrabold text-[#ff2a4b]">${row.v} (${pct}%)</span></div><div class="h-2 bg-[#09090b] border border-[#2f2f3d] overflow-hidden"><div class="h-full" style=${{width:pct+"%",background:idx==0?"#ff2a4b":"#525263"}}></div></div></div>`})}</div>
   </div>
   <div class="hd-card p-3 space-y-2">
    <h2 class="hd-disp text-base text-[#00e5ff] leading-none">Map Rotation Tally</h2>
    <div class="space-y-1.5">${liveOrdRows.map((row,idx)=>{const pct=Math.round(row.v/Math.max(1,vRev)*100);
     return html`<div class="space-y-0.5"><div class="flex justify-between text-[11px]"><span class=${idx==0?"font-black uppercase text-[#f4f1ea]":"text-[#c7c3b9]"}>${ordName(row.i)}${row.i==vOrd?" (YOU)":""}</span><span class="hd-mono font-extrabold text-[#00e5ff]">${row.v} (${pct}%)</span></div><div class="h-2 bg-[#09090b] border border-[#2f2f3d] overflow-hidden"><div class="h-full" style=${{width:pct+"%",background:idx==0?"#00e5ff":"#525263"}}></div></div></div>`})}</div>
   </div>
   <details class="hd-card p-2.5 text-[11px]"><summary class="cursor-pointer font-black uppercase text-[#c7c3b9]">See Rival Ballots (${visBallots.length}/${vRes.total})</summary>
    <div class="mt-2 space-y-1 max-h-48 overflow-y-auto pr-3">${visBallots.map(b=>{const ch=CH.find(c=>c.id==b.ban)||{n:b.ban};return html`<div class="flex items-center justify-between gap-2 text-[10px] border-t border-[#2f2f3d] pt-1 hd-mono"><span class="truncate font-bold" style=${b.ours?{color:ORG.c}:{}}>${b.ours?"YOU \u2022 ":""}${b.n}${b.target&&html`<b class="ml-1 px-1 bg-[#ff2a4b] text-white text-[8px]">TGT</b>`}</span><span class="shrink-0 text-slate-400">Ban <b class="text-[#ff2a4b]">${ch.n}</b> \u2022 <b class="text-[#00e5ff]">${MAPS[MAP_ORDERS[b.ord][0]].n.split(" ")[0]}</b></span></div>`})}</div>
   </details>
   <div class="sticky bottom-0 z-10 -mx-3 px-3 pt-2 hd-dock" style=${SB}>
    <button disabled=${!revealDone} onClick=${()=>{setVRes(null);setScr("prep")}} class="w-full hd-cta font-black py-3.5 text-sm">${revealDone?"Lock In & Enter Match Prep":"Tallying Votes..."}</button>
   </div>
  </div>`}
 </div>`}
 if(scr=="recap"){const S=SE.ss||{},sp=S.sp||{},aw=(S.off&&S.off.awards)||(ORG.awards&&ORG.awards[0])||null,ft=fanTier(),leg=orgLegacyRank(),msCnt=(ORG.milestones||[]).length;
  const s1T=sp.s1?"#"+sp.s1:"-",s2T=sp.s2?"#"+sp.s2:"-",lcqT=S.lcqW==ORG.name?"Champ":(sp.lcq?"#"+sp.lcq:"Bypass"),gcT=S.rank?"#"+S.rank:"DNQ";
  const awRows=aw?[["MVP",aw.mvp],["GC MVP",aw.gcMvp],["ROTY",aw.roty],["Best Flex",aw.flx]].filter(([,x])=>x):[];
  return html`<div class="max-w-xl mx-auto p-3 pb-2 space-y-3" style=${PT}>${Hub()}
   <div class="hd-card-volt p-0 overflow-hidden">
    <div class="hd-stripe"></div>
    <div class="p-4 space-y-3 hd-halftone">
     <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-3 min-w-0">
       <div class="hd-stamp w-12 h-12 text-lg font-black shrink-0" style=${{background:ORG.c,color:"#09090b"}}><span>${orgInit}</span></div>
       <div class="min-w-0"><div class="hd-mono text-[9px] font-extrabold tracking-widest text-[#d9ff00] uppercase">// Season ${ORG.season} Wrapped</div><div class="hd-disp text-3xl truncate leading-none mt-0.5" style=${{color:ORG.c}}>${ORG.name}</div></div>
      </div>
      <span class="hd-stamp hd-mono px-2 py-1 text-[10px] font-black shrink-0" style=${{background:leg.c,color:"#09090b"}}><span>RANK ${leg.r}</span></span>
     </div>
     ${(SE.champ||S.champ)&&html`<div class="bg-[#09090b] border-2 border-[#d9ff00] px-2.5 py-2 text-[11px] flex items-center justify-between"><span class="text-[#c7c3b9] uppercase font-bold">Champ: <b style=${(SE.champ||S.champ)==ORG.name?{color:ORG.c}:{color:"#d9ff00"}}>${SE.champ||S.champ}</b></span><b class="hd-mono text-[#38e88c]">+$${SE.prize||S.sprize||0}K</b></div>`}
     <div class="grid grid-cols-4 gap-1.5 text-center hd-mono">${[["S1",s1T],["S2",s2T],["LCQ",lcqT],["GC",gcT]].map(([l,v])=>html`<div class="bg-[#09090b] border-2 border-[#2f2f3d] py-2"><div class="hd-disp text-lg text-[#f4f1ea] leading-none">${v}</div><div class="text-[8px] text-slate-400 mt-0.5">${l}</div></div>`)}</div>
    </div>
   </div>
   ${RunScoreCard()}
   ${PressCard("off")}
   ${BoardCard()}
   ${awRows.length>0&&html`<section class="hd-card p-3 space-y-2">
    <div class="flex items-center justify-between"><h2 class="hd-disp text-base text-[#d9ff00] leading-none">\u2605 Season ${ORG.season} Awards</h2>${aw.bonus>0&&html`<span class="hd-stamp hd-mono px-2 py-0.5 text-[9px] font-black" style=${{background:"#38e88c",color:"#09090b"}}><span>+$${aw.bonus}K</span></span>`}</div>
    <div class="grid grid-cols-2 gap-1.5 text-[11px]">${awRows.map(([lbl,x])=>html`<div class="p-2 border-2" style=${x.ours?{background:"rgba(217,255,0,.11)",borderColor:"#d9ff00",borderRadius:"2px"}:{background:"#09090b",borderColor:"#2f2f3d",borderRadius:"2px"}}><div class="flex items-center justify-between hd-mono text-[8px] text-slate-400 font-bold uppercase"><span>${lbl}</span>${x.ours&&html`<span style=${{color:ORG.c}}>\u2605 OURS</span>`}</div><div class="font-black uppercase truncate mt-0.5" style=${{color:x.ours?ORG.c:"#f4f1ea"}}>${x.n}</div><div class="hd-mono text-[9px] text-slate-400 truncate">${x.team}</div></div>`)}</div>
   </section>`}
   <div class="hd-card p-3 flex items-center justify-between gap-2 text-[11px]">
    <div><div class="hd-mono text-[9px] font-extrabold uppercase tracking-wider" style=${{color:ft.c}}>${ft.n} \u2022 ${fmtFans(ORG.fans||2500)} Fans</div><div class="text-[#c7c3b9]">Milestones: <b class="text-[#d9ff00] hd-mono">${msCnt}/${DYNASTY_MS.length}</b> \u2022 Bank: <b class="text-[#38e88c] hd-mono">$${ORG.bank}K</b></div></div>
    <span class="hd-stamp hd-mono px-2 py-1 text-[10px] font-black shrink-0" style=${{background:"#d9ff00",color:"#09090b"}}><span>${ORG.career.champs}T</span></span>
   </div>
   <div class="sticky bottom-0 z-10 -mx-3 px-3 pt-2 hd-dock" style=${SB}>
    <button onClick=${()=>openDraft("off")} class="w-full hd-cta font-black py-3.5 text-sm">Continue to 8-Week Break & Transfer Portal</button>
   </div>
  </div>`}
 if(scr=="broadcast"){const bc=buildBroadcast(bcKind);
  const doneBc=()=>{const tgt=bcNext=="camp"&&!hasCamp?"prep":bcNext||"prep";if(SE.ss){if(!SE.ss.bcSeen)SE.ss.bcSeen={s1:false,s2:false,lcq:false,gc:false};if(bcKind=="preseason")SE.ss.bcSeen.s1=true;if(bcKind=="pres2")SE.ss.bcSeen.s2=true;if(bcKind=="prelcq")SE.ss.bcSeen.lcq=true;if(bcKind=="pregc")SE.ss.bcSeen.gc=true}setScr(tgt)};
  if(!bc){setScr(hasCamp?"camp":"prep");return null}
  const isGc=bc.kind=="pregc",isS2=bc.kind=="pres2",isLcq=bc.kind=="prelcq";
  const accent=isGc?"#facc15":isLcq?"#ff2a4b":isS2?"#00e5ff":"#d9ff00";
  const viewers=isGc?"118.4K":isLcq?"68.9K":isS2?"51.2K":"42.8K";
  const beats=bc.beats&&bc.beats.length?bc.beats:[{tag:"LIVE",host:bc.hosts[0].c,role:bc.hosts[0].r,txt:bc.hosts[0].txt,card:isGc?"gc_preds":"ranks",ms:4000}];
  const bIdx=Math.min(bcBeat,beats.length-1),act=beats[bIdx],onLast=bIdx>=beats.length-1;
  const pt=SE.ss&&SE.ss.patch,pr=bc.preds,curRegObj=isGc?(bc.regions.find(x=>x.r==bcReg)||bc.regions[0]):null;
  const top1=(bc.top3&&bc.top3[0]?bc.top3[0].n:(bc.s1Champ||(bc.lcqTop&&bc.lcqTop[0]?bc.lcqTop[0].n:"Titans")));
  const tickerTxt=isGc&&pr
   ?`GC DESK: #1 FAVORITE ${pr.fav.n.toUpperCase()} (${pr.favPct}% ODDS) \u2022 DARK HORSE: ${pr.darkHorse.n.toUpperCase()} \u2022 ${ORG.name.toUpperCase()}: ${pr.ourProj.toUpperCase()} \u2022 MATCH POINT @ ${MPT} PTS \u2022 `
   :isLcq?`LCQ BUBBLE WATCH: 1 GOLDEN TICKET LEFT IN ${SE.ss.region} \u2022 TOP THREAT: ${top1.toUpperCase()} \u2022 WIN OR START 8-WEEK BREAK \u2022 `
   :isS2?`SPLIT 2 KICKOFF: S1 CHAMP ${(bc.s1Champ||top1).toUpperCase()} \u2022 ${ORG.name.toUpperCase()} PTS RANK #${bc.ourPtsRk||"-"} \u2022 ${pt?"PATCH "+pt.ver+" LIVE \u2022 ":""}TOP 7 LOCK GC \u2022 `
   :`BREAKING: SEASON ${ORG.season} ROSTERS LOCKED \u2022 ${ORG.name.toUpperCase()} RANKED #${bc.ourRank} IN ${SE.ss.region} (${bc.ourOvr} OVR) \u2022 FAVORITE: ${top1.toUpperCase()} \u2022 `;
  const chatCols=["#d9ff00","#00e5ff","#38e88c","#ff2a4b"];
  const phName=isGc?"Grand Championship":isLcq?"LCQ":isS2?"Split 2":"Split 1";
  const ctaLbl=bcNext=="camp"?"Return to Camp":"Enter "+phName;
  const tapWatch=pl=>{setBcPaused(true);pl.raw?openWorldProf(pl.raw,pl.team):pl.id&&openProf(pl.id)};
  const toggleSkip=()=>{ORG.set={...freshSet(),...(ORG.set||{}),skipBc:!(ORG.set&&ORG.set.skipBc)};persist(hasCamp?"camp":"prep",no,prep);force()};
  const soloDesk=html`<svg viewBox="0 0 640 280" class="w-full block" style=${{background:`linear-gradient(180deg,${isLcq?"#1f080c":isS2?"#06181e":"#121406"} 0%,#14141b 65%,#0a0a0d 100%)`}}>
   <defs><radialGradient id="soloGlow" cx="50%" cy="45%" r="50%"><stop offset="0%" stop-color=${accent} stop-opacity="0.28"/><stop offset="100%" stop-color="#0a0a0d" stop-opacity="0"/></radialGradient></defs>
   <rect x="18" y="16" width="8" height="175" fill=${accent} opacity="0.85"/>
   <rect x="614" y="16" width="8" height="175" fill=${isLcq?"#d9ff00":"#ff2a4b"} opacity="0.72"/>
   <rect x="170" y="18" width="300" height="106" fill="#09090b" stroke=${accent} stroke-width="3"/>
   <circle cx="320" cy="70" r="56" fill="url(#soloGlow)"/>
   <text x="320" y="42" text-anchor="middle" font-size="10" font-weight="900" fill=${accent} letter-spacing="2">KODALIVE WATCH-PARTY</text>
   <text x="320" y="74" text-anchor="middle" font-size="20" font-weight="900" fill="#f4f1ea" letter-spacing="1">${act.tag}</text>
   <text x="320" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#d9ff00">SEASON ${ORG.season} \u2022 ${SE.ss.region} \u2022 ${phName.toUpperCase()}</text>
   <g transform="translate(270,86)">
    <ellipse cx="50" cy="128" rx="56" ry="34" fill="#1b1b24"/>
    <path d="M18 106 Q50 124 82 106 L90 138 L10 138 Z" fill=${isLcq?"#9f1239":isS2?"#0e7490":"#3f3f46"}/>
    <rect x="40" y="84" width="20" height="20" rx="8" fill="#eab676"/>
    <ellipse cx="50" cy="60" rx="28" ry="30" fill="#f1c27d"/>
    <path d="M22 52 Q26 22 50 20 Q74 22 78 52 Q66 36 50 38 Q34 36 22 52 Z" fill="#18181b"/>
    <path d="M20 56 Q18 20 50 16 Q82 20 80 56" fill="none" stroke=${accent} stroke-width="5" stroke-linecap="round"/>
    <rect x="14" y="48" width="9" height="20" rx="4" fill=${accent}/><rect x="77" y="48" width="9" height="20" rx="4" fill=${accent}/>
    <path d="M20 66 Q28 78 44 76" fill="none" stroke="#f4f1ea" stroke-width="2"/><circle cx="45" cy="76" r="3" fill="#09090b"/>
    <circle cx="40" cy="59" r="2.8" fill="#09090b"/><circle cx="60" cy="59" r="2.8" fill="#09090b"/>
    <path d="M42 71 Q50 77 58 71" fill="none" stroke="#7c2d12" stroke-width="2.2" stroke-linecap="round"/>
    <g transform="translate(-32,48)"><rect x="0" y="10" width="4" height="16" fill=${accent} style=${{transformOrigin:"2px 18px",animation:bcPaused?"none":"hdWave .65s infinite"}}/><rect x="7" y="4" width="4" height="28" fill="#d9ff00" style=${{transformOrigin:"9px 18px",animation:bcPaused?"none":"hdWave .5s .15s infinite"}}/><rect x="14" y="9" width="4" height="18" fill="#00e5ff" style=${{transformOrigin:"16px 18px",animation:bcPaused?"none":"hdWave .75s .3s infinite"}}/></g>
    <g transform="translate(114,48)"><rect x="0" y="9" width="4" height="18" fill="#00e5ff" style=${{transformOrigin:"2px 18px",animation:bcPaused?"none":"hdWave .7s .1s infinite"}}/><rect x="7" y="4" width="4" height="28" fill="#d9ff00" style=${{transformOrigin:"9px 18px",animation:bcPaused?"none":"hdWave .52s .2s infinite"}}/><rect x="14" y="10" width="4" height="16" fill=${accent} style=${{transformOrigin:"16px 18px",animation:bcPaused?"none":"hdWave .68s .3s infinite"}}/></g>
   </g>
   <path d="M36 212 L604 212 L628 268 L12 268 Z" fill="#14141b" stroke=${accent} stroke-width="3"/>
   <rect x="200" y="226" width="240" height="30" fill="#09090b" stroke=${accent} stroke-width="2"/>
   <text x="320" y="246" text-anchor="middle" font-size="11" font-weight="900" fill=${accent} letter-spacing="1.5">BEAT ${bIdx+1}/${beats.length} \u2022 ${bcPaused?"PAUSED":"LIVE STREAM"}</text>
   <rect x="12" y="12" width="66" height="20" fill="#ff2a4b"/><text x="45" y="25" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">\u25cf ON AIR</text>
  </svg>`;
  return html`<div class="max-w-xl mx-auto p-3 pb-2 space-y-2" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 10px)"}}>
   <div class="flex items-center justify-between gap-2 px-0.5">
    <div class="flex items-center gap-2 min-w-0">
     <div class="hd-stamp w-8 h-8 text-xs font-black shrink-0" style=${{background:accent,color:"#09090b"}}><span>${isGc?"GC":"KL"}</span></div>
     <div class="min-w-0">
      <div class="flex items-center gap-1.5"><span class="hd-disp text-base text-[#f4f1ea] leading-none truncate">${isGc?"HOTDROP World Desk":"KodaLive"}</span><span class="px-1.5 py-0.5 text-[9px] font-black text-white tracking-wider flex items-center gap-1" style=${{background:"#ff2a4b",borderRadius:"2px"}}><span class="w-1.5 h-1.5 rounded-full bg-white" style=${{animation:bcPaused?"none":"hdPulse 1.1s infinite"}}></span>LIVE</span></div>
      <div class="hd-mono text-[9px] font-bold truncate" style=${{color:accent}}>${bc.title}</div>
     </div>
    </div>
    <div class="flex items-center gap-1.5 shrink-0">
     <button onClick=${toggleSkip} class="border-2 px-1.5 py-1 text-[9px] font-black uppercase" style=${ORG.set&&ORG.set.skipBc?{background:"#d9ff00",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#14141b",color:"#9a98a6",borderColor:"#2f2f3d",borderRadius:"2px"}}>${ORG.set&&ORG.set.skipBc?"Auto-Skip ON":"Auto-Skip"}</button>
     <span class="hd-mono bg-[#09090b] border border-[#2f2f3d] px-1.5 py-0.5 text-[9px] font-bold text-[#ff2a4b]">\u25cf ${viewers}</span>
     <button onClick=${doneBc} class="hd-btn px-2 py-1 text-[10px] font-black">Skip \u2715</button>
    </div>
   </div>
   <div class="grid gap-1" style=${{gridTemplateColumns:`repeat(${beats.length},minmax(0,1fr))`}}>${beats.map((bt,i)=>html`<button onClick=${()=>{setBcBeat(i);setBcProg(0);setChatVis(Math.min(bc.chat.length,i+2))}} aria-label=${"Beat "+(i+1)} class="h-2 bg-[#14141b] border border-[#2f2f3d] overflow-hidden"><div class="h-full transition-all duration-100" style=${{width:(i<bIdx?100:i==bIdx?Math.round(bcProg):0)+"%",background:accent}}></div></button>`)}</div>
   <div class="overflow-hidden bg-[#09090b] border-2" style=${{borderColor:accent,boxShadow:"4px 4px 0 #000",borderRadius:"2px"}}>
    ${isGc?html`<svg viewBox="0 0 640 280" class="w-full block" style=${{background:"linear-gradient(180deg,#1a1504 0%,#14141b 62%,#0a0a0d 100%)"}}>
     <rect x="16" y="16" width="8" height="175" fill="#facc15" opacity="0.88"/><rect x="616" y="16" width="8" height="175" fill="#ff2a4b" opacity="0.8"/>
     <rect x="180" y="14" width="280" height="106" fill="#09090b" stroke="#facc15" stroke-width="3"/>
     <text x="320" y="34" text-anchor="middle" font-size="9" font-weight="900" fill="#facc15" letter-spacing="2">WORLD GRAND CHAMPIONSHIP</text>
     <text x="320" y="68" text-anchor="middle" font-size="18" font-weight="900" fill="#f4f1ea">${act.tag}</text>
     <text x="320" y="102" text-anchor="middle" font-size="9" font-weight="800" fill="#00e5ff">40 SQUADS \u2022 4 REGIONS \u2022 MATCH POINT ${MPT}</text>
     <g transform="translate(56,78)"><ellipse cx="46" cy="128" rx="46" ry="30" fill="#18181b"/><path d="M18 106 L46 126 L74 106 L80 138 L12 138 Z" fill="#27272a"/><rect x="36" y="84" width="20" height="20" rx="8" fill="#e0ac69"/><ellipse cx="46" cy="62" rx="24" ry="26" fill="#f1c27d"/><path d="M20 66 Q20 28 46 26 Q72 28 72 66 L68 82 L62 64 Q54 44 46 44 Q36 44 30 64 L24 82 Z" fill="#09090b"/><circle cx="38" cy="61" r="2.4" fill="#09090b"/><circle cx="54" cy="61" r="2.4" fill="#09090b"/></g>
     <g transform="translate(274,72)"><ellipse cx="46" cy="134" rx="48" ry="30" fill="#09090b"/><path d="M16 112 L46 132 L76 112 L82 144 L10 144 Z" fill="#0e7490"/><rect x="36" y="90" width="20" height="20" rx="8" fill="#d9a066"/><ellipse cx="46" cy="66" rx="26" ry="28" fill="#e5b37c"/><path d="M20 56 Q24 28 46 26 Q68 28 72 56 Q60 42 46 44 Q32 42 20 56 Z" fill="#27272a"/><circle cx="37" cy="64" r="2.6" fill="#09090b"/><circle cx="55" cy="64" r="2.6" fill="#09090b"/></g>
     <g transform="translate(492,78)"><ellipse cx="46" cy="128" rx="46" ry="30" fill="#18181b"/><path d="M18 106 Q46 124 74 106 L80 138 L12 138 Z" fill="#9f1239"/><rect x="36" y="84" width="20" height="20" rx="8" fill="#eab676"/><ellipse cx="46" cy="62" rx="25" ry="26" fill="#f1c27d"/><path d="M20 54 Q24 26 46 24 Q70 26 72 54 Q60 40 46 42 Q30 40 20 54 Z" fill="#18181b"/><path d="M18 58 Q16 24 46 20 Q76 24 74 58" fill="none" stroke="#d9ff00" stroke-width="4.5" stroke-linecap="round"/><circle cx="38" cy="61" r="2.4" fill="#09090b"/><circle cx="54" cy="61" r="2.4" fill="#09090b"/></g>
     <path d="M28 212 L612 212 L632 268 L8 268 Z" fill="#14141b" stroke="#facc15" stroke-width="3"/>
     <rect x="190" y="226" width="260" height="30" fill="#09090b" stroke="#facc15" stroke-width="2"/>
     <text x="320" y="246" text-anchor="middle" font-size="11" font-weight="900" fill="#facc15" letter-spacing="1.4">GC ANALYST DESK \u2022 ${bIdx+1}/${beats.length}</text>
     <rect x="12" y="12" width="76" height="20" fill="#ff2a4b"/><text x="50" y="25" text-anchor="middle" font-size="10" font-weight="900" fill="#ffffff">\u25cf GC LIVE</text>
    </svg>`:soloDesk}
    <div class="flex items-center overflow-hidden border-t-2 border-black" style=${{background:accent,color:"#09090b"}}>
     <span class="text-white text-[9px] font-black px-2 py-1 tracking-wider shrink-0 z-10" style=${{background:"#ff2a4b"}}>${isGc?"GC DESK":isLcq?"LCQ":"LIVE"}</span>
     <div class="overflow-hidden flex-1 py-1"><div class="whitespace-nowrap hd-mono text-[10px] font-extrabold tracking-wide inline-block" style=${{animation:"hdTicker 22s linear infinite"}}>${tickerTxt}${tickerTxt}</div></div>
    </div>
   </div>
   <div class="hd-card p-3 text-xs space-y-1" style=${{borderLeft:"5px solid "+accent,animation:"hdChatIn .28s ease-out"}}>
    <div class="flex items-center justify-between text-[10px] font-black uppercase"><span style=${{color:accent}}>${act.host} <span class="text-slate-400 font-normal">(${act.role})</span></span><span class="hd-mono px-1.5 py-0.5 bg-[#09090b] border border-[#2f2f3d] text-[#f4f1ea] text-[9px]">${act.tag}</span></div>
    <div class="text-[#f4f1ea] leading-snug">"${act.txt}"</div>
   </div>
   ${(act.card=="ranks"&&bc.top3)&&html`<div class="hd-card p-2.5 space-y-1.5">
    <div class="flex items-center justify-between hd-mono text-[10px] font-extrabold text-[#d9ff00] uppercase"><span>${SE.ss.region} Power Rankings</span><span>You: #${bc.ourRank} (${bc.ourOvr})</span></div>
    ${bc.top3.map((t,i)=>html`<div class="flex items-center justify-between text-[11px] border-t border-[#2f2f3d] pt-1"><span class="font-black uppercase text-[#f4f1ea]">#${i+1} ${t.n}</span><span class="flex items-center gap-1.5"><b class=${"px-1 text-[9px] font-black "+TC[t.tier]}>${t.tier}</b><span class="hd-mono text-[10px] text-slate-400">${t.r}</span></span></div>`)}
   </div>`}
   ${act.card=="s2_recap"&&html`<div class="hd-card p-2.5 grid grid-cols-2 gap-2 text-center text-[11px]">
    <div class="bg-[#09090b] border-2 border-[#38e88c] p-2"><div class="hd-mono text-[9px] font-bold text-[#38e88c] uppercase">Split 1 Champ</div><div class="font-black uppercase text-[#f4f1ea] truncate mt-0.5">${bc.s1Champ}</div><div class="hd-mono text-[8px] text-slate-400">AUTO-BID #1</div></div>
    <div class="bg-[#09090b] border-2 border-[#d9ff00] p-2"><div class="hd-mono text-[9px] font-bold text-[#d9ff00] uppercase">Your S1 Finish</div><div class="font-black text-[#f4f1ea] mt-0.5">${bc.s1Fin?"#"+bc.s1Fin:"-"}</div><div class="hd-mono text-[8px] text-slate-400">PTS RK #${bc.ourPtsRk||"-"}</div></div>
   </div>`}
   ${act.card=="s2_pts"&&bc.ptsTop&&html`<div class="hd-card p-2.5 space-y-1">
    <div class="flex items-center justify-between hd-mono text-[10px] font-extrabold text-[#00e5ff] uppercase"><span>${SE.ss.region} Points Race (Top 7 \u2192 GC)</span><span>You: #${bc.ourPtsRk||"-"}</span></div>
    ${bc.ptsTop.map((t,i)=>html`<div class="flex items-center justify-between text-[11px] border-t border-[#2f2f3d] pt-1"><span class=${"truncate uppercase "+(t.ours?"font-black text-[#d9ff00]":"font-bold text-[#f4f1ea]")}>#${i+1} ${t.n}</span><span class="hd-mono text-[10px] font-extrabold text-[#38e88c]">${t.pts} PTS</span></div>`)}
   </div>`}
   ${act.card=="s2_patch"&&html`<div class="hd-card p-2.5 space-y-1 text-[11px]">${pt?html`<div class="font-black uppercase text-[#00e5ff]">Patch ${pt.ver} Live \u2022 Meta: ${COMPS[pt.meta].n}</div><div class="text-[#c7c3b9]">Buffs: <b class="text-[#38e88c]">${pt.buffs.map(id=>(CH.find(c=>c.id==id)||{}).n||id).join(", ")}</b> \u2022 Nerfs: <b class="text-[#ff2a4b]">${(pt.nerfs||[pt.nerf]).map(id=>(CH.find(c=>c.id==id)||{}).n||id).join(", ")}</b></div>`:html`<div class="text-[#c7c3b9] font-bold">Stable Patch Cycle — Map Mastery & Synergy decide Split 2!</div>`}</div>`}
   ${act.card=="lcq_top"&&bc.lcqTop&&html`<div class="hd-card p-2.5 space-y-1">
    <div class="flex items-center justify-between hd-mono text-[10px] font-extrabold text-[#ff2a4b] uppercase"><span>Top LCQ Contenders (1 Bid Left)</span><span>${bc.lockedAuto.length} Locked</span></div>
    ${bc.lcqTop.map((t,i)=>html`<div class="flex items-center justify-between text-[11px] border-t border-[#2f2f3d] pt-1"><span class="font-black uppercase text-[#f4f1ea]">#${i+1} ${t.n}</span><span class="flex items-center gap-1.5"><b class=${"px-1 text-[9px] font-black "+TC[t.tier]}>${t.tier}</b><span class="hd-mono text-[10px] text-slate-400">${t.r}</span></span></div>`)}
   </div>`}
   ${act.card=="watch"&&bc.watchPl&&html`<div class="hd-card p-2.5 space-y-1.5">
    <div class="hd-mono text-[10px] font-extrabold text-[#00e5ff] uppercase">// Players to Watch (Tap to Scout & Pause)</div>
    ${bc.watchPl.map(pl=>html`<button onClick=${()=>tapWatch(pl)} class="w-full flex items-center justify-between text-[11px] border-t border-[#2f2f3d] pt-1 text-left"><span class="font-black uppercase text-[#f4f1ea]">${pl.n} <span class="hd-mono text-[9px] font-normal text-slate-400">(${pl.role} \u2022 ${pl.team})</span>${pl.rk&&html` <span class="px-1 text-[8px] font-black text-[#09090b]" style=${{background:"#38e88c"}}>ROOK</span>`}</span><${OvrPill} v=${pl.ovr}/></button>`)}
   </div>`}
   ${isGc&&pr&&act.card=="gc_preds"&&html`<div class="hd-card-volt p-3 space-y-2">
    <div class="flex items-center justify-between"><span class="hd-mono text-[10px] font-extrabold uppercase tracking-wider text-[#d9ff00]">\u2605 Desk Championship Predictions</span><span class="hd-mono text-[9px] text-slate-400">40-TEAM FIELD</span></div>
    <div class="grid grid-cols-3 gap-1.5 text-center">
     <div class="bg-[#09090b] border-2 border-[#d9ff00] p-2"><div class="hd-mono text-[8px] text-[#d9ff00] font-bold uppercase">Favorite</div><div class="text-xs font-black uppercase text-[#f4f1ea] truncate mt-0.5">${pr.fav.n}</div><div class="hd-mono text-[9px] text-slate-400">${pr.fav.reg} \u2022 ${pr.favPct}%</div></div>
     <div class="bg-[#09090b] border-2 border-[#00e5ff] p-2"><div class="hd-mono text-[8px] text-[#00e5ff] font-bold uppercase">Dark Horse</div><div class="text-xs font-black uppercase text-[#f4f1ea] truncate mt-0.5">${pr.darkHorse.n}</div><div class="hd-mono text-[9px] text-slate-400">${pr.darkHorse.reg} \u2022 ${pr.darkHorse.r}</div></div>
     <div class="bg-[#09090b] border-2 border-[#38e88c] p-2"><div class="hd-mono text-[8px] text-[#38e88c] font-bold uppercase">Outlook</div><div class="text-[11px] font-black truncate mt-0.5" style=${{color:ORG.c}}>${pr.ourGcRk?"#"+pr.ourGcRk:"DNQ"}</div><div class="hd-mono text-[9px] text-slate-400 truncate">${pr.ourProj.split(" (")[0]}</div></div>
    </div>
   </div>`}
   ${isGc&&bc.awards&&act.card=="gc_awards"&&html`<div class="hd-card p-3 space-y-2">
    <div class="hd-mono text-[10px] font-extrabold uppercase tracking-wider text-[#00e5ff]">// Pre-GC Award Predictions</div>
    <div class="grid grid-cols-2 gap-1.5">${bc.awards.map(a=>html`<button onClick=${()=>{setBcPaused(true);openProf(a.id)}} class="text-left p-2 border-2" style=${a.ours?{background:"rgba(217,255,0,.11)",borderColor:"#d9ff00",borderRadius:"2px"}:{background:"#09090b",borderColor:"#2f2f3d",borderRadius:"2px"}}><div class="hd-mono text-[8px] text-slate-400 font-bold uppercase">${a.title}</div><div class="flex items-center justify-between gap-1 mt-0.5"><span class="text-xs font-black uppercase truncate" style=${{color:a.ours?ORG.c:"#f4f1ea"}}>${a.n}</span><${OvrPill} v=${a.ovr}/></div><div class="hd-mono text-[9px] text-slate-400 truncate">${a.role} \u2022 ${a.team}</div></button>`)}</div>
   </div>`}
   ${isGc&&act.card=="gc_field"&&html`<div class="hd-card p-3 space-y-2">
    <div class="flex items-center justify-between"><span class="hd-mono text-[10px] font-extrabold uppercase tracking-wider text-[#d9ff00]">// All 40 Qualified Squads</span><span class="hd-mono text-[9px] text-slate-400">10 BIDS / REG</span></div>
    <div class="grid grid-cols-4 gap-1">${REGS.map(r=>html`<button onClick=${()=>setBcReg(r)} class="py-1.5 text-[11px] font-black border-2" style=${bcReg==r?{background:"#d9ff00",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#09090b",color:"#f4f1ea",borderColor:"#2f2f3d",borderRadius:"2px"}}>${r}</button>`)}</div>
    ${curRegObj&&html`<div class="space-y-1 max-h-44 overflow-y-auto pr-2">${curRegObj.teams.map((t,i)=>html`<div class="flex items-center justify-between text-[11px] px-2 py-1 border" style=${t.ours?{background:"rgba(217,255,0,.15)",borderColor:"#d9ff00",color:ORG.c}:{background:"#09090b",borderColor:"#2f2f3d"}}><span class="truncate font-bold uppercase"><span class="hd-mono text-slate-500 mr-1.5">${i+1}.</span>${t.ours?"\u2605 ":""}${t.n}</span><span class="flex items-center gap-1.5 shrink-0">${t.auto?html`<span class="px-1 py-0.5 hd-mono text-[8px] font-black" style=${{background:"#38e88c",color:"#09090b"}}>AB${t.auto}</span>`:html`<span class="px-1 py-0.5 hd-mono text-[8px] font-bold bg-[#1b1b24] text-slate-400">PTS</span>`}<b class=${"px-1 text-[9px] font-black "+(TC[t.tier]||"bg-amber-400 text-slate-900")}>${t.tier}</b><span class="hd-mono text-[10px] text-slate-400 w-7 text-right">${t.r}</span></span></div>`)}</div>`}
   </div>`}
   <div class="bg-[#09090b] border-2 border-[#2f2f3d] p-2.5 space-y-1.5">
    <div class="flex items-center justify-between hd-mono text-[9px] font-extrabold uppercase tracking-wider" style=${{color:accent}}><span>// Stream Chat \u2022 Slow Mode</span><span class="text-slate-500">${viewers} watching</span></div>
    <div class="space-y-1 min-h-[52px]">${bc.chat.slice(0,Math.max(2,chatVis)).map((m,i)=>html`<div class="text-[11px] flex items-baseline gap-1.5" style=${{animation:"hdChatIn .28s ease-out"}}><span class="px-1 text-[8px] font-black shrink-0" style=${{background:i==0?"#d9ff00":"#00e5ff",color:"#09090b",borderRadius:"2px"}}>${i==0?"MOD":"SUB"}</span><span class="min-w-0"><b style=${{color:chatCols[i%chatCols.length]}}>${m.u}:</b> <span class="text-[#f4f1ea]">${m.t}</span></span></div>`)}</div>
   </div>
   <div class="sticky bottom-0 z-10 -mx-3 px-3 pt-2 hd-dock flex gap-1.5" style=${SB}>
    <button onClick=${()=>setBcPaused(v=>!v)} class="hd-btn px-3 py-3 text-xs font-black shrink-0">${bcPaused?"Play":"Pause"}</button>
    ${!onLast&&html`<button onClick=${()=>{setBcBeat(b=>Math.min(beats.length-1,b+1));setBcProg(0);setChatVis(v=>Math.min(bc.chat.length,v+1))}} class="hd-btn px-3 py-3 text-xs font-black text-[#d9ff00] shrink-0">Next \u2192</button>`}
    <button onClick=${doneBc} class=${"flex-1 py-3 text-xs font-black "+(onLast?"hd-cta":"hd-btn text-[#d9ff00]")}>${ctaLbl}</button>
   </div>
  </div>`}
 if(scr=="camp"&&hasCamp){const S=SE.ss,C=S.camp,inPre=C.after=="pre",v=vodSummary(C.after),curW=(C.total-C.left)+1,tags=buffTags(S.buff),needSp=ORG.mode=="season"&&(!ORG.sponsor||ORG.sponsor.szn!=ORG.season),spCur=ORG.sponsor&&ORG.sponsor.szn==ORG.season?ORG.sponsor:null,spObj=spCur&&SPONSORS.find(x=>x.k==spCur.k),dos=rivalsDossier();
  const openInb=(S.inbox||[]).some(x=>!x.done),hasDeb=!!(C.deb&&!C.deb.done),dotTr=openInb||hasDeb,dotSc=inPre&&!C.scouted;
  const runWeek=()=>{const np=campStep(cAct,prep);setPrep(np);setTrMsg("");const more=S.camp&&S.camp.left>0;persist(more?"camp":"prep",no,np);if(!more)setScr("prep");else force()};
  const simRest=()=>{const np=simCampRest(cAct,prep);setPrep(np);setTrMsg("");persist("prep",no,np);setScr("prep")};
  const effOf=k=>{const b=campBuf(k),t=buffTags(b);if(b.f)t.push("Form "+(b.f>0?"+":"")+b.f);return t.join(" / ")};
  const tp=typeof ORG.tp=="number"?ORG.tp:15;
  return html`<div class="max-w-xl mx-auto p-3 pb-2 space-y-3" style=${{paddingTop:PT.paddingTop}}>${Hub()}
   <div class="hd-card-volt p-0 overflow-hidden">
    <div class="hd-stripe"></div>
    <div class="p-3 space-y-2">
     <div class="flex items-center justify-between gap-2">
      <div class="min-w-0">
       <div class="hd-mono text-[10px] font-extrabold tracking-widest text-[#d9ff00] truncate">${inPre?(ORG.season>1?"8-WK BREAK (WK "+(6+curW)+"/8) \u2022 PRE-SEASON":"PRE-SEASON HUB"):C.next=="gc"?"PRE-GC BOOTCAMP":"MID-SEASON CAMP"} \u2022 ${wLabel(S.week)}</div>
       <h1 class="hd-disp text-2xl text-[#f4f1ea] leading-none mt-0.5">Week ${curW} of ${C.total}: ${inPre?"Pre-Season Prep":"VOD & Bootcamp"}</h1>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
       <span class="hd-stamp hd-mono px-2 py-0.5 text-[11px] font-black" style=${{background:"#d9ff00",color:"#09090b"}}><span>${tp} TP</span></span>
       <span class="hd-mono px-2 py-0.5 text-[11px] font-extrabold text-[#38e88c] bg-[#09090b] border-2 border-[#38e88c]" style=${{borderRadius:"2px"}}>$${ORG.bank}K</span>
      </div>
     </div>
     ${seasonHud()}
    </div>
   </div>
   ${TutBanner("camp")}
   <div class="hd-tabbar">${[["train","Train & VOD",dotTr],["roster","Roster",false],["sponsors","Sponsors",needSp],["scouting","Scouting",dotSc]].map(([k,l,dot])=>html`<button onClick=${()=>setCampTab(k)} class="relative flex-1 py-2 px-1 text-[10px] font-black uppercase tracking-wider truncate transition-all" style=${campTab==k?{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}:{color:"#9a98a6"}}>${l}${dot&&campTab!=k&&html`<span class="absolute top-1 right-1 w-2 h-2 border border-black" style=${{background:"#ff2a4b"}}></span>`}</button>`)}</div>
   ${campTab=="train"&&html`<div class="space-y-3">
    ${inPre&&CoachTip("camp","Pre-Season Hub","Spend Training Points (+), run a Practice Scrim for Map Familiarity, pick a Sponsor, then complete Pre-Season weeks.","camp")}
    ${PatchBanner()}
    ${PressCard("camp")}
    ${SocialFeedCard("camp",2)}
    ${DramaCard("camp")}
    ${InboxBox("camp")}
    ${C.deb&&DebateBox(C.deb)}
    ${TrainBox(!!C.trDone,()=>{C.trDone=true},"camp")}
    <div class="hd-card p-3 space-y-2" style=${{borderColor:"#38e88c",boxShadow:"4px 4px 0 #38e88c"}}>
     <div class="flex items-center justify-between gap-2">
      <div><div class="hd-disp text-base text-[#38e88c] leading-none">Practice Scrim Block (1 / Camp)</div><div class="text-[10px] text-slate-400 mt-0.5">Zero-stakes 20-squad scrim: +2–4 TP & +20% Map Familiarity</div></div>
      <span class="hd-stamp hd-mono px-2 py-0.5 text-[9px] font-black shrink-0" style=${{background:C.scrimDone?"#38e88c":"#00e5ff",color:"#09090b"}}><span>${C.scrimDone?"DONE":"\u26a1 READY"}</span></span>
     </div>
     <div class="grid grid-cols-3 gap-1.5">${MAPS.map(m=>{const fm=mapFamOf(m.id),on=scrimMap==m.id;return html`<button onClick=${()=>setScrimMap(m.id)} class="p-1.5 text-left border-2" style=${on?{background:"rgba(56,232,140,.12)",borderColor:"#38e88c",borderRadius:"2px"}:{background:"#09090b",borderColor:"#2f2f3d",borderRadius:"2px"}}>
      <div class="text-[10px] font-black uppercase truncate text-[#f4f1ea]">${m.n.split(" ")[0]}</div>
      <div class="h-1.5 bg-[#14141b] border border-[#2f2f3d] overflow-hidden my-1"><div class="h-full" style=${{width:fm+"%",background:fm>=100?"#d9ff00":fm>=50?"#38e88c":"#00e5ff"}}></div></div>
      <div class="hd-mono text-[9px] font-bold" style=${{color:fm>=100?"#d9ff00":fm>=50?"#38e88c":"#9a98a6"}}>${fm>=100?"\u2605 MAX":fm+"% FAM"}</div>
     </button>`})}</div>
     ${scrimMsg&&html`<div class="bg-[#09090b] border border-[#38e88c] p-1.5 hd-mono text-[10px] text-[#38e88c] font-bold">${scrimMsg}</div>`}
     <div class="grid grid-cols-2 gap-1.5">
      <button disabled=${!!C.scrimDone} onClick=${()=>goScrim(scrimMap)} class="py-2 text-[11px] font-black uppercase border-2" style=${C.scrimDone?{background:"#23232e",color:"#636378",borderColor:"#2f2f3d",borderRadius:"2px"}:{background:"#38e88c",color:"#09090b",borderColor:"#000",boxShadow:"3px 3px 0 #000",borderRadius:"2px"}}>${C.scrimDone?"Scrim Completed":"Play Live Scrim"}</button>
      <button disabled=${!!C.scrimDone} onClick=${()=>{const r=simScrim(scrimMap,cfg,prep);setScrimMsg(r.msg);if(r.ok)persist("camp",no,prep);force()}} class="hd-btn py-2 text-[11px] font-black" style=${C.scrimDone?{opacity:.45}:{borderColor:"#38e88c",color:"#38e88c"}}>Instant-Sim Scrim</button>
     </div>
    </div>
    ${!inPre&&html`<div class="hd-card p-3 space-y-2">
     <div class="flex justify-between items-center"><div class="hd-disp text-base text-[#d9ff00] leading-none">VOD Review: ${PH[C.after]||C.after} Tape (${v.g}G)</div><span class="hd-mono text-[10px] text-slate-400">NEXT: ${PH[C.next]}</span></div>
     ${v.g>0&&html`<div class="grid grid-cols-4 gap-1 text-center hd-mono">${[["Avg Pl","#"+v.avgPl],["PPG",v.ppg],["Early Out",v.early+"/"+v.g],["Storm/G",v.avgStorm]].map(([l,val])=>html`<div class="bg-[#09090b] border border-[#2f2f3d] py-1.5"><div class="text-xs font-extrabold text-[#f4f1ea]">${val}</div><div class="text-[8px] uppercase text-slate-400">${l}</div></div>`)}</div>`}
     <ul class="space-y-1 text-[11px] text-[#c7c3b9] list-disc pl-4">${v.notes.map(t=>html`<li>${t}</li>`)}</ul>
    </div>`}
    <div class="bg-[#09090b] border-2 border-[#2f2f3d] p-2 text-[11px] hd-mono"><span class="text-slate-400">STACKED ${PH[C.next]}: </span><b class="text-[#d9ff00]">${tags.length?tags.join(" \u2022 "):"NONE YET"}</b></div>
    <section class="space-y-2"><h2 class="hd-mono text-[10px] font-extrabold text-[#d9ff00] uppercase tracking-wider">// Week ${curW} Team Focus (Lab Lv.${ORG.fac.lab} bonus)</h2>
     ${CAMP_ACTS.map(a=>html`<button onClick=${()=>setCAct(a.k)} class="w-full text-left p-2.5 border-2 transition-all" style=${cAct==a.k?{background:"rgba(217,255,0,.11)",borderColor:"#d9ff00",boxShadow:"3px 3px 0 #d9ff00",borderRadius:"2px"}:{background:"#14141b",borderColor:"#2f2f3d",borderRadius:"2px"}}><div class="flex justify-between text-xs font-black uppercase"><span>${a.n}</span><span class="hd-mono text-[#d9ff00]">${effOf(a.k)}</span></div><div class="text-[10px] text-slate-400 mt-1">${a.d}</div></button>`)}
    </section>
   </div>`}
   ${campTab=="roster"&&html`<div class="space-y-2.5">
    <div class="flex items-center justify-between px-0.5"><span class="hd-mono text-[11px] font-extrabold text-[#f4f1ea] uppercase">${lineupTag(ROSTER)}</span><span class="hd-stamp hd-mono px-2 py-0.5 text-[10px] font-black" style=${{background:"#ff2a4b",color:"#fff"}}><span>MORALE ${teamMor()}</span></span></div>
    ${ROSTER.length<3&&html`<div class="hd-card-crim p-3 space-y-2 text-[11px]"><div class="hd-disp text-base text-[#ff2a4b]">Incomplete Starting Lineup (${ROSTER.length}/3)</div><div class="text-[#c7c3b9]">Auto-sign the cheapest affordable Free Agent (or $0k Academy Call-Up) to fill open starter slots immediately.</div><button onClick=${()=>{const r=ensureValidRoster();setBenchMsg(r.msg||"Roster filled!");persist("camp",no,prep);force()}} class="w-full hd-cta py-2 text-xs font-black">Auto-Fill Open Slot (Cheapest / Academy)</button></div>`}
    ${ROSTER.map(p=>{const raw=p.id&&findFA(p.id),ep=raw?effPlayer(raw):p,dv=DEV_T[devOf(raw||p)],age=raw?ageOf(raw):22,stg=ageStage(age),pers=personaOf(raw||p),trO=p.id&&ORG.traits&&ORG.traits[p.id]?P_TRAITS[ORG.traits[p.id]]:null;
     return html`<div class="hd-tc p-0" style=${{borderColor:p.c,boxShadow:"4px 4px 0 #000"}}>
      <div class="px-2.5 py-1 flex items-center justify-between gap-2" style=${{background:p.c,color:"#09090b"}}>
       <span class="text-[10px] font-black uppercase tracking-wider">${p.role} \u2022 AGE ${age} (${stg.t})</span>
       <span class="hd-mono text-[10px] font-extrabold">OVR ${Math.round(ovr(raw||p))}</span>
      </div>
      <div class="p-2.5 space-y-2">
       <div class="flex items-center gap-2.5">
        <button onClick=${()=>p.id&&openProf(p.id)} class="shrink-0"><${Avatar} p=${raw||p} sz=${46} own=${true}/></button>
        <div class="flex-1 min-w-0">
         <div class="flex items-center justify-between gap-1"><span class="flex items-center gap-1.5 flex-wrap"><button onClick=${()=>p.id&&openProf(p.id)} class="hd-disp text-xl text-[#f4f1ea] leading-none hover:underline text-left">${p.n}</button><${OvrPill} v=${ovr(raw||p)}/></span><span class="flex items-center gap-1 shrink-0">${p.id&&html`<button onClick=${()=>openProf(p.id)} class="hd-btn px-1.5 py-1 text-[9px] font-black">CARD</button><button onClick=${()=>openCmp(p.id)} class="hd-btn px-1.5 py-1 text-[9px] font-black">VS</button>`}</span></div>
         <div class="flex items-center gap-1.5 flex-wrap hd-mono text-[9px] font-bold mt-1"><span style=${{color:dv.c}}>${dv.n}</span><span style=${{color:pers.c}}>${pers.n}</span>${trO&&html`<span style=${{color:trO.c}}>\u26a1 ${trO.n}</span>`}</div>
        </div>
       </div>
       <div class="grid grid-cols-5 gap-1 text-center hd-mono">${[["AIM",ep.aim],["IQ",ep.iq],["COM",ep.com],["CLU",ep.clu],["AGG",ep.agg]].map(([l,val])=>html`<div class="bg-[#09090b] border border-[#2f2f3d] py-1"><div class="text-xs font-extrabold text-[#f4f1ea]">${val}</div><div class="text-[8px] text-slate-400">${l}</div></div>`)}</div>
       <${Bar} l="Morale" v=${p.id?morOf(p.id):75} c="#ff2a4b"/>
      </div>
     </div>`})}
    ${(()=>{const bf=ORG.bench&&findFA(ORG.bench),compat=bf?ROSTER.filter(st=>(st.role=="IGL")==(bf.role=="IGL")):[];
     return html`<div class="hd-card p-2.5 space-y-1.5" style=${{borderColor:"#00e5ff"}}>
      <div class="flex items-center justify-between text-xs font-black uppercase"><span class="text-[#00e5ff]">Bench / Academy Sub (4th Slot)</span>${bf&&html`<span class="hd-mono text-[9px] text-slate-400">1-TAP SWAP</span>`}</div>
      ${bf?html`<div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2 min-w-0"><${Avatar} p=${bf} sz=${36} own=${true}/><div class="min-w-0"><div class="flex items-center gap-1.5 text-xs font-black"><button onClick=${()=>openProf(bf.id)} class="hover:underline truncate uppercase" style=${{color:RC[bf.role]}}>${bf.n}</button><${OvrPill} v=${ovr(bf)}/><span class="hd-mono text-[9px] text-slate-400">${bf.role}</span></div><div class="hd-mono text-[10px] text-slate-400">AIM ${bf.aim} / IQ ${bf.iq} / COM ${bf.com} / CLU ${bf.clu}</div></div></div></div>
       <div class="flex flex-wrap gap-1 pt-1">${compat.map(st=>html`<button onClick=${()=>{const r=swapBench(st.id,prep);setBenchMsg(r.msg);if(r.ok){const np=r.prep||prep;if(r.prep)setPrep(np);persist("camp",no,np)}force()}} class="px-2 py-1 text-[10px] font-black uppercase border-2 border-black" style=${{background:"#00e5ff",color:"#09090b",borderRadius:"2px"}}>Sub In for ${st.n}</button>`)}</div>`
      :html`<div class="text-[11px] text-slate-400">Empty \u2014 sign a 4th Bench / Academy player in the Off-Season Transfer Portal for passive growth & sub swaps.</div>`}
      ${benchMsg&&html`<div class="hd-mono text-[10px] text-[#d9ff00] font-bold">${benchMsg}</div>`}
     </div>`})()}
    ${C.after=="s1"&&(()=>{const faWire=allFA().filter(f=>!ORG.own.includes(f.id)&&ORG.bench!=f.id&&!(ORG.signed&&ORG.signed[f.id])&&fc(f)+5<=ORG.bank).sort((a,b)=>ovr(b)-ovr(a)).slice(0,8);
     return html`<details class="hd-card-volt p-2.5 text-[11px]" open=${!C.midSigned}>
      <summary class="cursor-pointer flex items-center justify-between gap-2 font-black uppercase text-[#d9ff00]"><span>Mid-Season Free Agent Wire (1 Move Max)</span><span class="hd-stamp hd-mono px-1.5 py-0.5 text-[9px] font-black" style=${C.midSigned?{background:"#38e88c",color:"#09090b"}:{background:"#d9ff00",color:"#09090b"}}><span>${C.midSigned?"USED 1/1":"+$5K BUYOUT"}</span></span></summary>
      <div class="mt-2 space-y-2">
       ${midMsg&&html`<div class="bg-[#09090b] border border-[#d9ff00] p-2 hd-mono text-[10px] font-bold text-[#d9ff00]">${midMsg}</div>`}
       ${C.midSigned?html`<div class="text-[10px] text-slate-400">Your 1 Mid-Season Free Agent signing for this season has been used. More moves open in the 8-Week Transfer Portal.</div>`
       :faWire.length?faWire.map(f=>{const cost=fc(f)+5,compat=ROSTER.filter(st=>(st.role=="IGL")==(f.role=="IGL"));
        return html`<div class="bg-[#09090b] border-2 border-[#2f2f3d] p-2 space-y-1.5">
         <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0"><button onClick=${()=>openProf(f.id)} class="shrink-0"><${Avatar} p=${f} sz=${30}/></button><div class="min-w-0"><div class="flex items-center gap-1.5"><button onClick=${()=>openProf(f.id)} class="font-black uppercase hover:underline truncate" style=${{color:RC[f.role]}}>${f.n}</button><${OvrPill} v=${ovr(f)}/><span class="hd-mono text-[9px] text-slate-400">${f.role}</span></div><div class="hd-mono text-[9px] text-slate-400">AIM ${f.aim} / IQ ${f.iq} / COM ${f.com} / CLU ${f.clu}</div></div></div>
          <span class="hd-mono text-[10px] font-extrabold text-[#38e88c] shrink-0">$${cost}K</span>
         </div>
         ${compat.length>0&&html`<div class="flex flex-wrap gap-1">${compat.map(st=>html`<button onClick=${()=>{const r=midSignFA(f.id,st.id);setMidMsg(r.msg);if(r.ok)persist("camp",no,prep);force()}} class="px-2 py-1 text-[9px] font-black uppercase border-2 border-black" style=${{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}}>Sign & Replace ${st.n}</button>`)}</div>`}
        </div>`})
       :html`<div class="text-[10px] text-slate-400">No unsigned FAs affordable with the +$5k buyout (Bank $${ORG.bank}k).</div>`}
      </div>
     </details>`})()}
   </div>`}
   ${campTab=="sponsors"&&(()=>{const ft=fanTier(),nxtFt=FAN_TIERS[ft.idx+1],pct=nxtFt?Math.min(100,Math.round(((ORG.fans||2500)-ft.min)/(nxtFt.min-ft.min)*100)):100;return html`<div class="space-y-3">
    <div class="hd-card p-3 space-y-1.5" style=${{borderColor:"#00e5ff",boxShadow:"4px 4px 0 #00e5ff"}}>
     <div class="flex items-center justify-between text-xs font-black uppercase"><span style=${{color:ft.c}}>${ft.n} \u2022 ${fmtFans(ORG.fans||2500)} Fans</span><span class="hd-mono text-[#38e88c]">+$${ft.merch}K + $5K BCAST</span></div>
     <div class="h-2 bg-[#09090b] border border-[#2f2f3d] overflow-hidden"><div class="h-full" style=${{width:pct+"%",background:ft.c}}></div></div>
     <div class="flex items-center justify-between hd-mono text-[9px] text-slate-400"><span>${nxtFt?"NEXT: "+nxtFt.n+" ("+fmtFans(nxtFt.min)+")":"MAX FANBASE TIER"}</span><span>${ft.disc?"-"+Math.round(ft.disc*100)+"% FA PRESTIGE":"WIN & STREAM TO GROW"}</span></div>
    </div>
    ${BoardCard()}
    ${needSp?html`<div class="hd-card p-3 space-y-2" style=${{borderColor:"#38e88c"}}>
     <div class="flex items-center justify-between"><div class="hd-disp text-base text-[#38e88c] leading-none">Select Season ${ORG.season} Title Sponsor</div><span class="hd-mono text-[9px] text-slate-400">UPFRONT + BONUS</span></div>
     <div class="grid gap-1.5">${SPONSORS.map(sp=>{const lk=ft.idx<(sp.minIdx||0);return html`<button disabled=${lk} onClick=${()=>{const r=pickSponsor(sp.k);if(r.ok)persist("camp",no,prep);force()}} class="w-full text-left p-2.5 border-2 text-[11px]" style=${lk?{borderColor:"#23232e",background:"#09090b",opacity:.55,borderRadius:"2px"}:{borderColor:"#2f2f3d",background:"#09090b",borderRadius:"2px"}}><div class="flex justify-between font-black uppercase"><span class="text-[#f4f1ea]">${lk?"\ud83d\udd12 ":""}${sp.n} <span class="hd-mono text-[9px] text-slate-400">(${sp.tier})</span></span><span class=${lk?"text-slate-400":"hd-mono text-[#38e88c]"}>${lk?"Needs "+fmtFans(FAN_TIERS[sp.minIdx].min)+" Fans":"+$"+sp.up+"K"}</span></div><div class="text-[10px] text-slate-400 mt-0.5">${sp.m1} \u2022 ${sp.m2}</div></button>`})}</div>
    </div>`:spObj&&html`<div class="hd-card p-3 text-[11px] space-y-1.5" style=${{borderColor:"#38e88c"}}><div class="flex items-center justify-between"><span class="hd-disp text-base text-[#38e88c] leading-none">Sponsor: ${spObj.n}</span><span class="hd-stamp hd-mono px-1.5 py-0.5 text-[9px] font-black" style=${{background:"#38e88c",color:"#09090b"}}><span>${spObj.tier}</span></span></div><div class="text-[#c7c3b9]">${spCur.paid1?"\u2705":"\u25cb"} ${spObj.m1}</div><div class="text-[#c7c3b9]">${spCur.paid2?"\u2705":"\u25cb"} ${spObj.m2}</div></div>`}
    ${StaffBox("camp")}
    <div class="hd-card p-3 space-y-2"><div class="flex items-center justify-between"><div class="hd-disp text-base text-[#f4f1ea] leading-none">Org Facilities</div><span class="hd-mono text-[10px] text-[#d9ff00] font-extrabold">BANK $${ORG.bank}K</span></div>${FACS.map(([k,l,d])=>{const lv=ORG.fac[k];return html`<div class="flex items-center justify-between gap-2 text-[11px] border-t border-[#2f2f3d] pt-1.5"><div><b class="uppercase">${l}</b> <span class="hd-mono text-[#00e5ff]">Lv.${lv}</span><div class="text-[10px] text-slate-400">${d}</div></div>${lv<3?html`<button onClick=${()=>{if(buyFac(k)){persist("camp",no,prep);setErr("");force()}else setErr("Not enough bank for "+l)}} class="px-2 py-1 text-[10px] font-black border-2 border-black shrink-0" style=${{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}}>Lv.${lv+1} $${facCost(lv)}k</button>`:html`<span class="hd-stamp hd-mono px-1.5 py-0.5 text-[9px] font-black" style=${{background:"#d9ff00",color:"#09090b"}}><span>MAX</span></span>`}</div>`})}${err&&html`<div class="hd-mono text-[10px] text-[#ff2a4b] font-bold">${err}</div>`}</div>
   </div>`})()}
   ${campTab=="scouting"&&(()=>{const sl=ORG.fac.scout||1,dCost=sl>=3?0:sl==2?2:4,discP=C.discId&&findFA(C.discId),aCnt=(ORG.acad||[]).length;
    return html`<div class="space-y-3">
     <div class="hd-tabbar">
      <button onClick=${()=>setScSub("dept")} class="flex-1 py-1.5 text-[10px] font-black uppercase" style=${scSub=="dept"?{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}:{color:"#9a98a6"}}>Scouting Dept (Lv.${sl})</button>
      <button onClick=${()=>setScSub("acad")} class="flex-1 py-1.5 text-[10px] font-black uppercase" style=${scSub=="acad"?{background:"#00e5ff",color:"#09090b",borderRadius:"2px"}:{color:"#9a98a6"}}>Academy Lab (${aCnt}/${acadCap()})</button>
     </div>
     ${scSub=="acad"?AcadCard("camp"):html`<div class="space-y-3">
      <div class="hd-card-volt p-3 space-y-2">
       <div class="flex items-center justify-between"><div class="hd-disp text-base text-[#d9ff00] leading-none">Targeted Prospect Discovery</div><span class="hd-stamp hd-mono px-1.5 py-0.5 text-[9px] font-black" style=${C.discDone?{background:"#38e88c",color:"#09090b"}:{background:"#d9ff00",color:"#09090b"}}><span>${C.discDone?"USED":dCost?"$"+dCost+"K":"FREE"}</span></span></div>
       <div class="grid grid-cols-2 gap-1.5 text-[10px]">
        <select value=${discRole} onChange=${e=>setDiscRole(e.target.value)} class="border-2 p-1.5 font-bold">${ROLES.map(r=>html`<option value=${r}>${r}</option>`)}</select>
        <select value=${discReg} onChange=${e=>setDiscReg(e.target.value)} class="border-2 p-1.5 font-bold">${REGS.map(r=>html`<option value=${r}>${r}</option>`)}</select>
       </div>
       <button disabled=${!!C.discDone} onClick=${()=>{const r=runScoutDiscovery(discRole,discReg);setAcadMsg(r.msg);if(r.ok)persist("camp",no,prep);force()}} class="w-full py-2 text-xs font-black hd-cta">${C.discDone?"\u2705 Prospect Discovered This Camp":"Dispatch Scout ("+discRole+" / "+discReg+")"}</button>
       ${acadMsg&&html`<div class="bg-[#09090b] border border-[#d9ff00] p-1.5 hd-mono text-[10px] font-bold text-[#d9ff00]">${acadMsg}</div>`}
       ${discP&&html`<div class="bg-[#09090b] border-2 border-[#00e5ff] p-2 flex items-center justify-between gap-2 text-[11px]"><div class="flex items-center gap-2 min-w-0"><${Avatar} p=${discP} sz=${34}/><div class="min-w-0"><div class="font-black uppercase truncate"><button onClick=${()=>openProf(discP.id)} class="hover:underline" style=${{color:RC[discP.role]}}>${discP.n}</button> (${Math.round(ovr(discP))} OVR)</div><div class="hd-mono text-[9px] text-slate-400">${discP.role} \u2022 ${discP.origin||discReg} \u2022 <b style=${{color:DEV_T[devOf(discP)].c}}>${DEV_T[devOf(discP)].n}</b></div></div></div>${!(ORG.acad||[]).includes(discP.id)&&!ORG.own.includes(discP.id)?html`<button onClick=${()=>{const r=signToAcad(discP.id);setAcadMsg(r.msg);if(r.ok)persist("camp",no,prep);force()}} class="px-2 py-1 text-[9px] font-black uppercase border-2 border-black shrink-0" style=${{background:"#00e5ff",color:"#09090b",borderRadius:"2px"}}>To Academy</button>`:html`<span class="hd-mono text-[9px] font-extrabold text-[#38e88c] shrink-0">IN ORG</span>`}</div>`}
      </div>
      <div class="hd-card p-3 space-y-2">
       <div class="flex items-center justify-between"><div class="hd-disp text-base text-[#d9ff00] leading-none">${inPre?"Pre-Season Opponent Scouting":"Regional Rival Dossier"} (${S.region})</div>${inPre&&html`<span class="hd-stamp hd-mono px-2 py-0.5 text-[9px] font-black" style=${{background:C.scouted?"#38e88c":"#d9ff00",color:"#09090b"}}><span>${C.scouted?"SCOUTED +2 IQ":"INTEL READY"}</span></span>`}</div>
       <div class="space-y-1.5">${dos.map(d=>html`<div class="bg-[#09090b] border border-[#2f2f3d] p-2 flex items-center justify-between gap-2 text-[11px]"><div class="min-w-0"><div class="flex items-center gap-1.5"><b class=${"px-1 text-[9px] font-black "+TC[d.tier]}>${d.tier}</b><b class="text-[#f4f1ea] uppercase truncate">${d.n}</b><span class="hd-mono text-[10px] text-slate-400">(${d.r})</span></div><div class="text-[10px] text-slate-400">Drop: <b class="text-[#f4f1ea]">${d.poi}</b> \u2022 Style: <b class="text-[#00e5ff]">${d.style}</b>${d.star?html` \u2022 Star: <button onClick=${()=>d.star._worldOrg?openWorldProf(d.star,d.n):openProf(d.star.id)} class="text-[#d9ff00] font-bold hover:underline">${d.star.n}</button>`:""}</div></div></div>`)}</div>
       ${inPre&&html`<button disabled=${!!C.scouted} onClick=${()=>{scoutRivals();persist("camp",no,prep);force()}} class="w-full py-2 text-xs font-black hd-cta">${C.scouted?"\u2705 Split 1 Rivals Scouted (+2 Ring IQ, -10% Storm)":"Scout Split 1 Rivals (+2 Ring IQ & -10% Storm)"}</button>`}
      </div>
      ${C.news.length>0&&html`<div class="hd-card p-3 space-y-1"><div class="hd-mono text-[10px] font-extrabold text-[#d9ff00]">// WORLD SCOUTING WIRE</div>${C.news.map(l=>html`<div class="text-[10px] text-[#c7c3b9]">${l}</div>`)}</div>`}
      <div class="grid grid-cols-2 gap-2">
       <button onClick=${()=>{setBsv("bids");setScr("bracket")}} class="hd-btn py-2.5 text-[10px] font-black">4-Region Bids & Tiers</button>
       <button onClick=${()=>openBroadcast(phaseBcKind(C.next||S.phase),"camp")} class="hd-btn py-2.5 text-[10px] font-black" style=${{borderColor:"#00e5ff",color:"#00e5ff"}}>${(S.phase=="gc"||C.next=="gc")?"GC Analyst Desk":"Watch-Party Desk"}</button>
      </div>
     </div>`}
    </div>`})()}
   <div class="sticky bottom-0 z-10 -mx-3 px-3 pt-2 hd-dock space-y-2" style=${SB}>
    <div class="flex gap-2"><button onClick=${runWeek} class="flex-1 hd-cta font-black py-3.5 text-xs">${C.left>1?"Complete Week "+curW+" ("+(C.left-1)+" wk left)":"Finish & Enter "+PH[C.next]}</button>
    ${C.left>1&&html`<button onClick=${simRest} class="hd-btn px-3 py-3 text-xs font-black text-[#d9ff00] shrink-0">${inPre?"Skip to S1":"Sim Rest"}</button>`}</div></div></div>`}

 if(scr=="prep"){const mm=matchMeta(no),mp=curMap(no),mpr=mapProps(mp),mPois=mp.pois,sp0=SE.br&&ourLb()?(ourLb().tbl[ORG.name]?ourLb().tbl[ORG.name].pts:0):total,thr=lobbyThreat(SE.br&&ourLb()?ourLb().names:null),needSp=ORG.mode=="season"&&(!ORG.sponsor||ORG.sponsor.szn!=ORG.season);return html`<div class="max-w-xl mx-auto p-3 pb-2 space-y-3" style=${{paddingTop:PT.paddingTop}}>${Hub()}
  <div class="hd-card-volt p-0 overflow-hidden">
   <div class="hd-stripe"></div>
   <div class="p-3 space-y-2">
    <div class="flex items-center gap-3">
     <div class="hd-stamp w-12 h-12 text-lg font-black shrink-0" style=${{background:ORG.c,color:"#09090b"}}><span>${orgInit}</span></div>
     <div class="flex-1 min-w-0">
      <div class="flex items-center gap-1.5 flex-wrap">
       <span class="hd-mono text-[9px] font-extrabold tracking-widest text-[#d9ff00]">S${ORG.season} \u2022 ${SE.ss?wLabel(SE.ss.week):"CIRCUIT"}</span>
       <span class="hd-stamp hd-mono px-1.5 py-0.5 text-[8px] font-black" style=${{background:"#00e5ff",color:"#09090b"}}><span>${mp.n}</span></span>
      </div>
      <div class="hd-disp text-2xl truncate leading-none mt-1" style=${{color:ORG.c}}>${ORG.name}</div>
      <div class="hd-mono text-[10px] text-slate-400 mt-0.5">${mm.mLbl} \u2022 $${ORG.bank}K \u2022 MOR ${teamMor()}${you&&(!SE.br||SE.br.g>0)?" \u2022 #"+myRank:""}</div>
     </div>
     <div class="bg-[#d9ff00] text-[#09090b] border-2 border-black px-2.5 py-1.5 text-center shrink-0" style=${{boxShadow:"3px 3px 0 #ff2a4b",borderRadius:"2px"}}><div class="hd-mono text-[8px] font-extrabold leading-none">${SE.br?"STAGE":"PTS"}</div><div class="hd-disp text-2xl leading-none mt-0.5">${sp0}</div></div>
    </div>
    ${thr&&html`<div class="bg-[#09090b] border-2 border-[#ff2a4b] px-2.5 py-1.5 flex items-center justify-between gap-2 text-[10px]"><span class="hd-stamp px-1.5 py-0.5 text-[8px] font-black text-white shrink-0" style=${{background:"#ff2a4b"}}><span>THREAT</span></span><span class="truncate text-[#f4f1ea] hd-mono"><b class=${"px-1 text-[9px] mr-1 "+TC[thr.tier]}>${thr.tier}</b><b>${thr.team}</b>${thr.star?html` \u2022 <button onClick=${()=>openProf(thr.star.id)} class="text-[#d9ff00] font-bold hover:underline">${thr.star.n} (${thr.star.ovr})</button>`:""}</span></div>`}
   </div>
  </div>
  ${TutBanner("prep")}
  ${CoachTip("prep","Match Prep","Open the Plan tab to tap Optimize Plan for 1-tap drop + ban-safe synergy, or save up to 3 Tactical Presets.","prep")}
  ${SE.br&&SE.br.stage=="final"&&CoachTip("mp","Match Point Finals","Reach 60+ pts to hit Match Point [MP], then WIN a game to lift the World Championship trophy! (8-game cap)","prep")}
  ${needSp&&html`<div class="hd-card p-3 space-y-2" style=${{borderColor:"#38e88c"}}>
   <div class="flex items-center justify-between"><div class="hd-disp text-base text-[#38e88c] leading-none">Select Season ${ORG.season} Title Sponsor</div><span class="hd-mono text-[9px] text-slate-400">UPFRONT + BONUS</span></div>
   <div class="grid gap-1.5">${SPONSORS.map(sp=>html`<button onClick=${()=>{const r=pickSponsor(sp.k);if(r.ok)persist("prep",no,prep);force()}} class="w-full text-left p-2.5 border-2 border-[#2f2f3d] bg-[#09090b] hover:border-[#38e88c] text-[11px]" style=${{borderRadius:"2px"}}><div class="flex justify-between font-black uppercase"><span class="text-[#f4f1ea]">${sp.n} <span class="hd-mono text-[9px] text-slate-400">(${sp.tier})</span></span><span class="hd-mono text-[#38e88c]">+$${sp.up}K</span></div><div class="text-[10px] text-slate-400">${sp.m1} \u2022 ${sp.m2}</div></button>`)}</div>
  </div>`}
  ${InboxBox("prep")}
  ${SE.br&&brBanner()}
  ${SE.br&&brHud()}
  ${hasCamp&&html`<button onClick=${()=>setScr("camp")} class="w-full hd-card-volt p-2.5 text-left text-xs font-black uppercase text-[#d9ff00]">${SE.ss.camp.after=="pre"?"Pre-Season Bootcamp Ready":"Camp & VOD Review Ready"} (${SE.ss.camp.left} wk before ${PH[SE.ss.camp.next]}) \u2022 Tap to Open</button>`}
  ${SE.mp.includes(ORG.name)&&html`<div class="p-2.5 border-2 border-black text-xs font-black uppercase" style=${{background:"#ff2a4b",color:"#fff",boxShadow:"4px 4px 0 #d9ff00"}}>MATCH POINT ACTIVE \u2022 WIN THIS GAME TO BE CROWNED CHAMPION</div>`}
  <div class="hd-tabbar">${[["squad","Squad & Drills"],["plan","Drop & Plan"],["champs","Champions"]].map(([k,l])=>html`<button onClick=${()=>setPrepTab(k)} class="flex-1 py-2 text-[10px] font-black uppercase tracking-wider transition-all" style=${prepTab==k?{background:"#d9ff00",color:"#09090b",borderRadius:"2px"}:{color:"#9a98a6"}}>${l}</button>`)}</div>
  ${prepTab=="squad"&&html`<section class="space-y-2.5"><div class="flex items-center justify-between"><h2 class="hd-disp text-base text-[#f4f1ea] leading-none">Roster & Focus Drills</h2><span class="hd-mono text-[10px] text-slate-400">${lineupTag(ROSTER)}</span></div><div class="space-y-2.5">${ROSTER.map((p,i)=>{const dv=DEV_T[devOf(p)],trO=p.id&&ORG.traits&&ORG.traits[p.id]?P_TRAITS[ORG.traits[p.id]]:null;return html`<div class="hd-tc p-0" style=${{borderColor:p.c,boxShadow:"4px 4px 0 #000"}}>
   <div class="px-2.5 py-1 flex items-center justify-between gap-2" style=${{background:p.c,color:"#09090b"}}>
    <span class="text-[10px] font-black uppercase tracking-wider">${p.role} \u2022 ${dv.n}</span>
    <span class="hd-mono text-[10px] font-extrabold">OVR ${Math.round(ovr(p))}</span>
   </div>
   <div class="p-2.5 space-y-1.5">
    <div class="flex items-center gap-2.5 mb-1"><button onClick=${()=>p.id&&openProf(p.id)} class="shrink-0"><${Avatar} p=${p} sz=${44} own=${true}/></button><div class="flex-1 min-w-0"><div class="flex justify-between items-center gap-1"><span class="flex items-center gap-1.5 flex-wrap"><button onClick=${()=>p.id&&openProf(p.id)} class="hd-disp text-xl text-[#f4f1ea] leading-none hover:underline text-left">${p.n}</button><${OvrPill} v=${ovr(p)}/></span><span class="flex items-center gap-1 shrink-0">${p.id&&html`<button onClick=${()=>openProf(p.id)} class="hd-btn px-1.5 py-1 text-[9px] font-black">CARD</button><button onClick=${()=>openCmp(p.id)} class="hd-btn px-1.5 py-1 text-[9px] font-black">VS</button>`}</span></div>${trO&&html`<div class="hd-mono text-[9px] font-bold mt-1" style=${{color:trO.c}}>\u26a1 ${trO.n}</div>`}</div></div>
    <${Bar} l="Aim" v=${ef(i,"aim")} b=${eb(i,"aim")} c="#ff2a4b"/><${Bar} l="Ring IQ" v=${ef(i,"iq")} b=${eb(i,"iq")} c="#00e5ff"/><${Bar} l="Comms" v=${ef(i,"com")} b=${eb(i,"com")} c="#38e88c"/><${Bar} l="Clutch" v=${ef(i,"clu")} b=${eb(i,"clu")} c="#d9ff00"/><${Bar} l="Aggr" v=${p.agg} c="#ff7a00"/><${Bar} l="Form" v=${prep[i].f} c="#facc15"/><${Bar} l="Morale" v=${p.id?morOf(p.id):75} c="#fb7185"/>
    <div class="flex flex-wrap gap-1 mt-1.5 pt-1 border-t border-[#2f2f3d]">${[["none","Rest"],["aim","Aim Reps"],["iq","Ring Study"],["com","Comms Sync"],["clu","Clutch Reps"],["rec","Recovery"]].map(([k,l])=>html`<button onClick=${()=>setPrep(pp=>pp.map((x,j)=>j==i?{...x,d:k}:x))} class="px-1.5 py-1 text-[9px] font-black uppercase border-2" style=${prep[i].d==k?{background:"#d9ff00",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#09090b",color:"#9a98a6",borderColor:"#2f2f3d",borderRadius:"2px"}}>${l}</button>`)}</div>
   </div>
  </div>`})}</div>
   ${(()=>{const bf=ORG.bench&&findFA(ORG.bench);const compat=bf?ROSTER.filter(st=>(st.role=="IGL")==(bf.role=="IGL")):[];
    return html`<div class="hd-card p-2.5 space-y-1.5" style=${{borderColor:"#00e5ff"}}>
     <div class="flex items-center justify-between text-xs font-black uppercase"><span class="text-[#00e5ff]">Bench / Academy Sub (4th Slot)</span>${bf&&html`<span class="hd-mono text-[9px] text-slate-400">1-TAP SWAP</span>`}</div>
     ${bf?html`<div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2 min-w-0"><${Avatar} p=${bf} sz=${36} own=${true}/><div class="min-w-0"><div class="flex items-center gap-1.5 text-xs font-black"><button onClick=${()=>openProf(bf.id)} class="hover:underline truncate uppercase" style=${{color:RC[bf.role]}}>${bf.n}</button><${OvrPill} v=${ovr(bf)}/><span class="hd-mono text-[9px] text-slate-400">${bf.role}</span></div><div class="hd-mono text-[10px] text-slate-400">AIM ${bf.aim} / IQ ${bf.iq} / COM ${bf.com} / CLU ${bf.clu}</div></div></div></div>
      <div class="flex flex-wrap gap-1 pt-1">${compat.map(st=>html`<button onClick=${()=>{const r=swapBench(st.id,prep);setBenchMsg(r.msg);if(r.ok){const np=r.prep||prep;if(r.prep)setPrep(np);persist("prep",no,np)}force()}} class="px-2 py-1 text-[10px] font-black uppercase border-2 border-black" style=${{background:"#00e5ff",color:"#09090b",borderRadius:"2px"}}>Sub In for ${st.n}</button>`)}</div>`
     :html`<div class="text-[11px] text-slate-400">Empty — sign a 4th Bench / Academy player in the Off-Season Transfer Portal for passive growth & sub swaps.</div>`}
     ${benchMsg&&html`<div class="hd-mono text-[10px] text-[#d9ff00] font-bold">${benchMsg}</div>`}
    </div>`})()}
  </section>`}
  ${prepTab=="plan"&&(()=>{const fieldN=SE.br&&ourLb()?ourLb().names:null,draft=curPoiDraft(mp.id,fieldN),heat=(ORG.aiAdapt&&ORG.aiAdapt.heat)||0,prs=Array.isArray(ORG.presets)?ORG.presets:[null,null,null];
   const doSaveP=i=>{const r=savePreset(i,cfg,prep);setPreMsg(r.msg);persist("prep",no,prep);force()};
   const doLoadP=i=>{const r=loadPreset(i,cfg,prep);setPreMsg(r.msg);if(r.ok){setCfg(r.cfg);setPrep(r.prep);rememberMapPoi(mp.id,r.cfg.poi);persist("prep",no,r.prep)}force()};
   const doOpt=()=>{const r=optimizePlan(cfg,prep,mp.id,fieldN);setCfg(r.cfg);setPrep(r.prep);setPreMsg(r.msg);persist("prep",no,r.prep);force()};
   return html`<div class="space-y-3">
   <div class="hd-card p-2.5 space-y-2" style=${{borderColor:"#00e5ff"}}>
    <div class="flex items-center justify-between gap-2"><span class="hd-disp text-sm text-[#00e5ff] leading-none">Tactical Presets & Quick-Optimize</span><button onClick=${doOpt} class="px-2.5 py-1 text-[10px] font-black uppercase border-2 border-black shrink-0" style=${{background:"#d9ff00",color:"#09090b",boxShadow:"2px 2px 0 #ff2a4b",borderRadius:"2px"}}>\u26a1 Optimize Plan</button></div>
    <div class="grid grid-cols-3 gap-1.5">${[0,1,2].map(i=>{const pr=prs[i];return html`<div class="bg-[#09090b] border border-[#2f2f3d] p-1.5 space-y-1"><div class="hd-mono text-[9px] font-extrabold text-[#f4f1ea] truncate">P${i+1}${pr?": "+pr.name:" (EMPTY)"}</div><div class="grid grid-cols-2 gap-1"><button disabled=${!pr} onClick=${()=>doLoadP(i)} class="py-0.5 text-[9px] font-black uppercase border border-black" style=${pr?{background:"#00e5ff",color:"#09090b",borderRadius:"2px"}:{background:"#23232e",color:"#636378",borderRadius:"2px"}}>Load</button><button onClick=${()=>doSaveP(i)} class="py-0.5 text-[9px] font-black uppercase bg-[#1b1b24] border border-[#2f2f3d] text-[#f4f1ea]" style=${{borderRadius:"2px"}}>Save</button></div></div>`})}</div>
    ${preMsg&&html`<div class="hd-mono text-[10px] text-[#38e88c] font-bold">${preMsg}</div>`}
   </div>
   <div class="hd-card-volt px-3 py-2 text-[11px] flex items-center justify-between gap-2"><div class="min-w-0"><span class="font-black uppercase text-[#d9ff00]">League Meta: </span><span class="text-[#f4f1ea]">${aiRead(mp.id)}</span></div><span class="hd-stamp hd-mono px-2 py-0.5 text-[9px] font-black shrink-0" style=${{background:"#09090b",color:"#d9ff00",borderColor:"#d9ff00"}}><span>${simCfg().n} \u2022 ${heat.toFixed(1)}</span></span></div>
   <section><div class="flex items-center justify-between mb-1"><h2 class="hd-disp text-base text-[#f4f1ea] leading-none">Map: ${mp.n} <span class="hd-mono text-[10px] text-slate-400">(${mp.sub})</span></h2><span class="hd-mono text-[10px] text-[#d9ff00] font-extrabold">MAP ${mp.id+1}/3 \u2022 SAVED</span></div>
   <svg viewBox="0 0 600 600" class="w-full border-2 border-[#d9ff00]" style=${{background:mp.bg,boxShadow:"4px 4px 0 #000",borderRadius:"2px"}}>
    ${mp.terr.map(t=>t[0]=="w"?html`<g><ellipse cx=${t[1]} cy=${t[2]} rx=${t[3]} ry=${t[4]} fill=${mp.w}/><ellipse cx=${t[1]} cy=${t[2]} rx=${t[3]*.7} ry=${t[4]*.7} fill=${mp.w2} opacity="0.35"/></g>`:html`<g><circle cx=${t[1]} cy=${t[2]} r=${t[3]} fill=${mp.h}/><circle cx=${t[1]-t[3]*.1} cy=${t[2]-t[3]*.1} r=${t[3]*.62} fill=${mp.h2}/></g>`)}
    ${mp.roads.map(rd=>html`<path d=${"M"+rd[0]+" "+rd[1]+" Q"+rd[2]+" "+rd[3]+" "+rd[4]+" "+rd[5]} fill="none" stroke=${mp.rd} stroke-width="4" stroke-linecap="round"/>`)}
    <path d=${"M"+mp.riv[0]+" "+mp.riv[1]+" Q"+mp.riv[2]+" "+mp.riv[3]+" "+mp.riv[4]+" "+mp.riv[5]} fill="none" stroke=${mp.w} stroke-width="14"/>
    <path d=${"M"+mp.riv[0]+" "+mp.riv[1]+" Q"+mp.riv[2]+" "+mp.riv[3]+" "+mp.riv[4]+" "+mp.riv[5]} fill="none" stroke=${mp.w2} stroke-width="4" opacity="0.55"/>
    <rect x=${mp.br.x-10} y=${mp.br.y-5} width="20" height="10" fill=${mp.brC} stroke="rgba(255,255,255,.35)"/>
    ${mpr.trees.map(t=>html`<g><circle cx=${t.x+1.5} cy=${t.y+1.5} r=${t.r} fill="rgba(0,0,0,.28)"/><circle cx=${t.x} cy=${t.y} r=${t.r} fill=${t.k?mp.tr2:mp.tr}/></g>`)}
    ${mpr.bldgs.map(b=>html`<rect x=${b.x} y=${b.y} width=${b.w} height=${b.h} fill=${b.a?mp.bl:mp.rf} stroke="rgba(15,23,42,.6)" stroke-width="0.8"/>`)}
    ${(mpr.beacons||[]).map(bn=>html`<g><circle cx=${bn.x} cy=${bn.y} r="10" fill="rgba(0,229,255,.2)" stroke="#00e5ff" stroke-width="1.4"/><polygon points=${bn.x+","+(bn.y-6)+" "+(bn.x+6)+","+bn.y+" "+bn.x+","+(bn.y+6)+" "+(bn.x-6)+","+bn.y} fill="#00e5ff" stroke="#09090b" stroke-width="1.2"/></g>`)}
    ${mPois.map((p,i)=>html`<g onClick=${()=>{if(i<4)set("poi",i)}} style=${{cursor:i<4?"pointer":"default"}}><circle cx=${p.x} cy=${p.y} r=${i==cfg.poi?36:i<4?24:14} fill=${i==cfg.poi?"rgba(217,255,0,.24)":"rgba(148,163,184,.12)"} stroke=${i==cfg.poi?"#d9ff00":"#94a3b8"} stroke-width=${i==cfg.poi?"3.5":"1.5"}/>${p.lm.map((n,k)=>html`<text x=${p.x+LO[k][0]*1.35} y=${p.y+LO[k][1]*1.35+18} text-anchor="middle" font-size="11" font-weight="600" fill="rgba(255,255,255,.82)">${i<4?n:""}</text>`)}<text x=${p.x} y=${p.y-36} text-anchor="middle" font-size="16" font-weight="bold" fill=${i==cfg.poi?"#d9ff00":"#f4f1ea"}>${p.n}</text></g>`)}
   </svg>
   <div class="text-[11px] text-slate-400 mt-1">Tap a drop zone on ${mp.n}. ${(mPois[cfg.poi]||mPois[0]).n}: ${(mPois[cfg.poi]||mPois[0]).lm.join(", ")}. <span class="text-[#00e5ff] font-bold">\u25c6</span> = Recon Beacons (${(mpr.beacons||[]).length}).</div></section>
   <section><div class="flex items-center justify-between mb-2"><h2 class="hd-disp text-base text-[#f4f1ea] leading-none">1. ALGS Snake POI Draft (${mp.n})</h2><span class="hd-stamp hd-mono px-2 py-0.5 text-[9px] font-black" style=${{background:"#d9ff00",color:"#09090b"}}><span>PICK #${draft.pickNo}/20</span></span></div><div class="grid grid-cols-2 gap-2">${mPois.slice(0,4).map((p,i)=>{const clm=draft.claims&&draft.claims[i],tgt=clm&&draft.targetPoi==i;return html`<${Opt} on=${cfg.poi==i} fn=${()=>set("poi",i)} t=${p.n} d=${p.tag}><div class=${"hd-mono text-[9px] font-extrabold mb-1 "+(tgt?"text-[#d9ff00]":clm?"text-[#ff2a4b]":"text-[#38e88c]")}>${tgt?"TARGETED: "+clm:clm?"CONTEST: "+clm:"OPEN POI"}</div><${Bar} l="Loot" v=${Math.round(p.loot*100)} c="#d9ff00"/><${Bar} l="Heat" v=${Math.min(100,Math.round(p.heat/.26*100))} c="#ff2a4b"/><//>`})}</div></section>
   <section><h2 class="hd-disp text-base text-[#f4f1ea] leading-none mb-2">2. Macro Gameplan</h2><div class="grid gap-2">${Object.entries(MACROS).map(([k,m])=>html`<${Opt} on=${cfg.macro==k} fn=${()=>set("macro",k)} t=${m.n} d=${m.d}/>`)}</div></section>
   <section><h2 class="hd-disp text-base text-[#f4f1ea] leading-none mb-2">3. Engagement Rules</h2><div class="grid grid-cols-3 gap-2">${RULES.map(r=>html`<${Opt} on=${cfg.rule==r.k} fn=${()=>set("rule",r.k)} t=${r.n} d=${r.d}/>`)}</div></section>
   <section class="space-y-2"><div class="flex items-center justify-between"><h2 class="hd-disp text-base text-[#f4f1ea] leading-none">4. Conditional Playbook</h2><span class="hd-stamp hd-mono px-1.5 py-0.5 text-[9px] font-black" style=${{background:"#00e5ff",color:"#09090b"}}><span>HANDS-OFF IGL</span></span></div>
    <div class="text-[10px] text-slate-400">Pre-program your IGL's in-game triggers (no live coach comms allowed).</div>
    <div class="grid grid-cols-3 gap-1.5">${PB_DROP.map(x=>html`<${Opt} on=${(cfg.pbDrop||"balanced")==x.k} fn=${()=>set("pbDrop",x.k)} t=${x.n} d=${x.d}/>`)}</div>
    <div class="grid grid-cols-3 gap-1.5">${PB_RING.map(x=>html`<${Opt} on=${(cfg.pbRing||"far_rot")==x.k} fn=${()=>set("pbRing",x.k)} t=${x.n} d=${x.d}/>`)}</div>
   </section>
   <section class="space-y-2"><div class="flex items-center justify-between"><h2 class="hd-disp text-base text-[#f4f1ea] leading-none">5. Rotate Priority</h2><span class="hd-stamp hd-mono px-1.5 py-0.5 text-[9px] font-black" style=${{background:"#d9ff00",color:"#09090b"}}><span>TERRAIN PATHING</span></span></div>
    <div class="text-[10px] text-slate-400">Roads +14% spd \u2022 Off-bridge river -24% spd \u2022 High-IQ IGLs auto-flank pinches.</div>
    <div class="grid grid-cols-2 gap-1.5">${ROT_PRI.map(x=>html`<${Opt} on=${(cfg.rotPri||"balanced")==x.k} fn=${()=>set("rotPri",x.k)} t=${x.n} d=${x.d}/>`)}</div>
   </section>
  </div>`})()}
  ${prepTab=="champs"&&(()=>{const bns=curBans(),pt=SE.ss&&SE.ss.patch,nrfs=pt?(pt.nerfs||[pt.nerf]):[];return html`<section><div class="flex items-center justify-between mb-1"><h2 class="hd-disp text-base text-[#f4f1ea] leading-none">Champion Select (16 Pool)</h2><span class="hd-mono text-[10px] font-extrabold text-[#38e88c]">${CH.length-bns.length}/${CH.length} OPEN</span></div>
  <div class="text-[11px] text-slate-400 mb-2">Archetype: <b class="text-[#d9ff00]">${COMPS[dcomp].n}</b>. Signature (\u2605) = +5%, 50%+ Mastery = +3%. Flex players have all-class affinity.</div>
  ${PatchBanner()}
  ${bns.length>0&&html`<div class="hd-card-crim p-2 my-2 text-[11px]"><span class="font-black uppercase text-[#ff2a4b]">ALGS LEGEND BANS: </span><span class="text-[#f4f1ea] hd-mono">${bns.map(id=>(CH.find(x=>x.id==id)||{}).n||id).join(", ")}</span></div>`}
  <button onClick=${()=>{const a=autoPick(cfg,bns);setPrep(pp=>pp.map((x,i)=>({...x,ch:a[i]})))}} class="w-full hd-btn py-2.5 text-xs font-black my-2">Auto-Pick Best Synergy${bns.length?" (Around Bans)":""}</button>
  ${ROSTER.map((p,i)=>{const cur=CH.find(c=>c.id==prep[i].ch),sigs=effSigs(p);return html`<div class="hd-tc p-0 mb-2.5" style=${{borderColor:p.c,boxShadow:"3px 3px 0 #000"}}><div class="px-2.5 py-1 flex justify-between text-[10px] font-black uppercase" style=${{background:p.c,color:"#09090b"}}><span>${p.n} \u2022 ${p.role}</span><span class="hd-mono">SIG: ${sigs.map(id=>(CH.find(x=>x.id==id)||{}).n||id).join(", ")}</span></div><div class="p-2"><div class="flex flex-wrap gap-1">${CH.map(c=>{const banned=bns.includes(c.id),used=prep.some((x,j)=>j!=i&&x.ch==c.id),on=prep[i].ch==c.id,isSig=sigs.includes(c.id),xp=champXp(p.id,c.id),bf=pt&&pt.buffs.includes(c.id),nf=nrfs.includes(c.id);return html`<button disabled=${banned||used} title=${banned?"BANNED this stage (ALGS Legend Ban)":c.a.map(a=>a[0]+": "+a[1]).join(" | ")} onClick=${()=>setPrep(pp=>pp.map((x,j)=>j==i?{...x,ch:c.id}:x))} class=${"px-1.5 py-1 text-[10px] font-black uppercase border-2 "+(banned?"border-[#ff2a4b]/50 bg-[#09090b] text-[#ff2a4b]/70 line-through opacity-55":"")+(used&&!banned?" opacity-30":"")} style=${banned?{borderRadius:"2px"}:on?{background:"#d9ff00",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#09090b",color:"#c7c3b9",borderColor:"#2f2f3d",borderRadius:"2px"}}>${banned?"\u2715 ":isSig?"\u2605 ":""}${c.n}${!banned&&bf?" \u2191":!banned&&nf?" \u2193":""}${!banned&&!isSig&&xp>=50?" "+xp+"%":""}</button>`})}</div>${cur&&html`<div class="mt-2 pt-1.5 border-t border-[#2f2f3d] text-[10px] text-[#c7c3b9]"><b class="text-[#f4f1ea] uppercase">${cur.n}</b> (${cur.cls}): ${cur.a.map((a,k)=>["Perk","Tactical","Ult"][k]+" "+a[0]+" - "+a[1]).join(" / ")}</div>`}</div></div>`})}</section>`})()}
  <div class="sticky bottom-0 z-10 -mx-3 px-3 pt-2 hd-dock space-y-2" style=${SB}><div class="bg-[#09090b] border-2 border-[#2f2f3d] px-2.5 py-1.5 text-[11px] hd-mono flex items-center justify-between gap-2"><span class="truncate">${mp.n}: <b class="text-[#f4f1ea]">${(mPois[cfg.poi]||mPois[0]).n}</b> \u2022 ${COMPS[dcomp].n.split(" ")[0]}${curBans().length?" \u2022 "+curBans().length+" BAN":""}</span><span class="shrink-0">SYN <b class=${syn>0?"text-[#38e88c]":syn<0?"text-[#ff2a4b]":"text-slate-300"}>${syn>=0?"+":""}${Math.round(syn*100)}%</b></span></div>
  <div class="flex gap-2"><button onClick=${()=>go()} class="flex-1 hd-cta font-black py-3.5 text-sm">Lock In & Start Match</button>${SE.br&&SE.br.stage=="sq"&&!hasCamp&&!SE.done&&html`<button onClick=${simQuals} class="hd-btn px-3 py-3 text-xs font-black text-[#d9ff00] shrink-0">Sim Quals</button>`}</div></div>${stModal}</div>`}

 const g=G.current,me=g.sq[0],r=g.ring,alive=g.sq.filter(s=>s.alive).length;
 const rank=g.sq.map(s=>({s,p:pts(s)})).sort((a,b)=>b.p-a.p||b.s.alive-a.s.alive),top=rank.slice(0,6),mine=rank.findIndex(x=>x.s==me);
 const chips=mine>5?[...top,rank[mine]]:top;
 const sb=(k,l)=>html`<button onClick=${()=>setSp(k)} class="px-2 py-1 text-xs font-black uppercase border-2" style=${sp==k?{background:"#d9ff00",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#14141b",color:"#f4f1ea",borderColor:"#2f2f3d",borderRadius:"2px"}}>${l}</button>`;
 const mvp=mvpOf(me.pl);
 const pHist=SE.ss&&g.ph?hist.filter(h=>h.ph==g.ph):hist,pTot=pHist.reduce((a,h)=>a+h.pts,0),pBest=pHist.length?pHist.reduce((a,h)=>h.pts>a.pts?h:a,pHist[0]):best;
 const preCast=g._pre||(g._pre=preGameCast(g)),postCast=g.over?(g._post||(g._post=postGameCast(g))):[];
 return html`<div class="max-w-2xl mx-auto p-2 space-y-2" style=${PT}>${Hub("-mx-2 px-2")}
  <div class="hd-card px-2.5 py-1.5 flex items-center justify-between text-[11px] gap-1.5 hd-mono" style=${{borderColor:g.over?"#2f2f3d":"#ff2a4b",boxShadow:g.over?"3px 3px 0 #000":"3px 3px 0 #ff2a4b"}}>
   <span class="flex items-center gap-1.5 font-extrabold truncate">
    <span class="px-1.5 py-0.5 text-[9px] font-black shrink-0 inline-flex items-center gap-1" style=${{background:g.over?"#2f2f3d":"#ff2a4b",color:g.over?"#f4f1ea":"#fff",borderRadius:"2px"}}>${!g.over&&html`<span class="w-1.5 h-1.5 rounded-full bg-white" style=${{animation:"hdPulse 1.1s infinite"}}></span>`}${g.over?"FINAL":"LIVE"}</span>
    <span class="truncate text-[#d9ff00]">${g.mLbl||(SE.br?brLabel():"GAME "+g.no+(c6?"/"+lim:""))} \u2022 ${fmt(g.t)}</span>
   </span>
   <span class="shrink-0 text-[#c7c3b9]">R${Math.min(r.ph+1,5)}/5 ${r.ph>=5?"FIN":(r.sh?"CLS ":"IN ")+(r.sh?S[r.ph]-r.t:W[r.ph]-r.t)+"s"}</span>
   <span class="shrink-0 font-black text-[#f4f1ea]">${alive}/${g.sq.length}</span>
   <button onClick=${()=>setShowSt(true)} class="font-black text-[#d9ff00] underline shrink-0">PTS</button>
  </div>${stModal}
  ${!rep&&TutBanner("match")}
  <details open=${g.t<45} class="hd-card p-2 text-[11px]" style=${{borderColor:"#00e5ff"}}><summary class="cursor-pointer font-black uppercase text-[#00e5ff]">Broadcast Desk (Pre-Game) \u2022 Cole & Mina</summary><div class="mt-1 space-y-1">${preCast.map(c=>html`<div><b class="text-[#d9ff00]">${c.c} (${c.r}):</b> <span class="text-[#f4f1ea]">"${c.txt}"</span></div>`)}</div></details>
  <div class="relative overflow-hidden border-2 border-[#d9ff00]" style=${{boxShadow:"4px 4px 0 #000",borderRadius:"2px"}}><canvas ref=${cv} style=${{width:"100%",aspectRatio:"1/1"}}></canvas>
   ${g.toast&&g.t<=g.toast.until&&html`<div class="pointer-events-none absolute inset-x-2 top-2 flex justify-center" style=${{animation:"hdToast .22s ease-out"}}><div class="px-3 py-1.5 bg-[#09090b] border-2 text-center max-w-full" style=${{borderColor:g.toast.c,boxShadow:"3px 3px 0 #000",borderRadius:"2px"}}><div class="hd-mono text-[9px] font-black tracking-wider" style=${{color:g.toast.c}}>${g.toast.tag}</div><div class="text-[11px] font-black text-[#f4f1ea] truncate">${g.toast.txt}</div></div></div>`}
  </div>
  ${g.t<60&&me.lm&&html`<div class="hd-card p-2 text-[11px] hd-mono">Drop: <b style=${{color:ORG.c}}>${me.lm}</b> (${me.poi.n}) - ${me.cont} squad(s) on your structure, ${me.zone} in zone.<details class="mt-1"><summary class="text-slate-400">Drop board</summary><div class="grid grid-cols-2 gap-x-2 text-[10px] text-[#c7c3b9]">${g.sq.map(q=>html`<span class="truncate">${q.name}: ${q.lm}</span>`)}</div></details></div>`}
  <div class="flex items-center gap-1 flex-wrap">
   <button onClick=${()=>setPaused(!paused)} class="px-2 py-1 text-xs font-black uppercase border-2 flex items-center gap-1" style=${{background:"#14141b",color:"#f4f1ea",borderColor:"#2f2f3d",borderRadius:"2px"}}><${Icon} n=${paused?"play":"pause"}/>${paused?"Play":"Pause"}</button>
   ${sb(1,"1x")}${sb(2,"2x")}${sb(4,"4x")}${sb(8,"8x")}
   <button onClick=${()=>setAutoSlow(v=>!v)} title="Auto-slow 4x/8x to 1x in Ring 4+ Top-6 endgame" class="px-2 py-1 text-xs font-black uppercase border-2" style=${autoSlow?{background:"#00e5ff",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#14141b",color:"#9a98a6",borderColor:"#2f2f3d",borderRadius:"2px"}}>\u23F1 Auto-1x</button>
   <button onClick=${inst} class="px-2 py-1 text-xs font-black uppercase border-2 flex items-center gap-1" style=${{background:"#14141b",color:"#f4f1ea",borderColor:"#2f2f3d",borderRadius:"2px"}}><${Icon} n="ff"/>Instant</button>
   <button onClick=${()=>setMapLbl(v=>!v)} class="px-2 py-1 text-xs font-black uppercase border-2" style=${mapLbl?{background:"#d9ff00",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#14141b",color:"#c7c3b9",borderColor:"#2f2f3d",borderRadius:"2px"}}>Lbl: ${mapLbl?"All":"Smart"}</button>
   <button onClick=${()=>{SFX.toggle();force()}} class="px-2 py-1 text-xs font-black uppercase border-2" style=${SFX.on?{background:"#38e88c",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#14141b",color:"#c7c3b9",borderColor:"#2f2f3d",borderRadius:"2px"}}>${SFX.on?"\ud83d\udd0a SFX":"\ud83d\udd07 SFX"}</button>
   ${g.over&&html`<button onClick=${()=>setRep(true)} class="ml-auto hd-cta px-3 py-1 text-xs font-black">Coach Report</button>`}</div>
  ${!me.alive&&html`<div class="hd-card-crim text-xs p-2 font-bold text-[#ff2a4b]">Squad eliminated at #${me.place}. Sim continues. Use Instant to jump to the end.</div>`}
  <div class="grid grid-cols-3 gap-2">${me.pl.map((p,i)=>html`<${Card} p=${p} s=${me} em=${g.emo?g.emo[i]:0}/>`)}</div>
  <div class="flex gap-1 overflow-x-auto pb-1 hd-mono">${chips.map(({s,p})=>html`<div class="shrink-0 px-2 py-1 text-[10px] font-bold border-2" style=${s.ours?{background:"#d9ff00",color:"#09090b",borderColor:"#000",borderRadius:"2px"}:{background:"#14141b",color:"#f4f1ea",borderColor:"#2f2f3d",borderRadius:"2px"}}>#${rank.findIndex(x=>x.s==s)+1} ${s.name} <b>${p}</b>${s.alive?" \u25CF":""}</div>`)}</div>
  <div class="grid md:grid-cols-2 gap-2">
   <div class="bg-[#09090b] border-2 border-[#2f2f3d] p-2" style=${{boxShadow:"3px 3px 0 #000",borderRadius:"2px"}}><div class="hd-mono text-[10px] font-extrabold uppercase flex items-center gap-1 mb-1 text-[#d9ff00]"><${Icon} n="radio"/>// COMMS_TERMINAL</div><div class="h-36 overflow-y-auto hd-mono text-[10px] space-y-0.5">${g.log.map(l=>html`<div><span class="text-slate-500">${fmt(l.t)}</span> ${l.tag&&html`<b class="px-1 text-[8px] mr-1" style=${{color:EMO_TAG[l.tag]||"#f4f1ea",background:"#1b1b24"}}>${l.tag}</b>`}<b class=${l.w=="IGL"?"text-[#d9ff00]":l.w=="Fragger"?"text-[#ff2a4b]":"text-[#38e88c]"}>${l.w}:</b> ${l.txt}</div>`)}</div></div>
   <div class="bg-[#09090b] border-2 border-[#2f2f3d] p-2" style=${{boxShadow:"3px 3px 0 #000",borderRadius:"2px"}}><div class="hd-mono text-[10px] font-extrabold uppercase flex items-center gap-1 mb-1 text-[#ff2a4b]"><${Icon} n="target"/>// KILL_FEED</div><div class="h-36 overflow-y-auto hd-mono text-[10px] space-y-0.5">${g.feed.map(l=>html`<div class=${l.o?"text-[#d9ff00] font-bold":"text-[#c7c3b9]"}><span class="text-slate-500">${fmt(l.t)}</span> ${l.txt}</div>`)}</div></div></div>
  ${rep&&g.over&&html`<div class="fixed inset-0 z-50 bg-black/80 overflow-y-auto p-3" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 64px)",paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 32px)"}}><div class="max-w-md mx-auto my-4 hd-card-volt p-0 overflow-hidden">
   <div class="hd-stripe"></div>
   <div class="p-4 space-y-3">
    ${TutBanner("report")}
    <div class="flex items-center gap-3"><div class="w-11 h-11 flex items-center justify-center border-2 border-black shrink-0" style=${{background:me.place==1?"#d9ff00":"#ff2a4b",color:me.place==1?"#09090b":"#fff",boxShadow:"3px 3px 0 #000"}}><${Icon} n="trophy" c="w-6 h-6"/></div><div><div class="hd-mono text-[10px] font-extrabold tracking-widest text-[#d9ff00]">${g.scrim?"SCRIM REPORT":"POST-MATCH COACH REPORT"} \u2022 ${(g.mapName||"VERDANT BASIN").toUpperCase()}</div><div class="hd-disp text-2xl text-[#f4f1ea] leading-none mt-0.5">${g.mLbl||("Game "+g.no)}: #${me.place}</div><div class="hd-mono text-[10px] text-slate-400 mt-0.5">${me.place==1?"WON @ "+fmt(g.t):"ELIM @ "+fmt(me.elimT)}${typeof g.famNow=="number"?" \u2022 FAM "+g.famNow+"%"+(g.famGain?" (+"+g.famGain+"%)":"")+(g.famNow>=100?" \u2605":""):""}</div></div></div>
    ${!g.scrim&&html`<div class="bg-[#09090b] border-2 border-[#00e5ff] p-2.5 space-y-1 text-[11px]"><div class="hd-mono text-[9px] font-extrabold text-[#00e5ff] tracking-wider">// POST-GAME BROADCAST DESK</div>${postCast.map(c=>html`<div><b class="text-[#d9ff00]">${c.c}:</b> <span class="text-[#f4f1ea]">"${c.txt}"</span></div>`)}</div>`}
    <${MiniMap} mapId=${g.mapId} trace=${g.trace} pins=${g.pins} ring=${g.ring} sz=${128}/>
    ${g.hl&&g.hl.length>0&&html`<div class="bg-[#09090b] border-2 border-[#ff7a00] p-2.5 space-y-1 text-[11px]"><div class="hd-mono text-[9px] font-extrabold text-[#ff7a00] tracking-wider">// HIGHLIGHTS REEL (${g.hl.length})</div>${g.hl.map(h=>html`<div class="flex items-baseline gap-1.5"><span class="hd-mono text-[9px] text-slate-500 shrink-0">${fmt(h.t)}</span><b class="hd-mono text-[9px] shrink-0" style=${{color:h.c}}>${h.tag}</b><span class="text-[#f4f1ea] truncate">${h.txt}</span></div>`)}</div>`}
    ${g.banAdded&&html`<div class="hd-card-crim p-2 text-[11px]"><b class="text-[#ff2a4b] uppercase">ALGS LEGEND BAN:</b> <b>${(CH.find(c=>c.id==g.banAdded)||{}).n||g.banAdded}</b> banned rest of stage (${curBans().length} total).</div>`}
    <div class="grid grid-cols-4 gap-1.5 text-center hd-mono"><div class="bg-[#09090b] border border-[#2f2f3d] p-2"><div class="hd-disp text-xl text-[#f4f1ea] leading-none">#${me.place}</div><div class="text-[8px] text-slate-400 mt-0.5">PLACE</div></div><div class="bg-[#09090b] border border-[#2f2f3d] p-2"><div class="hd-disp text-xl text-[#f4f1ea] leading-none">${me.kills}</div><div class="text-[8px] text-slate-400 mt-0.5">KILLS</div></div><div class="bg-[#d9ff00] text-[#09090b] border-2 border-black p-2"><div class="hd-disp text-xl leading-none">${pts(me)}</div><div class="text-[8px] font-black mt-0.5">${g.scrim?"SCRIM":"PTS"}</div></div><div class="bg-[#09090b] border-2 border-[#00e5ff] p-2"><div class="hd-disp text-xl text-[#00e5ff] leading-none">+${g.tpEarned||0}</div><div class="text-[8px] text-[#00e5ff] font-black mt-0.5">TP</div></div></div>
    <table class="w-full text-xs hd-mono"><thead class="text-slate-400 text-[9px] uppercase"><tr><th class="text-left">Player</th><th>Dmg</th><th>K</th><th>Dn</th><th>Rev</th></tr></thead><tbody>${me.pl.map((p,i)=>{const ei=emoInfo(g.emo?g.emo[i]:0);return html`<tr class="text-center border-t border-[#2f2f3d]"><td class="text-left py-1 font-bold" style=${{color:p.c}}>${p.n}${p==mvp?" \u2605":""}${p.hot?" \ud83d\udd25":""} <span class="text-[9px]" style=${{color:ei.c}}>(${ei.t})</span></td><td>${Math.round(p.dmg)}</td><td>${p.kills}</td><td>${p.knocks}</td><td>${p.rev}</td></tr>`})}</tbody></table>
    <div><div class="hd-disp text-base text-[#f4f1ea] mb-1">Coaching Analysis</div><ul class="space-y-1.5 text-xs text-[#c7c3b9] list-disc pl-4">${analysis(g,{done,myRank,ctot,n:tr.length}).map(t=>html`<li>${t}</li>`)}</ul></div>
    ${!g.scrim&&g.morCheck&&html`<div class="hd-card-crim p-2.5 space-y-2">
     <div class="flex items-center justify-between gap-2"><span class="hd-disp text-sm text-[#ff2a4b]">Morale Check: ${g.morCheck.name}</span><span class="hd-mono px-1.5 py-0.5 text-[9px] font-bold bg-[#09090b]" style=${{color:g.morCheck.pCol}}>${g.morCheck.pName}</span></div>
     <div class="text-[10px] text-[#c7c3b9]">${g.morCheck.reason}</div>
     ${g.morCheck.done?html`<div class="hd-mono text-[10px] text-[#38e88c] font-bold">\u2705 ${g.morCheck.res}</div>`
     :html`<div class="grid grid-cols-3 gap-1.5">${[["back","Back Player","Reassure"],["film","Film Talk","Accountable"],["igl","IGL Handle","Captain"]].map(([k,t,d])=>html`<button onClick=${()=>{resolveMoraleCheck(g,k);persist(done?"off":hasCamp?"camp":"prep",done?g.no:g.no+1,prep);force()}} class="border-2 border-[#ff2a4b] bg-[#09090b] p-1.5 text-left"><div class="text-[10px] font-black uppercase text-[#f4f1ea]">${t}</div><div class="hd-mono text-[8px] text-slate-400">${d}</div></button>`)}</div>`}
    </div>`}
    ${!g.scrim&&!done&&!hasCamp&&html`<div class="hd-card p-2.5 space-y-2" style=${{borderColor:"#00e5ff"}}>
     <div class="flex items-center justify-between"><span class="hd-disp text-sm text-[#00e5ff]">Locker Room Huddle</span><span class="hd-mono text-[9px] text-slate-400">1 CALL / MATCH</span></div>
     ${SE.huddle?html`<div class="hd-mono text-[10px] text-[#38e88c] font-bold">\u2705 ${SE.huddle.msg}</div>`
     :html`<div class="grid grid-cols-3 gap-1.5">${[["detilt","De-Tilt","Boost low morale"],["scout_ldr","Scout Ldr","+4% DPS next"],["pivot","Pivot","Fix weakness"]].map(([k,t,d])=>html`<button onClick=${()=>{applyHuddle(k,g);persist("prep",g.no+1,prep);force()}} class="border-2 border-[#00e5ff] bg-[#09090b] p-1.5 text-left"><div class="text-[10px] font-black uppercase text-[#f4f1ea]">${t}</div><div class="hd-mono text-[8px] text-slate-400">${d}</div></button>`)}</div>`}
    </div>`}
    ${g.emoEvt&&g.emoEvt.length>0&&html`<details class="bg-[#09090b] border border-[#2f2f3d] p-2"><summary class="cursor-pointer text-xs font-black uppercase text-[#d9ff00]">Comms & Emotion Moments (${g.emoEvt.length})</summary><div class="mt-1.5 space-y-1 hd-mono text-[10px]">${g.emoEvt.map(l=>html`<div><span class="text-slate-500">${fmt(l.t)}</span> <b class="px-1 text-[8px] mr-1" style=${{color:EMO_TAG[l.tag]||"#f4f1ea",background:"#1b1b24"}}>${l.tag}</b><b class=${l.w=="IGL"?"text-[#d9ff00]":l.w=="Fragger"?"text-[#ff2a4b]":"text-[#38e88c]"}>${l.w}:</b> <span class="text-[#c7c3b9]">${l.txt}</span></div>`)}</div></details>`}
    ${!g.scrim&&SE.br&&SE.br.note&&html`<div class="bg-[#09090b] border border-[#d9ff00] p-2 text-[11px] text-[#d9ff00] font-bold">${SE.br.note}</div>`}
    ${!g.scrim&&html`<div class="hd-mono text-[10px] text-[#c7c3b9]">${c6?"Game "+hist.length+" of "+lim:SE.ss?phaseTag():"Finals"} / Rank <b class="text-[#d9ff00]">#${myRank}</b> of ${tr.length} (${pTot} pts)</div>`}
    ${!g.scrim&&pBest&&html`<div class="grid grid-cols-4 gap-1 text-center hd-mono">${[["Avg PPG",(pTot/Math.max(1,pHist.length)).toFixed(1)],["Wins",pHist.filter(h=>h.place==1).length],["Top-5s",pHist.filter(h=>h.place<=5).length],["Best",(pBest.mShort||("G"+pBest.no))+"("+pBest.pts+")"]].map(([l,v])=>html`<div class="bg-[#09090b] border border-[#2f2f3d] py-1"><div class="text-xs font-extrabold text-[#f4f1ea]">${v}</div><div class="text-[8px] text-slate-400 uppercase">${l}</div></div>`)}</div>`}
    ${!g.scrim&&pHist.length>1&&html`<div class="hd-mono text-[10px] text-slate-400">Phase: ${pHist.map(h=>(h.mShort||("G"+h.no))+" #"+h.place+" ("+h.pts+")").join(" / ")} - Total ${pTot}</div>`}
    <div class="grid gap-2">${g.scrim?html`<button onClick=${()=>{setRep(false);setScr("camp")}} class="py-3 text-sm font-black uppercase border-2 border-black" style=${{background:"#38e88c",color:"#09090b",boxShadow:"4px 4px 0 #000"}}>Return to Camp Hub</button>`:done?html`<div class="hd-card-volt p-2 text-xs">${champ?champ+" crowned Champion! ":""}${SE.rank?"Final rank #"+SE.rank:"Did not qualify for the Grand Championship"} with ${ctot} Circuit Pts. Prize: +$${SE.prize}k.</div><button onClick=${()=>{if(ORG.mode=="season"&&SE.ss){setRep(false);setScr("recap")}else openDraft("off")}} class="hd-cta font-black py-3 text-sm">${ORG.mode=="season"&&SE.ss?"View Season Recap & Awards":"Enter 8-Week Break & Transfer Portal"}</button>`:hasCamp?html`<button onClick=${()=>{setNo(g.no+1);setRep(false);setScr("camp")}} class="hd-cta font-black py-3 text-sm">Enter Weekly Camp & VOD Review (${SE.ss.camp.left} wk)</button>`:html`<button onClick=${()=>{setNo(g.no+1);setRep(false);setScr("prep")}} class="hd-cta font-black py-3 text-sm">Play Next Match (New Ring Pull)</button>`}${!g.scrim&&html`<button onClick=${()=>setShowSt(true)} class="hd-btn py-2.5 text-xs font-black">View Standings</button>`}
    ${!g.scrim&&!done&&!hasCamp&&html`<button onClick=${()=>{setNo(g.no+1);go(g.no+1)}} class="hd-btn py-2.5 text-xs font-black">Rematch Same Plan</button>`}
    <button onClick=${()=>setRep(false)} class="hd-mono text-[10px] font-bold text-slate-400 uppercase py-2">View Final Map</button></div>
   </div></div></div>`}
 </div>`}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
