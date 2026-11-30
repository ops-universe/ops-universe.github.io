import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const catalog=JSON.parse(await readFile('src/data/catalog.generated.json','utf8'));
const allowed=new Set([...catalog.products.filter(p=>p.repositoryUrl!==null).map(p=>p.name),'ops-template','ops-standards','ops-cli','ops-ui','.github','automationOps','blogOps']);
const token=process.env.GITHUB_TOKEN;
async function api(path,missing=false){
 const r=await fetch('https://api.github.com'+path,{headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'ops-universe-doc-sync',...(token?{Authorization:'Bearer '+token}:{})},signal:AbortSignal.timeout(20000)});
 if(r.status===404&&missing)return null;
 if(!r.ok)throw Error('GitHub API '+r.status+' '+path);
 return r.json();
}
const repos=[];
for(let page=1;;page++){
 const batch=await api('/orgs/ops-universe/repos?type=public&per_page=100&page='+page);
 repos.push(...batch.filter(r=>r.private===false&&r.owner?.login==='ops-universe'&&allowed.has(r.name)&&!r.archived));
 if(batch.length<100)break;
 if(page>=20)throw Error('Repository pagination limit');
}
const paths=['README.md','ROADMAP.md','CHANGELOG.md','docs/status/IMPLEMENTATION-STATUS.md'];
const records={};
for(const r of repos.sort((a,b)=>a.name.localeCompare(b.name))){
 const root='/repos/ops-universe/'+encodeURIComponent(r.name);
 const commit=await api(root+'/commits/'+encodeURIComponent(r.default_branch));
 if(!/^[a-f0-9]{40}$/.test(commit.sha))throw Error('Invalid commit SHA');
 const files=[];
 for(const path of paths){
  const f=await api(root+'/contents/'+path+'?ref='+commit.sha,true);
  if(!f||f.type!=='file'||! /^[a-f0-9]{40}$/.test(f.sha))continue;
  const text=f.encoding==='base64'&&typeof f.content==='string'&&f.size<=262144?Buffer.from(f.content,'base64').toString('utf8'):'';
  files.push({path,sha:f.sha,excerpt:text.slice(0,12000),url:'https://github.com/ops-universe/'+r.name+'/blob/'+commit.sha+'/'+path});
 }
 records[r.name]={commit:commit.sha,date:commit.commit?.committer?.date??null,files};
}
const manifest={schemaVersion:1,repositories:records};
const digest=createHash('sha256').update(JSON.stringify(manifest)).digest('hex');
await writeFile('src/data/repository-evidence.generated.json',JSON.stringify({...manifest,digest},null,2)+'\n');
await writeFile('public/repository-sync.json',JSON.stringify({schemaVersion:1,digest},null,2)+'\n');
console.log('Repository evidence synchronized:',Object.keys(records).length,'public repositories');
