import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {build,archive} from './build-release.mjs';
import {buildNpmPackages} from './build-npm-packages.mjs';
import {verifyArchive,verifyRelease} from './verify-release.mjs';
test('真实 ZIP 逐资源和 npm 字节核验，篡改清单资源或 npm 副本被拒绝',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'atoll-verify-')),sdk=path.join(root,'sdk');
 for(const name of ['node/plugin.mjs','browser/bridge.js']){
  const file=path.join(sdk,name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,'synthetic-sdk');
 }
 const result=build({out:path.join(root,'build'),sdk,only:'feishu'});
 const npm=path.join(root,'npm');await buildNpmPackages({dist:result.dist,out:npm,only:'feishu'});
 assert.equal(verifyRelease({dist:result.dist,npm}).plugins[0].id,'atoll.feishu');
 fs.appendFileSync(path.join(npm,'feishu/feishu.atoll-plugin'),'modified');
 assert.throws(()=>verifyRelease({dist:result.dist,npm}),/npm/);
 const staged=path.join(root,'build/staged/feishu');
 fs.appendFileSync(path.join(staged,'plugins/feishu/page.js'),'modified');
 assert.throws(()=>verifyArchive(archive(staged)),/摘要/);
});

// 2.3.8 的回归：SDK 里的控制字符范围被导出成 caret 记法后，摘要全部正确但宿主解析即崩。
test('包内 ES 模块语法错误在发行校验阶段被拒绝',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'atoll-verify-')),sdk=path.join(root,'sdk');
 for(const name of ['node/plugin.mjs','browser/bridge.js']){
  const file=path.join(sdk,name);fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,name==='node/plugin.mjs'?'export const re=/[^@-^_\\u007f-^_]/;\n':'synthetic-bridge');
 }
 const result=build({out:path.join(root,'build'),sdk,only:'feishu'});
 assert.throws(()=>verifyArchive(archive(path.join(root,'build/staged/feishu'))),/语法错误/);
});

test('Magpie 发行包混入 patches/tools/fixtures 等非运行时目录时被校验拒绝',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'atoll-verify-magpie-')),sdk=path.join(root,'sdk');
 for(const name of ['node/plugin.mjs','browser/bridge.js']){
  const file=path.join(sdk,name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,'export const ok = true;\n');
 }
 const magpie=path.join(root,'magpie.exe');fs.writeFileSync(magpie,'synthetic-binary');
 const result=build({out:path.join(root,'build'),sdk,magpie,only:'magpie',version:'3.1.1'});
 assert.equal(verifyRelease({dist:result.dist}).plugins[0].id,'atoll.magpie');
 const staged=path.join(root,'build/staged/magpie');
 const leak=path.join(staged,'plugins/magpie/patches/leak.patch');
 fs.mkdirSync(path.dirname(leak),{recursive:true});
 fs.writeFileSync(leak,'leaked patch');
 const manifestPath=path.join(staged,'plugin.json');
 const manifest=JSON.parse(fs.readFileSync(manifestPath,'utf8'));
 manifest.files['plugins/magpie/patches/leak.patch']=createHash('sha256').update('leaked patch').digest('hex');
 fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2)+'\n');
 assert.throws(()=>verifyArchive(archive(staged)),/非运行时目录/);
});
