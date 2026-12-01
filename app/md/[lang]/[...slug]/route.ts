import { source } from '@/lib/source';
import { i18n } from '@/lib/i18n';
import { pageMarkdown } from '@/lib/doc-files';
import { mdSlug } from '@/lib/doc-urls';

// Every latest docs page as Markdown at /md/<lang>/<slug>.md (the home is /md/<lang>/index.md).
export const dynamic = 'force-static';


export function generateStaticParams() {
  return i18n.languages.flatMap((lang) => source.getPages(lang).map((page) => ({ lang, slug: mdSlug(page.slugs) })));
}

export async function GET(_req: Request, { params }: { params: Promise<{ lang: string; slug: string[] }> }) {
  const { lang, slug } = await params;
  const last = slug[slug.length - 1]?.replace(/\.md$/, '');
  const slugs = last === 'index' && slug.length === 1 ? [] : [...slug.slice(0, -1), last];
  const page = source.getPage(slugs, lang);
  if (!page) return new Response('Not found', { status: 404 });
  return new Response(pageMarkdown(page.path, page.data.title, page.data.description), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
