import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import net from 'node:net';
import {createPlugin} from './sdk.mjs';

const PLUGIN_ID = 'atoll.miniskydive';
const LOCAL_HOST = '127.0.0.1';
const DEFAULT_BRAIN_PORT = 8790;
const DEFAULT_CONFIG = 'miniskydive.json';

let context;
let panel;
let config = {};
let runtime = null;
let keepAliveHeld = false;
let view = {
  running: false,
  connected: false,
  live: false,
  status: '未启动',
  text: '',
  expanded: false,
  error: '',
};

function pluginError(code, message) {
  const error = Error(message);
  error.code = code;
  return error;
}

function isWindowsPath(value) {
  return /^[a-z]:[\\/]/i.test(value) || /^\\\\/.test(value);
}

function normalizeRoot(value) {
  const root = String(value ?? '').trim().replace(/[\\/]$/, '');
  if (!root || !isWindowsPath(root) || root.length > 320) throw pluginError('MINISKYDIVE_PATH_INVALID', 'MiniSkydive 目录无效');
  return root;
}

function candidates() {
  const local = process.env.LOCALAPPDATA || '';
  return [
    config.root,
    process.env.MINISKYDIVE_ROOT,
    local ? path.join(local, 'Programs', 'MiniSkydive') : '',
    local ? path.join(local, 'MiniSkydive') : '',
  ].filter(Boolean).map(value => String(value).replace(/[\\/]$/, ''));
}

function resolveRoot() {
  for (const candidate of candidates()) {
    const python = path.join(candidate, '.venv', 'Scripts', 'pythonw.exe');
    const pythonFallback = path.join(candidate, '.venv', 'Scripts', 'python.exe');
    const client = path.join(candidate, 'windows', 'miniskydive_win.py');
    if (existsSync(client) && (existsSync(python) || existsSync(pythonFallback))) return candidate;
  }
  throw pluginError('MINISKYDIVE_NOT_FOUND', '找不到 MiniSkydive。请在设置里选择 MiniSkydive 安装目录');
}

function pythonPath(root) {
  const pythonw = path.join(root, '.venv', 'Scripts', 'pythonw.exe');
  return existsSync(pythonw) ? pythonw : path.join(root, '.venv', 'Scripts', 'python.exe');
}

function spawnHidden(file, args, cwd) {
  const child = spawn(file, args, {
    cwd,
    windowsHide: true,
    stdio: 'ignore',
  });
  child.once('error', error => { view.error = `MiniSkydive 进程启动失败：${error.message.slice(0, 120)}`; });
  return child;
}

function allocatePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, LOCAL_HOST, () => {
      const address = server.address();
      const port = typeof address === 'object' && address ? address.port : 0;
      server.close(error => error ? reject(error) : resolve(port));
    });
  });
}

async function health(port) {
  try {
    const response = await fetch(`http://${LOCAL_HOST}:${port}/health`, {signal: AbortSignal.timeout(700)});
    return response.ok;
  } catch {
    return false;
  }
}

async function waitHealth(port) {
  for (let i = 0; i < 40; i += 1) {
    if (await health(port)) return true;
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  return false;
}

function controlQuery(port, request) {
  return new Promise((resolve, reject) => {
    let buffer = '';
    let settled = false;
    const socket = net.createConnection({host: LOCAL_HOST, port}, () => {
      socket.setTimeout(1800);
      socket.write(`${JSON.stringify(request)}\n`);
    });
    const finish = (error, value) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      error ? reject(error) : resolve(value);
    };
    socket.on('data', chunk => {
      buffer += chunk.toString('utf8');
      const line = buffer.split('\n', 1)[0];
      if (!line) return;
      try { finish(null, JSON.parse(line)); } catch (error) { finish(error); }
    });
    socket.once('error', error => finish(error));
    socket.once('timeout', () => finish(Error('MiniSkydive 控制通道超时')));
  });
}

async function readConfig() {
  try { config = JSON.parse(await context.storage.read('config', DEFAULT_CONFIG) || '{}'); } catch { config = {}; }
}

async function saveConfig() {
  await context.storage.write('config', DEFAULT_CONFIG, `${JSON.stringify(config)}\n`);
}

async function setKeepAlive(on) {
  if (!context?.dock?.keepAlive || keepAliveHeld === on) return;
  try {
    await context.dock.keepAlive(on);
    keepAliveHeld = on;
  } catch (error) {
    if (on) view.error = error?.message || '无法让 Atoll 主岛保持常驻';
  }
}

async function openPanel() {
  if (panel) return panel;
  panel = await context.windows.open({
    key: 'island',
    page: 'main',
    title: 'MiniSkydive',
    width: 'dock',
    maxWidth: 440,
    height: view.expanded ? 360 : 44,
    anchor: 'dock-bottom',
    anchorBase: 'capsule',
    offsetY: 8,
    zOrder: 'above-dock',
    transparent: true,
    hitTest: 'opaque',
    hitRects: [[0, 0, 440, view.expanded ? 360 : 44]],
  });
  return panel;
}

async function updatePanel() {
  if (!panel) return;
  await context.windows.update(panel, {
    height: view.expanded ? 360 : 44,
    hitRects: [[0, 0, 440, view.expanded ? 360 : 44]],
  });
}

