import multiplatform from '@/lib/module-multiplatform.json';
import requirements from '@/lib/module-requirements.json';
import { platformsFor } from '@/lib/module-platforms';
import { PlatformIcon } from '@/components/icons/PlatformIcon';

type Level = 'required' | 'recommended' | 'no';
type Lang = 'en' | 'fr';

interface Requirement {
  plugin: Level;
  windowRuntime: Level;
  note?: Record<Lang, string>;
}

const DATA = requirements.modules as Record<string, Requirement>;
const MULTIPLATFORM = multiplatform.modules as Record<string, string[]>;

const TEXT = {
  en: {
    sep: ': ',
    plugin: 'Gradle plugin',
    windowRuntime: 'Window runtime',
    pluginDesktop: 'Desktop Gradle plugin',
    windowRuntimeDesktop: 'Desktop window runtime',
    level: { required: 'Required', recommended: 'Recommended', no: 'Not needed' },
    desktopOnly: 'Desktop builds only: Android and iOS builds need neither.',
    pluginHint: {
      required: 'Only works in an app built and packaged by the Nucleus Gradle plugin.',
      recommended: 'Works without the plugin, but some features rely on what it injects at build time.',
      no: 'Works in any JVM app, with or without the Nucleus Gradle plugin.',
    },
    windowRuntimeHint: {
      required: 'Needs window-runtime, which nucleus-application brings.',
      recommended: 'Needs window-runtime, which nucleus-application brings.',
      no: 'Also works in a plain Compose Desktop or JVM app, without window-runtime.',
    },
  },
  fr: {
    sep: '\u00a0: ',
    plugin: 'Plugin Gradle',
    windowRuntime: 'Window runtime',
    pluginDesktop: 'Plugin Gradle desktop',
    windowRuntimeDesktop: 'Window runtime desktop',
    level: { required: 'Requis', recommended: 'Recommandé', no: 'Non requis' },
    desktopOnly: "Builds desktop uniquement : les builds Android et iOS n'en ont pas besoin.",
    pluginHint: {
      required: 'Ne fonctionne que dans une app construite et packagée par le plugin Gradle Nucleus.',
      recommended: "Fonctionne sans le plugin, mais certaines fonctions s'appuient sur ce qu'il injecte au build.",
      no: "Fonctionne dans n'importe quelle app JVM, avec ou sans le plugin Gradle Nucleus.",
    },
    windowRuntimeHint: {
      required: 'A besoin de window-runtime, apporté par nucleus-application.',
      recommended: 'A besoin de window-runtime, apporté par nucleus-application.',
      no: 'Fonctionne aussi dans une app Compose Desktop ou JVM classique, sans window-runtime.',
    },
  },
} as const;

// Shows, under a module page's lede, whether each module needs the Nucleus Gradle plugin and
// window-runtime. Both concern desktop builds only, so a multiplatform module's labels say "desktop". `module` takes one name or several separated by spaces. Data lives in
// lib/module-requirements.json, shared with scripts/generate-llms.mjs.
export function ModuleRequirements({ module, lang = 'en' }: { module: string; lang?: string }) {
  const l: Lang = lang === 'fr' ? 'fr' : 'en';
  const t = TEXT[l];
  return (
    <div className="nucleus-req not-prose">
      {module.split(/\s+/).filter(Boolean).map((name) => {
        const req = DATA[name];
        if (!req) throw new Error(`ModuleRequirements: unknown module "${name}"`);
        // Only a module that also runs on mobile or the web needs to say these are desktop needs.
        const multi = name in MULTIPLATFORM;
        const scope = multi ? ` ${t.desktopOnly}` : '';
        const pluginHint = `${t.pluginHint[req.plugin]}${req.note ? ` ${req.note[l]}` : ''}${scope}`;
        return (
          <div key={name} className="nucleus-req__row">
            <code className="nucleus-req__module">{name}</code>
            <span className="nucleus-req__os">
              {platformsFor([name]).map((p) => <PlatformIcon key={p} platform={p} label={p} />)}
            </span>
            <span className={`nucleus-req__pill nucleus-req--${req.plugin}`} title={pluginHint}>
              {multi ? t.pluginDesktop : t.plugin}
              {t.sep}
              <strong>{t.level[req.plugin]}</strong>
            </span>
            <span
              className={`nucleus-req__pill nucleus-req--${req.windowRuntime}`}
              title={`${t.windowRuntimeHint[req.windowRuntime]}${scope}`}
            >
              {multi ? t.windowRuntimeDesktop : t.windowRuntime}
              {t.sep}
              <strong>{t.level[req.windowRuntime]}</strong>
            </span>
            {req.note && req.plugin !== 'no' ? <span className="nucleus-req__note">{req.note[l]}</span> : null}
          </div>
        );
      })}
    </div>
  );
}
