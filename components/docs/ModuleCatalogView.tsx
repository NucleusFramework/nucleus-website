'use client';

import * as React from 'react';
import type { CatalogEntry, Platform } from './module-catalog-data';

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
  },
} as const;

/** Filterable list of module pages: by platform, category and text. */
export function ModuleCatalogView({ entries, lang }: { entries: CatalogEntry[]; lang: string }) {
  const t = lang === 'fr' ? TEXT.fr : TEXT.en;
  const [platform, setPlatform] = React.useState<Platform | null>(null);
  const [category, setCategory] = React.useState('');
  const [query, setQuery] = React.useState('');
  const categories = React.useMemo(() => [...new Set(entries.map((e) => e.category))], [entries]);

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
          {shown.map((e) => (
            <li key={e.url}>
              <a href={e.url} className="mcat-item">
                <span className="mcat-title">{e.title}</span>
                <span className="mcat-desc">{e.description}</span>
                <span className="mcat-meta">
                  <span className="mcat-cat">{e.category}</span>
                  {e.platforms.map((p) => <span key={p} className="mcat-badge">{p}</span>)}
                  {e.plugin === 'required' && <span className="mcat-need">{t.plugin}</span>}
                  {e.plugin === 'recommended' && <span className="mcat-soft">{t.pluginSoft}</span>}
                  {e.windowRuntime === 'required' && <span className="mcat-need">{t.window}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
