// Renders public/og.png (1200x630), the image link previews show for the site.
// Run with `node scripts/generate-og.mjs` after changing the title or the logo.
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { ImageResponse } from 'next/dist/compiled/@vercel/og/index.node.js';

const root = process.cwd();
const logo = `data:image/png;base64,${fs.readFileSync(path.join(root, 'public/assets/logo.png')).toString('base64')}`;
const h = React.createElement;

const image = new ImageResponse(
  h(
    'div',
    {
      style: {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#060912',
        color: '#E7ECF7',
      },
    },
    h(
      'div',
      { style: { display: 'flex', alignItems: 'center', gap: 20 } },
      h('img', { src: logo, width: 64, height: 64 }),
      h('span', { style: { fontSize: 40, fontWeight: 700 } }, 'Nucleus'),
    ),
    h(
      'div',
      { style: { display: 'flex', flexDirection: 'column', gap: 24 } },
      h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', fontSize: 68, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5 } },
        h('span', null, 'Compose Desktop,'),
        h('span', null, 'production-ready'),
      ),
      h(
        'div',
        { style: { fontSize: 30, color: '#8C97AE', lineHeight: 1.4 } },
        'Native chrome, OS APIs, packaging and stores for Compose Multiplatform, in Kotlin.',
      ),
    ),
    h(
      'div',
      { style: { display: 'flex', fontSize: 26, color: '#5B8DEF' } },
      'nucleusframework.dev',
    ),
  ),
  { width: 1200, height: 630 },
);

const out = path.join(root, 'public/og.png');
fs.writeFileSync(out, Buffer.from(await image.arrayBuffer()));
console.log(`Wrote ${path.relative(root, out)}`);
