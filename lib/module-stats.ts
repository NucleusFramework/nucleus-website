import requirements from './module-requirements.json';

type Level = 'required' | 'recommended' | 'no';
const MODULES = Object.values(requirements.modules as Record<string, { plugin: Level; windowRuntime: Level }>);

/** How many modules each adoption path can use, from lib/module-requirements.json. */
export const MODULE_STATS = {
  total: MODULES.length,
  /** Usable in a Compose Desktop, Swing or plain JVM app: no Nucleus window. */
  withoutWindow: MODULES.filter((m) => m.windowRuntime === 'no').length,
  /** Usable without the Nucleus Gradle plugin ("recommended" still works without it). */
  withoutPlugin: MODULES.filter((m) => m.plugin !== 'required').length,
  /** Need neither the plugin nor the Nucleus window. */
  standalone: MODULES.filter((m) => m.plugin === 'no' && m.windowRuntime === 'no').length,
};
