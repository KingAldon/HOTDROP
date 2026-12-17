const {useState,useRef,useEffect,useReducer}=React;const html=htm.bind(React.createElement);
const R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const fmt=t=>Math.floor(t/60)+":"+String(t%60).padStart(2,"0");
const POIS=[
{n:"Titan Core",lm:["Reactor Spire","Turbine Catwalks","Foundry Yard"],x:300,y:290,loot:.95,heat:.26,tag:"High loot, contested off-drop"},
{n:"Safe Edge",lm:["Outpost Relay","Timber Cabins","Quarry Basin"],x:70,y:520,loot:.35,heat:.03,tag:"Low loot, uncontested"},
{n:"Mid-Map Choke",lm:["Signal Relay","Bridge Bunker","Sunken Depot"],x:440,y:190,loot:.6,heat:.14,tag:"Funnel fights, medium loot"},
{n:"Rotate-Heavy Cliffside",lm:["Beacon Ridge","Windmill Overlook","Coastal Dock"],x:520,y:500,loot:.55,heat:.07,tag:"Quiet, long rotations"},
{n:"Docks",lm:["Cargo Cranes","Harbor Office","Tide Warehouse"],x:130,y:200,loot:.7,heat:.12},{n:"Foundry",lm:["Smelter Hall","Slag Ramp","Coal Tower"],x:300,y:90,loot:.65,heat:.12},{n:"Reservoir",lm:["Spillway Gate","Pump House","Dam Walk"],x:200,y:430,loot:.5,heat:.09},{n:"Hollow",lm:["Echo Cave","Mushroom Grove","Old Mineshaft"],x:490,y:340,loot:.55,heat:.07}];
const LO=[[-24,-16],[26,-10],[2,24]];
const BR={n:"the bridge",x:270,y:334};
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
const synergy=c=>{let s=0;const{comp,macro,rule}=c;if((comp=="hard"&&macro=="edge")||(comp=="dive"&&macro=="early")||(comp=="flex"&&macro=="loot"))s+=.05;if((comp=="hard"&&rule=="passive")||(comp=="dive"&&rule=="hyper"))s+=.02;if((comp=="hard"&&rule=="hyper")||(comp=="dive"&&rule=="passive"))s-=.05;return s};
const pts=s=>(s.place?PP[s.place-1]:0)+s.kills;
const say=(g,w,t)=>{g.log.unshift({t:g.t,w,txt:t});if(g.log.length>40)g.log.length=40};
const kf=(g,t,o)=>{g.feed.unshift({t:g.t,txt:t,o});if(g.feed.length>30)g.feed.length=30};
const dir8=(dx,dy)=>["east","south-east","south","south-west","west","north-west","north","north-east"][Math.round(((Math.atan2(dy,dx)*180/Math.PI+360)%360)/45)%8];
const lmAt=s=>{let b=null,d=1e9;for(const p of POIS)p.lm.forEach((n,k)=>{const dd=Math.hypot(p.x+LO[k][0]-s.x,p.y+LO[k][1]-s.y);if(dd<d){d=dd;b=n}});return d<45?b:near(s)};
const near=s=>[...POIS,BR].reduce((a,p)=>D(p,s)<D(a,s)?p:a).n;
const pw=s=>s.pl.reduce((a,p)=>p.st=="up"?a+(p.hp+p.sh)*p.aim/70:a,0)*s.dpsM;
const dm=(g,f)=>f.ours&&f.defM<1&&g.ring.ph>=3?1-(1-f.defM)*.6:f.defM;
const lg=(s,v)=>{s.gear=Math.max(s.gear,Math.min(s.lcap,s.gear+v*(s.lr||1)))};

function nextRing(r){const nr=RR[r.ph],a=R()*6.283,d=R()*(r.r-nr)*.8;r.nx=r.cx+Math.cos(a)*d;r.ny=r.cy+Math.sin(a)*d;r.nr=nr;r.id++}
function mk(id,name,poi,o){const s={id,name,poi,x:poi.x+(R()-.5)*50,y:poi.y+(R()-.5)*50,tx:0,ty:0,tid:-1,gear:0,tier:0,state:"Landing",foes:[],cd:{},alive:true,place:0,kills:0,landT:5+(R()*4|0),rs:0,rv:0,open:0,pf:false,hb:false,hue:R()*360|0,warn:0,...o};
 s.li=R()*3|0;s.lm=poi.lm[s.li];s.x=poi.x+LO[s.li][0]+(R()-.5)*14;s.y=poi.y+LO[s.li][1]+(R()-.5)*14;
 s.pl=o.pl.map(q=>({n:q.n,role:q.role,aim:q.aim,c:q.c,hp:100,sh:50,st:"up",dmg:0,kills:0,knocks:0,rev:0,bleed:0,by:null}));s.lcap=poi.loot<.4?62:100;s.lt=Math.min(s.lt,s.lcap);return s}
function newMatch(cfg,no,field){
 const ring={ph:0,t:0,sh:false,cx:300,cy:300,r:430,ox:0,oy:0,or:0,nx:300,ny:300,nr:230,id:0};nextRing(ring);
 const g={no,t:0,ring,cfg,sq:[],feed:[],log:[],over:false,st:{storm:0,fights:0,init:0,wins:0,third:0,dis:0,deathT:0,earlyF:0,ab:{}}};
 const mc=MACROS[cfg.macro],cp=COMPS[cfg.comp],syn=synergy(cfg),poi=POIS[cfg.poi];
 const ER=ROSTER.map((p,i)=>{const pr=(cfg.prep||[])[i]||{d:"none",f:60},fm=(.9+(pr.f+(pr.d=="rec"?10:0))*.002)*sgm(p,pr),dr=DR[pr.d],q={...p};for(const k of["aim","iq","com","clu"])q[k]=Math.min(110,cl(q[k]*fm,1,100)+(drb(dr,k)));return q});
 const iq=ER[0].iq*.6+ER[1].iq*.2+ER[2].iq*.2;
 const me=mk(0,ORG.name,poi,{ours:true,pl:ER,a:.5,rot:mc.rot-(iq-60)/300,lt:mc.lt,pos:mc.pos,dpsM:cp.dps*(1+syn),defM:cp.def,spd:5.5*cp.spd,heal:cp.heal,com:ER.reduce((a,p)=>a+p.com,0)/3,clu:ER.reduce((a,p)=>a+p.clu,0)/3,style:"Coach"});
 me.chs=(cfg.prep||[]).map(p=>CH.find(c=>c.id==p.ch)).filter(Boolean);me.buffs=[];me.cd2={};me.uu={};
 for(const c of me.chs){const p=c.p;const h=x=>1+((x||1)-1)*PK;me.dpsM*=h(p.dmg);me.defM*=h(p.def);me.spd*=h(p.spd);me.heal*=h(p.heal);me.lr=(me.lr||1)*h(p.loot);me.com+=p.com||0;me.rot-=(p.iq||0)/300}
 if(!field||field.includes(ORG.name))g.sq.push(me);
 const tot=POIS.reduce((a,p)=>a+p.heat,0),pick=()=>{let r=R()*tot;for(const p of POIS){if((r-=p.heat)<=0)return p}return POIS[0]};
 const ks=Object.keys(STY);
 (field?field.filter(n=>n!=ORG.name):NAMES).forEach((nm,i)=>{const style=ks[R()*5|0],st=STY[style],iq2=40+R()*40,b=55+R()*22;
  g.sq.push(mk(i+1,nm,pick(),{style,edge:style=="Edge",a:st.a,rot:st.rot-(iq2-60)/300,lt:st.lt,pos:style=="Edge"?"e":style=="Rusher"?"c":"r",dpsM:.92+R()*.2,defM:1,spd:5.2+R()*.8,heal:1,com:50+R()*30,clu:40+R()*40,
   pl:[0,1,2].map(k=>({n:nm.slice(0,3)+(k+1),role:"AI",aim:b+R()*14,c:""}))}))});
 me.cont=g.sq.filter(q=>q!==me&&q.poi==me.poi&&q.lm==me.lm).length;me.zone=g.sq.filter(q=>q!==me&&q.poi==me.poi).length;
 say(g,"Fragger","Locked in. Archetype: "+cp.n+".");
 const dd=(cfg.prep||[]).map((x,i)=>x.d!="none"&&DR[x.d]?ROSTER[i].n+": "+DR[x.d][0]:null).filter(Boolean);if(dd.length)say(g,"IGL","Prep focus - "+dd.join(", ")+".");
 say(g,"IGL","Dropping "+me.lm+" ("+poi.n+"). Plan: "+mc.n+", "+RULES.find(r=>r.k==cfg.rule).n+" rules.");
 return g}
function credit(g,[ks,kp]){kp.kills++;ks.kills++;ks.gear=Math.min(100,ks.gear+10)}
function wipe(g,s){const n=g.sq.filter(x=>x.alive).length;s.alive=false;s.place=n;s.elimT=g.t;let by=null;
 s.pl.forEach(p=>{if(p.st!="dead"){p.st="dead";if(p.by){credit(g,p.by);by=p.by[0]}}});
 for(const x of g.sq)x.foes=x.foes.filter(f=>f!=s);
 kf(g,(by?by.name+" eliminated ":"")+s.name+(by?"":" fell to the storm")+" @ "+lmAt(s)+"  #"+n,s.ours||(by&&by.ours));
 if(s.ours){g.st.deathT=g.t;g.st.deathAt=lmAt(s);say(g,"IGL","We are out. Finished #"+n+". GG.")}
 if(by&&by.ours)g.st.wins++}
function callout(g,s,st){const m=g.cfg.macro,r=g.ring,nr=near(s);
 if(st=="Looting")say(g,"Support","Looting near "+nr+". "+TIERS[s.tier][0]+" armor so far.");
 if(st=="Rotating"){const d=dir8(r.nx-s.x,r.ny-s.y);say(g,"IGL",m=="early"?"Ring pulled "+d+", rotating early through "+nr:m=="edge"?"Ring is "+d+". Hugging the gas edge, no rush.":"Gear check done. Moving "+d+" now.")}
 if(st=="Holding Building")say(g,"IGL",m=="edge"?"Holding the edge. Listening for third-party fights.":"We are in zone. Holding the building.");
 if(st=="Resetting")say(g,"Support","Resetting. Shields up, rezzing downs.")}
function setSt(g,s,st){if(s.state!=st){s.state=st;if(s.ours&&st!="Landing"&&st!="Fighting")callout(g,s,st)}}
function tgtFor(g,s){const r=g.ring,dx=s.x-r.nx,dy=s.y-r.ny,L=Math.hypot(dx,dy)||1,a=R()*6.283;
 if(s.pos=="e"){const d=r.nr*.85;return[r.nx+dx/L*d,r.ny+dy/L*d]}
 const d=R()*r.nr*(s.pos=="c"?.35:.75);return[r.nx+Math.cos(a)*d,r.ny+Math.sin(a)*d]}
function wants(g,s){const r=g.ring;if(r.ph>=5)return true;if(Math.hypot(s.x-r.nx,s.y-r.ny)<r.nr*.95)return false;
 const f=r.sh?1:r.t/W[r.ph];return f>=s.rot&&(s.gear>=s.lt||f>=.6)}
function move(s,sp){const dx=s.tx-s.x,dy=s.ty-s.y,L=Math.hypot(dx,dy);if(L>1){const m=Math.min(sp,L);s.x=cl(s.x+dx/L*m,8,592);s.y=cl(s.y+dy/L*m,8,592)}}
function reset(g,s){const h=s.heal,mx=TIERS[s.tier][2];
 s.pl.forEach(p=>{if(p.st=="up"){p.sh=Math.min(mx,p.sh+6*h);p.hp=Math.min(100,p.hp+4*h)}});
 const dn=s.pl.find(p=>p.st=="down"),up=s.pl.filter(p=>p.st=="up");
 if(dn&&up.length){s.rv+=h;if(s.rv>=4){s.rv=0;dn.st="up";dn.hp=30;dn.sh=0;dn.by=null;(up.find(p=>p.role=="Support")||up[0]).rev++;if(s.ours)say(g,"Support","Rezzed "+dn.n+". Back in it.")}}}
function start(g,a,b){const third=a.foes.length>0||b.foes.length>0;if(b.ours)b.act=g.t;if(a.ours&&third)a.act=g.t;
 if(a.state!="Fighting")a.hb=a.state=="Holding Building";if(b.state!="Fighting")b.hb=b.state=="Holding Building";
 a.foes.push(b);b.foes.push(a);a.open=3;
 if(a.ours||b.ours){const o=a.ours?a:b,e=a.ours?b:a,n=o.pl.filter(p=>p.st=="up").length,m=e.pl.filter(p=>p.st=="up").length;g.st.fights++;if(g.t<60)g.st.earlyF++;
  if(a.ours){g.st.init++;if(third)g.st.third++;say(g,third?"IGL":"Fragger",third?"Third-party window on "+e.name+". Send it!":g.cfg.rule=="hyper"?"Full send! Pushing "+e.name+" "+n+"v"+m+"!":"Taking "+n+"v"+m+" with shield advantage")}
  else say(g,"IGL","Contact from "+e.name+"! "+m+"v"+n+". Holding angles.")}}
function eng(g,a,b){const r=pw(a)/(pw(b)||1);let p;
 if(a.ours){const k=g.cfg.rule;p=k=="passive"?(g.ring.ph>=4?.25:(r>2?.12:.005)*(g.ring.ph>=3?.4:1)):k=="calc"?(r>1.15?.65:r>.9?.12:.02):(r<.5?.5:.9)}
 else p=cl(a.a*.55+(r>1.15?.3:r<.8?-.25:0),.03,.9);
 if(g.t<35&&a.gear<30&&b.gear<30)p+=.15;
 if(b.foes.length&&!a.foes.length){let tp=a.ours?(g.cfg.macro=="edge"?.45:.08)*(g.cfg.rule=="passive"?.1:1):a.edge?.35:.05;if(a.ours&&g.cfg.rule=="calc"&&r<.9)tp=0;p+=tp}
 return cl(p,0,.95)}
function engage(g){const A=g.sq.filter(s=>s.alive&&s.landT<=0);
 const N=g.sq.length,dead=N-g.sq.filter(s=>s.alive).length;if(g.t<420&&dead>=Math.floor(N*Math.min(1,g.t/420)*1.25)+2)return;
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j];
  if(a.foes.includes(b)||a.foes.length>=2||b.foes.length>=2)continue;
  if((a.cd[b.id]||0)>g.t||(b.cd[a.id]||0)>g.t)continue;
  if(D(a,b)>((a.foes.length||b.foes.length)?85:55))continue;
  if(R()<eng(g,a,b)*.5)start(g,a,b);else if(R()<eng(g,b,a)*.5)start(g,b,a)}}
