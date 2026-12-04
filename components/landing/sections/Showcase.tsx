'use client';

import * as React from 'react';
import Link from 'next/link';
import { type Lang, heroT, pick, showcaseT } from '@/lib/landing-i18n';
import { asset } from '@/lib/site';

interface ShowcaseProps {
  lang: Lang;
}

type Platform = 'Desktop' | 'Android' | 'iOS' | 'Web';

interface ShowcaseApp {
  id: string;
  name: string;
  href: string;
  platforms: Platform[];
  /** Size of `<id>.jpg` and of `<id>-hover.jpg`, the second screenshot shown on hover. */
  w: number;
  h: number;
  hoverW: number;
  hoverH: number;
  /** The release workflow packages a GraalVM native image (packageGraalvm* / createGraalvmNativeDistributable / native-image). */
  graalvm?: boolean;
}

/**
 * Apps whose latest desktop release depends on the Nucleus window (decorated-window-tao /
 * nucleus-application), checked 2026-12-04 against each tagged release (ZonePane confirmed
 * directly by its developer). Platforms are the ones each project says it ships.
 */
const APPS: ShowcaseApp[] = [
  { id: 'spotube', name: 'Spotube', href: 'https://spotube.org', platforms: ['Desktop', 'Android'], w: 1400, h: 875, hoverW: 1400, hoverH: 875, graalvm: true },
  { id: 'metrolist', name: 'Metrolist', href: 'https://metrolist.cc', platforms: ['Desktop', 'Android', 'iOS'], w: 1400, h: 729, hoverW: 1400, hoverH: 729, graalvm: true },
  { id: 'ketch', name: 'Ketch', href: 'https://github.com/linroid/Ketch', platforms: ['Desktop', 'Android', 'iOS', 'Web'], w: 1400, h: 700, hoverW: 1400, hoverH: 700 },
  { id: 'pipixiv', name: 'PiPixiv', href: 'https://pipixiv.com', platforms: ['Desktop', 'Android', 'iOS'], w: 1400, h: 878, hoverW: 1400, hoverH: 878 },
  { id: 'hammer', name: 'Hammer', href: 'https://hammer.ink', platforms: ['Desktop', 'Android'], w: 1400, h: 787, hoverW: 1400, hoverH: 875 },
  { id: 'lightshare', name: 'Light Share', href: 'https://lightshare.markloc.tech', platforms: ['Desktop', 'Android', 'iOS'], w: 1400, h: 788, hoverW: 1400, hoverH: 788 },
  { id: 'qplayer', name: 'QPlayer', href: 'https://github.com/TIMER-err/qplayer', platforms: ['Desktop', 'Android'], w: 1400, h: 746, hoverW: 1400, hoverH: 840, graalvm: true },
  // Closed source: its use of the Nucleus window comes from its developer, not from a tagged release.
  { id: 'zonepane', name: 'ZonePane', href: 'https://zonepane.com', platforms: ['Desktop', 'Android', 'iOS'], w: 1226, h: 692, hoverW: 1400, hoverH: 812 },
  { id: 'wgtunnel', name: 'WG Tunnel', href: 'https://wgtunnel.com', platforms: ['Desktop', 'Android'], w: 1001, h: 651, hoverW: 1337, hoverH: 848, graalvm: true },
];

// Apps that ship Nucleus modules (tray, notifications, …) without its window.
const MODULE_USERS: Array<{ name: string; href: string }> = [
  { name: 'Tasks.org', href: 'https://tasks.org' },
  { name: 'AB Download Manager', href: 'https://abdownloadmanager.com' },
  { name: 'Keyguard', href: 'https://keyguard.dev' },
  { name: 'SimpMusic', href: 'https://simpmusic.org' },
  { name: 'Animeko', href: 'https://animeko.org' },
  { name: 'CrossPaste', href: 'https://crosspaste.com' },
];

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === 'left' ? 'M15 18l-6-6 6-6' : 'M9 6l6 6-6 6'} />
    </svg>
  );
}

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

/**
 * Right under the hero, as on flutter.dev: a row of large cards, one app each, that scrolls
 * sideways. The next card peeks in from the right; the arrows move one card at a time.
 */
export function Showcase({ lang }: ShowcaseProps) {
  const trackRef = React.useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = React.useState(true);
  const [atEnd, setAtEnd] = React.useState(false);

  const syncEdges = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  }, []);

  React.useEffect(() => {
    syncEdges();
    window.addEventListener('resize', syncEdges);
    return () => window.removeEventListener('resize', syncEdges);
  }, [syncEdges]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>('.sc-card');
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' });
  };

  return (
    <section className="showcase" id="showcase" aria-labelledby="showcase-title">
      <div className="section-inner">
        <div className="sc-head">
          <h2 className="showcase-label" id="showcase-title">{pick(heroT.usedBy, lang)}</h2>
          <div className="sc-arrows">
            <button type="button" className="sc-arrow" onClick={() => scrollByCard(-1)} disabled={atStart} aria-label={pick(showcaseT.prev, lang)}>
              <Chevron dir="left" />
            </button>
            <button type="button" className="sc-arrow" onClick={() => scrollByCard(1)} disabled={atEnd} aria-label={pick(showcaseT.next, lang)}>
              <Chevron dir="right" />
            </button>
          </div>
        </div>
      </div>

      <ul className="sc-track" ref={trackRef} onScroll={syncEdges} role="list">
        {APPS.map((app, i) => (
          <li key={app.id} className="sc-card">
            <a href={app.href} target="_blank" rel="noreferrer" className="sc-link">
              <span className="sc-media">
              <img
                className="sc-shot"
                src={asset(`/assets/showcase/${app.id}.jpg`)}
                width={app.w}
                height={app.h}
                alt={`${app.name}, ${pick(showcaseT.kinds[app.id], lang)}`}
                loading={i < 3 ? 'eager' : 'lazy'}
                draggable={false}
              />
              <img
                className="sc-shot sc-shot-hover"
                src={asset(`/assets/showcase/${app.id}-hover.jpg`)}
                width={app.hoverW}
                height={app.hoverH}
                alt=""
                aria-hidden="true"
                loading="lazy"
                draggable={false}
              />
              </span>
              <span className="sc-caption">
                <span className="sc-name">
                  {app.name} <span className="sc-go" aria-hidden="true">↗</span>
                </span>
                <span className="sc-kind">{pick(showcaseT.kinds[app.id], lang)}</span>
                <span className="sc-tags">
                  {app.platforms.join(' · ')}
                  {app.graalvm && <span className="sc-graal">GraalVM native</span>}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="section-inner">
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

        <NameLine label={pick(showcaseT.modulesLine, lang)} apps={MODULE_USERS} />
        <p className="showcase-credits">{pick(showcaseT.credits, lang)}</p>
      </div>
    </section>
  );
}
