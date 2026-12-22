const $ = id => document.getElementById(id)
let expanded = false
let busy = false

function paint(view = {}) {
  expanded = view.expanded === true
  $('island').dataset.expanded = String(expanded)
  $('capsule').setAttribute('aria-expanded', String(expanded))
  $('panel').hidden = !expanded
  $('status').textContent = view.status || (view.running ? '连接中' : '未启动')
  $('transcript').textContent = String(view.text || '').trim()
  $('live').textContent = view.live ? '麦克风开' : '麦克风关'
  $('status-dot').dataset.online = String(view.connected === true)
  $('detail').textContent = view.connected ? 'Windows 原生会话已连接' : (view.error || 'Windows 原生会话')
  $('error').textContent = view.error || ''
}

async function call(method, params) {
  if (busy && method !== 'miniskydive.view') return
  if (method !== 'miniskydive.view') busy = true
  try { paint(await Atoll.call(method, params)) }
  catch (error) { $('error').textContent = error?.message || '操作失败' }
  finally { busy = false }
}

$('capsule').onclick = () => void call('miniskydive.togglePanel')
$('mic').onclick = () => void call('miniskydive.toggleMic')
$('stop').onclick = () => void call('miniskydive.stopTask')
$('start').onclick = () => void call('miniskydive.start')
$('choose').onclick = () => void call('miniskydive.chooseRoot')
$('command').onsubmit = event => {
  event.preventDefault()
  const text = $('text').value.trim()
  if (!text) return
  $('text').value = ''
  void call('miniskydive.submit', {text})
}

void call('miniskydive.view')
setInterval(() => void call('miniskydive.view'), 1500)
