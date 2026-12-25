// Standalone 30-save Replayability Audit CLI for HOTDROP
// Delegates to tests/run.js v14_replay so there is zero duplicated test logic.
const path = require('path');
const cp = require('child_process');
const runner = path.join(__dirname, '..', 'tests', 'run.js');
const res = cp.spawnSync(process.execPath, [runner, 'v14_replay'], { stdio: 'inherit' });
process.exit(res.status == null ? 1 : res.status);
