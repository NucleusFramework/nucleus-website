'use client';

import * as React from 'react';
import Link from 'next/link';
import { SectionHeading } from '@/components/landing/SectionHeading';
import { type Lang, aiT, pick } from '@/lib/landing-i18n';
import { asset } from '@/lib/site';
import { AGENT_PROMPT } from './AgentPrompt';

interface AgentsAIProps {
  lang: Lang;
}

/** Coding with an agent: the setup prompt, agent-readable docs, commands it can run, compiler guardrails. */
export function AgentsAI({ lang }: AgentsAIProps) {
  const base = lang === 'fr' ? '/fr' : '/en';
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(AGENT_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard denied: the prompt stays visible and selectable.
    }
  };

  return (
    <section className="ai" id="agents">
      <div className="section-inner">
        <SectionHeading title={pick(aiT.title, lang)} subtitle={pick(aiT.subtitle, lang)} />

        <div className="ai-grid">
          <article className="ai-card ai-card-prompt">
            <h3 className="ai-card-title">{pick(aiT.promptTitle, lang)}</h3>
            <p className="ai-card-body">{pick(aiT.promptBody, lang)}</p>
            <pre className="ai-prompt">{AGENT_PROMPT}</pre>
            <button type="button" className="btn btn-primary ai-copy" onClick={copy}>
              {pick(copied ? aiT.copied : aiT.copy, lang)}
            </button>
          </article>

          <article className="ai-card">
            <h3 className="ai-card-title">{pick(aiT.docsTitle, lang)}</h3>
            <p className="ai-card-body">{pick(aiT.docsBody, lang)}</p>
            <div className="ai-links">
              <a href={asset('/llms.txt')}>llms.txt</a>
              <a href={asset('/llms-full.txt')}>llms-full.txt</a>
              <a href={asset('/nucleus-migrate.skill')} download>{pick(aiT.skill, lang)}</a>
              <Link href={`${base}/docs/migrate/ai-agent`}>{pick(aiT.migrate, lang)}</Link>
            </div>
          </article>

          <article className="ai-card">
            <h3 className="ai-card-title">{pick(aiT.cliTitle, lang)}</h3>
            <p className="ai-card-body">{pick(aiT.cliBody, lang)}</p>
            <div className="ai-cmds">
              <code>./gradlew run</code>
              <code>./gradlew packageDistributionForCurrentOS</code>
            </div>
          </article>

          <article className="ai-card">
            <h3 className="ai-card-title">{pick(aiT.typedTitle, lang)}</h3>
            <p className="ai-card-body">{pick(aiT.typedBody, lang)}</p>
          </article>

        </div>
      </div>
    </section>
  );
}
