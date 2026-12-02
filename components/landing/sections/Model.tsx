import * as React from 'react';
import { SectionHeading } from '@/components/landing/SectionHeading';
import { type Lang, modelT, pick } from '@/lib/landing-i18n';
import { asset } from '@/lib/site';

interface ModelProps {
  lang: Lang;
}

/** The diagram alone, sized for the hero's visual column. */
export function ModelDiagram({ lang }: ModelProps) {
  return <Diagram lang={lang} className="model-diagram model-compact" />;
}

/** Static diagram: one shared Kotlin core, a native app per platform, desktop by Nucleus. */
export function Model({ lang, children }: ModelProps & { children?: React.ReactNode }) {
  return (
    <section className="model" id="model">
      <div className="section-inner">
        <SectionHeading title={pick(modelT.title, lang)} subtitle={pick(modelT.subtitle, lang)} />
        <Diagram lang={lang} className="model-diagram" />
        {children && <div className="model-more" id="multiplatform">{children}</div>}
      </div>
    </section>
  );
}

function Diagram({ lang, className }: ModelProps & { className: string }) {
  const targets = [
    { id: 'desktop', name: 'Desktop', desc: modelT.desktopDesc, nucleus: true },
    { id: 'android', name: 'Android', desc: modelT.androidDesc },
    { id: 'ios', name: 'iOS', desc: modelT.iosDesc },
    { id: 'web', name: 'Web', desc: modelT.webDesc },
  ];
  return (
        <div className={className}>
          <div className="model-core">
            <div className="model-core-name">{pick(modelT.coreName, lang)}</div>
            <code className="model-core-where">commonMain</code>
            <p className="model-core-desc">{pick(modelT.coreDesc, lang)}</p>
          </div>

          <div className="model-links" aria-hidden="true">
            {targets.map((t) => <span key={t.id} className={t.nucleus ? 'is-nucleus' : ''} />)}
          </div>

          <ul className="model-targets" role="list">
            {targets.map((t) => (
              <li key={t.id} className={`model-target ${t.nucleus ? 'is-nucleus' : ''}`}>
                <div className="model-target-head">
                  <span className="model-target-name">{t.name}</span>
                  {t.nucleus && (
                    <span className="model-target-by">
                      <img src={asset('/assets/logo.png')} alt="" />
                      {pick(modelT.byNucleus, lang)}
                    </span>
                  )}
                </div>
                <p className="model-target-desc">{pick(t.desc, lang)}</p>
              </li>
            ))}
          </ul>

          <div className="model-band">{pick(modelT.band, lang)}</div>
        </div>
  );
}
