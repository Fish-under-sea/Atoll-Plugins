import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {buildNpmPackages} from './build-npm-packages.mjs';
test('已有输出被拒绝，不递归删除源码或旧构建',async()=>{
 const out=fs.mkdtempSync(path.join(os.tmpdir(),'atoll-npm-preserve-'));
 fs.writeFileSync(path.join(out,'keep.txt'),'keep');
 await assert.rejects(buildNpmPackages({dist:out,out}));
 assert.equal(fs.readFileSync(path.join(out,'keep.txt'),'utf8'),'keep');
});

test('按指定版本仅生成 Magpie npm 补丁包',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'atoll-npm-magpie-')),dist=path.join(root,'dist'),source=path.join(root,'source'),out=path.join(root,'out');
 fs.mkdirSync(dist);fs.mkdirSync(path.join(source,'licenses'),{recursive:true});
 fs.writeFileSync(path.join(dist,'magpie.atoll-plugin'),'synthetic');
 for(const name of ['LICENSE','THIRD_PARTY_NOTICES.md','licenses/Magpie.txt'])fs.writeFileSync(path.join(source,name),'synthetic');
 const result=await buildNpmPackages({dist,out,sourceRoot:source,version:'3.0.1',only:'magpie'});
 assert.deepEqual(result.packages.map(p=>p.id),['magpie']);
 const manifest=JSON.parse(fs.readFileSync(path.join(out,'magpie/package.json')));
 assert.equal(manifest.version,'3.0.1');assert.match(manifest.homepage,/v3\.0\.1$/);
 assert.match(fs.readFileSync(path.join(out,'magpie/README.md'),'utf8'),/magpie@3\.0\.1/);
 assert.deepEqual(fs.readdirSync(out),['magpie']);
});

test('按插件生成独立 npm 包，不带其他插件资源', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'atoll-npm-packages-'));
  const dist = path.join(root, 'dist');
  const source = path.join(root, 'source');
  const out = path.join(root, 'npm');
  fs.mkdirSync(dist, {recursive: true});
  fs.mkdirSync(path.join(source, 'licenses'), {recursive: true});
  for (const id of ['feishu', 'clash', 'magpie', 'linkdown']) fs.writeFileSync(path.join(dist, `${id}.atoll-plugin`), `${id} archive`);
  fs.writeFileSync(path.join(dist, 'stable.json'), JSON.stringify({schema: 1, plugins: ['atoll.feishu', 'atoll.clash', 'atoll.magpie', 'atoll.linkdown'].map(id => ({id, version: '3.0.0'}))}));
  fs.writeFileSync(path.join(source, 'LICENSE'), 'MIT');
  fs.writeFileSync(path.join(source, 'THIRD_PARTY_NOTICES.md'), 'notices');
  fs.writeFileSync(path.join(source, 'licenses', 'mihomo.txt'), 'license');
  fs.writeFileSync(path.join(source, 'licenses', 'Magpie.txt'), 'license');
  for (const name of ['linkdown-gpl.txt', 'ffmpeg-gpl.txt', 'yt-dlp.txt']) fs.writeFileSync(path.join(source, 'licenses', name), 'license');
  await buildNpmPackages({dist, out, sourceRoot: source});
  const packageRoot = path.join(out, 'feishu');
  const manifest = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json')));
  assert.equal(manifest.name, '@fish-under-sea/atoll-plugin-feishu');
  assert.equal(manifest.version, '3.0.0');
  assert.equal(fs.readFileSync(path.join(packageRoot, 'feishu.atoll-plugin'), 'utf8'), 'feishu archive');
  assert.equal(fs.existsSync(path.join(packageRoot, 'clash.atoll-plugin')), false);
  assert.equal(fs.existsSync(path.join(packageRoot, 'bin', 'install.mjs')), true);
  const readme = fs.readFileSync(path.join(packageRoot, 'README.md'), 'utf8');
  assert.match(readme, /作者：WTStarMark、FISH。/);
  assert.ok(!readme.includes('维护者'));
  assert.equal(fs.existsSync(path.join(out, 'linkdown')), false);
  await assert.rejects(buildNpmPackages({dist, out: path.join(root, 'npm-linkdown'), sourceRoot: source, version: '3.0.0', only: 'linkdown'}), /npm 暂缓/);
});

test('发行目录里版本不一致时直接拒绝，不产出半个包', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'atoll-npm-version-'));
  const dist = path.join(root, 'dist');
  const source = path.join(root, 'source');
  const out = path.join(root, 'npm');
  fs.mkdirSync(dist, {recursive: true});
  fs.mkdirSync(path.join(source, 'licenses'), {recursive: true});
  for (const id of ['feishu', 'clash', 'magpie']) fs.writeFileSync(path.join(dist, `${id}.atoll-plugin`), `${id} archive`);
  fs.writeFileSync(path.join(source, 'LICENSE'), 'MIT');
  fs.writeFileSync(path.join(source, 'THIRD_PARTY_NOTICES.md'), 'notices');
  fs.writeFileSync(path.join(source, 'licenses', 'mihomo.txt'), 'license');
  fs.writeFileSync(path.join(source, 'licenses', 'Magpie.txt'), 'license');
  fs.writeFileSync(path.join(dist, 'stable.json'), JSON.stringify({schema: 1, plugins: [{id: 'atoll.feishu', version: '3.0.1'}, {id: 'atoll.clash', version: '3.0.0'}]}));
  await assert.rejects(buildNpmPackages({dist, out, sourceRoot: source}), /版本不一致/);
  assert.equal(fs.existsSync(out), false, '拒绝时连输出目录都不该出现');
});
