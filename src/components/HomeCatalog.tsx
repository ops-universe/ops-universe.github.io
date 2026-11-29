import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductMark } from '@/components/ProductMark';
import { SectionHeading } from '@/components/SectionHeading';
import { catalog } from '@/data/projects';

export function HomeCatalog() {
 const total=catalog.products.length;
 const verified=catalog.products.filter(p=>p.maturity==='Verified scoped complete').length;
 return <section id="catalog" className="container scroll-mt-28 py-16 sm:py-24" aria-labelledby="home-catalog-title" data-home-catalog>
  <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
   <SectionHeading eyebrow="The complete ecosystem" title={<span id="home-catalog-title">One universe. <span className="font-accent text-gradient">{total} Ops products.</span></span>}>Explore every registered product by engineering domain, from core AI engineering to agent runtime, security, delivery and multimodal experience.</SectionHeading>
   <Link to="/projects" className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-xl border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink hover:border-accent focus-visible:ring-2 focus-visible:ring-accent lg:self-end">Search and filter catalog <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link>
  </div>
  <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Canonical catalog summary">
   {[[total,'Registered products'],[catalog.categories.length,'Engineering domains'],[verified,'Scoped complete'],[total-verified,'Other maturity levels']].map(([n,label])=><div key={label} className="card min-w-0 rounded-2xl p-4"><p className="font-mono text-2xl font-semibold text-ink">{n}</p><p className="mt-1 text-xs text-muted">{label}</p></div>)}
  </div>
  <p className="mt-4 text-sm leading-relaxed text-muted">Maturity reflects the published canonical registry, not real-time engineering activity. Public source availability and product release are separate gates.</p>
  <div className="mt-8 grid items-start gap-4 lg:grid-cols-2">
   {catalog.categories.map((domain,index)=>{
    const id='home-domain-'+index;
    const items=catalog.products.filter(p=>p.category===domain.name);
    return <section key={domain.name} data-home-catalog-domain={domain.name} aria-labelledby={id} className="card min-w-0 rounded-2xl p-4 sm:p-5">
     <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line pb-4">
      <div className="min-w-0"><p className="font-mono text-xs text-muted">DOMAIN {String(index+1).padStart(2,'0')} · {items.length} products</p><h3 id={id} className="mt-1 text-lg font-semibold tracking-tight text-ink">{domain.name}</h3></div>
      <Link to={'/projects?category='+encodeURIComponent(domain.name)} aria-label={'Browse '+domain.name} className="inline-flex min-h-10 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-ink hover:bg-elevated focus-visible:ring-2 focus-visible:ring-accent">Browse <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true"/></Link>
     </div>
     <ul className="mt-2 divide-y divide-line">
      {items.map(p=><li key={p.id} className="min-w-0"><Link data-home-product-id={p.id} to={'/projects?open='+encodeURIComponent(p.name)} className="group flex min-w-0 items-start gap-3 rounded-lg py-3 hover:bg-elevated/50 focus-visible:ring-2 focus-visible:ring-accent">
       <ProductMark product={p} className="h-10 w-10"/>
       <span className="min-w-0 flex-1"><span className="flex flex-wrap items-baseline gap-x-2 gap-y-1"><span className="break-words font-mono text-sm font-semibold text-ink">{p.name}</span><span className="text-[11px] text-muted">{p.maturity}</span></span><span className="mt-1 block break-words text-xs leading-relaxed text-muted sm:text-sm">{p.description}</span></span>
       <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-ink" aria-hidden="true"/>
      </Link></li>)}
     </ul>
    </section>;
   })}
  </div>
  <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-line p-4 sm:flex-row sm:items-center"><p className="text-xs leading-relaxed text-muted">Catalog revision {catalog.catalogCommit.slice(0,8)} · All entries are discoverable here, including products whose source is not publicly available.</p><Link to="/projects" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-accent">Full product details <ArrowRight className="h-4 w-4" aria-hidden="true"/></Link></div>
 </section>;
}
