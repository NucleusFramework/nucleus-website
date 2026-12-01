import fs from 'node:fs';
import path from 'node:path';
import requirements from '@/lib/module-requirements.json';
import { source } from '@/lib/source';

type Level = 'required' | 'recommended' | 'no';
export type Platform = 'macOS' | 'Windows' | 'Linux' | 'Android' | 'iOS' | 'Web';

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

// Desktop OSes a module covers when it is not all three.
const DESKTOP_ONLY: Array<[RegExp, Platform[]]> = [
  [/-macos$|^sf-symbols$|^mac-app-store$/, ['macOS']],
  [/-windows$|^microsoft-store$/, ['Windows']],
  [/-linux$|^flatpak$|^freedesktop-icons$/, ['Linux']],
  [/^widget-ios$/, []],
  [/^speech-recognition$|^widget-runtime$/, ['macOS', 'Windows']],
  // No Linux engine yet; DASH plays natively on Windows only, Smooth Streaming on no desktop.
  [/^media-(engine|player|hls|session)$|^audio-player$/, ['macOS', 'Windows']],
  [/^media-dash$/, ['Windows']],
  [/^media-smoothstreaming$/, []],
];

// Kotlin Multiplatform modules: targets beyond the desktop, from each module's build.
const MOBILE_WEB: Record<string, Platform[]> = {
  share: ['Android', 'iOS', 'Web'],
  location: ['Android', 'iOS', 'Web'],
  authentication: ['Android', 'iOS'],
  'speech-recognition': ['Android', 'iOS'],
  'widget-runtime': ['Android', 'iOS'],
  'widget-ios': ['iOS'],
  'media-engine': ['Android', 'iOS', 'Web'],
  'media-player': ['Android', 'iOS', 'Web'],
  'audio-player': ['Android', 'iOS', 'Web'],
  'media-hls': ['Android', 'iOS', 'Web'],
  'media-dash': ['Android', 'Web'],
  'media-smoothstreaming': ['Android', 'Web'],
  'media-session': ['Android', 'iOS', 'Web'],
};

// Pages documenting a multiplatform library without a <ModuleRequirements> block.
const EXTRA_PAGES: Record<string, Platform[]> = {
  'webview/index.mdx': [...DESKTOP, 'Android', 'iOS', 'Web'],
  'pdf/index.mdx': [...DESKTOP, 'Android', 'iOS', 'Web'],
};

const ORDER: Level[] = ['no', 'recommended', 'required'];
const strictest = (levels: Level[]) => levels.reduce((a, b) => (ORDER.indexOf(b) > ORDER.indexOf(a) ? b : a), 'no' as Level);

function platformsFor(modules: string[]): Platform[] {
  const set = new Set<Platform>();
  for (const m of modules) {
    const desktop = DESKTOP_ONLY.find(([re]) => re.test(m))?.[1] ?? DESKTOP;
    desktop.forEach((p) => set.add(p));
    (MOBILE_WEB[m] ?? []).forEach((p) => set.add(p));
  }
  const all: Platform[] = [...DESKTOP, 'Android', 'iOS', 'Web'];
  return all.filter((p) => set.has(p));
}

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
