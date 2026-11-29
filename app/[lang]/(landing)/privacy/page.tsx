import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/landing/LegalPage';
import { i18n } from '@/lib/i18n';
import { isLang, type Lang } from '@/lib/landing-i18n';
import { SITE } from '@/lib/site';

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === 'fr' ? 'Confidentialité' : 'Privacy' };
}

// Describes what the site actually does: static pages on GitHub Pages, no cookie, no analytics,
// Google Fonts, the docs theme preference in localStorage. Update it if any of that changes.
// TODO(publisher): fill the contact and the date.
const CONTENT: Record<Lang, { title: string; updated: string; sections: LegalSection[] }> = {
  en: {
    title: 'Privacy',
    updated: 'Last updated: TODO',
    sections: [
      {
        title: 'What this site collects',
        body: (
          <p>
            Nothing on purpose. The site is a set of static pages: no account, no form, no cookie, no
            analytics and no advertising tracker.
          </p>
        ),
      },
      {
        title: 'Third parties your browser talks to',
        body: (
          <ul>
            <li>
              GitHub Pages serves the pages. Like any web server, it receives your IP address and may keep
              it in its logs. See the{' '}
              <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">
                GitHub privacy statement
              </a>
              .
            </li>
            <li>
              Google Fonts serves the Geist and JetBrains Mono typefaces, so Google receives your IP
              address when a page loads. See the{' '}
              <a href="https://policies.google.com/privacy">Google privacy policy</a>.
            </li>
          </ul>
        ),
      },
      {
        title: 'Stored on your device',
        body: (
          <p>
            The documentation remembers your light or dark theme choice in your browser&apos;s local
            storage. It never leaves your device. Clear the site data in your browser to remove it.
          </p>
        ),
      },
      {
        title: 'Links to other sites',
        body: (
          <p>
            Links to GitHub, the Kotlin Slack or other sites lead to services with their own privacy
            policies.
          </p>
        ),
      },
      {
        title: 'Contact',
        body: (
          <p>
            TODO (email address for privacy questions). For the project itself, open an issue on{' '}
            <a href={SITE.github}>GitHub</a>.
          </p>
        ),
      },
    ],
  },
  fr: {
    title: 'Confidentialité',
    updated: 'Dernière mise à jour : TODO',
    sections: [
      {
        title: 'Ce que ce site collecte',
        body: (
          <p>
            Rien, volontairement. Le site est un ensemble de pages statiques : pas de compte, pas de
            formulaire, pas de cookie, pas de mesure d&apos;audience ni de traceur publicitaire.
          </p>
        ),
      },
      {
        title: 'Les tiers que contacte votre navigateur',
        body: (
          <ul>
            <li>
              GitHub Pages sert les pages. Comme tout serveur web, il reçoit votre adresse IP et peut la
              conserver dans ses journaux. Voir la{' '}
              <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">
                déclaration de confidentialité de GitHub
              </a>
              .
            </li>
            <li>
              Google Fonts sert les polices Geist et JetBrains Mono : Google reçoit donc votre adresse IP
              au chargement d&apos;une page. Voir les{' '}
              <a href="https://policies.google.com/privacy">règles de confidentialité de Google</a>.
            </li>
          </ul>
        ),
      },
      {
        title: 'Stocké sur votre appareil',
        body: (
          <p>
            La documentation mémorise votre choix de thème clair ou sombre dans le stockage local de
            votre navigateur. Il ne quitte jamais votre appareil. Effacez les données du site dans votre
            navigateur pour le supprimer.
          </p>
        ),
      },
      {
        title: 'Liens vers d’autres sites',
        body: (
          <p>
            Les liens vers GitHub, le Slack Kotlin ou d&apos;autres sites mènent à des services qui ont
            leur propre politique de confidentialité.
          </p>
        ),
      },
      {
        title: 'Contact',
        body: (
          <p>
            TODO (adresse e-mail pour les questions de confidentialité). Pour le projet lui-même, ouvrez
            une issue sur <a href={SITE.github}>GitHub</a>.
          </p>
        ),
      },
    ],
  },
};

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const safeLang: Lang = isLang(lang) ? lang : 'en';
  const c = CONTENT[safeLang];
  return <LegalPage lang={safeLang} title={c.title} updated={c.updated} sections={c.sections} />;
}
