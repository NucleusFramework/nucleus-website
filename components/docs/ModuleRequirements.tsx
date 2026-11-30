import requirements from '@/lib/module-requirements.json';

type Level = 'required' | 'recommended' | 'no';
type Lang = 'en' | 'fr';

interface Requirement {
  plugin: Level;
  windowRuntime: Level;
  note?: Record<Lang, string>;
}

const DATA = requirements.modules as Record<string, Requirement>;

const TEXT = {
  en: {
    sep: ': ',
    plugin: 'Gradle plugin',
    windowRuntime: 'Window runtime',
    level: { required: 'Required', recommended: 'Recommended', no: 'Not needed' },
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
    level: { required: 'Requis', recommended: 'Recommandé', no: 'Non requis' },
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
// window-runtime. `module` takes one name or several separated by spaces. Data lives in
// lib/module-requirements.json, shared with scripts/generate-llms.mjs.
export function ModuleRequirements({ module, lang = 'en' }: { module: string; lang?: string }) {
  const l: Lang = lang === 'fr' ? 'fr' : 'en';
  const t = TEXT[l];
  return (
    <div className="nucleus-req not-prose">
      {module.split(/\s+/).filter(Boolean).map((name) => {
        const req = DATA[name];
        if (!req) throw new Error(`ModuleRequirements: unknown module "${name}"`);
        const pluginHint = req.note ? `${t.pluginHint[req.plugin]} ${req.note[l]}` : t.pluginHint[req.plugin];
        return (
          <div key={name} className="nucleus-req__row">
            <code className="nucleus-req__module">{name}</code>
            <span className={`nucleus-req__pill nucleus-req--${req.plugin}`} title={pluginHint}>
              {t.plugin}
              {t.sep}
              <strong>{t.level[req.plugin]}</strong>
            </span>
            <span
              className={`nucleus-req__pill nucleus-req--${req.windowRuntime}`}
              title={t.windowRuntimeHint[req.windowRuntime]}
            >
              {t.windowRuntime}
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
