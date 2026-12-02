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
import { NewBadge } from '@/components/docs/NewBadge';
import { isNewPage } from '@/lib/whats-new';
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
      <DocsTitle>
        {page.data.title}
        {latest && isNewPage(page.slugs) ? <NewBadge lang={lang} /> : null}
      </DocsTitle>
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
            ...newHeadings(lang),
            a: makeDocLink(lang, baseUrl),
            Version: (p: { module: string }) => <Version {...p} lang={lang} />,
            ModuleRequirements: (p: { module: string }) => <ModuleRequirements {...p} lang={lang} />,
            ModuleCatalog: () => <ModuleCatalog lang={lang} />,
            New: () => <NewBadge lang={lang} />,
            Card: (p: React.ComponentProps<typeof Card>) => <Card {...p} href={localizeHref(lang, baseUrl, p.href)} />,
          }}
        />
        <PageFeedback lang={lang} title={page.data.title} repo={SITE.websiteGithub} />
      </DocsBody>
    </DocsPage>
  );
}

// Headings marked `<New />` in the MDX arrive with `data-new` (see remarkNewHeadings in
// source.config.ts); they render with the badge after their text.
type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> & { 'data-new'?: unknown };
function newHeadings(lang: string) {
  const wrap = (tag: 'h2' | 'h3' | 'h4') => {
    const Base = defaultMdxComponents[tag] as React.FC<HeadingProps>;
    return function NewAwareHeading({ 'data-new': isNew, children, ...rest }: HeadingProps) {
      return (
        <Base {...rest}>
          {children}
          {isNew !== undefined ? <NewBadge lang={lang} /> : null}
        </Base>
      );
    };
  };
  return { h2: wrap('h2'), h3: wrap('h3'), h4: wrap('h4') };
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
  const { source, baseUrl, latest } = getDocVersion(versionId);
  const { lang } = await params;
  const rawTree =
    (source.pageTree as Record<string, unknown>)[lang] ??
    (source.pageTree as Record<string, unknown>)['en'] ??
    source.pageTree;
  const tree = latest ? markNewInTree(rawTree as TreeNode, lang, baseUrl) : rawTree;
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

// Adds the "New" badge to sidebar entries listed in lib/whats-new.ts. A folder that is new as a
// whole carries the badge itself, and its pages don't repeat it.
interface TreeNode {
  type?: string;
  name?: ReactNode;
  url?: string;
  index?: TreeNode;
  children?: TreeNode[];
  [key: string]: unknown;
}

function markNewInTree(node: TreeNode, lang: string, baseUrl: string): TreeNode {
  const slugsOf = (url: string | undefined) => {
    if (!url) return null;
    let rest = url.startsWith(`/${lang}/`) ? url.slice(lang.length + 1) : url;
    if (rest === baseUrl) return [];
    if (!rest.startsWith(`${baseUrl}/`)) return null;
    rest = rest.slice(baseUrl.length + 1);
    return rest.split('/').filter(Boolean);
  };
  // A single keyed element with the badge drawn by CSS (::after, styles/docs.css). Fumadocs
  // renders `[icon, name]`, so the name needs a key, and children lists inside the tree lose
  // their static flag through the RSC payload, which warns and shifts the sidebar's useIds.
  const badge = (name: ReactNode) => (
    <span key="new" className="nucleus-new-entry" data-new-label={lang === 'fr' ? 'Nouveau' : 'New'}>
      {name}
    </span>
  );
  const pagesOf = (n: TreeNode): TreeNode[] =>
    n.type === 'page' ? [n] : [...(n.index ? [n.index] : []), ...(n.children ?? []).flatMap(pagesOf)];
  const allPagesNew = (n: TreeNode) => {
    const pages = pagesOf(n);
    return pages.length > 0 && pages.every((p) => {
      const slugs = slugsOf(p.url);
      return !!slugs && isNewPage(slugs);
    });
  };
  const visit = (n: TreeNode, insideNew: boolean): TreeNode => {
    if (n.type === 'page') {
      const slugs = slugsOf(n.url);
      return !insideNew && slugs && isNewPage(slugs) ? { ...n, name: badge(n.name) } : n;
    }
    if (n.type === 'folder' || Array.isArray(n.children)) {
      const newFolder = !insideNew && n.type === 'folder' && allPagesNew(n);
      const inside = insideNew || newFolder;
      return {
        ...n,
        name: newFolder ? badge(n.name) : n.name,
        index: n.index ? visit(n.index, inside) : n.index,
        children: n.children?.map((c) => visit(c, inside)),
      };
    }
    return n;
  };
  return visit(node, false);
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
