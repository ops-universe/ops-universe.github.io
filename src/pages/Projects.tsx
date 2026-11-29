import { Search, RotateCcw } from 'lucide-react';
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DataSourceBadge } from '@/components/Badges';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectModal } from '@/components/ProjectModal';
import { SectionHeading } from '@/components/SectionHeading';
import { catalog, catalogById } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useOrgData } from '@/hooks/useOrgData';
import { mergeProjects, projectLanguage, projectTags, type Project } from '@/lib/projects';

const selectClass='h-11 min-w-0 w-full rounded-xl border border-line bg-bg px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';

export function Projects() {
 useDocumentMeta({title:'Product Catalog',description:'Explore 51 canonical Ops Universe products across eight AI engineering domains, with evidence-based maturity, shared branding, dependencies and roadmaps.'});
 const state=useOrgData(), [params,setParams]=useSearchParams();
 const all=useMemo(()=>mergeProjects(state.data?.repos??[]),[state.data]);
 const query=params.get('q')??'', domain=params.get('category')??'', status=params.get('status')??'', availability=params.get('availability')??'',sort=params.get('sort')??'catalog';
 const language=params.get('language')??'',topic=params.get('topic')??'';
 const set=useCallback((key:string,value:string)=>{const next=new URLSearchParams(params);if(value)next.set(key,value);else next.delete(key);setParams(next,{replace:true});},[params,setParams]);
 const reset=()=>{const next=new URLSearchParams();const open=params.get('open');if(open)next.set('open',open);setParams(next,{replace:true});};
 const openProject=useCallback((name:string)=>{const next=new URLSearchParams(params);next.set('open',name);setParams(next);},[params,setParams]);
 const closeProject=useCallback(()=>set('open',''),[set]);
 const selected=all.find(p=>p.meta.name===params.get('open'))??null;
 const visible=useMemo(()=>{
   const q=query.trim().toLowerCase();
   const rows=all.filter(p=>{
     const m=p.meta,c=m.catalog;
     if(domain&&m.category!==domain)return false;
     if(status&&m.status!==status)return false;
     if(availability&&c?.availability!==availability)return false;
     if(language&&projectLanguage(p)!==language)return false;
     if(topic&&!projectTags(p).includes(topic))return false;
     return !q||[m.name,m.summary,m.category,c?.tagline??'',c?.vision??'',...(c?.scope??[]),...(c?.dependencies.mandatory??[]).map(id=>catalogById.get(id)?.name??id),...(c?.contracts.map(x=>x.name)??[]),...projectTags(p)].join(' ').toLowerCase().includes(q);
   });
   if(sort==='name')rows.sort((a,b)=>a.meta.name.localeCompare(b.meta.name));
   if(sort==='recent')rows.sort((a,b)=>(b.repo?.pushed_at??'').localeCompare(a.repo?.pushed_at??''));
   return rows;
 },[all,query,domain,status,availability,sort,language,topic]);
 const visibleProducts=visible.filter(p=>p.meta.catalog),infra=visible.filter(p=>!p.meta.catalog);
 const statuses=[...new Set(all.map(p=>p.meta.status))];
 const hasFilters=!!(query||domain||status||availability||language||topic||sort!=='catalog');
 const renderCard=(p:Project)=><div key={p.meta.name} className="min-w-0" {...(p.meta.catalog?{'data-product-id':p.meta.catalog.id}:{})}><ProjectCard project={p} onOpen={openProject} className="h-full"/></div>;
 return <div className="container pb-16 pt-32 sm:pt-36" data-catalog-page>
  <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
   <SectionHeading as="h1" eyebrow="Product catalog" title="The complete Ops Universe.">{catalog.products.length} products across {catalog.categories.length} AI engineering domains. Foundations, verified scope and public availability are separate from release readiness.</SectionHeading>
   <DataSourceBadge loading={state.status==='loading'} source={state.data?.source} fetchedAt={state.data?.fetchedAt}/>
  </div>
  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Catalog summary">
   {[[catalog.products.length,'Products'],[catalog.categories.length,'Domains'],[catalog.products.filter(p=>p.maturity==='Verified scoped complete').length,'Scoped implementations'],[catalog.products.filter(p=>p.maturity==='Scaffolded').length,'Scaffolded']].map(([n,label])=><div key={label} className="card rounded-2xl p-4"><p className="font-mono text-2xl font-semibold text-ink sm:text-3xl">{n}</p><p className="mt-1 text-xs text-muted">{label}</p></div>)}
  </div>
  <div className="mt-6 rounded-2xl border border-line bg-surface p-4 sm:p-5">
   <label className="block text-sm font-semibold text-ink" htmlFor="catalog-search">Search catalog</label>
   <div className="relative mt-2"><Search aria-hidden="true" className="absolute left-3 top-3.5 h-4 w-4 text-muted"/><input id="catalog-search" type="search" value={query} onChange={e=>set('q',e.target.value)} placeholder="Search products, scope, contracts or dependencies" className={selectClass+' pl-10'}/></div>
   <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
    <label className="text-xs font-semibold text-ink">Domain<select aria-label="Domain" className={selectClass+' mt-1'} value={domain} onChange={e=>set('category',e.target.value)}><option value="">All domains</option>{catalog.categories.map(c=><option key={c.name}>{c.name}</option>)}</select></label>
    <label className="text-xs font-semibold text-ink">Maturity<select aria-label="Maturity" className={selectClass+' mt-1'} value={status} onChange={e=>set('status',e.target.value)}><option value="">All maturity levels</option>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
    <label className="text-xs font-semibold text-ink">Availability<select aria-label="Availability" className={selectClass+' mt-1'} value={availability} onChange={e=>set('availability',e.target.value)}><option value="">All availability</option><option>Public source</option><option>Not publicly available</option></select></label>
    <label className="text-xs font-semibold text-ink">Sort<select aria-label="Sort" className={selectClass+' mt-1'} value={sort} onChange={e=>set('sort',e.target.value)}><option value="catalog">Catalog order</option><option value="name">Name</option><option value="recent">Recently pushed (public data)</option></select></label>
   </div>
   <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
    <p className="text-sm text-muted" aria-live="polite" data-catalog-count>{visibleProducts.length} of {catalog.products.length} products</p>
    {hasFilters&&<button type="button" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-line px-3 text-sm text-ink hover:border-accent focus-visible:ring-2 focus-visible:ring-accent" onClick={reset}><RotateCcw className="h-4 w-4" aria-hidden="true"/>Clear filters</button>}
   </div>
  </div>
  {!visible.length&&<section className="card mt-8 p-8 text-center"><h2 className="font-semibold text-ink">No projects match</h2><p className="mt-2 text-sm text-muted">Try another search or clear filters.</p></section>}
  {catalog.categories.map(c=>{
   const rows=visibleProducts.filter(p=>p.meta.category===c.name);
   return rows.length>0&&<section key={c.name} className="mt-10" data-catalog-domain={c.name} aria-labelledby={'domain-'+c.name.replace(/[^a-zA-Z]/g,'-')}>
    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2"><h2 id={'domain-'+c.name.replace(/[^a-zA-Z]/g,'-')} className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{c.name}</h2><span className="font-mono text-xs text-muted">{rows.length}/{c.count}</span></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{rows.map(renderCard)}</div>
   </section>;
  })}
  {infra.length>0&&<section className="mt-14 border-t border-line pt-8" aria-labelledby="shared-foundations"><h2 id="shared-foundations" className="text-2xl font-semibold text-ink">Shared infrastructure</h2><p className="mt-2 text-sm text-muted">Standards, tools and governance foundations; not included in the 51-product count.</p><div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{infra.map(renderCard)}</div></section>}
  <div className="mt-10 rounded-xl border border-line p-4 text-xs leading-relaxed text-muted">Catalog source: <a href={'https://github.com/ops-universe/ops-standards/blob/'+catalog.catalogCommit+'/ops-catalog.json'} target="_blank" rel="noreferrer noopener" className="text-ink underline">canonical registry {catalog.catalogCommit.slice(0,8)}</a>. Restricted scaffold evidence is owner-attested; public source and website links are emitted only when the registry qualifies them. Product release is a separate gate.</div>
  {state.data?.error&&<p className="mt-3 text-xs text-muted">{state.data.error}</p>}
  <ProjectModal project={selected} onClose={closeProject}/>
 </div>;
}