function fight(g,s){const c=g.cfg;setSt(g,s,"Fighting");
 if(s.ours&&s.chs){const r0=pw(s)/(pw(s.foes[0])||1);for(const c of s.chs){if((s.cd2[c.id]||0)<=g.t){s.cd2[c.id]=g.t+CDT;useAb(g,s,c,false)}
  if(!s.uu[c.id]&&(r0<.9||g.ring.ph>=3||s.pl.some(p=>p.st=="down"))){s.uu[c.id]=1;useAb(g,s,c,true)}}
  for(const b of s.buffs)if(b.until>g.t&&b.heal)s.pl.forEach(p=>{if(p.st=="up"&&p.hp<100){const h=Math.min(b.heal,100-p.hp);p.hp+=h;g.st.ab[b.n].imp+=h}})}
 const up=s.pl.filter(p=>p.st=="up");
 for(const p of up){const fs=s.foes.filter(f=>f.alive);if(!fs.length)break;const f=fs[R()*fs.length|0],tg=f.pl.filter(q=>q.st=="up");if(!tg.length)continue;const q=tg[R()*tg.length|0];
  let d=8*(p.aim/70)*(.5+R())*s.dpsM*(.8+s.gear/250)*(1+(s.com-60)/400);
  if(s.open>0)d*=1.3;if(up.length==1)d*=1+s.clu/200;if(s.ours&&g.cfg.rule=="passive"&&g.ring.ph>=3&&g.t-(s.act||-99)>25)d*=.75;d*=dm(g,f)*(f.hb?(f.ours&&g.ring.ph>=3?.96:.9):1);
  if(s.buffs){const M=1+bsum(g,s,"dmg");d*=M;tally(g,s,"dmg",d-d/M)}
  if(f.buffs){const Sd=Math.min(.6,bsum(g,f,"def")),d0=d;d*=1-Sd;tally(g,f,"def",d0-d)}
  const a=Math.min(q.sh,d);q.sh-=a;q.hp-=d-a;p.dmg+=d;
  if(q.hp<=0){q.hp=0;q.st="down";q.bleed=40;q.by=[s,p];p.knocks++;
   if(f.ours)say(g,"Support",q.n+" is down!");else if(s.ours)say(g,"Fragger","Downed "+q.n+" on "+f.name+"!")}}
 s.open--;
 for(const f of s.foes)if(f.alive&&!f.pl.some(p=>p.st=="up"))wipe(g,f);
 if(!s.alive||!s.foes.length)return;
 const f0=s.foes.find(f=>f.alive);if(!f0)return;const r=pw(s)/(pw(f0)||1);
 const dp=s.ours?(c.rule=="passive"?(r<1?(g.ring.ph>=3?.03:.08):0):c.rule=="calc"?(r<.7?.06:0):0):(s.style!="Rusher"&&r<.6?.05:0);
 if(R()<dp){for(const f of s.foes){f.foes=f.foes.filter(x=>x!=s);f.cd[s.id]=g.t+15;s.cd[f.id]=g.t+15}s.foes=[];if(s.ours){g.st.dis++;say(g,"IGL","Disengage! Break contact, not our fight.")}}}
function stepSquad(g,s){const r=g.ring;
 for(const p of s.pl)if(p.st=="down"&&--p.bleed<=0){p.st="dead";if(p.by)credit(g,p.by)}
 if(s.landT>0){s.landT--;s.state="Landing";return}
 let up=s.pl.filter(p=>p.st=="up");if(!up.length){wipe(g,s);return}
 const out=Math.hypot(s.x-r.cx,s.y-r.cy)>r.r;
 if(out){const d=SD[r.ph]*(g.t>600?2:1);for(const p of up){p.hp-=d;if(s.ours)g.st.storm+=d;if(p.hp<=0){p.hp=0;p.st="down";p.bleed=40;p.by=null}}
  if(s.ours&&g.t-s.warn>15){s.warn=g.t;say(g,"IGL","We are in the storm! Move!")}
  if(!s.pl.some(p=>p.st=="up")){wipe(g,s);return}}
 const t=tierOf(s.gear);if(t>s.tier){s.pl.forEach(p=>{if(p.st!="dead")p.sh+=TIERS[t][2]-TIERS[s.tier][2]});s.tier=t;if(s.ours)say(g,"Support",TIERS[t][0]+" armor online.")}
 s.foes=s.foes.filter(f=>f.alive&&D(f,s)<110);
 if(s.foes.length){fight(g,s);s.pf=true;return}
 if(s.pf){s.rs=9;s.pf=false}
 const dn=s.pl.some(p=>p.st=="down"),hurt=s.pl.some(p=>p.st=="up"&&(p.hp<100||p.sh<TIERS[s.tier][2]));
 if(out){setSt(g,s,"Rotating");s.tx=r.cx;s.ty=r.cy;move(s,s.spd*1.1)}
 else if(dn||(hurt&&s.rs>0)){setSt(g,s,"Resetting");s.rs--;reset(g,s)}
 else if(wants(g,s)){setSt(g,s,"Rotating");if(s.tid!=r.id){[s.tx,s.ty]=tgtFor(g,s);s.tid=r.id}move(s,s.spd);lg(s,.1)}
 else if(s.gear<s.lt||Math.hypot(s.x-r.nx,s.y-r.ny)>=r.nr*.95){setSt(g,s,"Looting");lg(s,D(s,s.poi)<50?s.poi.loot*1.5:.3)}
 else{setSt(g,s,"Holding Building");lg(s,.15)}}
function ringTick(g){const r=g.ring;if(r.ph>=5)return;r.t++;
 if(!r.sh){if(r.t>=W[r.ph]){r.sh=true;r.t=0;r.ox=r.cx;r.oy=r.cy;r.or=r.r;const me=g.sq[0];
  if(me.alive)say(g,"IGL","Ring "+(r.ph+1)+" closing. "+(Math.hypot(me.x-r.nx,me.y-r.ny)<r.nr?"We are inside the next circle.":"We are outside, rotate!"))}}
 else{const f=r.t/S[r.ph];r.cx=r.ox+(r.nx-r.ox)*f;r.cy=r.oy+(r.ny-r.oy)*f;r.r=r.or+(r.nr-r.or)*f;
  if(r.t>=S[r.ph]){r.cx=r.nx;r.cy=r.ny;r.r=r.nr;r.ph++;r.t=0;r.sh=false;if(r.ph<5)nextRing(r);else{r.nx=r.cx;r.ny=r.cy;r.nr=r.r;r.id++}}}}
function tick(g){if(g.over)return;g.t++;ringTick(g);
 for(const s of g.sq)if(s.alive)stepSquad(g,s);
 engage(g);
 const al=g.sq.filter(s=>s.alive);if(al.length<=1){if(al[0])al[0].place=1;g.over=true}}

const TERR=[["w",130,330,60,30],["w",350,480,45,55],["h",420,90,55],["h",90,80,45],["h",545,390,40]],OFF=[[-5,-3],[5,-3],[0,5]];
const P=(s,i)=>{const k=s.ours?1.5:1;return[s.x+OFF[i][0]*k,s.y+OFF[i][1]*k]};
function draw(cv,g){const dpr=Math.min(2,window.devicePixelRatio||1);if(cv.width!=600*dpr){cv.width=cv.height=600*dpr}
 const x=cv.getContext("2d"),r=g.ring;x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle="#16281d";x.fillRect(0,0,600,600);
 for(const[t,a,b,c,d]of TERR){x.beginPath();if(t=="w"){x.ellipse(a,b,c,d,0,0,6.283);x.fillStyle="#1d4a6b"}else{x.arc(a,b,c,0,6.283);x.fillStyle="#2b3b2a"}x.fill()}
 x.strokeStyle="#1d4a6b";x.lineWidth=12;x.beginPath();x.moveTo(0,390);x.quadraticCurveTo(300,330,600,260);x.stroke();
 x.fillStyle="#a16207";x.fillRect(BR.x-8,BR.y-4,16,8);
 x.font="10px sans-serif";x.textAlign="center";
 POIS.forEach((p,i)=>{x.fillStyle=i==g.cfg.poi?"#facc15":"#94a3b8";x.fillRect(p.x-4,p.y-4,8,8);x.fillStyle="rgba(255,255,255,.65)";x.fillText(p.n,p.x,p.y-8)});
 x.font="bold 9px sans-serif";x.lineJoin="round";POIS.forEach(p=>{const show=g.t<60||Math.hypot(p.x-r.cx,p.y-r.cy)<r.r;p.lm.forEach((n,k)=>{const lx=p.x+LO[k][0],ly=p.y+LO[k][1];x.strokeStyle="rgba(255,255,255,.5)";x.strokeRect(lx-2.5,ly-2.5,5,5);if(show){x.lineWidth=2.5;x.strokeStyle="rgba(10,20,15,.85)";x.strokeText(n,lx,ly+11);x.fillStyle="rgba(255,255,255,.78)";x.fillText(n,lx,ly+11)}})});x.lineWidth=1;
 if(g.t<40)POIS.forEach(p=>p.lm.forEach((n,k)=>{const c=g.sq.filter(q=>q.alive&&q.poi==p&&q.lm==n).length;if(c>1){x.strokeStyle="rgba(239,68,68,.85)";x.beginPath();x.arc(p.x+LO[k][0],p.y+LO[k][1],9,0,6.283);x.stroke();x.fillStyle="#fca5a5";x.fillText(c+" sq",p.x+LO[k][0]+11,p.y+LO[k][1]-4)}}));x.font="10px sans-serif";
 x.fillStyle="rgba(124,58,237,.3)";x.beginPath();x.rect(0,0,600,600);x.moveTo(r.cx+r.r,r.cy);x.arc(r.cx,r.cy,r.r,0,6.283);x.fill("evenodd");
 x.lineWidth=2;x.strokeStyle="#fff";x.beginPath();x.arc(r.cx,r.cy,r.r,0,6.283);x.stroke();
 if(r.ph<5){x.strokeStyle="#3b82f6";x.beginPath();x.arc(r.nx,r.ny,r.nr,0,6.283);x.stroke()}
 for(const s of g.sq){if(!s.alive)continue;for(const f of s.foes){if(s.id>f.id||!f.alive)continue;
  x.fillStyle="rgba(250,204,21,.18)";x.beginPath();x.arc((s.x+f.x)/2,(s.y+f.y)/2,14,0,6.283);x.fill();
  x.strokeStyle="rgba(253,224,71,.9)";x.lineWidth=1;
  for(let k=0;k<3;k++){const a=P(s,R()*3|0),b=P(f,R()*3|0);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}}}
 for(const s of g.sq){const fade=s.alive?1:1-(g.t-s.elimT)/10;if(fade<=0)continue;x.globalAlpha=fade;
  if(s.ours&&s.alive){x.strokeStyle=ORG.c;x.lineWidth=1.5;x.beginPath();x.arc(s.x,s.y,15,0,6.283);x.stroke()}
  s.pl.forEach((p,i)=>{const[px,py]=P(s,i),col=s.ours?p.c:"hsl("+s.hue+",70%,58%)";x.beginPath();x.arc(px,py,s.ours?5:3,0,6.283);
   if(p.st=="up"&&s.alive){x.fillStyle=col;x.fill()}else{x.strokeStyle=s.alive?col:"#888";x.lineWidth=1.2;x.stroke()}});
  if(s.ours){x.fillStyle=ORG.c;x.font="bold 10px sans-serif";x.fillText(ORG.name,s.x,s.y-18)}
  x.globalAlpha=1}}

