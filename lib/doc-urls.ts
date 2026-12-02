/** Route segments of a page's Markdown copy: the last slug gets `.md`, the home is `index.md`. */
export function mdSlug(slugs: string[]): string[] {
  return slugs.length === 0 ? ['index.md'] : [...slugs.slice(0, -1), `${slugs[slugs.length - 1]}.md`];
}

/** Path of a latest docs page's Markdown copy. */
export function markdownUrl(lang: string, slugs: string[]): string {
  return `/md/${lang}/${mdSlug(slugs).join('/')}`;
}
