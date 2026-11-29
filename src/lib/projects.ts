import { projects as curated, type ProjectMeta } from '@/data/projects';
import type { GitHubRepo } from './github';

export interface Project {
  meta: ProjectMeta;
  /** Live (or snapshot) GitHub data. Undefined for planned projects. */
  repo?: GitHubRepo;
}

/** Joins curated metadata with GitHub data. Repos without curated entries are kept too. */
export function mergeProjects(repos: GitHubRepo[]): Project[] {
  const byName = new Map(repos.map((r) => [r.name, r]));
  return curated.map(meta => ({meta, repo: meta.hasRepo ? byName.get(meta.name) : undefined}));
}

/** GitHub description and topics win over curated copy once maintainers set them. */
export const projectSummary = (p: Project) => p.meta.catalog ? p.meta.summary : p.repo?.description || p.meta.summary;
export const projectTags = (p: Project) => p.meta.catalog ? p.meta.tags : (p.repo?.topics.length ? p.repo.topics : p.meta.tags);
export const projectLanguage = (p: Project) => p.repo?.language ?? (p.meta.hasRepo && !p.meta.catalog ? 'Markdown' : null);

export const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Markdown: '#8a9a7b',
  CSS: '#663399',
  HTML: '#e34c26',
  Python: '#3572A5',
  Go: '#00ADD8',
  Rust: '#dea584',
  Shell: '#89e051',
};
