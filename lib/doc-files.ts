import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { substitute } from '@/lib/version-placeholders';

/** Content directory of a docs version ('latest' or an archived 'X.Y'). */
export function contentDir(versionId: string): string {
  return versionId === 'latest' ? 'content/docs' : `content/versioned/${versionId}`;
}

const lastUpdates = new Map<string, Date | undefined>();

/** Date of the last commit touching a docs file, read at build time; undefined outside a git checkout. */
export function lastUpdate(versionId: string, pagePath: string): Date | undefined {
  const file = path.join(contentDir(versionId), pagePath);
  if (!lastUpdates.has(file)) {
    let date: Date | undefined;
    try {
      const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim();
      date = out ? new Date(out) : undefined;
    } catch {
      date = undefined;
    }
    lastUpdates.set(file, date);
  }
  return lastUpdates.get(file);
}

/**
 * A latest docs page as plain Markdown, for agents and the "Copy as Markdown" button: frontmatter
 * becomes a title, MDX imports and components are dropped, `<version>` gets the real version.
 */
export function pageMarkdown(pagePath: string, title: string, description?: string): string {
  const raw = fs.readFileSync(path.join(contentDir('latest'), pagePath), 'utf8');
  const body = raw.replace(/^---\n[\s\S]*?\n---\n/, '');
  const out: string[] = [];
  let fence: string | null = null;
  for (const line of body.split('\n')) {
    const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
    if (fence) {
      if (marker && marker.startsWith(fence)) fence = null;
      out.push(substitute(line));
      continue;
    }
    if (marker) {
      fence = marker;
      out.push(line);
      continue;
    }
    // Outside code: drop ESM lines and self-contained JSX tags, keep the text between tags.
    if (/^(import|export)\s/.test(line)) continue;
    if (/^\s*<Card\b/.test(line)) {
      const attr = (name: string) => line.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
      const [title, href, description] = [attr('title'), attr('href'), attr('description')];
      if (title && href) out.push(`- [${title}](${href})${description ? `: ${description}` : ''}`);
      continue;
    }
    out.push(substitute(line.replace(/<\/?[A-Z][\w.]*(\s[^<>]*)?\/?>/g, '')));
  }
  const text = out.map((l) => (l.trim() ? l : '')).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return `# ${title}\n\n${description ? `${description}\n\n` : ''}${text}\n`;
}

