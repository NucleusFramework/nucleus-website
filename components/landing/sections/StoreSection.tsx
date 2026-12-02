import * as React from 'react';
import Link from 'next/link';
import { type Bi, type Lang, publishT, storesT, pick } from '@/lib/landing-i18n';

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

/** The three store cards, without a heading: the publishing section frames them. */
export function StoreSection({ lang }: StoreSectionProps) {
  const docsBase = lang === 'fr' ? '/fr/docs' : '/en/docs';

  return (
    <>
        <div className="stores-grid">
          {STORES.map((s) => (
            <article key={s.key} className={`store-card store-card-${s.key}`}>
              <div className="store-card-head">
                <div className="store-card-titles">
                  <h3 className="store-card-name">{pick(s.name, lang)}</h3>
                  <span className="store-card-os">{pick(s.os, lang)}</span>
                </div>
              </div>

              <code className="store-card-api">{s.api}</code>
              <span className="store-card-pkg">dev.nucleusframework:{s.pkg}</span>

              <ul className="store-card-points">
                {pick(s.points, lang).map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>

              <Link href={`${docsBase}/${s.docs}`} className="store-card-link">
                {pick(storesT.guide, lang).replace('{store}', pick(s.name, lang))}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </article>
          ))}
        </div>

        <p className="stores-note">{pick(storesT.labNote, lang)}</p>
    </>
  );
}

/** The direct-distribution cards, in the same layout as the store cards so both tabs weigh the same. */
export function DirectSection({ lang }: StoreSectionProps) {
  const docsBase = lang === 'fr' ? '/fr/docs' : '/en/docs';
  return (
    <div className="stores-grid">
      {publishT.directCards.map((c) => (
        <article key={c.key} className={`store-card store-card-direct-${c.key}`}>
          <div className="store-card-head">
            <div className="store-card-titles">
              <h3 className="store-card-name">{pick(c.name, lang)}</h3>
              <span className="store-card-os">{pick(c.os, lang)}</span>
            </div>
          </div>
          <code className="store-card-api">{c.api}</code>
          <span className="store-card-pkg">{c.pkg}</span>
          <ul className="store-card-points">
            {pick(c.points, lang).map((p) => <li key={p}>{p}</li>)}
          </ul>
          <Link href={`${docsBase}/${c.docs}`} className="store-card-link">
            {pick(c.link, lang)}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </article>
      ))}
    </div>
  );
}
