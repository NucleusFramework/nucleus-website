'use client';

import * as React from 'react';
import { TopNav } from './sections/TopNav';
import { Hero } from './sections/Hero';
import { Showcase } from './sections/Showcase';
import { Model } from './sections/Model';
import { ComponentShelf } from './sections/ComponentShelf';
import { Perf } from './sections/Perf';
import { OsModules } from './sections/OsModules';
import { AgentsAI } from './sections/AgentsAI';
import { Publish } from './sections/Publish';
import { Faq, FinalCta } from './sections/Faq';
import { Community } from './sections/Community';
import { Footer } from './sections/Footer';
import type { Lang } from '@/lib/landing-i18n';

interface LandingPageProps {
  lang?: Lang;
  stars?: number | null;
}

export function LandingPage({ lang = 'en', stars = null }: LandingPageProps) {
  return (
    <div className="landing-root">
      <a className="skip-link" href="#content">{lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
      <TopNav lang={lang} />
      <main id="content">
      {/* What it is → who uses it → one core, native everywhere → what it adds to Compose Desktop, module by module → packaging and publishing → coding with an agent → proof. */}
      <Hero lang={lang} stars={stars} />
      <Showcase lang={lang} />
      <Model lang={lang}>
        <ComponentShelf lang={lang} />
      </Model>
      <OsModules lang={lang} />
      <Publish lang={lang} />
      <AgentsAI lang={lang} />
      <Perf lang={lang} />
      <Faq lang={lang} />
      <FinalCta lang={lang} />
      <Community lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
