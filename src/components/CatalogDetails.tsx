import { Link } from 'react-router-dom';
import { catalog, catalogById, type CatalogProduct } from '@/data/projects';

const itemName=(id:string)=>catalogById.get(id)?.name??id;
function DependencyLinks({ids}:{ids:string[]}) {
 return ids.length ? <ul className="mt-2 flex flex-wrap gap-2">{ids.map(id=><li key={id}><Link className="chip hover:underline focus-visible:ring-2 focus-visible:ring-accent" to={'/projects?open='+encodeURIComponent(itemName(id))}>{itemName(id)}</Link></li>)}</ul> : <p className="mt-2 text-xs text-muted">None specified</p>;
}
export function CatalogDetails({ product:p }:{product:CatalogProduct}) {
 const usedBy=catalog.products.filter(x=>x.dependencies.mandatory.some(id=>id===p.id)).map(x=>x.id);
 return <div className="space-y-6" data-catalog-detail={p.id}>
   <section aria-label="Product availability" className="rounded-xl border border-line bg-elevated/40 p-4">
    <p className="font-semibold text-ink">{p.availability} · {p.maturity}</p>
    <p className="mt-2 text-xs leading-relaxed text-muted">{p.evidence}. {p.maturity==='Scaffolded'?'Canonical maturity records the accepted scaffold baseline; subsequent engineering work may not yet be reflected.':'Scope is limited to the documented engineering baseline.'} {p.releaseAuthorized?'Release authorized.':'Public product release has not been authorized.'} {!p.websiteUrl?'Website link withheld pending verified availability.':''}</p>
   </section>
   <section><h3 className="font-mono text-xs uppercase tracking-wider text-muted">Vision and scope</h3><p className="mt-2 text-sm text-ink">{p.vision}</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">{p.scope.map(s=><li key={s}>{s}</li>)}</ul></section>
   <section aria-label="Dependency map"><h3 className="font-mono text-xs uppercase tracking-wider text-muted">Dependency map</h3>
    <p className="mt-2 text-xs text-muted">Planned adapter relationships, not installed packages or verified interoperability.</p>
    <div className="mt-3 grid gap-2 rounded-xl border border-line p-3">
      <div className="rounded-lg bg-elevated/40 p-3"><p className="text-xs font-semibold text-ink">Mandatory upstream dependencies</p><DependencyLinks ids={p.dependencies.mandatory}/></div>
      <div className="text-center text-xs text-muted" aria-hidden="true">↓</div>
      <div className="rounded-lg border border-accent/40 bg-accent/5 p-3 text-center font-semibold text-ink">{p.name}</div>
      <div className="text-center text-xs text-muted" aria-hidden="true">↓</div>
      <div className="rounded-lg bg-elevated/40 p-3"><p className="text-xs font-semibold text-ink">Required by</p><DependencyLinks ids={usedBy}/></div>
    </div>
    <p className="mt-3 text-xs font-semibold text-ink">Optional dependencies</p><DependencyLinks ids={p.dependencies.optional}/>
   </section>
   <section><h3 className="font-mono text-xs uppercase tracking-wider text-muted">Proposed contracts</h3><ul className="mt-3 space-y-3">{p.contracts.map(c=><li key={c.name} className="rounded-lg border border-line p-3"><p className="break-all font-mono text-xs text-ink">{c.name} · {c.status}</p><p className="mt-1 text-xs text-muted">{c.description}</p></li>)}</ul></section>
   <section><h3 className="font-mono text-xs uppercase tracking-wider text-muted">Roadmap · {p.priority}</h3><ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-muted">{p.phases.map((phase,i)=><li key={phase}>{phase}{i===0&&p.maturity==='Scaffolded'?' — canonical scaffold baseline':''}</li>)}</ol></section>
   <section><h3 className="font-mono text-xs uppercase tracking-wider text-muted">Non-goals</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">{p.nonGoals.map(n=><li key={n}>{n}</li>)}</ul></section>
 </div>;
}
