#!/usr/bin/env node
// Node orchestrator to start web (Vite), Electron, and Expo in parallel
const { spawn } = require('child_process');
const path = require('path');

function spawnCmd(cmd, args, opts = {}) {
  const p = spawn(cmd, args, { stdio: 'inherit', shell: true, ...opts });
  p.on('error', (err) => console.error(`[start-all] ${cmd} ${args.join(' ')}:`, err));
  return p;
}

const root = process.cwd();

// Start web (Vite) on root
const web = spawnCmd('npm', ['run', 'dev', '--', '--host', '0.0.0.0'], { cwd: root });

// Start Electron
const electronPath = path.join(root, 'electron-app');
const electronProc = spawnCmd('npm', ['start'], { cwd: electronPath });

// Start Expo
const expoPath = path.join(root, 'expo-app');
const expoProc = spawnCmd('npm', ['start'], { cwd: expoPath });

// Graceful shutdown
function shutdown() {
  [web, electronProc, expoProc].forEach((p) => {
    try { p.kill(); } catch (e) { /* ignore */ }
  });
  process.exit(0);
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
