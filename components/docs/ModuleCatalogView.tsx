'use client';

import * as React from 'react';
import type { CatalogEntry, Platform } from './module-catalog-data';
import { PlatformIcon } from '@/components/icons/PlatformIcon';

const PLATFORMS: Platform[] = ['macOS', 'Windows', 'Linux', 'Android', 'iOS', 'Web'];

const TEXT = {
  en: {
    search: 'Filter modules',
    all: 'All',
    category: 'Category',
    allCategories: 'All categories',
    count: (n: number) => `${n} module pages`,
    none: 'No module matches these filters.',
    plugin: 'Gradle plugin required',
    pluginSoft: 'Gradle plugin recommended',
    window: 'Window runtime required',
    onDesktop: ' on desktop',
  },
  fr: {
    search: 'Filtrer les modules',
    all: 'Toutes',
    category: 'Catégorie',
    allCategories: 'Toutes les catégories',
    count: (n: number) => `${n} pages de modules`,
    none: 'Aucun module ne correspond à ces filtres.',
    plugin: 'Plugin Gradle requis',
    pluginSoft: 'Plugin Gradle recommandé',
    window: 'Window runtime requis',
    onDesktop: ' sur desktop',
  },
} as const;

/** Filterable list of module pages: by platform, category and text. */
export function ModuleCatalogView({ entries, lang }: { entries: CatalogEntry[]; lang: string }) {
  const t = lang === 'fr' ? TEXT.fr : TEXT.en;
  const [platform, setPlatform] = React.useState<Platform | null>(null);
  const [category, setCategory] = React.useState('');
  const [query, setQuery] = React.useState('');
  const categories = React.useMemo(() => [...new Set(entries.map((e) => e.category))], [entries]);

  // The Gradle plugin and window-runtime only concern desktop builds: hide their badges when
  // the reader filters on Android, iOS or Web.
  const desktopView = !platform || platform === 'macOS' || platform === 'Windows' || platform === 'Linux';
  const q = query.trim().toLowerCase();
  const shown = entries.filter(
    (e) =>
      (!platform || e.platforms.includes(platform)) &&
      (!category || e.category === category) &&
      (!q || `${e.title} ${e.description}`.toLowerCase().includes(q)),
  );

  return (
    <div className="mcat not-prose">
      <div className="mcat-filters">
        <input
          className="mcat-search"
          type="search"
          placeholder={t.search}
          aria-label={t.search}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="mcat-platforms" role="group">
          <button type="button" aria-pressed={!platform} className={!platform ? 'is-on' : ''} onClick={() => setPlatform(null)}>
            {t.all}
          </button>
          {PLATFORMS.map((p) => (
            <button key={p} type="button" aria-pressed={platform === p} className={platform === p ? 'is-on' : ''} onClick={() => setPlatform(p)}>
              <PlatformIcon platform={p} />
              {p}
            </button>
          ))}
        </div>
        <select className="mcat-category" aria-label={t.category} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">{t.allCategories}</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <p className="mcat-count">{t.count(shown.length)}</p>

      {shown.length === 0 ? (
        <p className="mcat-none">{t.none}</p>
      ) : (
        <ul className="mcat-list">
          {shown.map((e) => {
            // A page whose module also runs beyond the desktop says the needs are desktop ones.
            const scope = e.platforms.some((p) => p === 'Android' || p === 'iOS' || p === 'Web') ? t.onDesktop : '';
            return (
            <li key={e.url}>
              <a href={e.url} className="mcat-item">
                <span className="mcat-title">{e.title}</span>
                <span className="mcat-desc">{e.description}</span>
                <span className="mcat-meta">
                  <span className="mcat-cat">{e.category}</span>
                  <span className="mcat-os">
                    {e.platforms.map((p) => <PlatformIcon key={p} platform={p} label={p} />)}
                  </span>
                  {desktopView && e.plugin === 'required' && <span className="mcat-need">{t.plugin}{scope}</span>}
                  {desktopView && e.plugin === 'recommended' && <span className="mcat-soft">{t.pluginSoft}{scope}</span>}
                  {desktopView && e.windowRuntime === 'required' && <span className="mcat-need">{t.window}{scope}</span>}
                </span>
              </a>
            </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
