import * as React from 'react';
import Link from 'next/link';
import { SectionHeading } from '@/components/landing/SectionHeading';
import { type Lang, perfT, pick } from '@/lib/landing-i18n';

interface PerfProps {
  lang: Lang;
}

/** Measured run-time cost of a packaged app; the runtime choice itself lives in the docs. */
export function Perf({ lang }: PerfProps) {
  // Same Hello World on both runtimes, side by side, so neither row reads as the typical figure.
  const rows = [
    {
      runtime: perfT.native,
      stats: [
        { value: '~0.2', unit: 's', label: perfT.coldStart },
        { value: '~35', unit: 'MB', label: perfT.ram },
        { value: '~40', unit: 'MB', label: perfT.installer },
      ],
    },
    {
      runtime: perfT.jvm,
      stats: [
        { value: '~1.0', unit: 's', label: perfT.coldStart },
        { value: '~120', unit: 'MB', label: perfT.ram },
        { value: '~60', unit: 'MB', label: perfT.installer },
      ],
    },
  ];
  return (
    <section className="perf" id="perf">
      <div className="section-inner">
        <SectionHeading title={pick(perfT.title, lang)} subtitle={pick(perfT.subtitle, lang)} />
        <div className="perf-rows">
          {rows.map((r) => (
            <div key={pick(r.runtime, 'en')} className="perf-row">
              <span className="perf-row-label">{pick(r.runtime, lang)}</span>
              <div className="perf-stats">
                {r.stats.map((s) => (
                  <div key={s.unit + s.value} className="perf-stat">
                    <span className="perf-stat-value">{s.value}<span className="perf-stat-unit">{s.unit}</span></span>
                    <span className="perf-stat-label">{pick(s.label, lang)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="perf-footnote">
          {pick(perfT.footnote, lang)}{' '}
          <Link href={`/${lang}/docs/performance`}>{pick(perfT.compare, lang)}</Link>
        </p>
      </div>
    </section>
  );
}
