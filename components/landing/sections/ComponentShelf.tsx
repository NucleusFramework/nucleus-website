import * as React from 'react';
import Link from 'next/link';
import { type Bi, type Lang, componentsT, pick } from '@/lib/landing-i18n';

interface ShippedComponent {
  api: string;
  pkg: string;
  name: Bi<string>;
  /** Native engines this one composable replaces, one per platform. */
  replaces: string[];
  /** Docs path under /docs (locale prefix applied at render); no link while it is unset. */
  docs?: string;
  comingSoon?: boolean;
}

// Add a component here and it appears in the shelf — nothing else to touch.
const COMPONENTS: ShippedComponent[] = [
  {
    api: 'VideoPlayerSurface(state)',
    // TODO: link the media player docs page once it exists (feat/media-player is not merged yet).
    pkg: 'dev.nucleusframework:nucleus.media-player',
    name: { en: 'Video player', fr: 'Lecteur vidéo' },
    replaces: ['ExoPlayer', 'AVPlayer', '<video>', 'Media Foundation', 'GStreamer'],
  },
  {
    api: 'PdfReader(state)',
    docs: 'pdf',
    pkg: 'dev.nucleusframework:pdfium',
    name: { en: 'PDF reader', fr: 'Lecteur PDF' },
    replaces: ['PdfRenderer', 'PDFKit', 'PDF.js', 'PDFBox'],
  },
  {
    api: 'WebView(state)',
    docs: 'webview',
    pkg: 'dev.nucleusframework:composewebview',
    name: { en: 'WebView', fr: 'WebView' },
    replaces: ['WebView', 'WKWebView', 'iframe', 'WebView2'],
  },
  {
    api: 'ShareSheet.share { }',
    docs: 'os/share',
    pkg: 'dev.nucleusframework:nucleus.share',
    name: { en: 'Share sheet', fr: 'Feuille de partage' },
    replaces: ['Sharesheet', 'UIActivityViewController', 'NSSharingServicePicker', 'Web Share API', 'Windows Share', 'XDG portal'],
  },
  {
    api: 'Geolocation.currentLocation()',
    docs: 'os/location',
    pkg: 'dev.nucleusframework:nucleus.location',
    name: { en: 'Location', fr: 'Localisation' },
    replaces: ['LocationManager', 'Core Location', 'Geolocation API', 'WinRT Geolocator', 'GeoClue'],
  },
  {
    api: 'SpeechRecognition.start { }',
    docs: 'os/speech-recognition',
    pkg: 'dev.nucleusframework:nucleus.speech-recognition',
    name: { en: 'Speech recognition', fr: 'Reconnaissance vocale' },
    replaces: ['SpeechRecognizer', 'SFSpeechRecognizer', 'SAPI'],
  },
  {
    api: 'Authenticator.authenticate(prompt)',
    docs: 'os/authentication',
    pkg: 'dev.nucleusframework:nucleus.authentication',
    name: { en: 'Biometric authentication', fr: 'Authentification biométrique' },
    replaces: ['BiometricPrompt', 'LAContext', 'Windows Hello', 'polkit'],
  },
  {
    api: 'NucleusWidget',
    docs: 'os/widgets',
    pkg: 'dev.nucleusframework:nucleus.widget-runtime',
    name: { en: 'Home-screen widgets', fr: 'Widgets d\'écran d\'accueil' },
    replaces: ['RemoteViews (Android)', 'WidgetKit (iOS)', 'WidgetKit (macOS)', 'Windows Widgets'],
  },
];

interface ComponentShelfProps {
  lang: Lang;
}

export function ComponentShelf({ lang }: ComponentShelfProps) {
  const docsBase = lang === 'fr' ? '/fr/docs' : '/en/docs';
  return (
    <div className="cmpts">
      <div className="cmpts-head">
        <p className="cmpts-title">{pick(componentsT.title, lang)}</p>
        <p className="cmpts-sub">{pick(componentsT.subtitle, lang)}</p>
      </div>

      <div className="cmpts-list">
        {COMPONENTS.map((c) => {
          const className = `cmpts-row${c.comingSoon ? ' cmpts-row-soon' : ''}${c.docs ? ' cmpts-row-link' : ''}`;
          const body = (
            <>
            <div className="cmpts-left">
              <div className="cmpts-name-line">
                <span className="cmpts-name">{pick(c.name, lang)}</span>
                {c.comingSoon && (
                  <span className="cmpts-soon">{pick(componentsT.comingSoon, lang)}</span>
                )}
              </div>
              <code className="cmpts-pill">{c.api}</code>
              <span className="cmpts-pkg">{c.pkg}</span>
            </div>

            <div className="cmpts-replaces">
              <span className="cmpts-replaces-label">{pick(componentsT.replaces, lang)}</span>
              <span className="cmpts-engines">
                {c.replaces.map((e, i) => (
                  <React.Fragment key={e}>
                    {i > 0 && <span className="cmpts-dot" aria-hidden="true">·</span>}
                    <span className="cmpts-engine">{e}</span>
                  </React.Fragment>
                ))}
              </span>
            </div>
            </>
          );
          // The whole row is the link to the component's docs page.
          return c.docs ? (
            <Link key={c.api} href={`${docsBase}/${c.docs}`} className={className}>{body}</Link>
          ) : (
            <div key={c.api} className={className}>{body}</div>
          );
        })}
      </div>
    </div>
  );
}
