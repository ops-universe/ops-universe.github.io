import { useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { BookOpen, ArrowUpRight, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { catalog, catalogById, infrastructure } from '@/data/projects';
import { guides, examples, additionalProjects } from '@/data/documentation';
import evidenceData from '@/data/repository-evidence.generated.json';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const entries = [
  ...guides.map(g => ({ title: g.title, to: g.id === 'overview' ? '/docs' : '/docs/' + g.id, group: 'Get started', description: g.intro })),
  ...catalog.products.map(p => ({ title: p.name, to: '/docs/products/' + p.id, group: p.category, description: p.description })),
  ...additionalProjects.map(p => ({ title: p.name, to: '/docs/' + p.name, group: 'Additional projects', description: p.summary })),
  ...infrastructure.map(p => ({ title: p.name, to: '/docs/infrastructure/' + p.name, group: 'Shared infrastructure', description: p.summary })),
];
const groups = [...new Set(entries.map(e => e.group))];
type Section = [string, string];
type RepositoryEvidence = {commit:string;date:string|null;files:{path:string;sha:string;url:string;excerpt:string}[]};
const evidence = evidenceData.repositories as Record<string,RepositoryEvidence>;
export function Documentation() {
  const { slug, productId, infraId } = useParams();
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const product = productId ? catalog.products.find(p => p.id === productId) : undefined;
  const infra = infraId ? infrastructure.find(p => p.name === infraId) : undefined;
  const guide = !productId && !infraId ? guides.find(g => g.id === (slug ?? 'overview')) : undefined;
  const additional = additionalProjects.find(p => p.name === slug);
  const title = additional?.name ?? product?.name ?? infra?.name ?? guide?.title ?? 'Documentation page not found';
  const intro = additional?.summary ?? product?.description ?? infra?.summary ?? guide?.intro ?? 'Choose a page from the documentation navigation.';
  const sourceName = product?.repositoryUrl ? product.name : infra?.hasRepo ? infra.name : additional?.name;
  const latest = sourceName ? evidence[sourceName] : undefined;
  const sections: Section[] = product ? [
    ['What it does', product.description + '. ' + product.vision],
    ['What we are implementing', product.scope.join('; ')],
    ['For AI developers', 'Use this capability to address ' + product.description.toLowerCase() + ' without recreating the entire engineering layer. Inspect the actual supported contract before integrating.'],
    ['For organisations', 'A shared, reviewed approach to ' + product.description.toLowerCase() + ' can reduce duplication and support consistent engineering controls across teams. Validate operational outcomes before adoption.'],
    ['Example use case', examples[product.id] ?? 'Review the scoped repository examples.'],
    ['Contracts and dependencies', product.contracts.map(c => c.name + ' (' + c.status + '): ' + c.description).join(' ') + ' Mandatory: ' + (product.dependencies.mandatory.map(id => catalogById.get(id)?.name ?? id).join(', ') || 'None listed') + '. Optional: ' + (product.dependencies.optional.map(id => catalogById.get(id)?.name ?? id).join(', ') || 'None listed') + '.'],
    ['Limitations and maturity', product.nonGoals.join('; ') + '. Evidence: ' + product.evidence + '. Catalog maturity: ' + product.maturity + '. Availability: ' + product.availability + '. Public release authorized: ' + (product.releaseAuthorized ? 'Yes' : 'No') + '.'],
    ['Roadmap', product.phases.join(' → ')]
  ] : infra ? [
    ['What it does', infra.summary],
    ['Capabilities', infra.highlights.join('; ')],
    ['Getting started', infra.contribute],
    ['Evidence', infra.source]
  ] : additional ? [['Purpose', additional.title], ['Intended capability', additional.summary], ['Maturity', 'Outside the pinned canonical product catalog. Consult the project repository for current evidence.']] : guide ? guide.sections.map((s): Section => [s[0] ?? '', s[1] ?? '']) : [];
  const currentPath = additional ? '/docs/' + additional.name : product ? '/docs/products/' + product.id : infra ? '/docs/infrastructure/' + infra.name : guide && guide.id !== 'overview' ? '/docs/' + guide.id : '/docs';
  const idx = entries.findIndex(e => e.to === currentPath);
  const filtered = entries.filter(e => (e.title + ' ' + e.description + ' ' + e.group).toLowerCase().includes(query.trim().toLowerCase()));
  useDocumentMeta({ title: title + ' | Documentation', description: intro, noindex: !product && !infra && !guide && !additional, type: 'article' });
  return (
    <div className="mx-auto max-w-[1500px] px-4 pb-20 pt-28 sm:px-8">
      <div className="mb-5 flex items-center gap-2 text-sm text-muted"><BookOpen className="h-4 w-4" aria-hidden="true"/><Link to="/docs" className="hover:text-ink">Documentation</Link><span aria-hidden="true">/</span><span className="text-ink">{title}</span></div>
      <button type="button" className="mb-4 rounded-lg border border-line px-4 py-2 lg:hidden" aria-expanded={mobileOpen} aria-controls="docs-nav" onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? 'Hide documentation menu' : 'Browse documentation'}</button>
      <div className="grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)_190px]">
        <aside id="docs-nav" className={(mobileOpen ? 'block' : 'hidden') + ' rounded-xl border border-line p-4 lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto'}>
          <label className="mb-5 flex items-center gap-2 rounded-lg border border-line px-3 py-2"><Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true"/><input aria-label="Search documentation" placeholder="Search docs" value={query} onChange={e => setQuery(e.target.value)} className="w-full min-w-0 bg-transparent text-sm text-ink"/></label>
          <nav aria-label="Documentation">
            {groups.map(group => { const items = filtered.filter(e => e.group === group); return items.length ? <div key={group} className="mb-5"><h2 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">{group}</h2>{items.map(e => <NavLink key={e.to} to={e.to} end className={({isActive}) => 'block rounded-md px-3 py-2 text-sm ' + (isActive ? 'bg-accent/15 font-semibold text-accent' : 'text-muted hover:bg-elevated hover:text-ink')}>{e.title}</NavLink>)}</div> : null; })}
            {!filtered.length && <p className="text-sm text-muted">No matching pages.</p>}
          </nav>
        </aside>
        <article className="min-w-0 max-w-3xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">{product?.category ?? (infra ? 'Shared infrastructure' : additional ? 'Additional projects' : 'Get started')}</p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h1>
          <p className="mb-8 text-lg leading-relaxed text-muted">{intro}</p>
          <div className="mb-8 rounded-xl border border-line bg-surface p-4 text-sm leading-relaxed text-muted"><strong className="text-ink">Developer preview.</strong> Documentation describes intended capabilities and catalog-scoped evidence, not an assertion of production readiness or live integration.</div>
          {sections.map(([heading,body], i) => <section id={'section-' + i} key={heading} className="mb-9 scroll-mt-28"><h2 className="mb-3 text-2xl font-semibold text-ink">{heading}</h2><p className="leading-8 text-muted">{body}</p></section>)}
          {sourceName && <section id="repository-updates" className="mb-9 scroll-mt-28">
            <h2 className="mb-3 text-2xl font-semibold text-ink">Latest repository documentation</h2>
            {latest ? <><p className="mb-4 text-sm text-muted">Default branch revision: <a className="break-all text-accent underline" href={'https://github.com/ops-universe/'+sourceName+'/commit/'+latest.commit}>{latest.commit.slice(0,12)}</a>{latest.date ? ' · '+latest.date.slice(0,10) : ''}. This is source evidence, not a release or acceptance decision.</p>
            {latest.files.map(f => <details key={f.path} className="mb-3 rounded-lg border border-line p-3"><summary className="cursor-pointer break-all text-sm font-semibold">{f.path}</summary><a className="my-2 inline-block text-sm text-accent underline" href={f.url}>Read full file at this revision</a>{f.excerpt && <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded bg-elevated p-3 text-xs text-ink" tabIndex={0}>{f.excerpt}</pre>}</details>)}
            {!latest.files.length && <p className="text-sm text-muted">No supported public documentation files found.</p>}</> : <p className="text-sm text-muted">No synchronized public source evidence is available in this build.</p>}
          </section>}
          {product && <div className="mb-8 flex flex-wrap gap-4 text-sm text-accent">{product.repositoryUrl && <a href={product.repositoryUrl} className="inline-flex items-center gap-1 underline">Source repository <ArrowUpRight className="h-4 w-4"/></a>}{product.documentationUrl && <a href={product.documentationUrl} className="inline-flex items-center gap-1 underline">Implementation evidence <ArrowUpRight className="h-4 w-4"/></a>}{product.websiteUrl && <a href={product.websiteUrl} className="underline">Product website</a>}</div>}
          {guide?.id === 'overview' && <section className="mb-10"><h2 className="mb-4 text-2xl font-semibold">Explore the ecosystem</h2><div className="grid gap-3 sm:grid-cols-2">{groups.filter(g => g !== 'Get started').map(g => <Link key={g} to={entries.find(e => e.group === g)?.to ?? '/docs'} className="rounded-xl border border-line p-4 hover:border-accent"><strong>{g}</strong><p className="mt-2 text-sm text-muted">{entries.filter(e => e.group === g).length} documentation pages</p></Link>)}</div><p className="mt-5 text-sm text-muted">Additional projects outside the canonical catalog are described separately; their maturity is not inferred from the canonical registry.</p></section>}
          <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-6">{idx > 0 && <Link className="flex items-center gap-2 text-sm text-accent" to={entries[idx-1]!.to}><ChevronLeft className="h-4 w-4"/> {entries[idx-1]!.title}</Link>}{idx >= 0 && idx < entries.length-1 && <Link className="ml-auto flex items-center gap-2 text-sm text-accent" to={entries[idx+1]!.to}>{entries[idx+1]!.title} <ChevronRight className="h-4 w-4"/></Link>}</div>
          <Link to="/projects" className="mt-8 inline-block text-sm text-accent underline">Explore the product catalog</Link>
        </article>
        <aside className="sticky top-24 hidden border-l border-line pl-4 xl:block"><h2 className="mb-4 text-sm font-semibold">On this page</h2><nav aria-label="On this page">{sections.map(([heading],i) => <a key={heading} href={'#section-' + i} className="mb-3 block text-sm text-muted hover:text-accent">{heading}</a>)}{sourceName && <a href="#repository-updates" className="mb-3 block text-sm text-muted hover:text-accent">Latest repository documentation</a>}</nav></aside>
      </div>
    </div>
  );
}
