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
  return { title: lang === 'fr' ? 'Mentions légales' : 'Legal notice' };
}

// TODO(publisher): fill every field marked TODO before publishing. Nothing here is invented.
const CONTENT: Record<Lang, { title: string; updated: string; sections: LegalSection[] }> = {
  en: {
    title: 'Legal notice',
    updated: 'Last updated: TODO',
    sections: [
      {
        title: 'Publisher',
        body: (
          <ul>
            <li>Name: TODO (person or company publishing this site)</li>
            <li>Address: TODO</li>
            <li>Contact: TODO (email address)</li>
            <li>Company registration number, if any: TODO</li>
            <li>Publication director: TODO</li>
          </ul>
        ),
      },
      {
        title: 'Hosting',
        body: (
          <p>
            The site is hosted by GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street,
            San Francisco, CA 94107, United States.
          </p>
        ),
      },
      {
        title: 'Intellectual property',
        body: (
          <p>
            Nucleus and the source of this site are published under the MIT license. See the{' '}
            <a href={`${SITE.github}/blob/main/LICENSE`}>Nucleus license</a> and the{' '}
            <a href={SITE.websiteGithub}>website repository</a>. Names and logos of third-party products
            belong to their owners.
          </p>
        ),
      },
    ],
  },
  fr: {
    title: 'Mentions légales',
    updated: 'Dernière mise à jour : TODO',
    sections: [
      {
        title: 'Éditeur',
        body: (
          <ul>
            <li>Nom : TODO (personne ou société qui publie ce site)</li>
            <li>Adresse : TODO</li>
            <li>Contact : TODO (adresse e-mail)</li>
            <li>Numéro d&apos;immatriculation, le cas échéant : TODO</li>
            <li>Directeur de la publication : TODO</li>
          </ul>
        ),
      },
      {
        title: 'Hébergement',
        body: (
          <p>
            Le site est hébergé par GitHub Pages, un service de GitHub, Inc., 88 Colin P. Kelly Jr.
            Street, San Francisco, CA 94107, États-Unis.
          </p>
        ),
      },
      {
        title: 'Propriété intellectuelle',
        body: (
          <p>
            Nucleus et le code source de ce site sont publiés sous licence MIT. Voir la{' '}
            <a href={`${SITE.github}/blob/main/LICENSE`}>licence de Nucleus</a> et le{' '}
            <a href={SITE.websiteGithub}>dépôt du site</a>. Les noms et logos de produits tiers
            appartiennent à leurs propriétaires.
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
