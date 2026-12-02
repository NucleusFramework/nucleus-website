import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/page';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { DOC_VERSIONS, getDocVersion } from '@/lib/source';
import { SITE } from '@/lib/site';
import { LATEST_DOC_REDIRECTS } from '@/lib/doc-redirects';
import { i18n } from '@/lib/i18n';
import { baseOptionsFor } from '@/app/layout.config';
import { Version } from '@/components/docs/Version';
import { ModuleRequirements } from '@/components/docs/ModuleRequirements';
import { ModuleCatalog } from '@/components/docs/ModuleCatalog';
import { Card } from 'fumadocs-ui/components/card';
import { VersionSwitcher } from '@/components/docs/VersionSwitcher';
import { PageActions } from '@/components/docs/PageActions';
import { PageFeedback } from '@/components/docs/PageFeedback';
import { Callout } from 'fumadocs-ui/components/callout';
import { lastUpdate } from '@/lib/doc-files';
import { markdownUrl } from '@/lib/doc-urls';
import '@/styles/docs.css';

interface Params {
  lang: string;
  slug?: string[];
}

// Rewrites root-relative links inside MDX so they stay within the current
// version *and* language: `/docs/foo` becomes `/<lang><baseUrl>/foo`. For the
// latest version baseUrl is `/docs`, so only the locale prefix is added
// (identical to the original behaviour). For an archived version (baseUrl
// `/docs/2.0`) hardcoded `/docs/...` links are kept inside that version instead
// of escaping to the latest docs.
function localizeHref(lang: string, baseUrl: string, href: string | undefined): string | undefined {
  const knownLocales = new Set(i18n.languages);
    let nextHref = href;
    if (typeof href === 'string' && href.startsWith('/') && !href.startsWith('//')) {
      // 1. keep in-version: /docs/... -> <baseUrl>/... (no-op when latest).
      if (baseUrl !== '/docs' && (href === '/docs' || href.startsWith('/docs/'))) {
        nextHref = baseUrl + href.slice('/docs'.length);
      }
      // 2. prefix the locale unless the link already targets a known locale.
      const h = nextHref as string;
      if (!h.startsWith(`/${lang}/`) && h !== `/${lang}`) {
        const firstSegment = h.split('/')[1];
        if (!firstSegment || !knownLocales.has(firstSegment)) {
          nextHref = `/${lang}${h}`;
        }
      }
    }
    return nextHref;
}

function makeDocLink(lang: string, baseUrl: string) {
  return function DocLink(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
    const { href, ...rest } = props;
    const nextHref = localizeHref(lang, baseUrl, href);
    // Deliberately a plain <a>, not next/link. The site ships as a static
    // export, where the App Router fetches each route's RSC payload from
    // `<route>/index.txt`. On a cross-page link carrying a #fragment the router
    // falls back to a hard navigation and sends the browser to that payload
    // URL, so the reader lands on `…/wayland/index.txt#copy-and-paste` and sees
    // the raw flight data instead of the page. A full navigation costs nothing
    // here: every route is prerendered HTML on a CDN.
    return <a href={nextHref} {...rest} />;
  };
}

// Data for the client-side version switcher: each version plus the slugs it
// contains (relative to its baseUrl) so the switcher can keep the reader on the
// same page across versions and fall back to the home page when it's missing.
function switcherVersions(lang: string) {
  return DOC_VERSIONS.map((v) => ({
    id: v.id,
    label: v.label,
    baseUrl: v.baseUrl,
    slugs: v.source.getPages(lang).map((p) => {
      const rel = p.url.slice(v.baseUrl.length);
      return rel.startsWith('/') ? rel.slice(1) : rel;
    }),
  }));
}

export async function renderDocsPage(versionId: string, props: { params: Promise<Params> }) {
  const { source, baseUrl, latest } = getDocVersion(versionId);
  const { lang, slug } = await props.params;
  const page = source.getPage(slug, lang);
  if (!page) {
    const target = latest ? LATEST_DOC_REDIRECTS[(slug ?? []).join('/')] : undefined;
    if (target) return <MovedPage href={`/${lang}${baseUrl}/${target}`} />;
    notFound();
  }

  const MDX = page.data.body;

  // Edit only the live line: archived trees under content/versioned/ are frozen.
  // `page.path` is relative to the collection dir (e.g. `tao/texture-view.mdx`).
  const editOnGithub = latest
    ? {
        owner: SITE.docsGithub.owner,
        repo: SITE.docsGithub.repo,
        sha: SITE.docsGithub.branch,
        path: `${SITE.docsGithub.contentRoot}/${page.path}`,
      }
    : undefined;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      editOnGithub={editOnGithub}
      lastUpdate={lastUpdate(versionId, page.path)}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      {page.data.description ? <DocsDescription>{page.data.description}</DocsDescription> : null}
      {latest ? (
        <PageActions lang={lang} markdownUrl={markdownUrl(lang, page.slugs)} />
      ) : (
        <OldVersionBanner lang={lang} versionLabel={getDocVersion(versionId).label} slugs={page.slugs} />
      )}
      <DocsBody>
        <MDX
          components={{
            ...defaultMdxComponents,
            a: makeDocLink(lang, baseUrl),
            Version: (p: { module: string }) => <Version {...p} lang={lang} />,
            ModuleRequirements: (p: { module: string }) => <ModuleRequirements {...p} lang={lang} />,
            ModuleCatalog: () => <ModuleCatalog lang={lang} />,
            Card: (p: React.ComponentProps<typeof Card>) => <Card {...p} href={localizeHref(lang, baseUrl, p.href)} />,
          }}
        />
        <PageFeedback lang={lang} title={page.data.title} repo={SITE.websiteGithub} />
      </DocsBody>
    </DocsPage>
  );
}

