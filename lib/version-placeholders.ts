import fs from 'node:fs';
import path from 'node:path';

// Shared by the MDX remark plugin (source.config.ts) and the per-page Markdown export.
function readNucleusVersion(): string | null {
  try {
    const src = fs.readFileSync(path.join(process.cwd(), 'lib/nucleus-version.ts'), 'utf8');
    return src.match(/NUCLEUS_VERSION\s*=\s*'([^']+)'/)?.[1] ?? null;
  } catch {
    return null;
  }
}

let VERSIONS: Record<string, string | null> = {};
try {
  VERSIONS = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'lib/versions.json'), 'utf8'));
} catch {
  // No versions.json yet (fresh checkout before prebuild) — leave placeholders.
}
const nucleusVersion = readNucleusVersion();
if (nucleusVersion) VERSIONS.core = nucleusVersion;

// Which module a `<version>` on this line belongs to — order matters (nna before core).
function versionForLine(line: string) {
  if (line.includes('composenativetray')) return VERSIONS.tray;
  if (line.includes(':pdfium')) return VERSIONS.pdf;
  if (line.includes(':composewebview')) return VERSIONS.webview;
  if (line.includes('nucleusframework.nna')) return VERSIONS.nna;
  if (line.includes('dev.nucleusframework')) return VERSIONS.core;
  return null; // third-party coordinate: leave the placeholder
}

export function substitute(value: string) {
  return value
    .split('\n')
    .map((line) => {
      if (!line.includes('<version>')) return line;
      const num = versionForLine(line);
      return num ? line.replaceAll('<version>', num) : line;
    })
    .join('\n');
}

