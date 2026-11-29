import * as React from 'react';
import { TopNav } from './sections/TopNav';
import { Footer } from './sections/Footer';
import type { Lang } from '@/lib/landing-i18n';

export interface LegalSection {
  title: string;
  body: React.ReactNode;
}

interface LegalPageProps {
  lang: Lang;
  title: string;
  updated: string;
  intro?: React.ReactNode;
  sections: LegalSection[];
}

/** Plain text page (legal notice, privacy) in the landing chrome. */
export function LegalPage({ lang, title, updated, intro, sections }: LegalPageProps) {
  return (
    <div className="landing-root">
      <a className="skip-link" href="#content">{lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
      <TopNav lang={lang} />
      <main className="legal" id="content">
        <article className="legal-inner">
          <h1 className="legal-title">{title}</h1>
          <p className="legal-updated">{updated}</p>
          {intro && <div className="legal-intro">{intro}</div>}
          {sections.map((s) => (
            <section key={s.title} className="legal-section">
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}
        </article>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