// Archived versions stay readable; the banner points to the same page in the latest docs when it
// still exists there, to the latest home otherwise.
function OldVersionBanner({ lang, versionLabel, slugs }: { lang: string; versionLabel: string; slugs: string[] }) {
  const latest = getDocVersion('latest');
  const same = latest.source.getPage(slugs, lang);
  const href = same ? same.url : `/${lang}${latest.baseUrl}`;
  const fr = lang === 'fr';
  return (
    <Callout type="warn">
      {fr ? `Documentation de Nucleus ${versionLabel}, une ancienne version. ` : `These are the docs for Nucleus ${versionLabel}, an older version. `}
      <a href={href}>
        {same
          ? fr ? 'Voir cette page pour la dernière version' : 'See this page for the latest version'
          : fr ? 'Voir la documentation de la dernière version' : 'See the docs for the latest version'}
      </a>
      .
    </Callout>
  );
}

// Static export has no server redirects: React hoists the meta refresh into
// <head>, so browsers and crawlers follow it without JavaScript.
function MovedPage({ href }: { href: string }) {
  return (
    <DocsPage>
      <meta httpEquiv="refresh" content={`0; url=${href}`} />
      <link rel="canonical" href={href} />
      <DocsTitle>This page has moved</DocsTitle>
      <DocsBody>
        <p>
          <a href={href}>{href}</a>
        </p>
      </DocsBody>
    </DocsPage>
  );
}

export function renderDocsLayout(
  versionId: string,
  { params, children }: { params: Promise<{ lang: string }>; children: ReactNode },
) {
  return <DocsLayoutForVersion versionId={versionId} params={params}>{children}</DocsLayoutForVersion>;
}

async function DocsLayoutForVersion({
  versionId,
  params,
  children,
}: {
  versionId: string;
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const { source, baseUrl } = getDocVersion(versionId);
  const { lang } = await params;
  const tree =
    (source.pageTree as Record<string, unknown>)[lang] ??
    (source.pageTree as Record<string, unknown>)['en'] ??
    source.pageTree;
  return (
    <DocsLayout
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      tree={tree as any}
      i18n
      sidebar={{ banner: <VersionSwitcher lang={lang} current={baseUrl} versions={switcherVersions(lang)} /> }}
      {...baseOptionsFor(lang)}
    >
      {children}
    </DocsLayout>
  );
}

export function docsStaticParams(versionId: string) {
  const { source, latest } = getDocVersion(versionId);
  const params = source.generateParams();
  if (!latest) return params;
  // Prerender the moved slugs too, so old links land on a redirect page.
  const moved = i18n.languages.flatMap((lang) =>
    Object.keys(LATEST_DOC_REDIRECTS).map((old) => ({ lang, slug: old.split('/') })),
  );
  return [...params, ...moved];
}

export async function docsMetadata(versionId: string, props: { params: Promise<Params> }): Promise<Metadata> {
  const { source, latest } = getDocVersion(versionId);
  const { lang, slug } = await props.params;
  const page = source.getPage(slug, lang);
  if (!page) {
    // Moved latest slugs render a redirect stub: keep it out of the index.
    return latest && LATEST_DOC_REDIRECTS[(slug ?? []).join('/')] ? { robots: { index: false, follow: true } } : {};
  }

  const url = `${SITE.url}${page.url}`;
  const title = page.data.title;
  const description = page.data.description ?? SITE.description;

  return {
    title,
    description,
    alternates: { canonical: page.url },
    // Archived versions are kept browsable but out of the index — the latest
    // (unversioned) docs are the canonical, rankable copy.
    ...(latest ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: 'article',
      url,
      title,
      description,
      siteName: SITE.name,
      images: [SITE.ogImage],
    },
    twitter: { card: 'summary_large_image', title, description, images: [SITE.ogImage] },
  };
}
