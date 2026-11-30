import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const script=new URL('./sync-repository-evidence.mjs',import.meta.url);
test('public allowlist, exact revisions, deterministic marker, missing documents and API errors',async()=>{
 const cwd=process.cwd(),argv=process.argv,originalFetch=globalThis.fetch;
 const dir=await mkdtemp(join(tmpdir(),'ops-doc-sync-'));
 const sha='a'.repeat(40),blob='b'.repeat(40);
 try{
  process.chdir(dir);
  await mkdir('src/data',{recursive:true});await mkdir('public');
  await writeFile('src/data/catalog.generated.json',JSON.stringify({products:[{name:'evalOps',repositoryUrl:'https://github.com/ops-universe/evalOps'},{name:'guardOps',repositoryUrl:null}]}));
  let requests=[],head=sha,fail=false;
  globalThis.fetch=async url=>{
   const path=new URL(url).pathname;requests.push(url);
   if(fail)return new Response('',{status:503});
   const row=(name,privateValue=false)=>({name,private:privateValue,owner:{login:'ops-universe'},default_branch:'main'});
   if(path==='/orgs/ops-universe/repos')return Response.json([row('evalOps'),row('guardOps'),row('automationOps',true),row('unknownOps')]);
   if(path==='/repos/ops-universe/evalOps/commits/main')return Response.json({sha:head,commit:{committer:{date:'2026-11-30T00:00:00Z'}}});
   if(path.endsWith('/contents/README.md'))return Response.json({type:'file',sha:blob,encoding:'base64',content:Buffer.from('public documentation').toString('base64'),size:20});
   return new Response('',{status:404});
  };
  async function run(mode,tag){process.argv=[argv[0],script.pathname,mode];await import(script.href+'?'+tag);}
  await run('--probe','one');const first=await readFile('public/repository-sync.json','utf8');
  assert.equal(requests.length,2);
  await run('--probe','two');assert.equal(await readFile('public/repository-sync.json','utf8'),first);
  head='c'.repeat(40);await run('--probe','three');assert.notEqual(await readFile('public/repository-sync.json','utf8'),first);
  await run('--collect','four');
  const result=JSON.parse(await readFile('src/data/repository-evidence.generated.json','utf8'));
  assert.deepEqual(Object.keys(result.repositories),['evalOps']);
  assert.equal(result.repositories.evalOps.commit,head);
  assert.equal(result.repositories.evalOps.files.length,1);
  assert.equal(result.repositories.evalOps.files[0].excerpt,'public documentation');
  assert.ok(requests.filter(x=>x.includes('/contents/')).every(x=>x.endsWith('?ref='+head)));
  fail=true;await assert.rejects(run('--probe','five'),/GitHub API 503/);
 }finally{globalThis.fetch=originalFetch;process.argv=argv;process.chdir(cwd);await rm(dir,{recursive:true,force:true});}
});