async function stopRuntime() {
  if (!runtime) return;
  const current = runtime;
  runtime = null;
  try { await controlQuery(current.controlPort, {action: 'quit'}); } catch { /* client may already be gone */ }
  if (current.client) {
    await new Promise(resolve => setTimeout(resolve, 300));
    try { current.client.kill(); } catch { /* already exited */ }
  }
  if (current.ownedBrain) {
    try {
      await fetch(`http://${LOCAL_HOST}:${current.brainPort}/v1/shutdown`, {method: 'POST', signal: AbortSignal.timeout(1000)});
    } catch { /* shutdown endpoint may close before replying */ }
    try { current.brain.kill(); } catch { /* already exited */ }
  }
  view = {...view, running: false, connected: false, live: false, status: '已停止', text: ''};
}

async function ensureRuntime() {
  if (runtime) {
    try {
      const current = await controlQuery(runtime.controlPort, {action: 'status'});
      if (current?.ok) {
        view = {...view, running: true, connected: current.connected === true, live: current.live === true, status: current.status || view.status, text: current.text || '', error: ''};
        return view;
      }
    } catch { /* restart below */ }
    await stopRuntime();
  }
  const root = resolveRoot();
  const python = pythonPath(root);
  let brainPort = Number(config.brainPort) || DEFAULT_BRAIN_PORT;
  const existingBrain = await health(brainPort);
  let brain = null;
  let ownedBrain = false;
  if (!existingBrain) {
    if (brainPort === DEFAULT_BRAIN_PORT) brainPort = await allocatePort();
    brain = spawnHidden(python, ['-m', 'skydive_agent.cli', 'serve', '--config', path.join(root, 'config.toml'), '--target', 'windows', '--live', '--host', LOCAL_HOST, '--port', String(brainPort)], root);
    ownedBrain = true;
    if (!await waitHealth(brainPort)) {
      try { brain.kill(); } catch { /* already exited */ }
      throw pluginError('MINISKYDIVE_BRAIN_FAILED', 'MiniSkydive 后台未能启动');
    }
  }
  const controlPort = await allocatePort();
  const client = spawnHidden(python, [path.join(root, 'windows', 'miniskydive_win.py'), '--url', `ws://${LOCAL_HOST}:${brainPort}/v1/session`, '--headless', '--control-port', String(controlPort)], root);
  runtime = {root, brainPort, controlPort, brain, client, ownedBrain};
  let status = null;
  for (let i = 0; i < 40; i += 1) {
    try {
      status = await controlQuery(controlPort, {action: 'status'});
      if (status?.ok) break;
    } catch { /* client is still starting */ }
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  if (!status?.ok) {
    await stopRuntime();
    throw pluginError('MINISKYDIVE_CLIENT_FAILED', 'MiniSkydive Windows 会话未能启动');
  }
  config.root = root;
  config.brainPort = brainPort;
  await saveConfig();
  view = {...view, running: true, connected: status.connected === true, live: status.live === true, status: status.status || 'Listening', text: status.text || '', error: ''};
  return view;
}

async function refreshView() {
  if (!runtime) return view;
  try {
    const status = await controlQuery(runtime.controlPort, {action: 'status'});
    if (status?.ok) view = {...view, running: true, connected: status.connected === true, live: status.live === true, status: status.status || view.status, text: status.text || '', error: ''};
  } catch {
    view = {...view, running: false, connected: false, status: '离线'};
  }
  return view;
}

createPlugin({
  id: PLUGIN_ID,
  activate: async nextContext => {
    context = nextContext;
    await readConfig();
    await setKeepAlive(true);
    context.windows.onEvent(event => {
      if (event.event === 'closed' && event.handle === panel) panel = null;
    });
    await openPanel();
    try { await ensureRuntime(); } catch (error) { view = {...view, error: error.message || 'MiniSkydive 尚未配置'}; }
  },
  deactivate: async () => {
    await stopRuntime();
    await setKeepAlive(false);
    if (panel) { try { await context.windows.close(panel); } catch { /* host is already closing */ } }
    panel = null;
    keepAliveHeld = false;
    context = null;
  },
  commands: {
    'plugin.health': async () => {
      const current = await refreshView();
      return {ready: current.running === true && current.connected === true, detail: current.error || current.status};
    },
    'miniskydive.view': async () => refreshView(),
    'miniskydive.start': async () => { await ensureRuntime(); return refreshView(); },
    'miniskydive.stop': async () => { await stopRuntime(); return view; },
    'miniskydive.submit': async ({text}) => {
      await ensureRuntime();
      const result = await controlQuery(runtime.controlPort, {action: 'text', text});
      if (!result?.ok) throw pluginError('MINISKYDIVE_CONTROL_FAILED', result?.error || '无法提交文本');
      return refreshView();
    },
    'miniskydive.stopTask': async () => {
      await ensureRuntime();
      const result = await controlQuery(runtime.controlPort, {action: 'stop'});
      if (!result?.ok) throw pluginError('MINISKYDIVE_CONTROL_FAILED', result?.error || '无法停止任务');
      return refreshView();
    },
    'miniskydive.toggleMic': async () => {
      await ensureRuntime();
      const result = await controlQuery(runtime.controlPort, {action: 'live.toggle'});
      if (!result?.ok) throw pluginError('MINISKYDIVE_CONTROL_FAILED', result?.error || '无法切换麦克风');
      return refreshView();
    },
    'miniskydive.togglePanel': async () => {
      view = {...view, expanded: !view.expanded};
      await updatePanel();
      return view;
    },
    'miniskydive.chooseRoot': async () => {
      const result = await context.dialogs.chooseFolder({title: '选择 MiniSkydive 安装目录'});
      if (!result?.dir) return refreshView();
      config.root = normalizeRoot(result.dir);
      await saveConfig();
      await stopRuntime();
      try { await ensureRuntime(); } catch (error) { view = {...view, error: error.message || 'MiniSkydive 尚未配置'}; }
      return refreshView();
    },
  },
});
