'use client';

import * as React from 'react';
import { TopNav } from './sections/TopNav';
import { Hero } from './sections/Hero';
import { QuickStart } from './sections/QuickStart';
import { Pitch } from './sections/Pitch';
import { ComponentShelf } from './sections/ComponentShelf';
import { Features } from './sections/Features';
import { Perf } from './sections/Perf';
import { NativeParadox } from './sections/NativeParadox';
import { ShipPipeline } from './sections/ShipPipeline';
import { StoreSection } from './sections/StoreSection';
import { Faq, FinalCta } from './sections/Faq';
import { Community } from './sections/Community';
import { Footer } from './sections/Footer';
import type { Lang } from '@/lib/landing-i18n';

const ACCENT = '#5B8DEF';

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
      {/* What it is → what it looks like → why → what you get → how it runs → how you ship → where you sell. */}
      <Hero accent={ACCENT} lang={lang} stars={stars} />
      <QuickStart lang={lang} />
      <Pitch lang={lang} />
      <NativeParadox lang={lang} />
      <Features lang={lang} />
      <section className="shelf" aria-label={lang === 'fr' ? 'Composants multiplateformes' : 'Multiplatform components'}>
        <div className="section-inner">
          <ComponentShelf lang={lang} />
        </div>
      </section>
      <Perf lang={lang} />
      <ShipPipeline lang={lang} />
      <StoreSection lang={lang} />
      <Faq lang={lang} />
      <FinalCta lang={lang} />
      <Community lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
