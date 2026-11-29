import { ArrowUpRight, Boxes, Github, LockKeyhole } from 'lucide-react';
import type { CSSProperties } from 'react';
import { projectAccent } from '@/lib/projectIdentity';
import { cardClass } from './ui/card';
import { ProductMark } from './ProductMark';
import { projectSummary, type Project } from '@/lib/projects';

export function CatalogProductItem({project,onOpen,view}:{project:Project;onOpen:(name:string)=>void;view:'grid'|'list'}) {
 const m=project.meta,p=m.catalog;
 const identity=projectAccent(m.name);
 const style={'--product-light-accent':identity.light,'--product-dark-accent':identity.dark} as CSSProperties;
 const mark=p?<ProductMark product={p} className="h-11 w-11"/>:<span className="grid h-11 w-11 shrink-0 place-items-center ops-card-icon border border-line bg-elevated text-ink"><Boxes className="h-5 w-5" aria-hidden="true"/></span>;
 const status=<span className="ops-card-status inline-flex items-center gap-1.5 text-xs leading-5 text-muted"><span aria-hidden="true" className={'h-2 w-2 shrink-0 rounded-full '+(m.status==='Verified scoped complete'?'bg-accent':'border border-muted')}/>{m.status}</span>;
 const Source=m.hasRepo?Github:LockKeyhole;
 const source=<span className="ops-card-status inline-flex items-center gap-1.5 text-xs leading-5 text-muted"><Source className="h-3.5 w-3.5 shrink-0" aria-hidden="true"/>{p?.availability??'Public foundation'}</span>;
 return <div className="min-w-0" {...(p?{'data-product-id':p.id}:{})}>
  <button type="button" onClick={()=>onOpen(m.name)} aria-label={'View '+m.name+' details'} style={style} className={cardClass('compact',true,'ops-card-catalog group w-full min-w-0 text-left')+' '+(view==='grid'?'flex h-full flex-col':'grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 p-3 sm:items-center lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1.35fr)_minmax(0,.9fr)_auto] lg:gap-4 lg:p-4')} data-catalog-item={view}>
   <span className="ops-card-header flex min-w-0 items-center gap-3">{mark}<span className="min-w-0"><span className="ops-card-title block break-words font-mono text-sm font-semibold text-ink sm:text-base">{m.name}</span>{p&&<span className="mt-1 block break-words text-xs leading-relaxed text-muted">{p.tagline}</span>}</span></span>
   {view==='list'&&<ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted lg:order-last"/>}
   <span className={'ops-card-description block break-words text-sm text-muted '+(view==='list'?'col-span-2 lg:col-span-1':'flex-1')}>{projectSummary(project)}</span>
   <span className={'flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 '+(view==='list'?'col-span-2 lg:col-span-1 lg:flex-col lg:items-start lg:gap-1':'ops-card-footer mt-auto w-full')}>
    {status}{source}{view==='grid'&&<ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-muted"/>}
   </span>
  </button>
 </div>;
}
