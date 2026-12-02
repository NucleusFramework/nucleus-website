import fs from 'node:fs';
import path from 'node:path';
import requirements from '@/lib/module-requirements.json';
import { source } from '@/lib/source';

type Level = 'required' | 'recommended' | 'no';
import { platformsFor, type Platform } from '@/lib/module-platforms';

export type { Platform };

export interface CatalogEntry {
  title: string;
  description: string;
  url: string;
  category: string;
  platforms: Platform[];
  /** Strictest need among the page's modules. */
  plugin: Level;
  windowRuntime: Level;
}

const REQ = requirements.modules as Record<string, { plugin: Level; windowRuntime: Level }>;
const DESKTOP: Platform[] = ['macOS', 'Windows', 'Linux'];

// Pages documenting a multiplatform library without a <ModuleRequirements> block.
const EXTRA_PAGES: Record<string, Platform[]> = {
  'pdf/index.mdx': [...DESKTOP, 'Android', 'iOS', 'Web'],
};

const ORDER: Level[] = ['no', 'recommended', 'required'];
const strictest = (levels: Level[]) => levels.reduce((a, b) => (ORDER.indexOf(b) > ORDER.indexOf(a) ? b : a), 'no' as Level);

function sectionTitle(dir: string, lang: string): string {
  for (const file of [`meta.${lang}.json`, 'meta.json']) {
    try {
      return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content/docs', dir, file), 'utf8')).title;
    } catch {
      // try the next file
    }
  }
  return dir;
}

/** Every latest docs page that documents a module, read at build time. */
export function catalogEntries(lang: string): CatalogEntry[] {
  const entries: CatalogEntry[] = [];
  for (const page of source.getPages(lang)) {
    const rel = page.path.replace(/\.(fr|en)\.mdx$/, '.mdx');
    let raw = '';
    try {
      raw = fs.readFileSync(path.join(process.cwd(), 'content/docs', page.path), 'utf8');
    } catch {
      continue;
    }
    const match = raw.match(/<ModuleRequirements module="([^"]+)"/);
    const extra = EXTRA_PAGES[rel];
    if (!match && !extra) continue;
    const modules = match ? match[1].split(/\s+/).filter((m) => REQ[m]) : [];
    entries.push({
      title: page.data.title,
      description: page.data.description ?? '',
      url: page.url,
      category: sectionTitle(rel.split('/')[0], lang),
      platforms: extra ?? platformsFor(modules),
      plugin: strictest(modules.map((m) => REQ[m].plugin)),
      windowRuntime: strictest(modules.map((m) => REQ[m].windowRuntime)),
    });
  }
  return entries.sort((a, b) => a.category.localeCompare(b.category, lang) || a.title.localeCompare(b.title, lang));
}
