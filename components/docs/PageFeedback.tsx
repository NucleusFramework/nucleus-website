'use client';

import * as React from 'react';

const TEXT = {
  en: {
    question: 'Was this page helpful?',
    yes: 'Yes',
    no: 'No',
    thanks: 'Thanks for letting us know.',
    issue: 'Tell us what was missing or wrong',
  },
  fr: {
    question: 'Cette page vous a-t-elle aidé ?',
    yes: 'Oui',
    no: 'Non',
    thanks: 'Merci pour votre retour.',
    issue: 'Dites-nous ce qui manquait ou était faux',
  },
} as const;

/**
 * Bottom of a docs page. There is no analytics backend: "No" leads to a prefilled issue on the
 * website repository, which is where a doc fix lands anyway.
 */
export function PageFeedback({ lang, title, repo }: { lang: string; title: string; repo: string }) {
  const t = lang === 'fr' ? TEXT.fr : TEXT.en;
  const [answer, setAnswer] = React.useState<'yes' | 'no' | null>(null);

  const issueUrl = () => {
    const url = typeof window === 'undefined' ? '' : window.location.href;
    const params = new URLSearchParams({
      title: `Docs: ${title}`,
      body: `Page: ${url}\n\nWhat was missing or wrong:\n\n`,
    });
    return `${repo}/issues/new?${params}`;
  };

  return (
    <div className="nucleus-feedback not-prose">
      {answer === null ? (
        <>
          <span>{t.question}</span>
          <button type="button" onClick={() => setAnswer('yes')}>{t.yes}</button>
          <button type="button" onClick={() => setAnswer('no')}>{t.no}</button>
        </>
      ) : answer === 'yes' ? (
        <span>{t.thanks}</span>
      ) : (
        <a href={issueUrl()} target="_blank" rel="noreferrer">{t.issue} →</a>
      )}
    </div>
  );
}
