import { ArrowRight, AudioLines, Blocks, Box, BrainCircuit, Cpu, Database, LayoutGrid, List, RotateCcw, Search, ShieldCheck, TestTube2 } from 'lucide-react';
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CatalogProductItem } from '@/components/CatalogProductItem';
import { ProjectModal } from '@/components/ProjectModal';
import { catalog, catalogById } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useOrgData } from '@/hooks/useOrgData';
import { mergeProjects, projectLanguage, projectTags, type Project } from '@/lib/projects';

const selectClass='h-11 min-w-0 w-full rounded-lg border border-line bg-bg px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';
const domains=[
 {icon:Blocks,color:'#6799ff',hint:'Evaluate, govern and retrieve'},
 {icon:BrainCircuit,color:'#ae8bea',hint:'Build and coordinate agents'},
 {icon:Database,color:'#44c3a1',hint:'Ground and organize knowledge'},
 {icon:Cpu,color:'#e0a655',hint:'Select and serve models'},
 {icon:ShieldCheck,color:'#ed7f94',hint:'Secure and govern systems'},
 {icon:TestTube2,color:'#7dc37a',hint:'Measure and improve'},
 {icon:Box,color:'#70b7d6',hint:'Ship, operate and distribute'},
 {icon:AudioLines,color:'#d78ad3',hint:'Compose richer interactions'}
];
export function Projects() {
 useDocumentMeta({title:'Product Catalog',description:'Explore 51 canonical Ops Universe products across eight AI engineering domains, with evidence-based maturity, shared branding, dependencies and roadmaps.'});
 const state=useOrgData(), [params,setParams]=useSearchParams();
 const all=useMemo(()=>mergeProjects(state.data?.repos??[]),[state.data]);
 const query=params.get('q')??'', domain=params.get('category')??'', status=params.get('status')??'', availability=params.get('availability')??'',sort=params.get('sort')??'catalog';
 const language=params.get('language')??'',topic=params.get('topic')??'',view=params.get('view')==='list'?'list':'grid';
 const set=useCallback((key:string,value:string)=>{const next=new URLSearchParams(params);if(value)next.set(key,value);else next.delete(key);setParams(next,{replace:true});},[params,setParams]);
 const reset=()=>{const next=new URLSearchParams();const open=params.get('open');if(open)next.set('open',open);if(view==='list')next.set('view','list');setParams(next,{replace:true});};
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
 const total=catalog.products.length,scoped=catalog.products.filter(p=>p.maturity==='Verified scoped complete').length,publicCount=catalog.products.filter(p=>p.availability==='Public source').length;
 const hasFilters=!!(query||domain||status||availability||language||topic||sort!=='catalog');

 const renderItem=(p:Project)=><CatalogProductItem key={p.meta.name} project={p} onOpen={openProject} view={view}/>;
 const collectionClass=view==='grid'?'grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3':'grid gap-2';
 return <div className="container pb-16 pt-28 sm:pt-32" data-catalog-page>
  <section className="relative overflow-hidden rounded-2xl border border-line bg-surface px-5 py-7 sm:px-8 sm:py-9" aria-labelledby="catalog-title">
   <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true"/>
   <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-glow-1/15 blur-[90px]" aria-hidden="true"/>
   <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
    <div className="max-w-2xl">
     <p className="font-mono text-xs font-semibold uppercase tracking-[.16em] text-muted">Product ecosystem</p>
     <h1 id="catalog-title" className="mt-3 text-display-lg font-semibold text-ink">The AI engineering <span className="font-accent font-normal">universe.</span></h1>
     <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">Discover purpose-built capabilities across the AI lifecycle. Explore products, understand dependencies, and find the right engineering foundation.</p>
    </div>
    <a href="#catalog-results" className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-xl border border-line bg-bg px-4 text-sm font-semibold text-ink hover:border-accent focus-visible:ring-2 focus-visible:ring-accent lg:self-end">Browse products <ArrowRight className="h-4 w-4" aria-hidden="true"/></a>
   </div>
   <dl className="relative mt-7 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4" aria-label="Canonical catalog summary">
    {[[total,'Registered products'],[catalog.categories.length,'Engineering domains'],[scoped,'Verified scoped complete'],[publicCount,'Public source']].map(([n,label])=><div key={label} className="min-w-0"><dt className="text-xs leading-relaxed text-muted">{label}</dt><dd className="mt-1 font-mono text-2xl font-semibold tabular-nums text-ink sm:text-3xl">{n}</dd></div>)}
   </dl>
  </section>
  <section className="mt-8" aria-labelledby="explore-domains">
   <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="explore-domains" className="text-lg font-semibold text-ink">Explore by domain</h2><button type="button" onClick={()=>set('category','')} aria-pressed={!domain} className="min-h-10 rounded-lg border border-line px-3 text-xs font-semibold text-ink hover:border-accent">All domains · {total}</button></div>
   <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4" data-domain-tiles>
    {catalog.categories.map((c,i)=>{const d=domains[i]??domains[0]!;const Icon=d.icon;return <button type="button" key={c.name} data-domain-tile={c.name} aria-pressed={domain===c.name} onClick={()=>set('category',domain===c.name?'':c.name)} className={'relative flex min-h-[116px] min-w-0 flex-col items-start gap-2 overflow-hidden rounded-xl border bg-surface p-3 text-left transition-colors hover:border-accent sm:p-4 '+(domain===c.name?'border-accent ring-1 ring-accent':'border-line')}>
     <span className="absolute inset-x-0 top-0 h-0.5" style={{backgroundColor:d.color}} aria-hidden="true"/>
     <span className="flex w-full items-center justify-between gap-2"><Icon className="h-5 w-5 shrink-0 text-ink" aria-hidden="true"/><span className="font-mono text-xs tabular-nums text-muted">{c.count} products</span></span>
     <span className="break-words text-sm font-semibold leading-snug text-ink">{c.name}</span><span className="hidden text-xs leading-relaxed text-muted sm:block">{d.hint}</span>
    </button>})}
   </div>
  </section>
  <div id="catalog-results" className="mt-9 scroll-mt-28" data-catalog-explorer>
   <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start xl:grid-cols-[230px_minmax(0,1fr)]">
    <aside aria-label="Catalog filters" className="min-w-0 rounded-xl border border-line bg-surface p-4 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
     <div className="flex items-center justify-between gap-2"><h2 className="text-sm font-semibold text-ink">Filters</h2>{hasFilters&&<button type="button" onClick={reset} className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-1 text-xs font-semibold text-ink hover:underline"><RotateCcw className="h-3.5 w-3.5" aria-hidden="true"/>Clear filters</button>}</div>
     <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
      <label className="text-xs font-semibold text-ink">Domain<select aria-label="Domain" className={selectClass+' mt-1'} value={domain} onChange={e=>set('category',e.target.value)}><option value="">All domains</option>{catalog.categories.map(c=><option key={c.name}>{c.name}</option>)}</select></label>
      <label className="text-xs font-semibold text-ink">Maturity<select aria-label="Maturity" className={selectClass+' mt-1'} value={status} onChange={e=>set('status',e.target.value)}><option value="">All maturity levels</option>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
      <label className="text-xs font-semibold text-ink">Availability<select aria-label="Availability" className={selectClass+' mt-1'} value={availability} onChange={e=>set('availability',e.target.value)}><option value="">All availability</option><option>Public source</option><option>Not publicly available</option></select></label>
      <label className="text-xs font-semibold text-ink">Sort<select aria-label="Sort" className={selectClass+' mt-1'} value={sort} onChange={e=>set('sort',e.target.value)}><option value="catalog">Catalog order</option><option value="name">Name</option><option value="recent">Recently pushed (public data)</option></select></label>
     </div>
     <div className="mt-5 hidden border-t border-line pt-4 lg:block"><p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">Jump to domain</p>{catalog.categories.map(c=><button type="button" key={c.name} aria-pressed={domain===c.name} onClick={()=>set('category',domain===c.name?'':c.name)} className={'flex min-h-10 w-full items-center justify-between gap-2 rounded-md px-2 text-left text-xs leading-relaxed '+(domain===c.name?'bg-elevated font-semibold text-ink':'text-muted hover:bg-elevated hover:text-ink')}><span>{c.name}</span><span className="shrink-0 font-mono">{c.count}</span></button>)}</div>
    </aside>
    <div className="min-w-0">
     <div className="sticky top-20 z-20 rounded-xl border border-line bg-surface p-3 sm:top-24 sm:p-4" data-catalog-toolbar>
      <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
       <div className="relative min-w-0 flex-1 basis-full sm:basis-auto"><label htmlFor="catalog-search" className="sr-only">Search catalog</label><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted"/><input id="catalog-search" type="search" value={query} onChange={e=>set('q',e.target.value)} placeholder="Search products or capabilities…" className={selectClass+' pl-10'}/></div>
       <div role="group" aria-label="Catalog view" className="flex shrink-0 gap-1 rounded-lg border border-line bg-bg p-1">
        <button type="button" aria-pressed={view==='grid'} onClick={()=>set('view','')} className={'inline-flex min-h-9 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold '+(view==='grid'?'bg-primary text-primary-ink':'text-muted hover:text-ink')}><LayoutGrid className="h-4 w-4" aria-hidden="true"/>Grid</button>
        <button type="button" aria-pressed={view==='list'} onClick={()=>set('view','list')} className={'inline-flex min-h-9 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold '+(view==='list'?'bg-primary text-primary-ink':'text-muted hover:text-ink')}><List className="h-4 w-4" aria-hidden="true"/>List</button>
       </div>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted" aria-live="polite" data-catalog-count>{visibleProducts.length} of {total} products{domain?' · '+domain:''}</p>
     </div>
     {!visible.length&&<section className="mt-5 rounded-xl border border-line bg-surface p-8 text-center"><h2 className="font-semibold text-ink">No projects match</h2><p className="mt-2 text-sm text-muted">Try a different search or change the filters.</p></section>}
     {catalog.categories.map(c=>{
      const rows=visibleProducts.filter(p=>p.meta.category===c.name);
      return rows.length>0&&<section key={c.name} className="mt-7" data-catalog-domain={c.name} aria-labelledby={'domain-'+c.name.replace(/[^a-zA-Z]/g,'-')}>
       <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2"><h2 id={'domain-'+c.name.replace(/[^a-zA-Z]/g,'-')} className="text-lg font-semibold tracking-tight text-ink sm:text-xl">{c.name}</h2><span className="font-mono text-xs text-muted">{rows.length}/{c.count} products</span></div>
       <div className={collectionClass} data-catalog-collection={view}>{rows.map(renderItem)}</div>
      </section>;
     })}
     {infra.length>0&&<section className="mt-10 border-t border-line pt-6" aria-labelledby="shared-foundations"><h2 id="shared-foundations" className="text-xl font-semibold text-ink">Shared infrastructure</h2><p className="mt-2 text-sm text-muted">Standards, tools and governance foundations; outside the {total}-product count.</p><div className={'mt-4 '+collectionClass}>{infra.map(renderItem)}</div></section>}
    </div>
   </div>
  </div>
  <div className="mt-10 rounded-xl border border-line bg-surface p-4 text-xs leading-relaxed text-muted">Catalog source: <a href={'https://github.com/ops-universe/ops-standards/blob/'+catalog.catalogCommit+'/ops-catalog.json'} target="_blank" rel="noreferrer noopener" className="text-ink underline">canonical registry {catalog.catalogCommit.slice(0,8)}</a>. Maturity reflects the accepted registry baseline, not live engineering activity. Restricted scaffold evidence is owner-attested; public links and release authorization are separate gates.</div>
  {state.data?.error&&<p className="mt-3 text-xs text-muted">{state.data.error}</p>}
  <ProjectModal project={selected} onClose={closeProject}/>
 </div>;
}
