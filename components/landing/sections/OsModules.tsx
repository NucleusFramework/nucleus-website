import * as React from 'react';
import Link from 'next/link';
import { SectionHeading } from '@/components/landing/SectionHeading';
import { highlightKotlin } from '@/components/landing/CodeBlock';
import { type Bi, type Lang, desktopCompareT, osModulesT, pick } from '@/lib/landing-i18n';
import { MODULE_STATS } from '@/lib/module-stats';

interface OsModulesProps {
  lang: Lang;
}

/** One real call; everything under the waterline is what Nucleus already did for it. */
const CALL = `notification(title = "Build complete", message = "Installer ready").send()`;

function cell(value: string | Bi<string> | undefined, lang: Lang): string {
  if (!value) return '';
  return typeof value === 'string' ? value : pick(value, lang);
}

/** What Nucleus adds to Compose Desktop: the native work under one Kotlin call, then every module by category. */
export function OsModules({ lang }: OsModulesProps) {
  const base = lang === 'fr' ? '/fr' : '/en';
  return (
    <section className="osm" id="native-apis">
      <div className="section-inner">
        <SectionHeading title={pick(desktopCompareT.title, lang)} subtitle={pick(osModulesT.subtitle, lang)} />

        {/* Adoption à la carte: most modules need neither the Nucleus window nor the plugin. */}
        <div className="osm-carte">
          <span className="osm-carte-tag">{pick(osModulesT.alacarte, lang)}</span>
          <span className="osm-carte-stat">
            <strong>{MODULE_STATS.withoutWindow}/{MODULE_STATS.total}</strong> {pick(osModulesT.withoutWindow, lang)}
          </span>
          <span className="osm-carte-stat">
            <strong>{MODULE_STATS.withoutPlugin}</strong> {pick(osModulesT.withoutPlugin, lang)}
          </span>
          <span className="osm-carte-stat">
            <strong>{MODULE_STATS.standalone}</strong> {pick(osModulesT.standalone, lang)}
          </span>
          <Link href={`${base}/docs/concepts/modules`} className="osm-carte-link">
            {pick(osModulesT.requirements, lang)}
          </Link>
        </div>

        <figure className="iceberg">
          <div className="iceberg-top">
            <span className="iceberg-label">{pick(osModulesT.youWrite, lang)}</span>
            <code className="iceberg-call" dangerouslySetInnerHTML={{ __html: highlightKotlin(CALL) }} />
          </div>

          <div className="iceberg-water" aria-hidden="true" />

          <div className="iceberg-deep">
            <span className="iceberg-label">{pick(osModulesT.underneath, lang)}</span>
            <div className="iceberg-scroll">
              <table className="iceberg-table">
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">{pick(osModulesT.underneath, lang)}</span></th>
                    <th scope="col">macOS</th>
                    <th scope="col">Windows</th>
                    <th scope="col">Linux</th>
                  </tr>
                </thead>
                <tbody>
                  {osModulesT.layers.map((l) => (
                    <tr key={pick(l.label, 'en')}>
                      <th scope="row">{pick(l.label, lang)}</th>
                      {l.all ? (
                        <td colSpan={3} className="iceberg-all">{pick(l.all, lang)}</td>
                      ) : (
                        <>
                          <td>{cell(l.mac, lang)}</td>
                          <td>{cell(l.win, lang)}</td>
                          <td>{cell(l.linux, lang)}</td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </figure>

        <div className="osm-cats">
          {osModulesT.categories.map((cat) => (
            <div key={pick(cat.name, 'en')} className="osm-cat">
              <h3 className="osm-cat-name">{pick(cat.name, lang)}</h3>
              <ul className="osm-cat-list" role="list">
                {cat.items.map((it) => (
                  <li key={pick(it.name, 'en')}>
                    {/* TODO: link the video player once its docs page exists (feat/media-player). */}
                    {it.docs ? (
                      <Link href={`${base}/docs/${it.docs}`} className="osm-chip">{pick(it.name, lang)}</Link>
                    ) : (
                      <span className="osm-chip osm-chip-plain">{pick(it.name, lang)}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="osm-cta">
          <Link href={`${base}/docs/concepts/modules`} className="btn btn-ghost">
            {pick(osModulesT.cta, lang)}
          </Link>
        </div>
      </div>
    </section>
  );
}
