// Usage: node tests/run.js season|bracket   (builds stubs + src/game.js + case into one temp file and runs it)
const fs=require('fs'),path=require('path'),cp=require('child_process');
const name=process.argv[2]||'season',root=path.join(__dirname,'..');
const game=fs.readFileSync(path.join(root,'src/game.js'),'utf8').replace(/ReactDOM\.createRoot\(.*\)\.render\(.*\);?\s*$/m,'');
const out=fs.readFileSync(path.join(__dirname,'stubs.js'),'utf8')+game+fs.readFileSync(path.join(__dirname,'cases',name+'.case.js'),'utf8');
const tmp=path.join(__dirname,'.tmp-'+name+'.js');fs.writeFileSync(tmp,out);
const r=cp.spawnSync(process.execPath,[tmp],{stdio:'inherit'});fs.unlinkSync(tmp);process.exit(r.status);
