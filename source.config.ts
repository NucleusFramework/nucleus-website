import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import { SITE } from './lib/site';
import { substitute } from './lib/version-placeholders';

export const docs = defineDocs({
  dir: 'content/docs',
});

// Archived documentation snapshots (frozen at release time by
// scripts/snapshot-docs.mjs). One export per past version — the script prints
// the exact line to add. Also register it in lib/source.ts DOC_VERSIONS.
// Full procedure: .docs-versioning.md
export const docs_2_5 = defineDocs({
  dir: 'content/versioned/2.5',
});

export const docs_2_4 = defineDocs({
  dir: 'content/versioned/2.4',
});

export const docs_2_3 = defineDocs({
  dir: 'content/versioned/2.3',
});

export const docs_2_2 = defineDocs({
  dir: 'content/versioned/2.2',
});

export const docs_2_1 = defineDocs({
  dir: 'content/versioned/2.1',
});

export const docs_2_0 = defineDocs({
  dir: 'content/versioned/2.0',
});

// --- Version injection ------------------------------------------------------
// Replace the `<version>` placeholder in code snippets with the real latest
// release of each Nucleus repo. Versions come from lib/versions.json, written
// by scripts/fetch-versions.mjs (npm prebuild/predev). Core is always taken
// from lib/nucleus-version.ts (NUCLEUS_VERSION) so a docs bump never lags a
// delayed GitHub Release. A third-party coordinate (or a missing version)
// keeps `<version>` untouched. Same source as the on-page <Version/> badge.
function walk(node: any, fn: (n: any) => void) {
  fn(node);
  if (Array.isArray(node.children)) for (const child of node.children) walk(child, fn);
}

function remarkNucleusVersions() {
  return (tree: any) => {
    walk(tree, (n) => {
      if ((n.type === 'code' || n.type === 'inlineCode') && typeof n.value === 'string' && n.value.includes('<version>')) {
        n.value = substitute(n.value);
      }
    });
  };
}

// Turn bare `#123` in prose into a link to the Nucleus GitHub issue / PR.
// GitHub redirects `/issues/N` to the pull request when N is a PR.
// Skips code, existing links, and fragments like `/docs/foo#123`.
const SKIP_ISSUE_LINK = new Set([
  'code',
  'inlineCode',
  'link',
  'linkReference',
  'definition',
  'html',
]);
const ISSUE_RE = /(?<![\w/])#(\d+)\b/g;

function linkifyGithubIssues(value: string) {
  ISSUE_RE.lastIndex = 0;
  const nodes: any[] = [];
  let last = 0;
  for (const match of value.matchAll(ISSUE_RE)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push({ type: 'text', value: value.slice(last, start) });
    const num = match[1];
    nodes.push({
      type: 'link',
      url: `${SITE.github}/issues/${num}`,
      children: [{ type: 'text', value: `#${num}` }],
    });
    last = start + match[0].length;
  }
  if (nodes.length === 0) return null;
  if (last < value.length) nodes.push({ type: 'text', value: value.slice(last) });
  return nodes;
}

function remarkGithubIssueLinks() {
  return (tree: any) => visitIssueText(tree);
}

function visitIssueText(node: any) {
  if (SKIP_ISSUE_LINK.has(node.type) || !Array.isArray(node.children)) return;
  const next: any[] = [];
  for (const child of node.children) {
    if (child.type === 'text' && typeof child.value === 'string') {
      next.push(...(linkifyGithubIssues(child.value) ?? [child]));
    } else {
      visitIssueText(child);
      next.push(child);
    }
  }
  node.children = next;
}

// `## Title <New />` marks a section new in the current major release. Runs before
// fumadocs' remark-heading, so the marker never reaches the slug or the TOC: it is taken
// out of the heading and left as a `data-new` attribute, which the docs renderer turns
// into the badge (components/docs/versioned.tsx).
function remarkNewHeadings() {
  return (tree: any) => {
    walk(tree, (n) => {
      if (n.type !== 'heading' || !Array.isArray(n.children)) return;
      const kept = n.children.filter((c: any) => !(c.type === 'mdxJsxTextElement' && c.name === 'New'));
      if (kept.length === n.children.length) return;
      const last = kept.at(-1);
      if (last?.type === 'text') last.value = last.value.trimEnd();
      // With a custom id, write the marker last (`## Title [#id] <New />`) so `[#id]` ends
      // the heading once the marker is gone.
      n.children = kept;
      n.data ??= {};
      n.data.hProperties ??= {};
      n.data.hProperties['data-new'] = 'true';
    });
  };
}

const isRemarkStructure = (p: any) => (Array.isArray(p) ? p[0] : p)?.name === 'remarkStructure';

export default defineConfig({
  mdxOptions: {
    // Our plugins sit where fumadocs puts user plugins (before remark-structure, so search
    // sees the substituted text), plus remarkNewHeadings first, ahead of remark-heading.
    remarkPlugins: (defaults) => {
      const at = defaults.findIndex(isRemarkStructure);
      const i = at === -1 ? defaults.length : at;
      return [
        remarkNewHeadings,
        ...defaults.slice(0, i),
        remarkNucleusVersions,
        remarkGithubIssueLinks,
        ...defaults.slice(i),
      ];
    },
    rehypeCodeOptions: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      langs: [
        'bash',
        'diff',
        'ini',
        'json',
        'kotlin',
        'mermaid',
        'powershell',
        'properties',
        'toml',
        'xml',
        'yaml',
      ],
      langAlias: {
        kt: 'kotlin',
        proguard: 'text',
        nsis: 'ini',
      },
    },
  },
});
