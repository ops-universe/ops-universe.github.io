import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
function projectCatalog(c,brands,catalogCommit,brandCommit){
 if(c.schemaVersion!==1||brands.schemaVersion!==1||c.products.length!==51||c.categories.length!==8||brands.products.length!==51)throw Error("canonical coverage");
 const byId=new Map(brands.products.map(p=>[p.id,p]));const ids=new Set(c.products.map(p=>p.id));
 if(ids.size!==51||byId.size!==51||new Set(brands.products.map(p=>p.glyph)).size!==51)throw Error("duplicate identity");
 const products=c.products.map(p=>{
  const b=byId.get(p.id),e=p.verificationEvidence;
  if(!b||p.id!==p.name.toLowerCase()||!/^([A-Za-z][A-Za-z0-9]*)Ops$/.test(p.name)||b.name!==p.name||b.tagline!==p.tagline||b.category!==p.category||!/^([MmLlHhVvCcSsQqTtAaZz0-9 .,-]+)$/.test(b.glyph))throw Error("brand drift "+p.name);
  for(const k of ["lightBackground","lightAccent","darkBackground","darkAccent"])if(!/^#[a-fA-F0-9]{6}$/.test(p.brandPalette[k])||b.palette[k]!==p.brandPalette[k])throw Error("palette drift "+p.name);
  for(const d of [...p.dependencies.mandatory,...p.dependencies.optional])if(!ids.has(d)||d===p.id)throw Error("dependency drift "+p.name);
  const isPublic=e.repository==="verified"&&!e.restrictedScaffoldReportSha256;
  const root="https://github.com/ops-universe/"+p.name;
  if(isPublic&&(p.repositoryUrl!==root||!e.commitSha||!/^[a-f0-9]{40}$/.test(e.commitSha)))throw Error("public repository evidence");
  const docs=isPublic&&["status-file-inspected","verified"].includes(e.documentation)&&e.scopeEvidence?.startsWith(root+"/blob/"+e.commitSha+"/")?e.scopeEvidence:null;
  const website=isPublic&&e.website==="verified"&&e.releaseAuthorized===true&&p.websiteUrl==="https://ops-universe.github.io/"+p.name+"/"?p.websiteUrl:null;
  return {id:p.id,name:p.name,category:p.category,description:p.description,tagline:p.tagline,vision:p.vision,scope:p.functionalScope,nonGoals:p.nonGoals,dependencies:p.dependencies,contracts:p.interoperabilityContracts,priority:p.priority,maturity:p.maturity,phases:p.implementationPhases,palette:{lightBackground:p.brandPalette.lightBackground,lightAccent:p.brandPalette.lightAccent,darkBackground:p.brandPalette.darkBackground,darkAccent:p.brandPalette.darkAccent},glyph:b.glyph,availability:isPublic?"Public source":e.restrictedScaffoldReportSha256?"Not publicly available":"Not publicly available",repositoryUrl:isPublic?root:null,documentationUrl:docs,websiteUrl:website,releaseAuthorized:e.releaseAuthorized===true,evidence:isPublic?"Public scoped baseline":e.restrictedScaffoldReportSha256?"Restricted scaffold attestation":"Not yet verified"};
 });
 for(const g of c.categories)if(products.filter(p=>p.category===g.name).length!==g.count)throw Error("category count mismatch");
 return {schemaVersion:1,catalogCommit,brandCommit,baselineDate:c.baselineDate,categories:c.categories,products};
}
export {projectCatalog};
if (process.argv[1] && process.argv[1].endsWith('generate-catalog.mjs')) {
 const [catalogPath,brandPath,catalogCommit,brandCommit,mode]=process.argv.slice(2);
 if(!/^[a-f0-9]{40}$/.test(catalogCommit??'')||!/^[a-f0-9]{40}$/.test(brandCommit??''))throw Error('Immutable source revisions required');
 const c=JSON.parse(readFileSync(catalogPath,'utf8'));
 const source=readFileSync(brandPath,'utf8');
 const marker='export const brandCatalog = ';
 if(!source.includes(marker))throw Error('Unexpected brand data format');
 const b=JSON.parse(source.slice(source.indexOf(marker)+marker.length).trim().replace(/;$/,''));
 const rendered=JSON.stringify(projectCatalog(c,b,catalogCommit,brandCommit),null,2)+'\n';
 const dest=resolve('src/data/catalog.generated.json');
 if(mode==='--check'){if(readFileSync(dest,'utf8')!==rendered)throw Error('Generated catalog drift');}else writeFileSync(dest,rendered);
 console.log('Verified 51-product public projection');
}