const Icon=({n,c="w-4 h-4"})=>{const d={play:'<polygon points="6 3 20 12 6 21"/>',pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',ff:'<polygon points="5 4 15 12 5 20"/><line x1="19" y1="5" x2="19" y2="19"/>',radio:'<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"/>',trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M18 2H6v7a6 6 0 0 0 12 0z"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>'}[n];
 return html`<svg class=${c} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" dangerouslySetInnerHTML=${{__html:d}}></svg>`};
const Bar=({v,c,l,b=0})=>html`<div class="flex items-center gap-1 text-[10px] text-slate-400"><span class="w-12">${l}</span><div class="flex-1 h-1.5 bg-slate-900 rounded"><div class="h-full rounded" style=${{width:Math.min(100,v)+"%",background:c}}></div></div><span class=${"w-14 text-right "+(b>0?"text-amber-300 font-bold":"")}>${v}${b>0?" (+"+b+")":""}</span></div>`;
const Opt=({on,fn,t,d,children})=>html`<button onClick=${fn} class=${"text-left rounded-lg p-2 border "+(on?"border-amber-400 bg-amber-400/10":"border-slate-700 bg-slate-800/60")}><div class="text-sm font-semibold">${t}</div><div class="text-[11px] text-slate-400">${d}</div>${children}</button>`;
const Card=({p,s})=>{const T=TIERS[s.tier],lab=p.st=="down"?"DOWN":p.st=="dead"?"ELIM":s.state;
 return html`<div class="rounded-lg bg-slate-800/80 p-2 border border-slate-700" style=${{borderTop:"3px solid "+p.c}}>
 <div class="flex justify-between text-[11px] font-bold"><span>${p.n}</span><span class="text-slate-400">${p.role}</span></div>
 <div class="h-1.5 bg-slate-900 rounded mt-1"><div class="h-full rounded bg-emerald-500" style=${{width:p.hp+"%"}}></div></div>
 <div class="h-1.5 bg-slate-900 rounded mt-1"><div class="h-full rounded" style=${{width:Math.min(100,p.sh/T[2]*100)+"%",background:T[1]}}></div></div>
 <div class="text-[10px] mt-1 text-slate-300">${T[0]} shield, ${Math.round(p.hp)} HP</div>
 <div class="text-[10px] text-slate-400">K ${p.kills} / Dn ${p.knocks} / Dmg ${Math.round(p.dmg)}</div>
 <div class=${"text-[10px] font-semibold "+(p.st=="up"?"text-cyan-300":"text-red-400")}>${lab}</div></div>`};

const mvpOf=pl=>{const t=k=>pl.reduce((a,p)=>a+p[k],0)||1,sc=p=>.3*p.kills/t("kills")+.25*p.dmg/t("dmg")+.25*p.knocks/t("knocks")+.2*p.rev/t("rev");return[...pl].sort((a,b)=>sc(b)-sc(a))[0]};
function analysis(g,sr={}){const c=g.cfg,s=g.sq[0],st=g.st,poi=POIS[c.poi],b=[],T=TIERS[s.tier][0],syn=synergy(c);
 if(st.deathT&&st.deathT<70)b.push("Drop: "+poi.n+" ended your game early. You were eliminated at "+fmt(st.deathT)+" (#"+s.place+") after "+st.earlyF+" early fight(s)."+(poi.heat>.2?" This hot drop was heavily contested. Try Safe Edge or Mid-Map Choke.":""));
 else b.push(poi.heat>.2?"Drop: "+poi.n+" gave you fast "+T+" gear and you survived the contested landing.":"Drop: "+poi.n+" kept off-drop fights low, but looting was slower. You finished with "+T+" armor ("+Math.round(s.gear)+"% gear).");
 if(c.macro=="early")b.push(st.storm<40?"Macro: Early Zone Rotate kept you ahead of the storm ("+Math.round(st.storm)+" storm damage) and claimed center-ring positions first.":"Macro: Early Zone Rotate got you moving, but "+Math.round(st.storm)+" storm damage shows rotations ran late or gear was thin ("+T+").");
 if(c.macro=="edge")b.push(st.third>0?"Macro: Edge Play created "+st.third+" third-party window(s)"+(s.kills>0?" and you cashed in on weakened squads.":", but none converted into kills."):"Macro: Edge Play found no third-party windows this ring pull. Few fights happened near you.");
 if(c.macro=="loot")b.push("Macro: Split & Loot reached "+T+" gear ("+Math.round(s.gear)+"%)."+(st.deathT&&st.deathT<150?" But you were caught before the ring game, and the gear never paid off.":" That fight power helped in the late rings."));
 b.push(c.rule=="passive"?"Rules: Passive took "+st.fights+" fights ("+st.init+" initiated) and disengaged "+st.dis+" time(s). "+(s.kills<2?"Safe, but it capped your kill points.":"You still found kills when forced."):c.rule=="calc"?"Rules: Calculated started "+st.init+" of "+st.fights+" fights, only on power advantage, and wiped "+st.wins+" squad(s).":"Rules: Hyper-Aggressive started "+st.init+" fights and wiped "+st.wins+" squad(s). "+(s.kills>0?(s.place>10?"Over-extending cost you the late game despite the kills.":"The pressure turned into kills."):s.pl.some(p=>p.knocks>0)?"Downs never converted into kills.":"The aggression produced no downs or kills."));
 b.push("Archetype: "+COMPS[c.comp].n+" gave "+(syn>=0?"+":"")+Math.round(syn*100)+"% plan synergy. Revives this match: "+s.pl.reduce((a,p)=>a+p.rev,0)+".");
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
 b.push(sr.done?"Series wrap: finished the circuit #"+sr.myRank+" of 20 with "+sr.ctot+" Circuit Pts. "+(sr.myRank==1?"Circuit champions! Keep the core plan next series, or test a riskier setup.":"Last game #"+s.place+": "+adv):s.place==1?"Verdict: Champions! Your plan fit this ring pull. Run it back in "+nx+" or test a riskier setup.":s.place<=5?"Verdict: Top-5, "+adv:"Verdict: Placed #"+s.place+"; "+adv);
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
{id:21,n:"Ione",role:"Support",sub:"Prospect Anchor",aim:70,iq:80,com:80,clu:80,agg:42,cost:24,tr:"Scouted. Clutch upside",sc:3}];
const ROLES=["IGL","Fragger","Support"],RC={IGL:"#facc15",Fragger:"#22d3ee",Support:"#a3e635"},ovr=p=>(p.aim+p.iq+p.com+p.clu)/4;
const ORG={region:"NA",season:1,name:"Gold Rush",c:"#facc15",mode:"c6",bank:100,own:[],career:{champs:0,splits:0,best:0},fac:{lab:1,rec:1,scout:1},grow:{}};
const MPT=60,FACS=[["lab","Data & Vod Lab","Drills +1/+2 stat"],["rec","Recovery Lounge","+3/+6 Form recovery"],["scout","Scouting Network","-10%/-15% salaries, better prospects"]];
const drb=(dr,k)=>dr&&dr[1]==k?dr[2]+ORG.fac.lab-1:0,rb=()=>(ORG.fac.rec-1)*3,fc=f=>Math.round(f.cost*(1-[0,.1,.15][ORG.fac.scout-1])),vis=f=>(f.sc||1)<=ORG.fac.scout,facCost=lv=>lv==1?15:30;
const freshOrg=o=>({bank:100,own:[],career:{champs:0,splits:0,best:0},fac:{lab:1,rec:1,scout:1},grow:{},region:"NA",season:1,...o});
const rosterOf=ids=>ROLES.map(r=>{const f=FA.find(x=>ids.includes(x.id)&&x.role==r),g=ORG.grow[f.id]||{},o={...f,c:RC[r]};for(const k in g)o[k]=Math.min(100,f[k]+g[k]);return o});
function buyFac(k){const lv=ORG.fac[k];if(lv>=3)return false;const c=facCost(lv);if(ORG.bank<c)return false;ORG.bank-=c;ORG.fac[k]++;return true}
const SK="brm_v05";let MEM=null;const ACT={slot:0};
const okSlot=d=>!!(d&&d.org&&typeof d.org.name=="string"&&Array.isArray(d.org.own)&&d.org.own.length==3&&d.org.own.every(i=>FA.some(f=>f.id==i))&&d.org.career&&d.org.fac&&d.org.grow&&d.se&&d.se.tbl&&typeof d.se.tbl=="object"&&Array.isArray(d.se.hist)&&Array.isArray(d.prep)&&d.prep.length==3&&typeof d.no=="number"&&typeof d.ts=="number");
function readSaves(){const fresh={v:2,slots:[null,null,null],last:null};try{const t=localStorage.getItem(SK),v=t?JSON.parse(t):MEM;if(!v||!Array.isArray(v.slots))return fresh;const sl=[0,1,2].map(i=>okSlot(v.slots[i])?v.slots[i]:null);let b=null;sl.forEach((d,j)=>{if(d&&(b==null||d.ts>sl[b].ts))b=j});return{v:2,slots:sl,last:sl[v.last]?v.last:b}}catch(e){return fresh}}
function resetAll(){MEM=null;try{localStorage.removeItem(SK)}catch(e){}}
function writeSaves(v){MEM=v;try{localStorage.setItem(SK,JSON.stringify(v))}catch(e){}}
function persist(phase,no,prep){const v=readSaves();v.v=2;v.slots[ACT.slot]=JSON.parse(JSON.stringify({org:ORG,se:SE,no,prep,phase,ts:Date.now()}));v.last=ACT.slot;writeSaves(v)}
function loadSlot(i){try{return loadSlot0(i)}catch(e){return null}}
function loadSlot0(i){const v=readSaves(),d=v.slots[i];if(!d)return null;const c=JSON.parse(JSON.stringify(d));Object.assign(ORG,c.org);Object.assign(SE,c.se);ROSTER=rosterOf(ORG.own);ACT.slot=i;v.last=i;writeSaves(v);return c}
function delSlot(i){const v=readSaves();v.slots[i]=null;let b=null;v.slots.forEach((d,j)=>{if(d&&(b==null||d.ts>v.slots[b].ts))b=j});v.last=b;writeSaves(v)}
const selFrom=ids=>Object.fromEntries(ROLES.map(r=>[r,(FA.find(f=>ids.includes(f.id)&&f.role==r)||{}).id||null]));
const newPrep=f=>[0,1,2].map(()=>({d:"none",f,ch:null}));
function autoFill(bank,own){let best=null;const by=r=>FA.filter(f=>f.role==r&&vis(f));
 for(const a of by("IGL"))for(const b of by("Fragger"))for(const c of by("Support")){const sp=[a,b,c].filter(f=>!own.includes(f.id)).reduce((t,f)=>t+fc(f),0);if(sp>bank)continue;const v=ovr(a)+ovr(b)+ovr(c);if(!best||v>best.v)best={v,ids:[a.id,b.id,c.id]}}
 return best&&best.ids}
function lockRoster(ids){if(ids.some(i=>!i))return"Need 1 IGL, 1 Fragger, 1 Support";const fs=ids.map(i=>FA.find(f=>f.id==i));if(fs.map(f=>f.role).sort().join()!="Fragger,IGL,Support")return"Need 1 IGL, 1 Fragger, 1 Support";
 const sp=fs.filter(f=>!ORG.own.includes(f.id)).reduce((t,f)=>t+fc(f),0);if(sp>ORG.bank)return"Over budget by $"+(sp-ORG.bank)+"k";ORG.bank-=sp;ORG.own=ids;ROSTER=rosterOf(ids);return null}

const CH=[
{id:"strafe",n:"Strafe",cls:"Duelist",a:[["Kinetic Pace","+8% speed, +4% damage"],["Blink Step","Team dash: +18% damage for 6s"],["Tempo Surge","Ult: +30% damage for 10s"]],p:{spd:1.08,dmg:1.04},t:{dmg:.18,d:6},u:{dmg:.3,d:10}},
{id:"cinder",n:"Cinder",cls:"Duelist",a:[["Close Quarters","+6% damage"],["Magma Lance","+20% damage for 6s"],["Scorch Ring","Ult: +35% damage, 10% less taken, 8s"]],p:{dmg:1.06},t:{dmg:.2,d:6},u:{dmg:.35,def:.1,d:8}},
{id:"nyx",n:"Nyx",cls:"Duelist",a:[["Low Profile","5% less damage taken"],["Dusk Shroud","15% less damage taken for 6s"],["Nightfall Strike","Ult: +40% damage for 6s"]],p:{def:.95},t:{def:.15,d:6},u:{dmg:.4,d:6}},
{id:"beacon",n:"Beacon",cls:"Initiator",a:[["Topology Link","Better ring reads (+6 IQ)"],["Pulse Flare","+12% damage for 8s"],["Signal Jam","Ult: +15% damage, 15% less taken, 10s"]],p:{iq:6},t:{dmg:.12,d:8},u:{dmg:.15,def:.15,d:10}},
{id:"gale",n:"Gale",cls:"Initiator",a:[["Slipstream","+10% speed"],["Updraft","12% less damage taken for 6s"],["Cyclone Gate","Ult: 25% less taken, +10% damage, 10s"]],p:{spd:1.1},t:{def:.12,d:6},u:{def:.25,dmg:.1,d:10}},
{id:"glitch",n:"Glitch",cls:"Initiator",a:[["Cache Reader","+25% loot speed"],["Static Spike","+15% damage for 6s"],["System Wipe","Ult: +25% damage, 10% less taken, 10s"]],p:{loot:1.25},t:{dmg:.15,d:6},u:{dmg:.25,def:.1,d:10}},
{id:"sera",n:"Sera",cls:"Support",a:[["Rapid Triage","+25% heal speed"],["Mender Pod","Heal 6 HP/s for 6s"],["Aegis Sanctuary","Ult: heal 10 HP/s, 20% less taken, 10s"]],p:{heal:1.25},t:{heal:6,d:6},u:{heal:10,def:.2,d:10}},
{id:"dynamo",n:"Dynamo",cls:"Support",a:[["Cell Efficiency","+15% heal, +10% loot"],["Charge Link","Heal 5 HP/s, 5% less taken, 6s"],["Overvolt Grid","Ult: heal 8 HP/s, +15% damage, 10s"]],p:{heal:1.15,loot:1.1},t:{heal:5,def:.05,d:6},u:{heal:8,dmg:.15,d:10}},
{id:"relay",n:"Relay",cls:"Support",a:[["Field Ration","+20% loot, +10% heal"],["Uplink Recall","Instantly revive a downed teammate"],["Rally Cry","Ult: +20% damage, 15% less taken, heal 5 HP/s, 10s"]],p:{loot:1.2,heal:1.1},t:{rez:1,d:1},u:{dmg:.2,def:.15,heal:5,d:10}},
{id:"bulwark",n:"Bulwark",cls:"Defender",a:[["Heavy Plating","7% less damage taken"],["Barricade Wall","20% less damage taken for 6s"],["Fortress Dome","Ult: 35% less taken for 10s"]],p:{def:.93},t:{def:.2,d:6},u:{def:.35,d:10}},
{id:"rime",n:"Rime",cls:"Defender",a:[["Frostbite","4% less damage taken"],["Glacier Traps","15% less damage taken for 8s"],["Whiteout","Ult: 25% less taken, +10% damage, 10s"]],p:{def:.96},t:{def:.15,d:8},u:{def:.25,dmg:.1,d:10}},
{id:"ward",n:"Ward",cls:"Defender",a:[["Perimeter Alert","4% less damage taken, +6 comms"],["Snare Pylons","15% less damage taken for 8s"],["Lockdown Field","Ult: 30% less taken, heal 3 HP/s, 10s"]],p:{def:.96,com:6},t:{def:.15,d:8},u:{def:.3,heal:3,d:10}}];
const SIG={1:["beacon","ward"],2:["gale","rime"],3:["glitch","nyx"],4:["beacon","gale"],5:["gale","strafe"],6:["bulwark","beacon"],7:["strafe","cinder"],8:["cinder","nyx"],9:["nyx","strafe"],10:["strafe","nyx"],11:["cinder","glitch"],12:["cinder","strafe"],13:["sera","ward"],14:["relay","dynamo"],15:["dynamo","rime"],16:["sera","bulwark"],17:["ward","relay"],18:["relay","sera"],19:["glitch","beacon"],20:["cinder","nyx"],21:["sera","dynamo"]};
FA.forEach(f=>f.sig=SIG[f.id]);
let PK=.35,ABF=.3,CDT=60;const AFF={IGL:["Initiator","Defender"],Fragger:["Duelist"],Support:["Support","Defender"]};
const deriveComp=ids=>{const c=k=>ids.filter(i=>CH.find(x=>x.id==i).cls==k).length;return c("Duelist")>=2?"dive":(c("Defender")>=1&&c("Defender")+c("Support")>=2)?"hard":"flex"};
const sgm=(p,x)=>p.sig&&x.ch&&p.sig.includes(x.ch)?1.05:1;
function autoPick(cfg){let best=null;for(const a of CH)for(const b of CH)for(const c of CH){if(a==b||a==c||b==c)continue;const ids=[a.id,b.id,c.id],sc=ids.reduce((t,id,i)=>{const p=ROSTER[i],ch=CH.find(x=>x.id==id);return t+((p.sig||[]).includes(id)?3:0)+(AFF[p.role].includes(ch.cls)?1:0)},0)+synergy({...cfg,comp:deriveComp(ids)})*40;if(!best||sc>best.sc)best={sc,ids}}return best.ids}
const bsum=(g,s,k)=>s.buffs?s.buffs.reduce((a,b)=>b.until>g.t?a+(b[k]||0):a,0):0;
function tally(g,s,k,v){if(!s.buffs||v<=0)return;const A=s.buffs.filter(b=>b.until>g.t&&b[k]),T=A.reduce((a,b)=>a+b[k],0);A.forEach(b=>{g.st.ab[b.n].imp+=v*b[k]/T})}
function useAb(g,s,c,ult){const a=ult?c.u:c.t,name=ult?c.a[2][0]:c.a[1][0];s.buffs.push({n:name,dmg:(a.dmg||0)*ABF,def:(a.def||0)*ABF,heal:(a.heal||0)*ABF,until:g.t+(a.d||1)});const r=g.st.ab[name]||(g.st.ab[name]={ch:c.n,ult:!!ult,uses:0,imp:0});r.uses++;
 if(a.rez){const d=s.pl.find(p=>p.st=="down");if(d&&s.pl.some(p=>p.st=="up")){d.st="up";d.hp=30;d.sh=0;d.by=null;r.imp+=30}}
 say(g,c.cls=="Support"||c.cls=="Defender"?"Support":"Fragger",c.n+": "+name+(ult?" ULT!":"")+"!")}

const NAMES2=["Aurora","Bastion","Cipher","Delta","Echo","Fury","Gravity","Helix","Ion","Jade","Kraken","Lumen","Mantis","Nebula","Orbit","Prism","Quartz","Rampart","Sentinel","Talon"];
const LAST={b:[],no:0};
const SE={tbl:{},hist:[],mp:[],champ:null,done:false,rank:0,prize:0,pp:{},gl:[],br:null};
const seriesReset=()=>{SE.tbl={};SE.hist=[];SE.mp=[];SE.champ=null;SE.done=false;SE.rank=0;SE.prize=0;SE.pp={};SE.gl=[];SE.sw=false;SE.ss=ORG.mode=="season"?mkSeason():null;SE.br=SE.ss?null:(ORG.mode=="algs"?mkBracket():null);if(SE.ss){ssBuild();brRun()}};
const standings=()=>Object.entries(SE.tbl).map(([n,o])=>({n,...o})).sort((a,b)=>b.pts-a.pts||b.wins-a.wins||b.kills-a.kills);
const prize=r=>r==1?40:r==2?25:r==3?15:r<=10?8:r<=20?4:r<=30?2:1;
const SN={sq:"Qualifiers",sf:"Regional Finals",group:"Group Stage",r1:"Round 1",l2:"Losers Round 2",final:"Grand Finals"};
const ADV=[10,8,7,6,5,4,3,2,1,1],BRL={group:4,r1:3,l2:3,sq:3,sf:4};
const cmpR=(a,b)=>b.pts-a.pts||b.wins-a.wins||b.kills-a.kills;
const rankOf=lb=>Object.entries(lb.tbl).map(([n,o])=>({n,...o})).sort(cmpR);
const mkLb=(id,names,tbl)=>({id,names,tbl:tbl||{}});
const ourLb=()=>SE.br&&SE.br.LB.find(l=>l.names.includes(ORG.name));
function mkBracket(A,Bn,h){return{stage:"group",g:0,h:h||10,LB:[mkLb("A",A||[ORG.name,...NAMES]),mkLb("B",Bn||[...NAMES2])],fin:{},mp:[],adv:{},wTop:[],snap:{},prev:null,cum:{},path:{},note:"",champ:null,done:false}}
function simLobby(names){const g=newMatch({poi:0,macro:"early",rule:"calc",comp:"flex",prep:[]},0,names);let t=0;while(!g.over&&t++<4000)tick(g);return g}
function addG(lb,g){const n={...lb.tbl};const B0=SE.br;g.sq.forEach(q=>{const o=n[q.name]||{pts:0,kills:0,wins:0,gp:0};n[q.name]={pts:o.pts+pts(q),kills:o.kills+q.kills,wins:o.wins+(q.place==1?1:0),gp:o.gp+1};if(B0)B0.cum[q.name]=(B0.cum[q.name]||0)+pts(q)});lb.tbl=n;const w=g.sq.find(q=>q.place==1);return w&&w.name}
function brGameLb(lb,g){const B=SE.br,pre=B.mp.slice(),w=addG(lb,g);if(B.stage=="final"){if(w&&pre.includes(w)&&!B.champ)B.champ=w;B.mp=Object.entries(lb.tbl).filter(([,o])=>o.pts>=MPT).map(([k])=>k)}}
function brResolve(){const B=SE.br,L=id=>B.LB.find(l=>l.id==id),me=ORG.name,ps=rk=>rk.findIndex(r=>r.n==me)+1;
 B.snap[B.stage]=Object.fromEntries(B.LB.map(l=>[l.id,{names:l.names,tbl:l.tbl}]));if(B.LB.some(l=>l.names.includes(me)))B.prev=B.stage=="r1"?(L("L1").names.includes(me)?"Losers Round 1":"Winners Round 1"):SN[B.stage];
 if(B.stage=="sq"){const rk=rankOf({tbl:{...B.LB[0].tbl,...B.LB[1].tbl}}),p=ps(rk);B.LB=[mkLb("SF",rk.slice(0,20).map(r=>r.n))];rk.slice(20).forEach((r,k)=>B.fin[r.n]=21+k);B.stage="sf";B.g=0;B.note="Qualifiers: #"+p+(p?(p<=20?" - into Regional Finals":" - OUT this split"):"")}
 else if(B.stage=="sf"){const rk=rankOf(L("SF"));rk.forEach((r,i)=>B.fin[r.n]=i+1);B.champ=rk[0].n;B.done=true;B.note="Regional Finals #"+(ps(rk)||"-")+", champion "+B.champ}
 else if(B.stage=="group"){const rA=rankOf(L("A")),rB=rankOf(L("B")),p=ps(rA);
  B.LB=[mkLb("W1",[...rA.slice(0,B.h),...rB.slice(0,B.h)].map(r=>r.n)),mkLb("L1",[...rA.slice(B.h),...rB.slice(B.h)].map(r=>r.n))];B.stage="r1";B.g=0;
  B.path.group=p<=B.h?"WB":"LR1";B.note="Groups done: #"+p+" in Group A, "+(p<=B.h?"Top 10 to Winners R1":"bottom 10 to Losers R1")}
 else if(B.stage=="r1"){const rW=rankOf(L("W1")),rL=rankOf(L("L1")),inW=L("W1").names.includes(me),p=ps(inW?rW:rL);
  B.wTop=rW.slice(0,B.h).map(r=>r.n);B.wTop.forEach((n,i)=>B.adv[n]=ADV[i]);rL.slice(B.h).forEach((r,k)=>B.fin[r.n]=3*B.h+1+k);
  B.LB=[mkLb("L2",[...rW.slice(B.h),...rL.slice(0,B.h)].map(r=>r.n))];B.stage="l2";B.g=0;
  B.path.r1=inW?(p<=B.h?"GF":"LR2"):(p<=B.h?"LR2":"OUT");B.note=inW?(p<=B.h?"Winners R1 #"+p+": Grand Finals with +"+ADV[p-1]+" advance pts":"Winners R1 #"+p+": dropped to Losers R2"):(p<=B.h?"Losers R1 #"+p+": survived to Losers R2":"Losers R1 #"+p+": ELIMINATED (overall #"+(2*B.h+p)+")")}
 else if(B.stage=="l2"){const rk=rankOf(L("L2")),p=ps(rk),fn=[...B.wTop,...rk.slice(0,B.h).map(r=>r.n)],tb={};
  rk.slice(B.h).forEach((r,k)=>B.fin[r.n]=2*B.h+1+k);fn.forEach(n=>tb[n]={pts:B.adv[n]||0,kills:0,wins:0,gp:0});
  B.LB=[mkLb("F",fn,tb)];B.stage="final";B.g=0;B.mp=[];
  if(p)B.path.l2=p<=B.h?"GF":"OUT";if(p)B.note=p<=B.h?"Losers R2 #"+p+": into Grand Finals (0 adv pts)":"Losers R2 #"+p+": ELIMINATED (overall #"+(2*B.h+p)+")"}
 else{const rk=rankOf(L("F")).map(r=>r.n),ord=B.champ?[B.champ,...rk.filter(n=>n!=B.champ)]:rk;ord.forEach((n,i)=>B.fin[n]=i+1);B.champ=B.champ||rk[0];B.done=true;B.note=(B.fin[ORG.name]>2*B.h?B.note+". ":"")+B.champ+" crowned Split Champion"}}
function brRun(){const B=SE.br;while(!B.done){const fin=B.stage=="final",full=fin?(B.champ||B.g>=8):B.g>=BRL[B.stage];
 if(full){brResolve();continue}if(ourLb())break;B.LB.forEach(l=>brGameLb(l,simLobby(l.names)));B.g++}
 if(B.done&&SE.ss&&!SE.ss.fin&&!SE.sw)ssPhaseDone()}
function brGame(g){const B=SE.br,L=ourLb();brGameLb(L,g);B.LB.forEach(l=>{if(l!==L)brGameLb(l,simLobby(l.names))});B.g++;
 SE.tbl={...L.tbl};brRun();const Z=SE.br;SE.mp=Z.mp;if(SE.ss){SE.done=SE.ss.fin;SE.champ=SE.ss.champ;SE.rank=SE.ss.fin?SE.ss.rank:0}else{SE.done=B.done;SE.champ=B.champ;SE.rank=B.done?B.fin[ORG.name]:0}}
const brLabel=()=>{const B=SE.br,L=ourLb();return(B.stage=="sq"?"QUAL":B.stage=="sf"?"RFIN":B.stage=="group"?"GRP":B.stage=="r1"?(L&&L.id=="L1"?"LR1":"WB"):B.stage=="l2"?"LR2":"GF")+" G"+Math.min(B.g+1,B.stage=="final"?8:BRL[B.stage])+"/"+(B.stage=="final"?8:BRL[B.stage])};
const nxt=()=>{const B=SE.br,L=ourLb();return B.stage=="r1"?(L&&L.id=="L1"?"Losers Round 1":"Winners Round 1"):SN[B.stage]};
const brTag=()=>{const B=SE.br;return B.done||(B.g==0&&B.prev)?"Completed: "+B.prev+" Final":"In Progress: "+nxt()+" - Game "+B.g+" of "+(B.stage=="final"?8:BRL[B.stage])+" played"};
const rowsOf=t=>Object.entries(t).map(([n,o])=>({n,...o})).sort(cmpR);
function seedRows(){const B=SE.br,gs=B.snap.group||{A:B.LB.find(l=>l.id=="A"),B:B.LB.find(l=>l.id=="B")},seed={};
 ["A","B"].forEach(k=>{const l=gs[k];if(l)(l.names||[]).forEach(n=>seed[n]=k)});["A","B"].forEach(k=>{const l=gs[k];if(l)rowsOf(l.tbl).forEach((r,i)=>seed[r.n]=k+(i+1))});
 if(!gs.A||!gs.B)return[];const allN=[...gs.A.names,...gs.B.names];const cur=new Set(B.LB.flatMap(l=>l.names)),st=n=>B.fin[n]&&(B.done||B.fin[n]>20)?(B.fin[n]>20?"Eliminated (#"+B.fin[n]+")":"Overall #"+B.fin[n]):cur.has(n)?"Playing "+B.LB.find(l=>l.names.includes(n)).id:B.stage=="l2"&&B.wTop.includes(n)?"Finals (+"+(B.adv[n]||0)+" pts)":"Waiting";
 returnallN.map(n=>({n,seed:seed[n]||"-",status:st(n),adv:B.adv[n]||0})).sort((a,b)=>(a.seed==b.seed?0:(parseInt(a.seed.slice(1))||99)-(parseInt(b.seed.slice(1))||99)))}
function brHud(){if(SE.ss)return seasonHud();const B=SE.br,P=B.path,st=B.stage,pastR1=st=="l2"||st=="final"||B.done,cs=(k,a,g,o,r)=>a?"bg-amber-400 text-slate-900 ring-2 ring-white":g?"bg-emerald-700 text-white":o?"bg-orange-700 text-white":r?"bg-red-800 text-white":"bg-slate-900 text-slate-500";
 const n0={t:"GRP",c:cs(0,st=="group"&&!B.done,st!="group"&&P.group=="WB",st!="group"&&P.group=="LR1",false)};
 const n1={t:P.group=="LR1"?"LR1":P.group=="WB"?"WB":"WB/LR1",c:cs(1,st=="r1"&&!B.done,pastR1&&P.r1=="GF",pastR1&&P.r1=="LR2",P.r1=="OUT")};
 const n2={t:"LR2",c:P.r1=="GF"&&pastR1?"bg-slate-800 text-slate-500":cs(2,st=="l2"&&!B.done,P.l2=="GF",false,P.l2=="OUT"||P.r1=="OUT")};
 const n3={t:"GF",c:cs(3,st=="final"&&!B.done,B.done&&B.fin[ORG.name]<=20,false,P.r1=="OUT"||P.l2=="OUT")};
 return html`<div class="grid grid-cols-4 gap-1">${[n0,n1,n2,n3].map(n=>html`<div class=${"rounded px-1 py-1 text-center text-[10px] font-bold "+n.c}>${n.t}</div>`)}</div>`}
function brBanner(){const B=SE.br,L=ourLb(),g=Math.min(B.g+1,B.stage=="final"?8:BRL[B.stage]),N=B.stage=="final"?8:BRL[B.stage];
 let c,t;if(B.done){c="bg-slate-700";t="SPLIT COMPLETE - overall #"+B.fin[ORG.name]}
 else if(!L){c="bg-slate-700";t="ELIMINATED - bracket simulating off-screen"}
 else if(B.stage=="sq"){c="bg-sky-700";t="QUALIFIERS / G"+g+"/3 - Top 20 > Regional Finals, #21-30 OUT"}
 else if(B.stage=="sf"){c="bg-indigo-700";t="REGIONAL FINALS / G"+g+"/4 - #1 earns an Auto-Bid, all earn Season Pts"}
 else if(B.stage=="group"){c="bg-sky-700";t="GROUP STAGE (GRP) / G"+g+"/"+N+" - Top 10 > Winners Bracket, #11-20 > Losers R1"}
 else if(B.stage=="r1"&&L.id=="W1"){c="bg-emerald-700";t="WINNERS BRACKET (WB) / G"+g+"/"+N+" - Top 10 > Grand Finals (+Adv Pts), #11-20 > Losers R2"}
 else if(B.stage=="r1"){c="bg-red-800";t="LOSERS R1 (ELIMINATION) (LR1) / G"+g+"/"+N+" - Top 10 > Losers R2, #11-20 OUT"}
 else if(B.stage=="l2"){c="bg-orange-700";t="LOSERS R2 (LAST CHANCE) (LR2) / G"+g+"/"+N+" - Top 10 > Grand Finals, #11-20 OUT"}
 else{c="bg-purple-700";t="GRAND FINALS (GF) / G"+g+"/8 - Match Point @ 60 Finals Pts (must hold [MP] before the winning game)"}
 return html`<div class=${"rounded-lg px-2 py-1.5 text-[11px] font-extrabold text-white "+c}>${(SE.ss?phaseTag()+" | ":"")+t}</div>`}

const REGS=["NA","EU","KR","CN"],NOUN={NA:"Wolves",EU:"Knights",KR:"Tigers",CN:"Dragons"},ADJ="Iron Neon Crimson Silent Rapid Frost Ember Storm Shadow Solar Lunar Rogue Titan Cobalt Onyx Jade Vivid Arctic Primal Hollow Gilded Feral Cyber Mystic Rustic Savage Velvet Zenith Atomic Ancient".split(" ");
const RSP=r=>r<=10?[40,32,26,22,19,16,14,12,10,9][r-1]:r<=20?Math.max(1,19-r):0;
const PH={s1:"SPLIT 1",s2:"SPLIT 2",lcq:"LCQ",gc:"WORLD GRAND CHAMPIONSHIP"};
function worldTeams(){const w={};REGS.forEach(r=>w[r]=ADJ.map(a=>a+" "+NOUN[r]));w[ORG.region]=[ORG.name,...w[ORG.region].slice(0,29)];return w}
function mkSeason(){return{region:ORG.region,phase:"s1",teams:worldTeams(),rsp:{},auto:{NA:[],EU:[],KR:[],CN:[]},pbid:{},lcqPool:{},sp:{},fin:false,rank:0,champ:null,sprize:0,lcqW:null,qual:false}}
const blank=o=>({g:0,h:10,fin:{},mp:[],adv:{},wTop:[],snap:{},prev:null,cum:{},path:{},note:"",champ:null,done:false,...o});
function mkSplit(names){const a=[...names].sort(()=>R()-.5),i=a.indexOf(ORG.name);if(i>0){a.splice(i,1);a.unshift(ORG.name)}return blank({stage:"sq",LB:[mkLb("QA",a.slice(0,15)),mkLb("QB",a.slice(15))]})}
function mkLcq(r){const S=SE.ss,p=S.lcqPool[r];let A=p.filter((_,i)=>i%2==0),B2=p.filter((_,i)=>i%2==1);if(B2.includes(ORG.name))[A,B2]=[B2,A];return mkBracket(A,B2,5)}
function simB(b,cb){const sv=SE.br;SE.sw=true;SE.br=b;brRun();SE.sw=false;const d=SE.br;SE.br=sv;cb(d)}
function ssRecord(r,fin,ph){const S=SE.ss,ord=Object.entries(fin).sort((a,b)=>a[1]-b[1]).map(e=>e[0]);ord.forEach((n,i)=>S.rsp[n]=(S.rsp[n]||0)+RSP(i+1));S.auto[r].push(ord.find(n=>!S.auto[r].includes(n)));if(r==ORG.region)S.sp[ph]=fin[ORG.name]||0}
function ssBuild(){const S=SE.ss,h=S.region,ph=S.phase,oth=REGS.filter(r=>r!=h);
 if(ph=="s1"||ph=="s2"){SE.br=mkSplit(S.teams[h]);oth.forEach(r=>simB(mkSplit(S.teams[r]),b=>ssRecord(r,b.fin,ph)))}
 else if(ph=="lcq"){REGS.forEach(r=>{const rest=S.teams[r].filter(n=>!S.auto[r].includes(n)).sort((a,b)=>(S.rsp[b]||0)-(S.rsp[a]||0));S.pbid[r]=rest.slice(0,7);S.lcqPool[r]=rest.slice(7,27)});
  oth.forEach(r=>simB(mkLcq(r),b=>S.auto[r].push(b.champ)));SE.br=mkLcq(h)}
 else if(ph=="gc"){const A=[],Bn=[];REGS.forEach(r=>{const q=[...S.auto[r],...S.pbid[r]].sort((a,b)=>(S.rsp[b]||0)-(S.rsp[a]||0));q.forEach((n,i)=>(i%2?Bn:A).push(n))});
  S.qual=A.includes(ORG.name)||Bn.includes(ORG.name);if(Bn.includes(ORG.name)){const k=A.findIndex(n=>n!=ORG.name&&S.teams[h].includes(n));const t=A[k];A[k]=ORG.name;Bn[Bn.indexOf(ORG.name)]=t}
  S.gcTeams=[...A,...Bn];SE.br=mkBracket(A,Bn,10)}}
function ssPhaseDone(){const S=SE.ss,B=SE.br,h=S.region,ph=S.phase;
 if(ph=="s1"||ph=="s2"){ssRecord(h,B.fin,ph);S.phase=ph=="s1"?"s2":"lcq"}
 else if(ph=="lcq"){S.auto[h].push(B.champ);S.lcqW=B.champ;S.phase="gc"}
 else{S.fin=true;S.champ=B.champ;S.rank=B.fin[ORG.name]||40;const sp=r=>!r?0:r==1?12:r<=3?8:r<=10?4:r<=20?2:0;S.sprize=sp(S.sp.s1)+sp(S.sp.s2)+(S.lcqW==ORG.name?5:0)+(B.fin[ORG.name]?prize(S.rank):0);S.phase="done";return}
 ssBuild();brRun()}
const phaseTag=()=>{const S=SE.ss,B=SE.br;return S.phase=="gc"?PH.gc:S.region+" "+PH[S.phase]+(S.phase[0]=="s"?(B.stage=="sq"?" QUALS":" FINALS"):"")};
function seasonHud(){const S=SE.ss,o=["s1","s2","lcq","gc"],i=S.phase=="done"?4:o.indexOf(S.phase),cs=k=>k==i?"bg-amber-400 text-slate-900 ring-2 ring-white":k<i?(k<2&&S.sp[o[k]]>20?"bg-orange-700 text-white":k==3&&S.fin&&!S.qual?"bg-red-800 text-white":"bg-emerald-700 text-white"):"bg-slate-900 text-slate-500";
 return html`<div class="grid grid-cols-4 gap-1">${["S1","S2","LCQ","GC"].map((t,k)=>html`<div class=${"rounded px-1 py-1 text-center text-[10px] font-bold "+cs(k)}>${t}</div>`)}</div>`}
function bidsView(){const S=SE.ss,r=S.region,au=S.auto[r],rest=S.teams[r].filter(n=>!au.includes(n)).sort((a,b)=>(S.rsp[b]||0)-(S.rsp[a]||0)),list=[...au,...rest],cut=au.length+7,tag=["S1 Champ","S2 Champ","LCQ Champ"];
 return html`<div class="text-xs font-bold text-amber-300">${r} Regional Qualification: 3 Auto-Bids + Top 7 Season Pts = 10 bids</div><div class="text-[11px]">${list.map((n,i)=>html`<div class=${"grid grid-cols-[1.4rem_1fr_2.4rem_auto] gap-1 px-1 py-1 border-t border-slate-800 "+(i==cut?"border-t-2 !border-amber-400 ":"")+(n==ORG.name?"font-bold":"")} style=${n==ORG.name?{color:ORG.c}:{}}><span>${i+1}</span><span class="truncate">${n==ORG.name?"YOU - ":""}${n}</span><span class="text-right">${S.rsp[n]||0}</span><span class="text-slate-400">${i<au.length?"Auto-Bid #"+(i+1)+" ("+tag[i]+")":i<cut?"Points Bid":"LCQ pool"}</span></div>`)}</div><div class="text-[10px] text-slate-500">Amber line = Points cut (Top 7 of non-Auto teams). Season Pts accumulate over Split 1 + Split 2.</div>`}

function endGame(g,prep){const s=g.sq[0];s.pl.forEach((p,i)=>{const o=SE.pp[i]||(SE.pp[i]={k:0,d:0,g:0});o.k+=p.kills;o.d+=p.dmg;o.g++});SE.hist.push({no:g.no,place:s.place,k:s.kills,pts:pts(s)});
 const n={...SE.tbl};g.sq.forEach(q=>{const o=n[q.name]||{pts:0,kills:0,wins:0,gp:0};n[q.name]={pts:o.pts+pts(q),kills:o.kills+q.kills,wins:o.wins+(q.place==1?1:0),gp:o.gp+1}});SE.tbl=n;
 const al=ORG.mode=="algs"||ORG.mode=="season",ch=ORG.mode=="champ";let champ=null;
 if(al){brGame(g)}else{const win=g.sq.find(q=>q.place==1);if(ch&&win&&SE.mp.includes(win.name))champ=win.name;SE.mp=Object.entries(n).filter(([,o])=>o.pts>=MPT).map(([k])=>k);SE.done=g.no>=(ch?8:6)||!!champ}
 if(SE.done){if(!al){const st=standings();if(ch&&!champ)champ=st[0].n;SE.champ=champ;const rk=st.findIndex(r=>r.n==ORG.name)+1;SE.rank=ch?(champ==ORG.name?1:Math.max(2,rk)):rk}SE.prize=ORG.mode=="season"?SE.ss.sprize:prize(SE.rank);ORG.bank+=SE.prize;const c=ORG.career;c.splits++;c.best=c.best?Math.min(c.best,SE.rank):SE.rank;if(SE.rank==1)c.champs++;
  const PRI={IGL:["iq","com"],Fragger:["aim","clu"],Support:["clu","com"]};SE.gl=[];
  ROSTER.forEach((p,i)=>{const o=SE.pp[i];if(!o||!o.g||!p.id)return;const f=FA.find(x=>x.id==p.id);let gn=(o.d/o.g>=450||o.k/o.g>=2)?2:1;if(f.cost<=24)gn=Math.min(2,gn+1);
   const gr=ORG.grow[f.id]||(ORG.grow[f.id]={}),ch=[];PRI[p.role].forEach(k=>{const b=Math.min(100,f[k]+(gr[k]||0)),n=Math.min(100,b+gn);if(n>b){gr[k]=n-f[k];ch.push("+"+(n-b)+" "+k)}});SE.gl.push(p.n+" "+(ch.join(", ")||"maxed"))});
  ROSTER=rosterOf(ORG.own)}
 const mv=mvpOf(s.pl);return prep.map((x,i)=>{const p=s.pl[i];return{...x,f:cl(x.f+(x.d=="rec"?12+rb():x.d=="none"?3+rb():-6)+(p.kills>=3?5:0)+(p==mv?3:0),30,100)}})}

function App(){
 const [scr,setScr]=useState("menu"),[cfg,setCfg]=useState({poi:0,macro:"early",rule:"calc",comp:"flex"}),[sp,setSp]=useState(2),[paused,setPaused]=useState(false),[no,setNo]=useState(1),[hist,setHist]=useState([]),[rep,setRep]=useState(false),[mode,setMode]=useState("c6"),[tbl,setTbl]=useState({}),[showSt,setShowSt]=useState(false),[nm,setNm]=useState(""),[col,setCol]=useState("#facc15"),[md,setMd]=useState("c6"),[sel,setSel]=useState({}),[sm,setSm]=useState("new"),[bsv,setBsv]=useState("lobby"),[bv,setBv]=useState("next"),[conf,setConf]=useState(null),[err,setErr]=useState(""),[prep,setPrep]=useState([{d:"none",f:60},{d:"none",f:60},{d:"none",f:60}]),[,force]=useReducer(x=>x+1,0);
 const G=useRef(null),acc=useRef(0),cv=useRef(null),PR=useRef(null);PR.current=prep;
 const go=(n=no)=>{let pp=prep;if(pp.some(x=>!x.ch)||new Set(pp.map(x=>x.ch)).size<3){const a=autoPick(cfg);pp=pp.map((x,i)=>({...x,ch:a[i]}));setPrep(pp)}G.current=newMatch({...cfg,comp:deriveComp(pp.map(x=>x.ch)),prep:pp.map(p=>({...p}))},n,SE.br&&ourLb()?ourLb().names:undefined);acc.current=0;setPaused(false);setRep(false);setScr("match")};
 const end=()=>{const g=G.current;if(g&&g.over&&!g.rec){g.rec=1;const np=endGame(g,PR.current);setPrep(np);setHist([...SE.hist]);setTbl({...SE.tbl});persist(SE.done?"off":"prep",SE.done?g.no:g.no+1,np);{const tt=Object.entries(SE.tbl).map(([n,o])=>({n,...o})).sort(cmpR);LAST.b=analysis(g,{done:SE.done,myRank:tt.findIndex(r=>r.n==ORG.name)+1,ctot:SE.hist.reduce((a,h)=>a+h.pts,0)});LAST.no=g.no}setRep(true)}};
 useEffect(()=>{if(scr!="match"||paused)return;const id=setInterval(()=>{const g=G.current;if(!g||g.over)return;acc.current+=sp*.6;while(acc.current>=1&&!g.over){tick(g);acc.current--}force();end()},100);return()=>clearInterval(id)},[scr,paused,sp]);
 useEffect(()=>{if(scr=="match"&&cv.current&&G.current)draw(cv.current,G.current)});
 const inst=()=>{const g=G.current;let n=0;while(!g.over&&n++<4000)tick(g);force();end()};
 const set=(k,v)=>setCfg(c=>({...c,[k]:v}));
 const dcomp=prep.every(x=>x.ch)?deriveComp(prep.map(x=>x.ch)):cfg.comp,syn=synergy({...cfg,comp:dcomp}),total=hist.reduce((a,h)=>a+h.pts,0),best=hist.length?hist.reduce((a,h)=>h.pts>a.pts?h:a,hist[0]):null;
 const tr=Object.entries(tbl).map(([n,o])=>({n,...o})).sort((a,b)=>b.pts-a.pts||b.wins-a.wins||b.kills-a.kills),myRank=tr.findIndex(r=>r.n==ORG.name)+1,ctot=total,c6=mode=="c6",lim=c6?6:8,done=SE.done,champ=SE.champ,you=hist.length>0;
 const ef=(i,k)=>{const x=prep[i],dr=DR[x.d],q=ROSTER[i];if(k=="agg")return q.agg;return Math.round(Math.min(110,cl(q[k]*(.9+(x.f+(x.d=="rec"?10:0))*.002)*sgm(q,x),1,100)+(drb(dr,k))))};
 const eb=(i,k)=>{const dr=DR[prep[i].d];return drb(dr,k)};
 const resetSeries=()=>{seriesReset();setHist([]);setTbl({});setNo(1);setPrep([{d:"none",f:60},{d:"none",f:60},{d:"none",f:60}]);setRep(false);setShowSt(false);setScr("prep")};
 const stModal=showSt&&html`<div class="fixed inset-0 z-[60] bg-black/80 overflow-y-auto p-3" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 64px)",paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 32px)"}}><div class="max-w-md mx-auto rounded-2xl bg-slate-900 border border-slate-600 p-3 space-y-2"><div class="flex items-center justify-between"><div class="flex items-center gap-2 text-amber-300 font-extrabold text-sm"><${Icon} n="trophy" c="w-5 h-5"/>${SE.br?brTag():c6?"Circuit Standings":"Series Leaderboard"}</div><button onClick=${()=>setShowSt(false)} class="text-xs text-slate-400 px-2 py-1">Close</button></div>${SE.br&&brHud()}<div class="text-[11px] text-slate-400">${c6?"Game "+hist.length+" of "+lim+" played":"Season: "+hist.length+" game(s) played"}${you?" / You: #"+myRank+", "+ctot+" Circuit Pts":""}</div>${tr.length?html`<div class="text-[11px]"><div class="grid grid-cols-[1.5rem_1fr_2.5rem_2rem_2rem_2.5rem] gap-1 text-slate-500 px-1"><span>#</span><span>Squad</span><span class="text-right">Pts</span><span class="text-right">W</span><span class="text-right">K</span><span class="text-right">PPG</span></div>${tr.map((r,i)=>html`<div class=${"grid grid-cols-[1.5rem_1fr_2.5rem_2rem_2rem_2.5rem] gap-1 px-1 py-1 border-t border-slate-800 "+(SE.br&&i==10?"border-t-2 !border-amber-400 ":"")+(r.n==ORG.name?"font-bold":"")} style=${r.n==ORG.name?{background:ORG.c+"22",color:ORG.c}:{}}><span>${i+1}</span><span class="truncate">${r.n==ORG.name?"YOU - ":""}${r.n}${SE.mp.includes(r.n)?" [MP]":""}</span><span class="text-right">${r.pts}</span><span class="text-right">${r.wins}</span><span class="text-right">${r.kills}</span><span class="text-right">${(r.pts/(r.gp||1)).toFixed(1)}</span></div>`)}</div>`:html`<div class="text-xs text-slate-400 py-4 text-center">No games played yet. Standings build as matches finish.</div>`}${SE.ss&&html`<button onClick=${()=>{setShowSt(false);setBsv("bids");setScr("bracket")}} class="w-full rounded-xl bg-slate-800 py-2 text-xs font-bold">Regional Qualification / Bids</button>`}${(done||hist.length>0)&&html`<button onClick=${resetSeries} class="w-full rounded-xl bg-slate-800 py-2 text-xs font-bold">${done?"Start Next Series / Reset Standings":"Reset Standings"}</button>`}</div></div>`;

 const PT={paddingTop:"calc(env(safe-area-inset-top,0px) + 64px)"},cr=ORG.career;
 const openDraft=k=>{setSel(k=="off"?selFrom(ORG.own):{IGL:null,Fragger:null,Support:null});setErr("");setRep(false);setShowSt(false);setScr(k)};
 const begin=()=>{let n=(nm.trim()||"Gold Rush").slice(0,18);if(NAMES.includes(n)||NAMES2.includes(n))n+=" (You)";Object.assign(ORG,freshOrg({name:n,c:col,mode:"season",region:REGS.includes(md)?md:"NA"}));seriesReset();setMode(md);openDraft("draft")};
 const quick=()=>{Object.assign(ORG,freshOrg({name:"Gold Rush",c:"#facc15",mode:"season",region:"NA"}));lockRoster([1,7,13]);seriesReset();setHist([]);setTbl({});setNo(1);setPrep(newPrep(60));setMode("season");persist("prep",1,newPrep(60));setScr("prep")};
 const lock=()=>{const e=lockRoster(ROLES.map(r=>sel[r]));if(e){setErr(e);return}const off=scr=="off";if(off&&ORG.mode=="season")ORG.season++;seriesReset();setHist([]);setTbl({});setNo(1);setRep(false);setPrep(newPrep(off?Math.min(100,75+rb()):60));setMode(ORG.mode);persist("prep",1,newPrep(off?Math.min(100,75+rb()):60));setScr("prep")};
 const spend=ROLES.map(r=>sel[r]).filter(i=>i&&!ORG.own.includes(i)).reduce((t,i)=>t+fc(FA.find(f=>f.id==i)),0),rem=ORG.bank-spend;
 const SV=readSaves();
 const enter=c=>{setNo(c.no);setPrep(c.prep);setHist([...SE.hist]);setTbl({...SE.tbl});setMode(ORG.mode);setRep(false);setShowSt(false);if(c.phase=="off")openDraft("off");else setScr("prep")};
 const TABS=[["prep","Prep & Map"],["match","Live Sim"],["bracket","Bracket"],["career","Coach & Career"]];
 const tabOf=sc=>sc=="match"?"match":sc=="bracket"?"bracket":(sc=="career"||sc=="off")?"career":"prep";
 const Hub=()=>html`<div class="sticky z-20 bg-slate-950/95 py-1 space-y-1" style=${{top:"calc(env(safe-area-inset-top,0px) + 56px)"}}>${SE.br&&brBanner()}<div class="grid grid-cols-4 gap-1">${TABS.map(([k,l])=>html`<button onClick=${()=>{if(k=="match"&&!G.current)return;setShowSt(false);setScr(k)}} class=${"rounded-lg py-2 text-[10px] font-bold "+(tabOf(scr)==k?"bg-amber-400 text-slate-900":"bg-slate-800 text-slate-300")+(k=="match"&&!G.current?" opacity-40":"")}>${l}</button>`)}</div></div>`;
 const Rows=(rows,cut)=>{const fin=SE.br&&SE.br.stage=="final",G7="grid grid-cols-[1.4rem_1fr_2.6rem_2.4rem_1.5rem_1.5rem_2.2rem] gap-1 px-1 ";return html`<div class="text-[11px]"><div class=${G7+"text-slate-500 text-[9px]"}><span>#</span><span>Squad</span><span class="text-right">${fin?"Finals Pts":"Stage Pts"}</span><span class="text-right">All-Stage</span><span class="text-right">W</span><span class="text-right">K</span><span class="text-right">PPG</span></div>${rows.map((r,i)=>html`<div class=${G7+"py-1 border-t border-slate-800 "+(cut&&i==10?"border-t-2 !border-amber-400 ":"")+(r.n==ORG.name?"font-bold":"")} style=${r.n==ORG.name?{background:ORG.c+"22",color:ORG.c}:{}}><span>${i+1}</span><span class="truncate">${r.n==ORG.name?"YOU - ":""}${r.n}${fin&&SE.mp.includes(r.n)?" [MP]":""}</span><span class="text-right">${r.pts}</span><span class="text-right text-slate-400">${SE.br?(SE.br.cum[r.n]||0):r.pts}</span><span class="text-right">${r.wins}</span><span class="text-right">${r.kills}</span><span class="text-right">${(r.pts/(r.gp||1)).toFixed(1)}</span></div>`)}</div>`};
 const Btn=({fn,t,pri})=>html`<button onClick=${fn} class=${"w-full rounded-xl py-3 text-sm font-extrabold "+(pri?"bg-amber-400 text-slate-900":"bg-slate-800 text-slate-100")}>${t}</button>`;
 if(scr=="menu"){const SV0=SV.last!=null&&SV.slots[SV.last];return html`<div class="max-w-xl mx-auto p-4 space-y-4" style=${PT}><div><div class="text-[11px] tracking-widest text-amber-400">ESPORTS MANAGER v0.5</div><h1 class="text-3xl font-extrabold">Battle Royale<br/>Esports Manager</h1></div>
  ${SV0&&html`<div class="text-xs text-slate-400">Last played: <b style=${{color:SV0.org.c}}>${SV0.org.name}</b></div>`}
  <button disabled=${!SV0} onClick=${()=>{const c=loadSlot(SV.last);if(c)enter(c)}} class=${"w-full rounded-xl py-3 text-sm font-extrabold "+(SV0?"bg-amber-400 text-slate-900":"bg-slate-800 text-slate-600")}>Resume Game</button>
  <${Btn} fn=${()=>{setSm("new");setConf(null);setScr("slots")}} t="New Game"/><${Btn} fn=${()=>{setSm("load");setConf(null);setScr("slots")}} t="Load Game"/></div>`}
 if(scr=="slots"){const nw=sm=="new";return html`<div class="max-w-xl mx-auto p-4 space-y-3" style=${PT}><div class="flex justify-between items-center"><h1 class="text-xl font-extrabold">${nw?"New Game: pick a slot":"Load Game"}</h1><button onClick=${()=>setScr("menu")} class="text-xs text-slate-400 px-2 py-1">Back</button></div>
  ${[0,1,2].map(i=>{const d=SV.slots[i],o=d&&d.org,cf=conf&&conf.i==i?conf.k:"";return html`<div class="rounded-xl border border-slate-700 bg-slate-800/60 p-3 space-y-2"><div class="flex justify-between text-sm font-bold"><span>Slot ${i+1}</span>${o&&html`<span class="rounded px-2 py-0.5 text-slate-900 text-xs" style=${{background:o.c}}>${o.name}</span>`}</div>
  ${o?html`<div class="text-[11px] text-slate-400">Split ${o.career.splits+(d.phase=="off"?0:1)} / Bank $${o.bank}k / Titles ${o.career.champs} / ${new Date(d.ts).toLocaleString()}</div>`:html`<div class="text-[11px] text-slate-500">Empty</div>`}
  <div class="flex gap-2">${nw&&html`<button onClick=${()=>{if(o&&cf!="ow"){setConf({i,k:"ow"});return}ACT.slot=i;setConf(null);setNm("");setScr("setup")}} class="flex-1 rounded-lg bg-amber-400 text-slate-900 py-2 text-xs font-bold">${cf=="ow"?"Confirm overwrite":o?"Overwrite":"Use this slot"}</button>`}
  ${!nw&&o&&html`<button onClick=${()=>{const c=loadSlot(i);if(c)enter(c)}} class="flex-1 rounded-lg bg-amber-400 text-slate-900 py-2 text-xs font-bold">Load</button>`}
  ${!nw&&o&&html`<button onClick=${()=>{if(cf!="del"){setConf({i,k:"del"});return}delSlot(i);setConf(null)}} class="flex-1 rounded-lg bg-slate-700 py-2 text-xs font-bold">${cf=="del"?"Confirm delete":"Delete"}</button>`}</div></div>`})}${!nw&&html`<button onClick=${()=>{if(conf&&conf.k=="reset"){resetAll();setConf(null)}else setConf({k:"reset"})}} class="w-full rounded-lg bg-slate-800 py-2 text-[11px] font-bold text-slate-300">${conf&&conf.k=="reset"?"Confirm: erase ALL saves":"Clear Corrupt Cache / Reset All Saves"}</button>`}</div>`}
 if(scr=="setup")return html`<div class="max-w-xl mx-auto p-4 space-y-4" style=${PT}><h1 class="text-xl font-extrabold">Create Your Org</h1>
  <input value=${nm} onInput=${e=>setNm(e.target.value)} maxLength="18" placeholder="Gold Rush" class="w-full rounded-lg bg-slate-800 border border-slate-700 p-3 text-sm"/>
  <div class="flex gap-2">${[["#facc15","Gold"],["#ef4444","Crimson"],["#10b981","Emerald"],["#22d3ee","Cyan"],["#8b5cf6","Violet"]].map(([c,l])=>html`<button onClick=${()=>setCol(c)} class=${"flex-1 rounded-lg py-2 text-[11px] font-bold border-2 "+(col==c?"border-white":"border-transparent")} style=${{background:c,color:"#0f172a"}}>${l}</button>`)}</div>
  <div class="text-xs text-slate-400">Home Region (30 orgs each, 120 total). Your Full Season starts at Split 1 Qualifiers.</div><div class="grid grid-cols-4 gap-2">${REGS.map(r=>html`<button onClick=${()=>setMd(r)} class=${"rounded-lg py-3 text-sm font-extrabold border-2 "+((md==r||(!REGS.includes(md)&&r=="NA"))?"border-amber-400 bg-amber-400/10":"border-slate-700 bg-slate-800/60")}>${r}</button>`)}</div>
  <div class="text-sm font-bold" style=${{color:col}}>${(nm.trim()||"Gold Rush")}</div><${Btn} pri=${true} fn=${begin} t="Continue to Roster Draft"/><${Btn} fn=${quick} t="Quick Start (default squad)"/></div>`;
 if(scr=="draft"||scr=="off"){const off=scr=="off";return html`<div class="max-w-xl mx-auto p-3 pb-2 space-y-3" style=${PT}>${scr=="off"&&Hub()}
  <div><div class="text-[11px] tracking-widest" style=${{color:ORG.c}}>${ORG.name.toUpperCase()}</div><h1 class="text-xl font-extrabold">${off?"Off-Season / Transfer Window":"Roster Draft"}</h1></div>
  ${off&&html`<div class="rounded-lg bg-slate-800 p-2 text-xs">Split ${cr.splits} done: rank #${SE.rank}, prize <b class="text-amber-300">+$${SE.prize}k</b>. Titles ${cr.champs} / Splits ${cr.splits} / Best #${cr.best}. Keeping everyone restores Form to ${Math.min(100,75+rb())}.${SE.gl.length?" Growth: "+SE.gl.join("; ")+".":""}</div>`}
  ${off&&html`<div class="rounded-lg bg-slate-800 p-2 space-y-2"><div class="text-xs font-bold">Org Facilities</div>${FACS.map(([k,l,d])=>{const lv=ORG.fac[k];return html`<div class="flex items-center justify-between gap-2 text-[11px]"><div><b>${l}</b> Lv.${lv}<div class="text-slate-400">${d}</div></div>${lv<3?html`<button onClick=${()=>{if(buyFac(k)){persist("off",no,prep);setErr("")}else setErr("Not enough bank for "+l)}} class="rounded bg-amber-400 text-slate-900 px-2 py-1 font-bold">Lv.${lv+1} $${facCost(lv)}k</button>`:html`<span class="text-amber-300 font-bold">MAX</span>`}</div>`})}</div>`}
  ${ROLES.map(r=>html`<section><h2 class="text-sm font-bold mb-1" style=${{color:RC[r]}}>${r}</h2><div class="grid gap-2">${FA.filter(f=>f.role==r&&vis(f)).map(f=>html`<button onClick=${()=>setSel(x=>({...x,[r]:x[r]==f.id?null:f.id}))} class=${"text-left rounded-lg p-2 border "+(sel[r]==f.id?"border-amber-400 bg-amber-400/10":"border-slate-700 bg-slate-800/60")}><div class="flex justify-between text-sm font-bold"><span>${f.n} <span class="text-[11px] font-normal text-slate-400">${f.sub}</span></span><span>$${fc(f)}k${ORG.own.includes(f.id)?" (signed)":""}</span></div><div class="text-[11px] text-slate-300">Aim ${f.aim} / IQ ${f.iq} / Com ${f.com} / Clu ${f.clu} / Agg ${f.agg}</div><div class="text-[10px] text-slate-500">${f.tr}</div></button>`)}</div></section>`)}
  <div class="sticky bottom-0 z-10 -mx-3 px-3 pt-2 pb-4 bg-slate-950 border-t border-slate-800 space-y-2"><div class=${"text-xs font-bold "+(rem<0?"text-red-400":"text-emerald-400")}>Bank $${ORG.bank}k / Spend $${spend}k / Remaining $${rem}k</div>${err&&html`<div class="text-xs text-red-400">${err}</div>`}
  <div class="grid grid-cols-2 gap-2"><button onClick=${()=>{const a=autoFill(ORG.bank,ORG.own);if(a)setSel(selFrom(a))}} class="rounded-lg bg-slate-800 py-2 text-xs font-bold">Auto-Fill Roster</button><button onClick=${()=>setSel(off?selFrom(ORG.own):{IGL:null,Fragger:null,Support:null})} class="rounded-lg bg-slate-800 py-2 text-xs font-bold">Reset</button></div>
  <${Btn} pri=${true} fn=${lock} t=${off?"Start Split "+(cr.splits+1):"Lock In Roster"}/></div></div>`}

 if(scr=="bracket"){const B=SE.br,L=B&&ourLb();let rows=[],lab="",all=false,bids=false;
  if(!B){lab="Standings";rows=rowsOf(SE.tbl)}
  else if(bsv=="B"){const bl=B.LB.find(l=>l.id=="B");lab="Group B (off-screen)"+(bl?" - In Progress":" - Completed: Group Stage Final");rows=rowsOf(bl?bl.tbl:(B.snap.group?B.snap.group.B.tbl:{}))}
  else if(bsv=="bids")bids=true;else if(bsv=="all")all=true;
  else if(B.done){lab="Completed: Grand Finals Final";rows=rowsOf(SE.tbl)}
  else if(B.g==0&&B.prev&&bv=="prev"){lab="Completed: "+B.prev+" Final";rows=rowsOf(SE.tbl)}
  else if(B.g==0&&B.prev){lab=L?"Up Next: "+nxt()+" - 0 Games Played":"Eliminated - bracket simulated off-screen";rows=L?L.names.map(n=>({n,...(L.tbl[n]||{pts:0,kills:0,wins:0,gp:0})})).sort(cmpR):[]}
  else{lab=brTag();rows=L?rowsOf(L.tbl):[]}
  const tb=(k,l,cur,fn)=>html`<button onClick=${()=>fn(k)} class=${"flex-1 rounded py-1.5 text-[11px] font-bold "+(cur==k?"bg-amber-400 text-slate-900":"bg-slate-800 text-slate-300")}>${l}</button>`;
  return html`<div class="max-w-xl mx-auto p-3 pb-6 space-y-3" style=${PT}>${Hub()}<h1 class="text-xl font-extrabold">Bracket & Standings</h1>${B&&brHud()}
  ${B&&html`<div class="flex gap-1">${tb("lobby","Our Lobby",bsv,setBsv)}${tb("B","Group B",bsv,setBsv)}${tb("all","All 40",bsv,setBsv)}${SE.ss&&tb("bids","Bids",bsv,setBsv)}</div>`}
  ${B&&bsv=="lobby"&&B.g==0&&B.prev&&!B.done&&html`<div class="flex gap-1">${tb("prev","Completed",bv,setBv)}${tb("next","Up Next",bv,setBv)}</div>`}
  ${bids&&SE.ss&&bidsView()}${!all&&!bids&&html`<div class="text-xs font-bold text-amber-300">${lab}</div>${rows.length?Rows(rows,!!B):html`<div class="text-xs text-slate-400">No games played yet.</div>`}${B&&html`<div class="text-[10px] text-slate-500">Amber line = Top 10 cut. Stage/Finals Pts reset to 0 every bracket (Finals start with Winners advance pts); Match Point (60) uses Finals Pts only. All-Stage = cumulative match points across brackets.</div>`}`}
  ${all&&html`<div class="text-xs font-bold text-amber-300">All 40 squads: group seed and bracket status</div><div class="text-[11px]">${seedRows().map(r=>html`<div class="grid grid-cols-[2.5rem_1fr_auto] gap-2 px-1 py-1 border-t border-slate-800" style=${r.n==ORG.name?{color:ORG.c,fontWeight:700}:{}}><span>${r.seed}</span><span class="truncate">${r.n==ORG.name?"YOU - ":""}${r.n}</span><span class="text-slate-400">${r.status}${r.adv?" / +"+r.adv+" adv":""}</span></div>`)}</div>`}</div>`}
 if(scr=="career"){const cr2=ORG.career;return html`<div class="max-w-xl mx-auto p-3 pb-6 space-y-3" style=${PT}>${Hub()}<h1 class="text-xl font-extrabold">Coach & Career</h1>
  <div class="grid grid-cols-4 gap-1 text-center">${[["Titles",cr2.champs],["Splits",cr2.splits],["Best",cr2.best?"#"+cr2.best:"-"],["Bank","$"+ORG.bank+"k"]].map(([l,v])=>html`<div class="rounded bg-slate-800 py-2"><div class="font-bold text-sm">${v}</div><div class="text-[9px] text-slate-400">${l}</div></div>`)}</div>
  <section><h2 class="text-sm font-bold mb-1">Last Match Breakdown ${LAST.no?"(Game "+LAST.no+")":""}</h2>${LAST.b.length?html`<ul class="space-y-1 text-xs text-slate-300 list-disc pl-4">${LAST.b.map(t=>html`<li>${t}</li>`)}</ul>`:html`<div class="text-xs text-slate-400">Play a match to see your tactical breakdown.</div>`}</section>
  ${SE.done&&html`<${Btn} pri=${true} fn=${()=>openDraft("off")} t="Open Off-Season / Transfers & Facilities"/>`}
  <section><h2 class="text-sm font-bold mb-1">Save Slots</h2><div class="space-y-2">${[0,1,2].map(i=>{const d=SV.slots[i],o=d&&d.org,cf=conf&&conf.i==i?conf.k:"";return html`<div class="rounded-lg border border-slate-700 bg-slate-800/60 p-2 text-[11px]"><div class="flex justify-between font-bold"><span>Slot ${i+1}${ACT.slot==i?" (active)":""}</span>${o?html`<span style=${{color:o.c}}>${o.name}</span>`:html`<span class="text-slate-500">Empty</span>`}</div>${o&&html`<div class="text-slate-400">Split ${o.career.splits+(d.phase=="off"?0:1)} / $${o.bank}k / Titles ${o.career.champs}</div><div class="flex gap-2 mt-1"><button onClick=${()=>{const c=loadSlot(i);if(c)enter(c)}} class="flex-1 rounded bg-slate-700 py-1.5 font-bold">Load</button><button onClick=${()=>{if(cf!="del"){setConf({i,k:"del"});return}delSlot(i);setConf(null)}} class="flex-1 rounded bg-slate-700 py-1.5 font-bold">${cf=="del"?"Confirm delete":"Delete"}</button></div>`}</div>`})}
  <button onClick=${()=>{persist(SE.done?"off":"prep",SE.done?no:no,prep);setErr("Saved to slot "+(ACT.slot+1))}} class="w-full rounded-lg bg-slate-800 py-2 text-[11px] font-bold">Save now to active slot</button>${err&&html`<div class="text-[11px] text-emerald-400">${err}</div>`}
  <button onClick=${()=>{if(conf&&conf.k=="reset"){resetAll();setConf(null)}else setConf({k:"reset"})}} class="w-full rounded-lg bg-slate-800 py-2 text-[11px] font-bold text-slate-300">${conf&&conf.k=="reset"?"Confirm: erase ALL saves":"Clear Corrupt Cache / Reset All Saves"}</button></div></section></div>`}
 
 if(scr=="prep")return html`<div class="max-w-xl mx-auto p-3 pb-2 space-y-4" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 64px)"}}>${Hub()}
  <div class="flex items-center justify-between"><div><div class="text-[11px] tracking-widest text-amber-400"><span style=${{color:ORG.c}}>${ORG.name.toUpperCase()}</span> v0.4</div><h1 class="text-xl font-extrabold">Game ${no}${c6?" of "+lim:""} Prep</h1></div><div class="text-right text-xs text-slate-400">Bank $${ORG.bank}k / Series pts<div class="text-lg font-bold text-amber-300">${total}</div></div></div>
  ${SE.br&&brHud()}
  <div class="rounded-lg border border-slate-700 bg-slate-800/60 p-2 space-y-2"><div class="flex gap-1">${(ORG.mode=="season"?[]:[["c6","Open (6)"],["champ","Finals"],["algs","ALGS Bracket"]]).map(([k,l])=>html`<button disabled=${hist.length>0} onClick=${()=>{ORG.mode=k;seriesReset();setMode(k)}} class=${"flex-1 rounded py-1 text-xs font-bold "+(mode==k?"bg-amber-400 text-slate-900":"bg-slate-900 text-slate-300")+(hist.length>0&&mode!=k?" opacity-40":"")}>${l}</button>`)}</div>${c6&&html`<div class="h-1.5 bg-slate-900 rounded"><div class="h-full rounded bg-amber-400" style=${{width:Math.min(100,hist.length/lim*100)+"%"}}></div></div>`}<div class="flex items-center justify-between gap-2 text-[11px] text-slate-400"><span>${c6?"Game "+Math.min(no,lim)+" of "+lim:(SE.ss?phaseTag()+" / Season "+ORG.season:"Finals: game "+no)}${you?" / You: #"+myRank+" ("+ctot+" pts)":""}</span><span class="flex gap-3"><button onClick=${()=>setScr("menu")} class="font-bold text-slate-300">Menu</button><button onClick=${()=>setShowSt(true)} class="font-bold text-amber-300">Standings</button>${you&&html`<button onClick=${resetSeries} class="font-bold text-slate-300">Reset</button>`}</span></div></div>
  ${SE.mp.includes(ORG.name)&&html`<div class="rounded-lg border p-2 text-xs font-bold" style=${{borderColor:ORG.c,color:ORG.c}}>MATCH POINT: win this game to be crowned champion.</div>`}
  <p class="text-xs text-slate-400">All decisions lock when the match starts. Your squad executes the plan on its own.</p>
  <section><h2 class="text-sm font-bold mb-1">Roster & Role Prep</h2><div class="text-[11px] text-slate-400 mb-2">One focus per player. Drills boost a stat this match (even past 100) but cost form. Rest and Recovery rebuild form for the next game.</div><div class="space-y-2">${ROSTER.map((p,i)=>html`<div class="rounded-lg bg-slate-800/70 border border-slate-700 p-2" style=${{borderLeft:"4px solid "+p.c}}><div class="flex justify-between text-sm font-bold"><span>${p.n}</span><span class="text-xs"><b class="rounded px-1.5 py-0.5 text-slate-900" style=${{background:p.c}}>${p.role}</b> <span class="text-slate-400">${p.sub}</span></span></div>
   <${Bar} l="Aim" v=${ef(i,"aim")} b=${eb(i,"aim")} c="#f87171"/><${Bar} l="Ring IQ" v=${ef(i,"iq")} b=${eb(i,"iq")} c="#60a5fa"/><${Bar} l="Comms" v=${ef(i,"com")} b=${eb(i,"com")} c="#34d399"/><${Bar} l="Clutch" v=${ef(i,"clu")} b=${eb(i,"clu")} c="#c084fc"/><${Bar} l="Aggr" v=${p.agg} c="#fb923c"/><${Bar} l="Form" v=${prep[i].f} c="#fbbf24"/><div class="flex flex-wrap gap-1 mt-1.5">${[["none","Rest"],["aim","Aim Reps"],["iq","Ring Study"],["com","Comms Sync"],["clu","Clutch Reps"],["rec","Recovery"]].map(([k,l])=>html`<button onClick=${()=>setPrep(pp=>pp.map((x,j)=>j==i?{...x,d:k}:x))} class=${"px-1.5 py-0.5 rounded text-[10px] font-bold border "+(prep[i].d==k?"border-amber-400 bg-amber-400/10 text-amber-300":"border-slate-700 text-slate-400")}>${l}</button>`)}</div></div>`)}</div></section>
  <section><h2 class="text-sm font-bold mb-1">Map & Drop Preview</h2><svg viewBox="0 0 600 600" class="w-full rounded-xl border border-slate-700" style=${{background:"#16281d"}}>${POIS.map((p,i)=>html`<g onClick=${()=>{if(i<4)set("poi",i)}} style=${{cursor:i<4?"pointer":"default"}}><circle cx=${p.x} cy=${p.y} r=${i==cfg.poi?34:i<4?24:14} fill=${i==cfg.poi?"rgba(250,204,21,.25)":"rgba(148,163,184,.12)"} stroke=${i==cfg.poi?"#facc15":"#64748b"} stroke-width="2"/>${p.lm.map((n,k)=>html`<g><rect x=${p.x+LO[k][0]*1.4-5} y=${p.y+LO[k][1]*1.4-5} width="10" height="10" fill="rgba(255,255,255,.55)"/><text x=${p.x+LO[k][0]*1.4} y=${p.y+LO[k][1]*1.4+22} text-anchor="middle" font-size="14" fill="rgba(255,255,255,.7)">${i<4?n:""}</text></g>`)}<text x=${p.x} y=${p.y-38} text-anchor="middle" font-size="18" font-weight="bold" fill=${i==cfg.poi?"#facc15":"#cbd5e1"}>${p.n}</text></g>`)}</svg>
  <div class="text-[11px] text-slate-400 mt-1">Tap a drop zone. ${POIS[cfg.poi].n}: ${POIS[cfg.poi].lm.join(", ")}. About ${Math.round(POIS[cfg.poi].heat/.9*19)} squads expected here.</div></section>
  <section><h2 class="text-sm font-bold mb-2">1. Drop Spot</h2><div class="grid grid-cols-2 gap-2">${POIS.slice(0,4).map((p,i)=>html`<${Opt} on=${cfg.poi==i} fn=${()=>set("poi",i)} t=${p.n} d=${p.tag}><${Bar} l="Loot" v=${Math.round(p.loot*100)} c="#facc15"/><${Bar} l="Heat" v=${Math.min(100,Math.round(p.heat/.26*100))} c="#ef4444"/><//>`)}</div></section>
  <section><h2 class="text-sm font-bold mb-2">2. Macro Gameplan</h2><div class="grid gap-2">${Object.entries(MACROS).map(([k,m])=>html`<${Opt} on=${cfg.macro==k} fn=${()=>set("macro",k)} t=${m.n} d=${m.d}/>`)}</div></section>
  <section><h2 class="text-sm font-bold mb-2">3. Engagement Rules</h2><div class="grid grid-cols-3 gap-2">${RULES.map(r=>html`<${Opt} on=${cfg.rule==r.k} fn=${()=>set("rule",r.k)} t=${r.n} d=${r.d}/>`)}</div></section>
  <section><h2 class="text-sm font-bold mb-1">4. Champion Select</h2><div class="text-[11px] text-slate-400 mb-2">Archetype from your 3 picks: <b class="text-amber-300">${COMPS[dcomp].n}</b>. Signature champions (star) give +5% comfort.</div><button onClick=${()=>{const a=autoPick(cfg);setPrep(pp=>pp.map((x,i)=>({...x,ch:a[i]})))}} class="w-full rounded-lg bg-slate-800 py-2 text-xs font-bold mb-2">Auto-Pick Best Synergy</button>
  ${ROSTER.map((p,i)=>{const cur=CH.find(c=>c.id==prep[i].ch);return html`<div class="rounded-lg bg-slate-800/60 border border-slate-700 p-2 mb-2"><div class="flex justify-between text-xs font-bold"><span style=${{color:p.c}}>${p.n} <span class="font-normal text-slate-400">${p.role}</span></span><span class="text-[10px] font-normal text-slate-400">Sig: ${(p.sig||[]).map(id=>CH.find(c=>c.id==id).n).join(", ")}</span></div><div class="flex flex-wrap gap-1 mt-1">${CH.map(c=>{const used=prep.some((x,j)=>j!=i&&x.ch==c.id),on=prep[i].ch==c.id;return html`<button disabled=${used} title=${c.a.map(a=>a[0]+": "+a[1]).join(" | ")} onClick=${()=>setPrep(pp=>pp.map((x,j)=>j==i?{...x,ch:c.id}:x))} class=${"px-1.5 py-0.5 rounded text-[10px] font-bold border "+(on?"border-amber-400 bg-amber-400/10 text-amber-300":"border-slate-700 text-slate-400")+(used?" opacity-30":"")}>${(p.sig||[]).includes(c.id)?"\u2605 ":""}${c.n}</button>`})}</div>${cur&&html`<div class="mt-1 text-[10px] text-slate-300"><b>${cur.n}</b> (${cur.cls}): ${cur.a.map((a,k)=>["Perk","Tactical","Ult"][k]+" "+a[0]+" - "+a[1]).join(" / ")}</div>`}</div>`})}</section>
  <div class="sticky bottom-0 z-10 -mx-3 px-3 pt-2 pb-4 bg-slate-950 border-t border-slate-800 space-y-2"><div class="rounded-lg border border-slate-700 bg-slate-800/60 p-2 text-[11px] leading-snug break-words">Plan synergy: <b class=${syn>0?"text-emerald-400":syn<0?"text-red-400":"text-slate-300"}>${syn>=0?"+":""}${Math.round(syn*100)}%</b> <span class="text-slate-400">${syn>0?"Comp, macro and rules reinforce each other.":syn<0?"Comp and engagement rule clash.":"Neutral fit."}</span></div>
  <button onClick=${()=>go()} class="w-full rounded-xl bg-amber-400 text-slate-900 font-extrabold py-3 text-sm">Lock In & Start Match</button></div>${stModal}</div>`;

 const g=G.current,me=g.sq[0],r=g.ring,alive=g.sq.filter(s=>s.alive).length;
 const rank=g.sq.map(s=>({s,p:pts(s)})).sort((a,b)=>b.p-a.p||b.s.alive-a.s.alive),top=rank.slice(0,6),mine=rank.findIndex(x=>x.s==me);
 const chips=mine>5?[...top,rank[mine]]:top;
 const sb=(k,l)=>html`<button onClick=${()=>setSp(k)} class=${"px-2 py-1 rounded text-xs font-bold "+(sp==k?"bg-amber-400 text-slate-900":"bg-slate-800 text-slate-300")}>${l}</button>`;
 const mvp=mvpOf(me.pl);
 return html`<div class="max-w-2xl mx-auto p-2 pb-8 space-y-2" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 64px)"}}>${Hub()}
  <div class="flex items-center justify-between text-xs"><span class="font-bold text-amber-300">${SE.br?brLabel():"GAME "+g.no+(c6?"/"+lim:"")} - ${fmt(g.t)}</span><span>Ring ${Math.min(r.ph+1,5)}/5 ${r.ph>=5?"(final)":(r.sh?"closing ":"shrink in ")+(r.sh?S[r.ph]-r.t:W[r.ph]-r.t)+"s"}</span><span>${alive}/${g.sq.length} alive</span><button onClick=${()=>setShowSt(true)} class="font-bold text-amber-300">Standings</button></div>${stModal}
  <div class="rounded-xl overflow-hidden border border-slate-700"><canvas ref=${cv} style=${{width:"100%",aspectRatio:"1/1"}}></canvas></div>
  ${g.t<60&&me.lm&&html`<div class="rounded-lg bg-slate-800 p-2 text-[11px]">Drop: <b style=${{color:ORG.c}}>${me.lm}</b> (${me.poi.n}) - ${me.cont} squad(s) on your structure, ${me.zone} in the zone.<details class="mt-1"><summary class="text-slate-400">Drop board</summary><div class="grid grid-cols-2 gap-x-2 text-[10px] text-slate-300">${g.sq.map(q=>html`<span class="truncate">${q.name}: ${q.lm}</span>`)}</div></details></div>`}
  <div class="flex items-center gap-1 flex-wrap">
   <button onClick=${()=>setPaused(!paused)} class="px-2 py-1 rounded bg-slate-800 text-xs font-bold flex items-center gap-1"><${Icon} n=${paused?"play":"pause"}/>${paused?"Play":"Pause"}</button>
   ${sb(1,"1x")}${sb(2,"2x")}${sb(4,"4x")}
   <button onClick=${inst} class="px-2 py-1 rounded bg-slate-800 text-xs font-bold flex items-center gap-1"><${Icon} n="ff"/>Instant</button>
   ${g.over&&html`<button onClick=${()=>setRep(true)} class="ml-auto px-2 py-1 rounded bg-amber-400 text-slate-900 text-xs font-bold">Coach Report</button>`}</div>
  ${!me.alive&&html`<div class="rounded bg-red-900/40 border border-red-700 text-xs p-2">Squad eliminated at #${me.place}. Sim continues. Use Instant to jump to the end.</div>`}
  <div class="grid grid-cols-3 gap-2">${me.pl.map(p=>html`<${Card} p=${p} s=${me}/>`)}</div>
  <div class="flex gap-1 overflow-x-auto pb-1">${chips.map(({s,p})=>html`<div class=${"shrink-0 rounded px-2 py-1 text-[11px] border "+(s.ours?"border-amber-400 bg-amber-400/10":"border-slate-700 bg-slate-800/60")}>#${rank.findIndex(x=>x.s==s)+1} ${s.name} <b>${p}</b>${s.alive?" \u25CF":""}</div>`)}</div>
  <div class="grid md:grid-cols-2 gap-2">
   <div class="rounded-lg bg-slate-900 border border-slate-700 p-2"><div class="text-xs font-bold flex items-center gap-1 mb-1 text-amber-300"><${Icon} n="radio"/>Coach's Comms Log</div><div class="h-36 overflow-y-auto text-[11px] space-y-0.5">${g.log.map(l=>html`<div><span class="text-slate-500">${fmt(l.t)}</span> <b class=${l.w=="IGL"?"text-yellow-300":l.w=="Fragger"?"text-cyan-300":"text-lime-300"}>${l.w}:</b> ${l.txt}</div>`)}</div></div>
   <div class="rounded-lg bg-slate-900 border border-slate-700 p-2"><div class="text-xs font-bold flex items-center gap-1 mb-1"><${Icon} n="target"/>Kill Feed</div><div class="h-36 overflow-y-auto text-[11px] space-y-0.5">${g.feed.map(l=>html`<div class=${l.o?"text-amber-300 font-semibold":"text-slate-300"}><span class="text-slate-500">${fmt(l.t)}</span> ${l.txt}</div>`)}</div></div></div>
  ${rep&&g.over&&html`<div class="fixed inset-0 z-50 bg-black/75 overflow-y-auto p-3" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 64px)",paddingBottom:"calc(env(safe-area-inset-bottom,0px) + 32px)"}}><div class="max-w-md mx-auto my-4 rounded-2xl bg-slate-900 border border-slate-600 p-4 space-y-3">
   <div class="flex items-center gap-2"><${Icon} n="trophy" c="w-6 h-6 text-amber-400"/><div><div class="text-[11px] tracking-widest text-amber-400">POST-MATCH COACH REPORT</div><div class="text-xl font-extrabold">Game ${g.no}: Placed #${me.place}</div><div class="text-[11px] text-slate-400">${me.place==1?"Won at "+fmt(g.t):"Eliminated at "+fmt(me.elimT)}</div></div></div>
   <div class="grid grid-cols-3 gap-2 text-center"><div class="rounded bg-slate-800 p-2"><div class="text-lg font-bold">#${me.place}</div><div class="text-[10px] text-slate-400">Placement</div></div><div class="rounded bg-slate-800 p-2"><div class="text-lg font-bold">${me.kills}</div><div class="text-[10px] text-slate-400">Kills</div></div><div class="rounded bg-slate-800 p-2"><div class="text-lg font-bold text-amber-300">${pts(me)}</div><div class="text-[10px] text-slate-400">Circuit Pts</div></div></div>
   <table class="w-full text-xs"><thead class="text-slate-400"><tr><th class="text-left">Player</th><th>Dmg</th><th>K</th><th>Dn</th><th>Rev</th></tr></thead><tbody>${me.pl.map(p=>html`<tr class="text-center border-t border-slate-800"><td class="text-left py-1" style=${{color:p.c}}>${p.n}${p==mvp?" \u2605 MVP":""}</td><td>${Math.round(p.dmg)}</td><td>${p.kills}</td><td>${p.knocks}</td><td>${p.rev}</td></tr>`)}</tbody></table>
   <div><div class="text-sm font-bold mb-1">Coaching Analysis</div><ul class="space-y-1.5 text-xs text-slate-300 list-disc pl-4">${analysis(g,{done,myRank,ctot}).map(t=>html`<li>${t}</li>`)}</ul></div>
   ${SE.br&&SE.br.note&&html`<div class="rounded bg-slate-800 p-2 text-[11px] text-amber-300">${SE.br.note}</div>`}
   <div class="text-[11px] text-slate-300">${c6?"Game "+hist.length+" of "+lim:"Finals"} / Circuit rank <b class="text-amber-300">#${myRank}</b> of 20 (${ctot} pts)</div>
   ${best&&html`<div class="grid grid-cols-4 gap-1 text-center">${[["Avg PPG",(total/hist.length).toFixed(1)],["Wins",hist.filter(h=>h.place==1).length],["Top-5s",hist.filter(h=>h.place<=5).length],["Best Game","G"+best.no+" ("+best.pts+")"]].map(([l,v])=>html`<div class="rounded bg-slate-800 py-1"><div class="text-xs font-bold">${v}</div><div class="text-[9px] text-slate-400">${l}</div></div>`)}</div>`}
   ${hist.length>1&&html`<div class="text-[11px] text-slate-400">Series: ${hist.map(h=>"G"+h.no+" #"+h.place+" ("+h.pts+")").join(" / ")} - Total ${total}</div>`}
   <div class="grid gap-2">${done?html`<div class="rounded-lg border border-amber-400 bg-amber-400/10 p-2 text-xs">${champ?champ+" crowned Champion! ":""}Final rank #${SE.rank} with ${ctot} Circuit Pts. Prize: +$${SE.prize}k.</div><button onClick=${()=>openDraft("off")} class="rounded-xl bg-amber-400 text-slate-900 font-extrabold py-2.5 text-sm">Off-Season / Transfer Window</button>`:html`<button onClick=${()=>{setNo(g.no+1);setRep(false);setScr("prep")}} class="rounded-xl bg-amber-400 text-slate-900 font-extrabold py-2.5 text-sm">Play Next Match (New Ring Pull)</button>`}<button onClick=${()=>setShowSt(true)} class="rounded-xl bg-slate-800 py-2.5 text-xs font-bold">View Standings</button>
   ${!done&&html`<button onClick=${()=>{setNo(g.no+1);go(g.no+1)}} class="rounded-xl bg-slate-800 py-2.5 text-xs font-bold">Rematch instantly with same plan</button>`}
   <button onClick=${()=>setRep(false)} class="text-xs text-slate-400 py-3 mb-2">View final map</button></div></div></div>`}
 </div>`}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
