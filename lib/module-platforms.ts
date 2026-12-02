import multiplatform from '@/lib/module-multiplatform.json';
import type { PlatformName } from '@/components/icons/PlatformIcon';

export type Platform = PlatformName;

export const DESKTOP: Platform[] = ['macOS', 'Windows', 'Linux'];

// Desktop OSes a module covers when it is not all three.
const DESKTOP_ONLY: Array<[RegExp, Platform[]]> = [
  [/-macos$|^sf-symbols$|^mac-app-store$/, ['macOS']],
  [/-windows$|^microsoft-store$/, ['Windows']],
  [/-linux$|^flatpak$|^freedesktop-icons$/, ['Linux']],
  [/^widget-ios$/, []],
  [/^speech-recognition$|^widget-runtime$/, ['macOS', 'Windows']],
  // The media modules cover all three (GStreamer on Linux), but AVFoundation plays no DASH and
  // Smooth Streaming plays on Linux only among the desktop engines.
  [/^media-dash$/, ['Windows', 'Linux']],
  [/^media-smoothstreaming$/, ['Linux']],
];

// Kotlin Multiplatform modules: targets beyond the desktop. widget-ios is iOS only, so it stays
// out of the shared file, where every module also runs on the desktop.
const MOBILE_WEB: Record<string, Platform[]> = {
  ...(multiplatform.modules as Record<string, Platform[]>),
  'widget-ios': ['iOS'],
};

/** Platforms a set of modules runs on, in a fixed order. */
export function platformsFor(modules: string[]): Platform[] {
  const set = new Set<Platform>();
  for (const m of modules) {
    const desktop = DESKTOP_ONLY.find(([re]) => re.test(m))?.[1] ?? DESKTOP;
    desktop.forEach((p) => set.add(p));
    (MOBILE_WEB[m] ?? []).forEach((p) => set.add(p));
  }
  const all: Platform[] = [...DESKTOP, 'Android', 'iOS', 'Web'];
  return all.filter((p) => set.has(p));
}

