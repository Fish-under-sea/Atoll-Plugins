const $ = id => document.getElementById(id);
let busy = false, timer, opened = '', last = null, dirty = false;
const states = { unconfigured: '等待配置', stopped: '已停止', starting: '正在启动', stopping: '正在停止', running: '运行中', error: '服务异常' };
const phases = { 'prepare-data': '正在准备资料', 'prepare-settings': '正在准备设置', 'verify-binary': '正在校验运行文件', 'start-process': '正在等待服务就绪' };
function render(row) {
 last = row;
 const running = row.state === 'running';
 document.body.dataset.running = String(running);
 if (document.documentElement?.dataset) {
  if (row.magpieGlassOn === true) document.documentElement.dataset.magpieGlass = '1';
  else delete document.documentElement.dataset.magpieGlass;
 }
 $('state').textContent = (row.state === 'starting' && phases[row.phase]) || states[row.state] || row.state;
 $('connection').textContent = running ? `127.0.0.1:${row.port}` : '';
 if (!dirty) { $('executable').value = row.executable; $('port').value = row.port; }
 $('error').textContent = row.error || '';
 const locked = busy || ['starting','stopping'].includes(row.state);
 $('start').hidden = running;
 $('start').disabled = locked || !row.executable;
 $('stop').hidden = !running && !['starting','stopping','error'].includes(row.state);
 $('stop').disabled = busy || row.state === 'stopping';
 $('open').disabled = locked || !running;
 $('executable').disabled = locked || running;
 $('port').disabled = locked || running;
 $('form').querySelector('button').disabled = locked || running;
 clearTimeout(timer);
 if (['starting','stopping','running'].includes(row.state)) timer = setTimeout(() => run('gateway.view'), 1500);
 if (!running) opened = '';
 if (running && opened !== row.url) {
  opened = row.url;
  void Atoll.call('gateway.open').catch(error => { opened = ''; $('error').textContent = error.message; });
 }
}
async function run(method, params = {}) {
 if (busy) return;
 busy = true;
 if (last) render(last);
 try { const row = await Atoll.call(method, params); busy = false; if (method === 'gateway.save') dirty = false; if (method !== 'gateway.open') render(row); }
 catch (error) { busy = false; if (last) render(last); $('error').textContent = error.message; }
 finally { busy = false; if (last) { $('refresh').disabled = false; } }
}
$('form').addEventListener('submit', event => { event.preventDefault(); void run('gateway.save', { executable: $('executable').value.trim(), port: Number($('port').value) }); });
$('form').addEventListener('input', () => { dirty = true; });
for (const action of ['start', 'stop', 'open']) $(action).onclick = () => run(`gateway.${action}`);
$('settings').onclick = () => { const expanded = $('configuration').hidden; $('configuration').hidden = !expanded; $('settings').setAttribute('aria-expanded', String(expanded)); };
$('refresh').onclick = () => { opened = ''; void run('gateway.view'); };
// 转发宿主 Atoll 主题给支持 gateway.theme 的插件（供跨源服务页面如 Magpie 实现「跟随」），旧插件静默忽略。
let lastDockThemeSig = '';
if (typeof Atoll?.theme?.onChange === 'function') {
 Atoll.theme.onChange(theme => {
  let sig = '';
  try { sig = JSON.stringify(theme); } catch { return; }
  if (!sig || sig === lastDockThemeSig) return;
  lastDockThemeSig = sig;
  void Atoll.call('gateway.theme', theme).catch(() => {});
 });
}
void run('gateway.view');
