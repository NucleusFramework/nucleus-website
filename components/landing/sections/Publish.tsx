'use client';

import * as React from 'react';
import { SectionHeading } from '@/components/landing/SectionHeading';
import { type Lang, pick, publishT } from '@/lib/landing-i18n';
import { ShipPipeline } from './ShipPipeline';
import { DirectSection, StoreSection } from './StoreSection';

interface PublishProps {
  lang: Lang;
}

type Mode = 'direct' | 'stores';

/** One CI, two destinations: direct distribution or the stores, one at a time. */
export function Publish({ lang }: PublishProps) {
  const [mode, setMode] = React.useState<Mode>('direct');

  // A #stores link opens the stores tab; the nav's #publish lands on the default tab.
  React.useEffect(() => {
    const sync = () => {
      if (window.location.hash === '#stores') setMode('stores');
      else if (window.location.hash === '#direct') setMode('direct');
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const modes: Array<{ id: Mode; label: string }> = [
    { id: 'direct', label: pick(publishT.directTag, lang) },
    { id: 'stores', label: pick(publishT.storeTag, lang) },
  ];

  return (
    <section className="publish" id="publish">
      {/* Anchors for the nav; both land on the section, the effect picks the tab. */}
      <span id="stores" className="publish-anchor" aria-hidden="true" />
      <span id="direct" className="publish-anchor" aria-hidden="true" />
      <div className="section-inner">
        <SectionHeading title={pick(publishT.title, lang)} subtitle={pick(publishT.subtitle, lang)} />

        <div className="publish-tabs" role="tablist" aria-label={pick(publishT.title, lang)}>
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              id={`publish-tab-${m.id}`}
              aria-selected={mode === m.id}
              aria-controls={`publish-panel-${m.id}`}
              className={`publish-tab ${mode === m.id ? 'is-active' : ''}`}
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="publish-mode">
          {/* The CI is shared: only its last stage and what follows depend on the destination. */}
          <ShipPipeline lang={lang} target={mode} />

          {/* Both panels share one grid cell: the taller one sets the height, so switching never moves the page. */}
          <div className="publish-panels">
            {modes.map((m) => (
              <div
                key={m.id}
                role="tabpanel"
                id={`publish-panel-${m.id}`}
                aria-labelledby={`publish-tab-${m.id}`}
                aria-hidden={mode !== m.id}
                inert={mode !== m.id ? true : undefined}
                className={`publish-panel ${mode === m.id ? 'is-active' : ''}`}
              >
                <p className="publish-mode-desc">
                  {pick(m.id === 'direct' ? publishT.directDesc : publishT.storeDesc, lang)}
                </p>
                {m.id === 'direct' ? <DirectSection lang={lang} /> : <StoreSection lang={lang} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
