'use client';

import * as React from 'react';
import Link from 'next/link';
import { type Lang, heroT, pick } from '@/lib/landing-i18n';
import { NUCLEUS_VERSION } from '@/lib/nucleus-version';
import { SITE, formatStarCount } from '@/lib/site';
import { AgentPrompt } from './AgentPrompt';


interface HeroProps {
  lang: Lang;
  stars?: number | null;
}

const PLUGIN_LINE = `id("dev.nucleusframework") version "${NUCLEUS_VERSION}"`;

/** The plugin line with a copy button, shown in the hero and in the closing call to action. */
export function InstallLine({ lang }: { lang: Lang }) {
  const [copied, setCopied] = React.useState(false);
  const line = PLUGIN_LINE;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(line);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard denied: the line stays selectable.
    }
  };
  return (
    <div className="hero-install">
      <span className="hero-install-file">{pick(heroT.installLabel, lang)}</span>
      <code className="hero-install-code">{line}</code>
      <button type="button" className="hero-install-copy" onClick={copy}>
        {pick(copied ? heroT.copied : heroT.copy, lang)}
      </button>
    </div>
  );
}

export function Hero({ lang, stars = null }: HeroProps) {
  const base = lang === 'fr' ? '/fr' : '/en';

  return (
    <section className="hero hero-centered">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">{pick(heroT.eyebrow, lang)}</p>

          <h1 className="hero-h1">{pick(heroT.h1, lang)}</h1>
          <p className="hero-sub">{pick(heroT.sub, lang)}</p>

          <div className="hero-cta">
            <Link href={`${base}/docs/start/quickstart`} className="btn btn-primary">
              {pick(heroT.ctaPrimary, lang)}
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link href={`${base}/docs/migrate/from-jb-compose`} className="btn btn-ghost">
              {pick(heroT.ctaSecondary, lang)}
            </Link>
          </div>

          {/* The plugin line and the meta share one row on wide screens. */}
          <div className="hero-tools">
          <InstallLine lang={lang} />

          <div className="hero-meta">
            <a href={SITE.github} className="hero-stars" target="_blank" rel="noreferrer">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.22.48-2.69-1.07-2.69-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.23.83 1.23.83.72 1.23 1.88.87 2.34.67.07-.52.28-.87.5-1.07-1.77-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.13 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.03 2.2-.82 2.2-.82.44 1.11.16 1.93.08 2.13.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.19c0 .21.15.46.55.38A8 8 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              {stars !== null && <span className="hero-stars-num">{formatStarCount(stars)}</span>}
              <span className="hero-stars-label">{pick(heroT.stars, lang)}</span>
            </a>
            <span className="hero-meta-sep" aria-hidden="true">·</span>
            <span>{pick(heroT.license, lang)}</span>
            <span className="hero-meta-sep" aria-hidden="true">·</span>
            <AgentPrompt lang={lang} />
          </div>
          </div>
        </div>

      </div>
    </section>
  );
}
