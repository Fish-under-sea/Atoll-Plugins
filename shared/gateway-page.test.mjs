import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const flush=()=>new Promise(resolve=>setImmediate(resolve));
function fixture() {
 const ids=['state','connection','executable','port','error','start','stop','open','form','refresh','settings','configuration'];
 const elements=Object.fromEntries(ids.map(id=>[id,{value:'',textContent:'',hidden:false,disabled:false,listeners:{},attributes:{},
  addEventListener(type,callback){this.listeners[type]=callback},setAttribute(name,value){this.attributes[name]=value},focus(){this.focused=true},querySelector(){return elements.save}}]));
 elements.configuration.hidden=true;
 elements.save={};let row={state:'stopped',executable:'C:/service.exe',port:3425,url:null,error:null},fail=false;
 const calls=[],timers=[];
 const context={document:{getElementById:id=>elements[id],body:{dataset:{}}},
  setTimeout:callback=>{timers.push(callback);return timers.length},clearTimeout(){},
  Atoll:{call:async(method,params)=>{
   calls.push({method,params});if(fail&&method==='gateway.save')throw Error('保存失败');
   return row;
  }}};
 vm.runInNewContext(fs.readFileSync(new URL('./gateway-page.js',import.meta.url),'utf8'),context);
 return {elements,calls,timers,row:value=>{row=value},fail:()=>{fail=true}};
}
test('后台刷新和保存失败保留未保存的路径及端口',async()=>{
 const f=fixture();await flush();
 f.elements.executable.value='D:/中文 路径/service.exe';f.elements.port.value='4567';
 f.elements.form.listeners.input();
 f.elements.refresh.onclick();await flush();
 assert.equal(f.elements.executable.value,'D:/中文 路径/service.exe');
 f.fail();f.elements.form.listeners.submit({preventDefault(){}});await flush();
 assert.equal(f.elements.port.value,'4567');assert.equal(f.elements.error.textContent,'保存失败');
 assert.equal(f.calls.at(-1).params.executable,'D:/中文 路径/service.exe');
});
test('启动中允许请求停止，运行状态定时复核以发现进程退出',async()=>{
 const f=fixture();await flush();
 f.row({state:'starting',executable:'C:/service.exe',port:3425,url:null});
 f.elements.refresh.onclick();await flush();
 assert.equal(f.elements.stop.hidden,false);assert.equal(f.elements.stop.disabled,false);
 f.row({state:'running',executable:'C:/service.exe',port:3425,url:'http://127.0.0.1:3425/?k=synthetic'});
 f.elements.refresh.onclick();await flush();
 assert.ok(f.calls.some(row=>row.method==='gateway.open'));assert.ok(f.timers.length>0);
 f.row({state:'error',executable:'C:/service.exe',port:3425,url:null,error:'服务进程已退出'});
 f.timers.at(-1)();await flush();
 assert.equal(f.elements.state.textContent,'服务异常');assert.equal(f.elements.start.disabled,false);
});

test('gateway-page 转发 Atoll.theme 并同步 magpieGlassOn 与透明 CSS 规则', async () => {
 let onTheme = null;
 const calls = [];
 const elements = Object.fromEntries(
  ['state', 'connection', 'executable', 'port', 'error', 'start', 'stop', 'open', 'form', 'refresh', 'settings', 'configuration']
   .map((id) => [id, { value: '', textContent: '', hidden: false, disabled: false, listeners: {}, attributes: {},
    addEventListener(type, cb) { this.listeners[type] = cb; }, setAttribute(k, v) { this.attributes[k] = v; }, focus() {}, querySelector() { return { disabled: false }; } }]),
 );
 const docEl = { dataset: {} };
 const row = { state: 'running', executable: 'C:/magpie.exe', port: 3425, url: 'http://127.0.0.1:3425/', error: null, magpieGlassOn: true };
 const context = {
  document: { getElementById: (id) => elements[id], documentElement: docEl, body: { dataset: {} } },
  setTimeout: () => 1, clearTimeout() {},
  Atoll: {
   theme: { onChange(fn) { onTheme = fn; } },
   call: async (method, params) => {
    calls.push({ method, params });
    if (method === 'gateway.view') return structuredClone(row);
    return structuredClone(row);
   },
  },
 };
 const source = fs.readFileSync(new URL('./gateway-page.js', import.meta.url), 'utf8');
 vm.runInNewContext(source, context, { filename: 'gateway-page.js' });
 await flush();

 assert.equal(docEl.dataset.magpieGlass, '1', 'magpieGlassOn=true 时设置 data-magpie-glass=1');
 assert.equal(typeof onTheme, 'function', '订阅了 Atoll.theme.onChange');
 const snap = { dockMode: 'glass', appearance: { glass: { enabled: true, cardOp: 22 } } };
 onTheme(snap);
 onTheme(structuredClone(snap));
 await flush();
 assert.equal(calls.filter((c) => c.method === 'gateway.theme').length, 1, '相同快照不重复推送 gateway.theme');
 assert.deepEqual(calls.find((c) => c.method === 'gateway.theme').params, snap);

 const css = fs.readFileSync(new URL('./gateway-page.css', import.meta.url), 'utf8');
 assert.match(css, /:root\[data-dock-glass="1"\][^\{]*:root\[data-magpie-glass="1"\][^\{]*\{[^}]*background:\s*transparent/);
 assert.match(css, /@media\s*\(prefers-reduced-transparency:\s*reduce\),\s*\(forced-colors:\s*active\)/);
});
