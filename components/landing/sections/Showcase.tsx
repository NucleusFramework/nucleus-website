import * as React from 'react';
import Link from 'next/link';
import { type Lang, heroT, pick, showcaseT } from '@/lib/landing-i18n';
import { asset, formatStarCount } from '@/lib/site';

interface ShowcaseProps {
  lang: Lang;
}

type Platform = 'Desktop' | 'Android' | 'iOS' | 'Web';

/**
 * Apps whose latest desktop release depends on the Nucleus window (decorated-window-tao /
 * nucleus-application), checked 2026-12-01 against each tagged release. Platforms are the ones each
 * project says it ships; stars are the GitHub count on that date.
 */
const APPS: Array<{
  id: string;
  name: string;
  href: string;
  platforms: Platform[];
  stars?: number;
  w: number;
  h: number;
  /** Card size, by how much the screenshot shows: polished multi-device shots large. */
  size: 'large' | 'medium';
  /** The release workflow packages a GraalVM native image (packageGraalvm* / createGraalvmNativeDistributable). */
  graalvm?: boolean;
}> = [
  { id: 'ketch', name: 'Ketch', href: 'https://github.com/linroid/Ketch', platforms: ['Desktop', 'Android', 'iOS', 'Web'], stars: 588, w: 1400, h: 700, size: 'large' },
  { id: 'pipixiv', name: 'PiPixiv', href: 'https://pipixiv.com', platforms: ['Desktop', 'Android', 'iOS'], stars: 299, w: 1400, h: 1120, size: 'large' },
  { id: 'spotube', name: 'Spotube', href: 'https://spotube.org', platforms: ['Desktop', 'Android'], stars: 51059, w: 1400, h: 1035, size: 'medium', graalvm: true },
  { id: 'hammer', name: 'Hammer', href: 'https://hammer.ink', platforms: ['Desktop', 'Android'], stars: 826, w: 1400, h: 788, size: 'medium' },
  { id: 'qplayer', name: 'QPlayer', href: 'https://github.com/TIMER-err/qplayer', platforms: ['Desktop', 'Android'], stars: 552, w: 1400, h: 746, size: 'medium', graalvm: true },
];

// Also on the Nucleus window, listed by name below the cards.
const MORE: Array<{ name: string; href: string }> = [
  // Closed source: its use of the Nucleus window comes from its developer, not from a tagged release.
  { name: 'ZonePane', href: 'https://zonepane.com' },
  { name: 'WG Tunnel', href: 'https://wgtunnel.com' },
];

// Apps that ship Nucleus modules (tray, notifications, …) without its window.
const MODULE_USERS: Array<{ name: string; href: string }> = [
  { name: 'Tasks.org', href: 'https://tasks.org' },
  { name: 'Metrolist', href: 'https://metrolist.cc' },
  { name: 'AB Download Manager', href: 'https://abdownloadmanager.com' },
  { name: 'Keyguard', href: 'https://keyguard.dev' },
  { name: 'SimpMusic', href: 'https://simpmusic.org' },
  { name: 'Animeko', href: 'https://animeko.org' },
  { name: 'CrossPaste', href: 'https://crosspaste.com' },
];

function NameLine({ label, apps }: { label: string; apps: Array<{ name: string; href: string }> }) {
  return (
    <p className="showcase-more">
      {label}{' '}
      {apps.map((m, i) => (
        <React.Fragment key={m.name}>
          {i > 0 && ' · '}
          <a href={m.href} target="_blank" rel="noreferrer">{m.name}</a>
        </React.Fragment>
      ))}
    </p>
  );
}

/** Right under the hero: real apps on Nucleus, the ones on its window with their own screenshots. */
export function Showcase({ lang }: ShowcaseProps) {
  return (
    <section className="showcase" id="showcase" aria-labelledby="showcase-title">
      <div className="section-inner">
        <h2 className="showcase-label" id="showcase-title">{pick(heroT.usedBy, lang)}</h2>

        <div className="showcase-grid">
          {APPS.map((app) => (
            <a key={app.id} href={app.href} target="_blank" rel="noreferrer" className={`showcase-card showcase-card-${app.size}`}>
              <div className="showcase-shot">
                <img src={asset(`/assets/showcase/${app.id}.jpg`)} width={app.w} height={app.h} alt={app.name} loading={app.size === 'large' ? 'eager' : 'lazy'} />
              </div>
              <div className="showcase-meta">
                <div className="showcase-titles">
                  <span className="showcase-name">{app.name}</span>
                  <span className="showcase-kind">{pick(showcaseT.kinds[app.id], lang)}</span>
                </div>
                {app.stars !== undefined && (
                  <span className="showcase-stars" title={`${app.stars} ${pick(showcaseT.stars, lang)}`}>
                    ★ {formatStarCount(app.stars)}
                  </span>
                )}
              </div>
              <ul className="showcase-platforms" role="list">
                {app.platforms.map((p) => <li key={p}>{p}</li>)}
                {app.graalvm && <li className="showcase-graalvm">GraalVM native</li>}
              </ul>
            </a>
          ))}
        </div>

        <div className="showcase-perks">
          <span className="showcase-perks-label">{pick(showcaseT.gives, lang)}</span>
          <ul role="list">
            {showcaseT.perks.map((p) => (
              <li key={p.docs}>
                <Link href={`${lang === 'fr' ? '/fr' : '/en'}/docs/${p.docs}`}>{pick(p.label, lang)}</Link>
              </li>
            ))}
          </ul>
        </div>

        <NameLine label={pick(showcaseT.more, lang)} apps={MORE} />
        <NameLine label={pick(showcaseT.modulesLine, lang)} apps={MODULE_USERS} />
        <p className="showcase-credits">{pick(showcaseT.credits, lang)}</p>
      </div>
    </section>
  );
}
