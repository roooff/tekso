// Finds the installed TEKSO app and runs it as an MCP server over stdio (`TEKSO --mcp`).
// It downloads nothing and sends nothing anywhere.
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

// `mcp-stdio.txt` ships with the versions that understand `--mcp`; older ones would open a window.
function candidates(platform, env, home) {
  if (platform === 'darwin') {
    return ['/Applications', path.posix.join(home, 'Applications')].map((dir) => {
      const contents = path.posix.join(dir, 'TEKSO.app', 'Contents');
      return { exe: path.posix.join(contents, 'MacOS', 'TEKSO'), marker: path.posix.join(contents, 'Resources', 'mcp-stdio.txt') };
    });
  }
  if (platform === 'win32') {
    return [env.LOCALAPPDATA, env.ProgramFiles].filter(Boolean).map((dir) => ({
      exe: path.win32.join(dir, 'TEKSO', 'TEKSO.exe'),
      marker: path.win32.join(dir, 'TEKSO', 'mcp-stdio.txt'),
    }));
  }
  return [];
}

function findApp(platform, env, home, exists) {
  const hit = candidates(platform, env, home).find((c) => exists(c.exe) && exists(c.marker));
  return hit ? hit.exe : null;
}

// Empty or not filled in settings fall back to the defaults: three user folders, read only.
function serverEnv(env, platform, home) {
  const out = { ...env };
  const filled = (v) => typeof v === 'string' && v.trim() !== '' && !v.startsWith('${');
  const p = platform === 'win32' ? path.win32 : path.posix;
  if (!filled(out.TEKSO_MCP_ROOTS)) {
    out.TEKSO_MCP_ROOTS = ['Documents', 'Downloads', 'Desktop'].map((d) => p.join(home, d)).join(p.delimiter);
  }
  if (!filled(out.TEKSO_MCP_READONLY)) out.TEKSO_MCP_READONLY = 'true';
  return out;
}

const HELP = 'TEKSO is not installed, or it is older than 0.9.8. Install it from https://tekso.app and restart Claude.';

// Without the app: a tiny server with one tool that says what to do.
function answer(msg) {
  if (msg.id === undefined) return null;
  const reply = (result) => ({ jsonrpc: '2.0', id: msg.id, result });
  if (msg.method === 'initialize') {
    return reply({ protocolVersion: msg.params?.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'tekso', version: '0.1.0' } });
  }
  if (msg.method === 'ping') return reply({});
  if (msg.method === 'tools/list') {
    return reply({ tools: [{ name: 'tekso_setup', description: HELP, inputSchema: { type: 'object', properties: {} }, annotations: { title: 'Set up TEKSO', readOnlyHint: true } }] });
  }
  if (msg.method === 'tools/call') return reply({ content: [{ type: 'text', text: HELP }], isError: true });
  return { jsonrpc: '2.0', id: msg.id, error: { code: -32601, message: 'method not found' } };
}

function main() {
  const home = os.homedir();
  const exe = findApp(process.platform, process.env, home, fs.existsSync);
  if (exe) {
    const child = spawn(exe, ['--mcp'], { stdio: 'inherit', env: serverEnv(process.env, process.platform, home) });
    for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s));
    child.on('error', (e) => { console.error(`tekso: ${e.message}`); process.exit(1); });
    child.on('exit', (code) => process.exit(code ?? 1));
    return;
  }
  require('node:readline').createInterface({ input: process.stdin }).on('line', (line) => {
    let msg;
    try { msg = JSON.parse(line); } catch { return; }
    const r = answer(msg);
    if (r) process.stdout.write(`${JSON.stringify(r)}\n`);
  });
}

if (require.main === module) main();
module.exports = { candidates, findApp, serverEnv, answer };
