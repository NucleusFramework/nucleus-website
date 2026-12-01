import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { asset, SITE } from '@/lib/site';
import { SlackIcon } from '@/components/icons/Slack';

export function baseOptionsFor(_lang: string): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <img src={asset('/assets/logo.png')} alt="" width={22} height={22} />
          <span style={{ fontWeight: 700 }}>Nucleus</span>
        </>
      ),
    },
    // Icon button in the docs navbar (fumadocs `getLinks` appends it).
    githubUrl: SITE.github,
    // Only icons: the docs home, migration, roadmap and changelog are already in the page tree.
    links: [
      {
        type: 'icon',
        url: SITE.slack,
        text: 'Slack',
        label: 'Slack',
        icon: <SlackIcon />,
        external: true,
      },
    ],
  };
}

export const baseOptions: BaseLayoutProps = baseOptionsFor('en');
