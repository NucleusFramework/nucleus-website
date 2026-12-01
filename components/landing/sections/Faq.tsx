import * as React from 'react';
import Link from 'next/link';
import { SectionHeading } from '@/components/landing/SectionHeading';
import { type Lang, faqT, finalCtaT, pick } from '@/lib/landing-i18n';
import { InstallLine } from './Hero';

interface FaqProps {
  lang: Lang;
}

/** Native <details>: keyboard and screen-reader support come from the browser. */
export function Faq({ lang }: FaqProps) {
  const docs = `/${lang}/docs`;
  return (
    <section className="faq" id="faq">
      <div className="section-inner">
        <SectionHeading title={pick(faqT.title, lang)} />
        <div className="faq-list">
          {pick(faqT.items, lang).map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>
                {item.a}
                {item.link && (
                  <>
                    {' '}
                    <Link href={`${docs}/${item.link.href}`}>{item.link.label}</Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ lang }: FaqProps) {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="section-inner final-cta-inner">
        <h2 className="final-cta-title" id="final-cta-title">{pick(finalCtaT.title, lang)}</h2>
        <p className="final-cta-sub">{pick(finalCtaT.sub, lang)}</p>
        <InstallLine lang={lang} />
        <Link href={`/${lang}/docs/start/quickstart`} className="btn btn-primary">
          {pick(finalCtaT.cta, lang)}
        </Link>
      </div>
    </section>
  );
}
