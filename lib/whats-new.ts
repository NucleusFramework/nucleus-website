// Pages that are new in the current major release (Nucleus 3.0). The latest docs show a
// "New" badge next to them in the sidebar and next to their title. Slugs are relative to
// /docs, without locale. A folder slug marks every page under it. When every page of a
// sidebar folder is new, the sidebar badges the folder alone instead of each of its pages.
//
// Sections new inside an older page are marked in the MDX itself, on the heading, in
// both languages: `## Turn on partial redraw <New />`.
//
// Empty this list (and remove the <New /> markers) when the next major release ships.
export const NEW_PAGES: readonly string[] = [
  'concepts/testing',
  'flathub',
  'input/mouse-buttons',
  'input/pointer-icons',
  'lifecycle/app-links',
  'mac-app-store',
  'media',
  'microsoft-store',
  'migrate/from-2.x',
  'os/authentication',
  'os/location',
  'os/screen-capture',
  'os/share',
  'os/speech-recognition',
  'os/widgets',
  'packaging/test-updates',
  'performance/native-proxy',
  'performance/rendering',
  'performance/startup',
  'tool-windows',
  'windows/window-state',
];

export function isNewPage(slugs: readonly string[]): boolean {
  const path = slugs.join('/');
  return NEW_PAGES.some((p) => path === p || path.startsWith(`${p}/`));
}

