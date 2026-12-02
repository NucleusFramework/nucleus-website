'use client';

import * as React from 'react';

const TEXT = {
  en: { copy: 'Copy as Markdown', copied: 'Copied', view: 'View as Markdown', failed: 'Copy failed' },
  fr: { copy: 'Copier en Markdown', copied: 'Copié', view: 'Voir en Markdown', failed: 'Échec de la copie' },
} as const;

/** Top of a docs page: copy its Markdown (for a chat or an agent) or open it as a plain file. */
export function PageActions({ lang, markdownUrl }: { lang: string; markdownUrl: string }) {
  const t = lang === 'fr' ? TEXT.fr : TEXT.en;
  const [state, setState] = React.useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      const res = await fetch(markdownUrl);
      if (!res.ok) throw new Error(String(res.status));
      await navigator.clipboard.writeText(await res.text());
      setState('copied');
    } catch {
      setState('failed');
    }
    window.setTimeout(() => setState('idle'), 1600);
  };

  return (
    <div className="nucleus-page-actions not-prose">
      <button type="button" onClick={copy}>
        {state === 'copied' ? t.copied : state === 'failed' ? t.failed : t.copy}
      </button>
      <a href={markdownUrl} target="_blank" rel="noreferrer">{t.view}</a>
    </div>
  );
}
