// v0.8 Chunk 4 tests: Save Export/Import JSON round-trip, v3 import migration, corrupt JSON rejection.
let fails=0;const ok=(l,c)=>{console.log((c?"PASS ":"FAIL ")+l);if(!c)fails++};
const mkOrg=(o={})=>{Object.assign(ORG,freshOrg({name:"Export Org",c:"#22d3ee",mode:"season",region:"EU",...o}));ORG.own=[];ORG.bank=250;lockRoster([1,7,13])};

resetAll();setSeed(33);mkOrg();seriesReset();ACT.slot=0;persist("prep",1,newPrep(60));
const exported=exportSave();
ok("exportSave produces valid JSON with v4 and slot 0",exported.includes("Export Org")&&JSON.parse(exported).v==SV);

// Wipe storage and re-import
resetAll();
ok("After resetAll, store is empty",readSaves().slots.every(x=>x==null));
const impErr=importSave(exported);
ok("importSave restores exported saves with zero error",impErr===null&&readSaves().slots[0].org.name=="Export Org"&&readSaves().slots[0].org.region=="EU");

// Import an older v3 JSON export -> migrates cleanly
const v3=JSON.parse(exported);v3.v=3;delete v3.slots[0].org.world;delete v3.slots[0].se.ss.sr;
resetAll();
ok("importSave migrates v3 save JSON to v4 and backfills ORG.world",importSave(JSON.stringify(v3))===null&&Object.keys(readSaves().slots[0].org.world).length>=119);

// Reject garbage & invalid payloads without clobbering existing saves
ok("importSave rejects malformed JSON",typeof importSave("{bad")=="string");
ok("importSave rejects wrong structure",typeof importSave(JSON.stringify({slots:[]}))=="string");
ok("importSave rejects empty slots payload",typeof importSave(JSON.stringify({v:4,slots:[null,null,null]}))=="string");
ok("Existing valid save preserved after rejected imports",readSaves().slots[0].org.name=="Export Org");
resetAll();

console.log(fails?"FAILURES: "+fails:"ALL CHECKS PASSED");process.exitCode=fails?1:0;
