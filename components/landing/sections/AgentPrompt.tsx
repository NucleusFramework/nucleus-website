import * as React from 'react';
import { type Lang, heroT, pick } from '@/lib/landing-i18n';
import { SITE } from '@/lib/site';

/** The setup prompt a reader pastes into their coding agent. English on purpose: agents read it, not people. */
export const AGENT_PROMPT =
  `Set up Nucleus (${SITE.url}) in this Kotlin project. ` +
  `First read ${SITE.url}/llms-full.txt and trust it over what you remember: Nucleus 3.0 changed a lot. ` +
  `If this is a Compose Desktop app, migrate it step by step with ${SITE.url}/nucleus-migrate.md.`;

interface AgentPromptProps {
  lang: Lang;
}

/** Hero pill: leads to the agent section, where the prompt is shown in full with its copy button. */
export function AgentPrompt({ lang }: AgentPromptProps) {
  return (
    <a href="#agents" className="hero-agent">
      {pick(heroT.agentLabel, lang)}
    </a>
  );
}
