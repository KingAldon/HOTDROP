// Optional offline mode: after `npm i`, copies React/ReactDOM/htm UMD builds into ./vendor and rewrites index.html.
// Tailwind still uses the Play CDN (needs internet) unless you add the Tailwind CLI (see AGENTS.md "Next steps").
const fs=require('fs'),p=require('path');const v=p.join(__dirname,'..','vendor');fs.mkdirSync(v,{recursive:true});
const nm=p.join(__dirname,'..','node_modules');
fs.copyFileSync(p.join(nm,'react/umd/react.production.min.js'),p.join(v,'react.js'));
fs.copyFileSync(p.join(nm,'react-dom/umd/react-dom.production.min.js'),p.join(v,'react-dom.js'));
fs.copyFileSync(p.join(nm,'htm/dist/htm.js'),p.join(v,'htm.js'));
let h=fs.readFileSync(p.join(__dirname,'..','index.html'),'utf8');
h=h.replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/react@18\.3\.1\/umd\/react\.production\.min\.js/,'vendor/react.js').replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/react-dom@18\.3\.1\/umd\/react-dom\.production\.min\.js/,'vendor/react-dom.js').replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/htm@3\.1\.1\/dist\/htm\.js/,'vendor/htm.js');
fs.writeFileSync(p.join(__dirname,'..','index.html'),h);console.log('vendored; index.html updated');
