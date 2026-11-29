import * as React from 'react';
import Link from 'next/link';
import { SectionHeading } from '@/components/landing/SectionHeading';
import { type Bi, type Lang, storesT, pick } from '@/lib/landing-i18n';

interface StoreSectionProps {
  lang: Lang;
}

interface Store {
  key: 'ms' | 'mac' | 'flathub';
  name: Bi<string>;
  os: Bi<string>;
  /** The entry point a reader would type first. */
  api: string;
  pkg: string;
  points: Bi<string[]>;
  docs: string;
}

const STORES: Store[] = [
  {
    key: 'ms',
    name: storesT.msName,
    os: storesT.msOs,
    api: 'MicrosoftStore.purchases',
    pkg: 'nucleus.microsoft-store',
    points: storesT.msPoints,
    docs: 'microsoft-store',
  },
  {
    key: 'mac',
    name: storesT.macName,
    os: storesT.macOs,
    api: 'MacAppStore.purchases',
    pkg: 'nucleus.mac-app-store',
    points: storesT.macPoints,
    docs: 'mac-app-store',
  },
  {
    key: 'flathub',
    name: storesT.flathubName,
    os: storesT.flathubOs,
    api: 'linux { flathub { } }',
    pkg: 'nucleus.flatpak',
    points: storesT.flathubPoints,
    docs: 'flathub',
  },
];

export function StoreSection({ lang }: StoreSectionProps) {
  const docsBase = lang === 'fr' ? '/fr/docs' : '/en/docs';

  return (
    <section className="stores" id="stores">
      <div className="section-inner">
        <SectionHeading
          eyebrow={pick(storesT.eyebrow, lang)}
          title={pick(storesT.title, lang)}
          subtitle={pick(storesT.subtitle, lang)}
        />

        <div className="stores-grid">
          {STORES.map((s) => (
            <article key={s.key} className={`store-card store-card-${s.key}`}>
              <div className="store-card-head">
                <StoreMark kind={s.key} />
                <div className="store-card-titles">
                  <h3 className="store-card-name">{pick(s.name, lang)}</h3>
                  <span className="store-card-os">{pick(s.os, lang)}</span>
                </div>
                <span className="store-card-new">{pick(storesT.newIn, lang)}</span>
              </div>

              <code className="store-card-api">{s.api}</code>
              <span className="store-card-pkg">dev.nucleusframework:{s.pkg}</span>

              <ul className="store-card-points">
                {pick(s.points, lang).map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>

              <Link href={`${docsBase}/${s.docs}`} className="store-card-link">
                {pick(storesT.guide, lang)}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </article>
          ))}
        </div>

        <p className="stores-note">{pick(storesT.labNote, lang)}</p>
      </div>
    </section>
  );
}

/** Generic glyphs, not the stores' logos: a bag, an apple-less "A" tile, a package. */
function StoreMark({ kind }: { kind: Store['key'] }) {
  return (
    <span className="store-mark" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {kind === 'ms' && (
          <>
            <path d="M4 8h16l-1.2 11.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </>
        )}
        {kind === 'mac' && (
          <>
            <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
            <path d="M8.5 16 12 8l3.5 8M9.8 13.2h4.4" />
          </>
        )}
        {kind === 'flathub' && (
          <>
            <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" />
            <path d="M4 7.5 12 12l8-4.5M12 12v9" />
          </>
        )}
      </svg>
    </span>
  );
}
