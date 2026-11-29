import * as React from 'react';
import { NUCLEUS_VTAG } from './nucleus-version';

export type Lang = 'en' | 'fr';

export interface Bi<T = React.ReactNode> {
  en: T;
  fr: T;
}

export function pick<T>(entry: Bi<T>, lang: Lang): T {
  return entry[lang] ?? entry.en;
}

export function isLang(v: unknown): v is Lang {
  return v === 'en' || v === 'fr';
}

/** Nucleus module count, from scripts/fetch-versions.mjs through next.config.mjs. */
export const MODULE_COUNT = Number(process.env.NUCLEUS_MODULE_COUNT) || 40;

// =====================================================================
// TopNav
// =====================================================================
export const navT = {
  docs: { en: 'Docs', fr: 'Docs' } as Bi<string>,
  nativeApis: { en: 'Native APIs', fr: 'APIs natives' } as Bi<string>,
  stores: { en: 'Stores', fr: 'Stores' } as Bi<string>,
  download: { en: 'Download', fr: 'Télécharger' } as Bi<string>,
  changelog: { en: 'Changelog', fr: 'Changelog' } as Bi<string>,
  getStarted: { en: 'Install', fr: 'Installer' } as Bi<string>,
  switchEn: { en: 'EN', fr: 'EN' } as Bi<string>,
  switchFr: { en: 'FR', fr: 'FR' } as Bi<string>,
};

// =====================================================================
// Hero
// =====================================================================
export const heroT = {
  eyebrow: {
    en: 'Nucleus 3.0 · built for Compose 1.13',
    fr: 'Nucleus 3.0 · conçu pour Compose 1.13',
  } as Bi<string>,
  h1: {
    en: React.createElement(React.Fragment, null,
      'Ship desktop with the ',
      React.createElement('span', { className: 'hero-grad' }, 'Kotlin team'),
      ' you already have.',
    ),
    fr: React.createElement(React.Fragment, null,
      'Shippe le desktop avec l\'équipe ',
      React.createElement('span', { className: 'hero-grad' }, 'Kotlin'),
      ' que tu as déjà.',
    ),
  } as Bi,
  sub: {
    en: React.createElement(React.Fragment, null,
      'Compose Multiplatform draws the UI. Nucleus makes it a real desktop app: native chrome, OS APIs, packaging, and stores. Same Kotlin codebase as your ',
      React.createElement('span', { className: 'hero-sub-em' }, 'Android'), ', ',
      React.createElement('span', { className: 'hero-sub-em' }, 'iOS'), ' and ',
      React.createElement('span', { className: 'hero-sub-em' }, 'web'),
      ' apps. ',
      React.createElement('span', { className: 'hero-sub-dim' }, 'No second stack. No JNI circus.'),
    ),
    fr: React.createElement(React.Fragment, null,
      'Compose Multiplatform dessine l\'UI. Nucleus en fait une vraie app desktop : chrome natif, APIs OS, packaging et stores. La même base Kotlin que tes apps ',
      React.createElement('span', { className: 'hero-sub-em' }, 'Android'), ', ',
      React.createElement('span', { className: 'hero-sub-em' }, 'iOS'), ' et ',
      React.createElement('span', { className: 'hero-sub-em' }, 'web'),
      '. ',
      React.createElement('span', { className: 'hero-sub-dim' }, 'Pas de seconde stack. Pas de JNI circus.'),
    ),
  } as Bi,
  ctaPrimary: { en: 'Install Nucleus', fr: 'Installer Nucleus' } as Bi<string>,
  ctaSecondary: { en: 'Migrate from Compose Desktop', fr: 'Migrer depuis Compose Desktop' } as Bi<string>,
  stars: { en: 'stars', fr: 'étoiles' } as Bi<string>,
  coldStart: { en: 'Cold start', fr: 'Démarrage à froid' } as Bi<string>,
  ram: { en: 'RAM', fr: 'RAM' } as Bi<string>,
  modules: { en: 'Modules', fr: 'Modules' } as Bi<string>,
  formats: { en: 'Formats', fr: 'Formats' } as Bi<string>,
};

// =====================================================================
// Quick start — real code right under the hero
// =====================================================================
export const quickStartT = {
  title: { en: 'A native window from one Kotlin file', fr: 'Une fenêtre native depuis un seul fichier Kotlin' } as Bi<string>,
  sub: {
    en: 'nucleusApplication starts the app and DecoratedWindow opens a window with a title bar drawn in Compose. Prefer the OS title bar? Use Window, with the same parameters as Compose\'s. The same build packages it as a DMG, MSI or DEB.',
    fr: 'nucleusApplication lance l\'app et DecoratedWindow ouvre une fenêtre avec une barre de titre dessinée en Compose. Tu préfères celle de l\'OS ? Utilise Window, aux mêmes paramètres que celui de Compose. Le même build l\'empaquette en DMG, MSI ou DEB.',
  } as Bi<string>,
  steps: {
    en: [
      { text: 'Add the plugin and nucleus-application to build.gradle.kts.' },
      { text: 'Write Main.kt.' },
      { text: 'Run it:', code: './gradlew run' },
      { text: 'Package an installer for your OS:', code: './gradlew packageDistributionForCurrentOS' },
    ],
    fr: [
      { text: 'Ajoute le plugin et nucleus-application à build.gradle.kts.' },
      { text: 'Écris Main.kt.' },
      { text: 'Lance-le :', code: './gradlew run' },
      { text: 'Empaquette un installeur pour ton OS :', code: './gradlew packageDistributionForCurrentOS' },
    ],
  } as Bi<Array<{ text: string; code?: string }>>,
  link: { en: 'Follow the quickstart', fr: 'Suivre le quickstart' } as Bi<string>,
  copy: { en: 'Copy', fr: 'Copier' } as Bi<string>,
  copied: { en: 'Copied', fr: 'Copié' } as Bi<string>,
};

// =====================================================================
// Pitch
// =====================================================================
export const pitchT = {
  title: {
    en: React.createElement(React.Fragment, null,
      'Everywhere else, Kotlin owns the whole platform.', React.createElement('br'),
      React.createElement('span', { className: 'hero-grad' }, 'Now desktop does too.'),
    ),
    fr: React.createElement(React.Fragment, null,
      'Partout ailleurs, Kotlin règne sur toute la plateforme.', React.createElement('br'),
      React.createElement('span', { className: 'hero-grad' }, 'Le desktop aussi, maintenant.'),
    ),
  } as Bi,
  sub: {
    en: React.createElement(React.Fragment, null,
      'On ', React.createElement('span', { className: 'pitch-em' }, 'Android'),
      ', Kotlin and Compose are the default. On ',
      React.createElement('span', { className: 'pitch-em' }, 'iOS'),
      ' and the ',
      React.createElement('span', { className: 'pitch-em' }, 'web'),
      ', the same story. Desktop had Compose for the UI and left you to invent the rest: native chrome, OS APIs, signing, auto-update, stores. Vanilla Compose Desktop stops at the window. ',
      React.createElement('span', { className: 'pitch-em' }, 'Nucleus is the production layer your Kotlin team was missing.'),
    ),
    fr: React.createElement(React.Fragment, null,
      'Sur ', React.createElement('span', { className: 'pitch-em' }, 'Android'),
      ', Kotlin et Compose sont citoyens de première classe. Sur ',
      React.createElement('span', { className: 'pitch-em' }, 'iOS'),
      ' et le ',
      React.createElement('span', { className: 'pitch-em' }, 'web'),
      ', même histoire. Le desktop avait Compose pour l\'UI et te laissait inventer le reste : chrome natif, APIs OS, signature, auto-update, stores. Compose Desktop vanilla s\'arrête à la fenêtre. ',
      React.createElement('span', { className: 'pitch-em' }, 'Nucleus est la couche de production qui manquait à ton équipe Kotlin.'),
    ),
  } as Bi,
};

// =====================================================================
// KMP Platform Row
// =====================================================================
export const kmpT = {
  os_apis: { en: 'OS APIs', fr: 'APIs OS' } as Bi<string>,
  browser_apis: { en: 'Browser APIs', fr: 'APIs navigateur' } as Bi<string>,
  native_ui: { en: 'Native UI', fr: 'UI native' } as Bi<string>,
  input: { en: 'Input', fr: 'Entrées' } as Bi<string>,
  optimize: { en: 'Optimize', fr: 'Optimisation' } as Bi<string>,
  package: { en: 'Package', fr: 'Empaquetage' } as Bi<string>,
  distribute: { en: 'Distribute', fr: 'Distribution' } as Bi<string>,
  via: { en: 'via Nucleus', fr: 'via Nucleus' } as Bi<string>,

  // Android
  androidApis: { en: 'Native, built-in', fr: 'Natives, intégrées' } as Bi<string>,
  androidUi: { en: 'Material 3 widgets', fr: 'Widgets Material 3' } as Bi<string>,
  androidInput: { en: 'Touch · gestures', fr: 'Tactile · gestes' } as Bi<string>,
  androidOpt: { en: 'R8 · ProGuard · AAB shrink', fr: 'R8 · ProGuard · réduction AAB' } as Bi<string>,
  androidPkg: { en: '.aab via Gradle', fr: '.aab via Gradle' } as Bi<string>,
  androidDist: { en: 'Google Play, in two clicks', fr: 'Google Play, en deux clics' } as Bi<string>,

  // iOS
  iosApis: { en: 'Kotlin/Native ↔ UIKit', fr: 'Kotlin/Native ↔ UIKit' } as Bi<string>,
  iosUi: { en: 'SwiftUI interop', fr: 'Interop SwiftUI' } as Bi<string>,
  iosInput: { en: 'Touch · Apple Pencil', fr: 'Tactile · Apple Pencil' } as Bi<string>,
  iosOpt: { en: 'LLVM AOT · App Thinning', fr: 'LLVM AOT · App Thinning' } as Bi<string>,
  iosPkg: { en: '.ipa via Xcode', fr: '.ipa via Xcode' } as Bi<string>,
  iosDist: { en: 'App Store Connect', fr: 'App Store Connect' } as Bi<string>,

  // Web
  webApis: { en: 'Kotlin/JS · Wasm', fr: 'Kotlin/JS · Wasm' } as Bi<string>,
  webUi: { en: 'HTML / DOM interop', fr: 'Interop HTML / DOM' } as Bi<string>,
  webInput: { en: 'Mouse · touch · pointer', fr: 'Souris · tactile · pointeur' } as Bi<string>,
  webOpt: { en: 'Tree-shaking · code split', fr: 'Tree-shaking · code splitting' } as Bi<string>,
  webPkg: { en: 'Webpack bundle', fr: 'Bundle Webpack' } as Bi<string>,
  webDist: { en: 'Push to any CDN', fr: 'Push sur n\'importe quel CDN' } as Bi<string>,

  // Desktop
  desktopApis: { en: `${MODULE_COUNT} Kotlin modules · Native Access via Kotlin/Native`, fr: `${MODULE_COUNT} modules Kotlin · accès natif via Kotlin/Native` } as Bi<string>,
  desktopUi: { en: 'Material · Jewel chrome in Compose + native overlay', fr: 'Chrome Material · Jewel en Compose + overlay natif' } as Bi<string>,
  desktopInput: { en: 'Mouse · keyboard · multi-touch · pen · Wayland gestures', fr: 'Souris · clavier · multi-touch · stylet · gestes Wayland' } as Bi<string>,
  desktopOpt: { en: 'GraalVM closed-world · JIT + AOT cache · native-lib stripping', fr: 'GraalVM closed-world · cache JIT + AOT · stripping des libs natives' } as Bi<string>,
  desktopPkg: { en: '18 formats, signed + notarized', fr: '18 formats, signés + notarisés' } as Bi<string>,
  desktopDist: { en: 'MS Store · Mac App Store · Flathub · Snap · GitHub · auto-update', fr: 'MS Store · Mac App Store · Flathub · Snap · GitHub · mise à jour auto' } as Bi<string>,
};

// =====================================================================
// OneLanguageBar — vanilla CMP vs Nucleus gap
// =====================================================================
export const oneLangT = {
  themTag: { en: 'Vanilla Compose Desktop', fr: 'Compose Desktop vanilla' } as Bi<string>,
  themCap: {
    en: 'Skia window, mouse and keyboard only. No multi-touch, no pen. Tray APIs on Windows and Linux are legacy and barely usable; notifications stay minimal. System integration is a thin demo surface, not a production desktop stack. Six jpackage formats; you still own chrome, signing, auto-update, and stores.',
    fr: 'Fenêtre Skia, souris et clavier uniquement. Pas de multi-touch, pas de stylet. Le tray Windows et Linux est obsolète et à peine utilisable ; les notifications restent basiques. L\'intégration système est une couche de démo, pas un stack desktop de production. Six formats jpackage ; chrome, signature, auto-update et stores restent à votre charge.',
  } as Bi<string>,
  usTag: { en: 'Compose + Nucleus', fr: 'Compose + Nucleus' } as Bi<string>,
  usCap: {
    en: `Same Compose UI, plus native decorated windows, ${MODULE_COUNT} Kotlin OS modules, 18 packaging formats, auto-update, and store-ready CI. Drop-in on the JetBrains plugin.`,
    fr: `La même UI Compose, plus fenêtres décorées natives, ${MODULE_COUNT} modules OS Kotlin, 18 formats de packaging, auto-update et CI prête pour les stores. Drop-in sur le plugin JetBrains.`,
  } as Bi<string>,
  themPill1: { en: 'No touch / pen', fr: 'Pas de tactile / stylet' } as Bi<string>,
  themPill2: { en: 'Legacy tray', fr: 'Tray obsolète' } as Bi<string>,
  themPill3: { en: 'Not production-ready', fr: 'Inutilisable en prod' } as Bi<string>,
  usPill1: { en: 'Native chrome', fr: 'Chrome natif' } as Bi<string>,
  usPill2: { en: `${MODULE_COUNT} OS modules`, fr: `${MODULE_COUNT} modules OS` } as Bi<string>,
  usPill3: { en: 'Ship & stores', fr: 'Ship & stores' } as Bi<string>,
};

// =====================================================================
// Shipped components — "one API, every platform" shelf
// =====================================================================
export const componentsT = {
  eyebrow: { en: 'Batteries included', fr: 'Piles incluses' } as Bi<string>,
  title: {
    en: React.createElement(React.Fragment, null,
      'It ships ',
      React.createElement('span', { className: 'hero-grad' }, 'components'),
      ' too: one Compose API, every platform.',
    ),
    fr: React.createElement(React.Fragment, null,
      'Il livre aussi des ',
      React.createElement('span', { className: 'hero-grad' }, 'composants'),
      ' : une seule API Compose, chaque plateforme.',
    ),
  } as Bi,
  subtitle: {
    en: 'Each one replaces the native engines you\'d otherwise write, test, and keep in sync. One Kotlin API covers them, the same on desktop, Android, iOS and, where it applies, the web.',
    fr: 'Chacun remplace les moteurs natifs qu\'il faudrait sinon écrire, tester et garder synchronisés. Une seule API Kotlin les couvre, identique sur desktop, Android, iOS et, quand c\'est pertinent, le web.',
  } as Bi<string>,
  replaces: { en: 'replaces', fr: 'remplace' } as Bi<string>,
  comingSoon: { en: 'Coming soon', fr: 'Prochainement' } as Bi<string>,
};

// =====================================================================
// Features (runtime modules grid)
// =====================================================================
export const featuresT = {
  eyebrow: { en: 'OS modules', fr: 'Modules OS' } as Bi<string>,
  title: {
    en: React.createElement(React.Fragment, null,
      `${MODULE_COUNT} modules. `,
      React.createElement('br'),
      'Every OS feature, ',
      React.createElement('span', { className: 'hero-grad' }, 'in Kotlin.'),
    ),
    fr: React.createElement(React.Fragment, null,
      `${MODULE_COUNT} modules. `,
      React.createElement('br'),
      'Chaque fonctionnalité OS, ',
      React.createElement('span', { className: 'hero-grad' }, 'en Kotlin.'),
    ),
  } as Bi,
  subtitle: {
    en: 'One Kotlin API per OS capability, on macOS, Windows and Linux. Here are eight of them; the docs list every module.',
    fr: 'Une API Kotlin par capacité de l\'OS, sur macOS, Windows et Linux. En voici huit ; la doc liste tous les modules.',
  } as Bi<string>,
  newIn: { en: 'New in {line}', fr: 'Nouveau dans {line}' } as Bi<string>,
  cta: { en: `See all ${MODULE_COUNT} modules`, fr: `Voir les ${MODULE_COUNT} modules` } as Bi<string>,
};

// =====================================================================
// Tao backend strip (under Features)
// =====================================================================
export const taoStripT = {
  badge: { en: 'Built on Tao', fr: 'Construit sur Tao' } as Bi<string>,
  badgeNew: { en: 'Only window backend', fr: 'Seul backend de fenêtre' } as Bi<string>,
  lede: {
    en: 'Tao is the Rust windowing crate behind Tauri 2. Nucleus uses it as its only window backend, without AWT, so you get TextureView for external GPU textures, NativeView for platform widgets, native Wayland, multi-touch, pen input, and window-scaffold chrome in the same Compose tree.',
    fr: 'Tao est la crate de fenêtrage Rust derrière Tauri 2. Nucleus en fait son seul backend de fenêtre, sans AWT : TextureView pour les textures GPU externes, NativeView pour les widgets natifs, Wayland natif, multi-touch, stylet et chrome via window scaffold, dans le même arbre Compose.',
  } as Bi<string>,
  textureTitle: { en: 'TextureView', fr: 'TextureView' } as Bi<string>,
  textureDesc: {
    en: 'External GPU textures composited in the scene: D3D11, Metal, DMA-BUF. No CPU frame copy.',
    fr: 'Textures GPU externes compositées dans la scène : D3D11, Metal, DMA-BUF. Aucune copie CPU des frames.',
  } as Bi<string>,
  nativeTitle: { en: 'NativeView', fr: 'NativeView' } as Bi<string>,
  nativeDesc: {
    en: 'Embed NSView, HWND, or GtkWidget in Compose layout, with the same slot lifecycle as AndroidView.',
    fr: 'Embarquez un NSView, HWND ou GtkWidget dans le layout Compose, avec le même cycle de vie de slot qu\'AndroidView.',
  } as Bi<string>,
  waylandTitle: { en: 'Native Wayland', fr: 'Wayland natif' } as Bi<string>,
  waylandDesc: {
    en: 'Wayland without an XWayland fallback, with fractional scaling and gestures.',
    fr: 'Wayland sans repli XWayland, avec scaling fractionnaire et gestes.',
  } as Bi<string>,
  touchTitle: { en: 'Multi-touch & pen', fr: 'Multi-touch et stylet' } as Bi<string>,
  touchDesc: {
    en: 'Pinch, swipe, rotate, pressure and tilt: every pointer event carries the full source.',
    fr: 'Pinch, swipe, rotation, pression et inclinaison : chaque événement pointeur porte la source complète.',
  } as Bi<string>,
};

// =====================================================================
// Accessibility
// =====================================================================
export const accessibilityT = {
  eyebrow: { en: 'Native accessibility', fr: 'Accessibilité native' } as Bi<string>,
  title: {
    en: React.createElement(React.Fragment, null,
      'One semantics tree. ',
      React.createElement('span', { className: 'hero-grad' }, 'Three native screen readers.'),
    ),
    fr: React.createElement(React.Fragment, null,
      'Un arbre de sémantique. ',
      React.createElement('span', { className: 'hero-grad' }, 'Trois lecteurs d\'écran natifs.'),
    ),
  } as Bi,
  subtitle: {
    en: 'The Tao backend projects your Compose semantics onto NSAccessibility, UI Automation, and AT-SPI. VoiceOver, Narrator, and Orca work with no extra wiring and no platform-specific code. And accessibility matters now more than ever: as AI agents increasingly interact with applications, they rely on the same structured accessibility trees to read and control programs.',
    fr: 'Le backend Tao projette ta sémantique Compose sur NSAccessibility, UI Automation et AT-SPI. VoiceOver, Narrator et Orca fonctionnent sans câblage supplémentaire ni code spécifique par plateforme. Et l\'accessibilité compte plus que jamais : alors que les agents IA interagissent de plus en plus avec les applications, ils s\'appuient sur les mêmes arbres d\'accessibilité structurés pour lire et contrôler les programmes.',
  } as Bi<string>,
  macosName: { en: 'macOS', fr: 'macOS' } as Bi<string>,
  macosReader: { en: 'VoiceOver', fr: 'VoiceOver' } as Bi<string>,
  macosApi: { en: 'NSAccessibility', fr: 'NSAccessibility' } as Bi<string>,
  macosTag: { en: 'AXIdentifier · testTag', fr: 'AXIdentifier · testTag' } as Bi<string>,
  windowsName: { en: 'Windows', fr: 'Windows' } as Bi<string>,
  windowsReader: { en: 'Narrator', fr: 'Narrator' } as Bi<string>,
  windowsApi: { en: 'UI Automation', fr: 'UI Automation' } as Bi<string>,
  windowsTag: { en: 'AutomationId · testTag', fr: 'AutomationId · testTag' } as Bi<string>,
  linuxName: { en: 'Linux', fr: 'Linux' } as Bi<string>,
  linuxReader: { en: 'Orca', fr: 'Orca' } as Bi<string>,
  linuxApi: { en: 'AT-SPI via AccessKit', fr: 'AT-SPI via AccessKit' } as Bi<string>,
  linuxTag: { en: 'AccessKit author id · testTag', fr: 'AccessKit author id · testTag' } as Bi<string>,
  footnote: {
    en: 'No assistive tech attached? The backend skips the walk entirely, so scrolling and animation stay smooth. The first screen-reader query activates the projection automatically.',
    fr: 'Aucune technologie d\'assistance connectée ? Le backend saute le parcours entièrement pour garder le défilement et les animations fluides. La première requête d\'un lecteur d\'écran active la projection automatiquement.',
  } as Bi<string>,
  // Preview UI strings
  pv_settings: { en: 'Settings', fr: 'Paramètres' } as Bi<string>,
  pv_account: { en: 'Account', fr: 'Compte' } as Bi<string>,
  pv_active: { en: 'Active', fr: 'Actif' } as Bi<string>,
  pv_voiceOver: { en: 'VoiceOver', fr: 'VoiceOver' } as Bi<string>,
  pv_focusHint: { en: 'Focus moves to the switch', fr: 'Le focus se déplace sur le switch' } as Bi<string>,
  pv_easeOfAccess: { en: 'Ease of Access', fr: 'Accès facile' } as Bi<string>,
  pv_narrator: { en: 'Narrator', fr: 'Narrateur' } as Bi<string>,
  pv_describe: { en: 'Describe the world around me', fr: 'Décrire le monde autour de moi' } as Bi<string>,
  pv_focusedElement: { en: 'Focused element', fr: 'Élément focalisé' } as Bi<string>,
  pv_accessibility: { en: 'Accessibility', fr: 'Accessibilité' } as Bi<string>,
  pv_screenReader: { en: 'Screen Reader', fr: 'Lecteur d\'écran' } as Bi<string>,
  pv_orca: { en: 'Orca Screen Reader', fr: 'Lecteur d\'écran Orca' } as Bi<string>,
  pv_atspi: { en: 'AT-SPI bus bridged via AccessKit', fr: 'Bus AT-SPI ponté via AccessKit' } as Bi<string>,
};

// =====================================================================
// Perf / RuntimeModeCards
// =====================================================================
export const perfT = {
  eyebrow: { en: 'Two runtimes, one codebase', fr: 'Deux runtimes, un seul code' } as Bi<string>,
  title: {
    en: React.createElement(React.Fragment, null,
      'Pick your tradeoff. ',
      React.createElement('span', { className: 'hero-grad' }, 'Win either way.'),
    ),
    fr: React.createElement(React.Fragment, null,
      'Choisis ton compromis. ',
      React.createElement('span', { className: 'hero-grad' }, 'Tu gagnes dans les deux cas.'),
    ),
  } as Bi,
  subtitle: {
    en: "Same Kotlin code, two runtimes: a GraalVM native image for a cold start around 0.2 s and a small memory footprint, or a modern JDK with AOT cache where HotSpot's JIT gets close to C++ and Rust on hot paths. Same source. Same build.",
    fr: "Le même code Kotlin, deux runtimes : une image native GraalVM pour un démarrage à froid d'environ 0,2 s et peu de mémoire, ou un JDK moderne avec cache AOT où le JIT de HotSpot s'approche du C++ et de Rust sur les chemins chauds. Même source. Même build.",
  } as Bi<string>,
  footnote: {
    en: '* Cold start and RAM measured on Windows 11 with a Hello World build. Binary size is the NSIS installer with maximum compression.',
    fr: '* Démarrage à froid et RAM mesurés sur Windows 11 avec un build Hello World. La taille du binaire correspond à l’installateur NSIS avec compression maximale.',
  } as Bi<string>,
};

export const rmodeT = {
  cpuThroughput: { en: 'CPU throughput', fr: 'Débit CPU' } as Bi<string>,
  cppBaseline: { en: 'C++/Rust baseline', fr: 'Référence C++/Rust' } as Bi<string>,
  bestFor: { en: 'Best for', fr: 'Idéal pour' } as Bi<string>,

  // Native image card
  nativeTag: { en: 'Closed world', fr: 'Closed world' } as Bi<string>,
  nativeName: { en: 'GraalVM Native Image', fr: 'GraalVM Native Image' } as Bi<string>,
  nativeTagline: { en: 'About 0.2 s cold start. About 35 MB of RAM.', fr: 'Environ 0,2 s au démarrage. Environ 35 Mo de RAM.' } as Bi<string>,
  nativeDesc: {
    en: 'Your whole app is AOT-compiled to a standalone binary. No JVM startup and no class loading, so the process is up in about 0.2 s.',
    fr: 'L\'app entière est compilée AOT en binaire autonome. Pas de démarrage JVM ni de chargement de classes : le process démarre en environ 0,2 s.',
  } as Bi<string>,
  nativeColdStart: { en: 'Cold start', fr: 'Démarrage à froid' } as Bi<string>,
  nativeRam: { en: 'RAM idle', fr: 'RAM au repos' } as Bi<string>,
  nativeBinary: { en: 'Binary', fr: 'Binaire' } as Bi<string>,
  nativeThruLabel: { en: 'Very good · AOT compiled', fr: 'Très bon · compilé AOT' } as Bi<string>,
  nativeThruNote: { en: 'GraalVM PGO + Compose IR optimizations', fr: 'PGO GraalVM + optimisations IR Compose' } as Bi<string>,
  nativeBest1: { en: 'CLIs & small apps', fr: 'CLIs & petites apps' } as Bi<string>,
  nativeBest2: { en: 'Sandboxed targets', fr: 'Cibles sandboxées' } as Bi<string>,
  nativeBest3: { en: 'App Store / MSIX', fr: 'App Store / MSIX' } as Bi<string>,
  nativeBest4: { en: 'Distribution-first', fr: 'Distribution avant tout' } as Bi<string>,

  // AOT card
  aotTag: { en: 'Open world', fr: 'Open world' } as Bi<string>,
  aotName: { en: 'JDK 25 + AOT Cache', fr: 'JDK 25 + cache AOT' } as Bi<string>,
  aotTagline: { en: 'Peak JIT throughput. Plugins, agents, full reflection.', fr: 'Débit JIT au sommet. Plugins, agents, réflexion totale.' } as Bi<string>,
  aotDesc: {
    en: "Once warm, HotSpot's C2 JIT runs hot paths faster than a native image. JDK 25's AOT cache primes class metadata so you skip the warm-up. You also keep everything closed-world gives up: dynamic class loading, full reflection, JVM agents, scripting engines, live plugins and extensions.",
    fr: "Une fois chaud, le JIT C2 de HotSpot exécute les chemins chauds plus vite qu'une image native. Le cache AOT de JDK 25 amorce les métadonnées de classes : le warm-up disparaît. Et tout ce que le closed-world abandonne reste accessible : chargement dynamique, réflexion totale, agents JVM, moteurs de scripting, plugins et extensions à chaud.",
  } as Bi<string>,
  aotThruLabel: { en: '≈ C++ / Rust on hot paths', fr: '≈ C++ / Rust sur les chemins chauds' } as Bi<string>,
  aotThruNote: { en: 'HotSpot C2 · escape analysis · vectorization', fr: 'HotSpot C2 · escape analysis · vectorisation' } as Bi<string>,
  aotBest1: { en: 'Plugin & extension hosts', fr: 'Hôtes de plugins / extensions' } as Bi<string>,
  aotBest2: { en: 'IDE-like tools', fr: 'Outils de type IDE' } as Bi<string>,
  aotBest3: { en: 'Long-running apps', fr: 'Apps long-running' } as Bi<string>,
  aotBest4: { en: 'Scripting & DSL runtimes', fr: 'Runtimes scripting / DSL' } as Bi<string>,
};

// =====================================================================
// NativeParadox
// =====================================================================
export const npT = {
  eyebrow: { en: 'The Nucleus paradox', fr: 'Le paradoxe Nucleus' } as Bi<string>,
  title: {
    en: React.createElement(React.Fragment, null,
      'Native APIs.', React.createElement('br'),
      React.createElement('span', { className: 'hero-grad' }, 'Easier than native.'),
    ),
    fr: React.createElement(React.Fragment, null,
      'APIs natives.', React.createElement('br'),
      React.createElement('span', { className: 'hero-grad' }, 'Plus simple que le natif.'),
    ),
  } as Bi,
  subtitle: {
    en: 'Win32 ITaskbarList3. NSUserNotifications. freedesktop D-Bus. IOKit. ScreenCaptureKit. Each desktop API is its own tiny ordeal: different language, different threading model, different conventions. Nucleus wraps every one in a Kotlin function that feels obvious. The result: a cross-platform abstraction simpler than the original, on every platform.',
    fr: 'Win32 ITaskbarList3. NSUserNotifications. freedesktop D-Bus. IOKit. ScreenCaptureKit. Chaque API desktop est son propre petit calvaire : langage différent, modèle de threading différent, conventions différentes. Nucleus enveloppe chacune dans une fonction Kotlin qui paraît évidente. Résultat : une abstraction multiplateforme plus simple que l\'originale, sur chaque plateforme.',
  } as Bi<string>,
  exNotification: { en: 'Notification', fr: 'Notification' } as Bi<string>,
  exTray: { en: 'System tray', fr: 'Zone de notification' } as Bi<string>,
  exHotkey: { en: 'Global hotkey', fr: 'Raccourci global' } as Bi<string>,
  exScheduler: { en: 'Background tasks', fr: 'Tâches en arrière-plan' } as Bi<string>,
  exUpdate: { en: 'Auto-update', fr: 'Mise à jour auto' } as Bi<string>,
  exTaskbar: { en: 'Dock / taskbar', fr: 'Dock / barre des tâches' } as Bi<string>,
  nativeApi: { en: 'Native API', fr: 'API native' } as Bi<string>,
  threadingNote: { en: 'Threading model: yours to figure out', fr: 'Modèle de threading : à la charge du développeur' } as Bi<string>,
  fewerLines: {
    en: React.createElement(React.Fragment, null, 'fewer', React.createElement('br'), 'lines'),
    fr: React.createElement(React.Fragment, null, 'lignes', React.createElement('br'), 'en moins'),
  } as Bi,
  oneApi: { en: 'One Kotlin API · all platforms', fr: 'Une seule API Kotlin · toutes plateformes' } as Bi<string>,
  lines: { en: 'lines', fr: 'lignes' } as Bi<string>,
  nucleusFootnote: {
    en: 'Coroutines-friendly · type-safe · zero callbacks lost',
    fr: 'Compatible coroutines · type-safe · zéro callback perdu',
  } as Bi<string>,
  calloutH: { en: 'No abstraction tax', fr: 'Aucune taxe d\'abstraction' } as Bi<string>,
  calloutD: {
    en: React.createElement(React.Fragment, null,
      "Nucleus exposes every platform feature in full. Pressure-sensitive pen events, NSToolbar customization, JumpLists, Unity quicklists, badge colors and focus rings are all reachable. The Kotlin layer is a ",
      React.createElement('em', null, 'better front door'),
      ' to the native APIs, and they stay one call away.',
    ),
    fr: React.createElement(React.Fragment, null,
      'Nucleus expose chaque fonctionnalité de plateforme en entier. Événements stylet sensibles à la pression, personnalisation NSToolbar, JumpLists, quicklists Unity, couleurs de badge et anneaux de focus sont tous accessibles. La couche Kotlin est une ',
      React.createElement('em', null, 'meilleure porte d\'entrée'),
      ' vers les API natives, qui restent à un appel.',
    ),
  } as Bi,
};

// =====================================================================
// Install CTA
// =====================================================================
// =====================================================================
// Ship pipeline (CI/CD)
// =====================================================================
export const shipT = {
  eyebrow: { en: 'From tag to release', fr: 'Du tag à la release' } as Bi<string>,
  title: {
    en: React.createElement(React.Fragment, null,
      'Push a tag. Get ',
      React.createElement('span', { className: 'hero-grad' }, 'signed installers.'),
    ),
    fr: React.createElement(React.Fragment, null,
      'Pousse un tag. Récupère des ',
      React.createElement('span', { className: 'hero-grad' }, 'installeurs signés.'),
    ),
  } as Bi,
  subtitle: {
    en: 'Nucleus ships reusable GitHub Actions that build, sign, notarize, bundle and publish for every desktop, with no copy-pasted YAML. Six composite actions, one reference workflow, one tag push.',
    fr: 'Nucleus livre des GitHub Actions réutilisables qui compilent, signent, notarisent, empaquettent et publient pour chaque desktop, sans YAML copié-collé. Six actions composites, un workflow de référence, un seul push de tag.',
  } as Bi<string>,
  // Pipeline stages
  stageTrigger: { en: 'Trigger', fr: 'Déclenchement' } as Bi<string>,
  stageTriggerLine: { en: 'git push tag v1.0.0', fr: 'git push tag v1.0.0' } as Bi<string>,
  stageBuild: { en: 'Matrix build', fr: 'Build matriciel' } as Bi<string>,
  stageBuildSub: { en: '6 parallel runners', fr: '6 runners en parallèle' } as Bi<string>,
  stageSign: { en: 'Sign · bundle · notarize', fr: 'Signer · bundler · notariser' } as Bi<string>,
  stageSignSub: { en: 'lipo universal · MSIX · staple', fr: 'lipo universal · MSIX · staple' } as Bi<string>,
  stageRelease: { en: 'GitHub Release', fr: 'GitHub Release' } as Bi<string>,
  stageReleaseSub: { en: 'installers + block maps + update YAML', fr: 'installeurs + block maps + YAML update' } as Bi<string>,
  // Action cards
  actionsLabel: { en: 'Six composite actions', fr: 'Six actions composites' } as Bi<string>,
  a1Name: { en: 'setup-nucleus', fr: 'setup-nucleus' } as Bi<string>,
  a1Desc: {
    en: 'JBR 25 or Liberica NIK, Gradle cache, Node, Linux packaging tools in one step, on every runner.',
    fr: 'JBR 25 ou Liberica NIK, cache Gradle, Node, outils de packaging Linux en une étape, sur tout runner.',
  } as Bi<string>,
  a2Name: { en: 'setup-macos-signing', fr: 'setup-macos-signing' } as Bi<string>,
  a2Desc: {
    en: 'Temporary keychain, .p12 imported from secrets, identities exposed to downstream steps.',
    fr: 'Trousseau temporaire, .p12 importé depuis les secrets, identités exposées aux étapes suivantes.',
  } as Bi<string>,
  a3Name: { en: 'build-macos-universal', fr: 'build-macos-universal' } as Bi<string>,
  a3Desc: {
    en: 'lipo merge arm64 + x64, inside-out re-sign, notarize via notarytool, staple. One DMG out.',
    fr: 'Fusion lipo arm64 + x64, re-sign inside-out, notarisation via notarytool, staple. Un DMG en sortie.',
  } as Bi<string>,
  a4Name: { en: 'build-windows-appxbundle', fr: 'build-windows-appxbundle' } as Bi<string>,
  a4Desc: {
    en: 'Merge amd64 + arm64 .appx into a .msixbundle, sign with SignTool, ready for the Microsoft Store.',
    fr: 'Fusion amd64 + arm64 .appx en .msixbundle, signature SignTool, prêt pour le Microsoft Store.',
  } as Bi<string>,
  a5Name: { en: 'generate-update-yml', fr: 'generate-update-yml' } as Bi<string>,
  a5Desc: {
    en: 'SHA-512 every installer, emit latest-*.yml plus electron-builder block maps so clients download only changed blocks.',
    fr: 'SHA-512 de chaque installeur, génère latest-*.yml et les block maps electron-builder pour ne télécharger que les blocs modifiés.',
  } as Bi<string>,
  a6Name: { en: 'publish-release', fr: 'publish-release' } as Bi<string>,
  a6Desc: {
    en: 'gh release create with the right assets, marks -alpha / -beta / -rc as pre-release automatically.',
    fr: 'gh release create avec les bons assets, marque -alpha / -beta / -rc en pre-release automatiquement.',
  } as Bi<string>,
  // OS chips
  osUbuntu: { en: 'Ubuntu', fr: 'Ubuntu' } as Bi<string>,
  osWindows: { en: 'Windows', fr: 'Windows' } as Bi<string>,
  osMacos: { en: 'macOS', fr: 'macOS' } as Bi<string>,
  // CTA
  ctaDocs: { en: 'Reference release workflow', fr: 'Workflow de release de référence' } as Bi<string>,
};

// =====================================================================
// Stores — Microsoft Store, Mac App Store, Flathub
// =====================================================================
export const storesT = {
  eyebrow: { en: 'Stores, built in', fr: 'Stores intégrés' } as Bi<string>,
  title: {
    en: React.createElement(React.Fragment, null,
      'Sell on ',
      React.createElement('span', { className: 'hero-grad' }, 'every desktop store'),
      ', from Kotlin.',
    ),
    fr: React.createElement(React.Fragment, null,
      'Vends sur ',
      React.createElement('span', { className: 'hero-grad' }, 'chaque store desktop'),
      ', depuis Kotlin.',
    ),
  } as Bi,
  subtitle: {
    en: 'The Microsoft Store, the Mac App Store and Flathub each get a Gradle setup that builds the package they accept and a Kotlin module that talks to them from the installed app: licenses, trials, in-app purchases and in-app updates. No Swift, no C#, no store SDK to wrap.',
    fr: 'Le Microsoft Store, le Mac App Store et Flathub ont chacun une configuration Gradle qui produit le package qu\'ils acceptent, et un module Kotlin qui leur parle depuis l\'app installée : licences, essais, achats intégrés et mises à jour dans l\'app. Pas de Swift, pas de C#, pas de SDK de store à encapsuler.',
  } as Bi<string>,
  guide: { en: 'Read the {store} guide', fr: 'Lire le guide {store}' } as Bi<string>,
  labNote: {
    en: 'The Nucleus Lab, our test bench, calls every function of the three modules.',
    fr: 'Le Nucleus Lab, notre banc de test, appelle chaque fonction des trois modules.',
  } as Bi<string>,
  // Microsoft Store
  msName: { en: 'Microsoft Store', fr: 'Microsoft Store' } as Bi<string>,
  msOs: { en: 'Windows', fr: 'Windows' } as Bi<string>,
  msPoints: {
    en: [
      'The app\'s license and a free trial, converted from inside the app',
      'Add-ons: durables, consumables and subscriptions',
      'Store updates found and installed without leaving the app',
      'Every tagged version submitted to Partner Center from CI',
    ],
    fr: [
      'La licence de l\'app et un essai gratuit, converti depuis l\'app',
      'Add-ons : durables, consommables et abonnements',
      'Mises à jour du Store trouvées et installées sans quitter l\'app',
      'Chaque version taguée soumise à Partner Center depuis la CI',
    ],
  } as Bi<string[]>,
  // Mac App Store
  macName: { en: 'Mac App Store', fr: 'Mac App Store' } as Bi<string>,
  macOs: { en: 'macOS', fr: 'macOS' } as Bi<string>,
  macPoints: {
    en: [
      'In-app purchases and subscriptions over StoreKit 2',
      'A paid app\'s proof of purchase, checked on this Mac',
      'The App Store PKG, from a JVM build or a GraalVM native image',
      'StoreKit Testing with runStoreKit: no Apple account, no Xcode',
    ],
    fr: [
      'Achats intégrés et abonnements via StoreKit 2',
      'La preuve d\'achat d\'une app payante, vérifiée sur ce Mac',
      'Le PKG App Store, depuis un build JVM ou une image native GraalVM',
      'StoreKit Testing avec runStoreKit : sans compte Apple, sans Xcode',
    ],
  } as Bi<string[]>,
  // Flathub
  flathubName: { en: 'Flathub', fr: 'Flathub' } as Bi<string>,
  flathubOs: { en: 'Linux', fr: 'Linux' } as Bi<string>,
  flathubPoints: {
    en: [
      'The whole Flathub repository generated: manifest, AppStream, desktop entry, icons',
      'Closed source welcome: it repackages the tar.gz your release already ships',
      'Updates from the app\'s remote, installed and restarted from inside the app',
      'Sandbox-aware: preferences, user CAs and notifications work inside Flatpak',
    ],
    fr: [
      'Tout le dépôt Flathub généré : manifeste, AppStream, entrée desktop, icônes',
      'Code fermé bienvenu : il réempaquette le tar.gz que ta release publie déjà',
      'Mises à jour depuis le remote de l\'app, installées et relancées depuis l\'app',
      'Conscient du sandbox : préférences, CA utilisateur et notifications marchent dans Flatpak',
    ],
  } as Bi<string[]>,
};

// =====================================================================
// FAQ and final call to action
// =====================================================================
type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

export const faqT = {
  eyebrow: { en: 'FAQ', fr: 'FAQ' } as Bi<string>,
  title: { en: 'Questions before you start', fr: 'Les questions avant de commencer' } as Bi<string>,
  items: {
    en: [
      { q: 'Is Nucleus free?', a: 'Yes. Nucleus is open source under the MIT license, for commercial apps too.' },
      { q: 'Which Kotlin and Compose versions does it need?', a: 'Nucleus 3.0 needs Kotlin 2.4.21 or later and Compose Multiplatform 1.13. The build fails early on an older Compose instead of crashing at run time.', link: { href: 'start/install#compatibility', label: 'See the compatibility table.' } },
      { q: 'Can I move an existing Compose Desktop app?', a: 'Yes. Keep the JetBrains Compose plugin and apply the Nucleus plugin next to it. For windows, change the import to dev.nucleusframework.application.Window: same parameters, with the native title bar of each OS. Use DecoratedWindow if you want a title bar drawn in Compose.', link: { href: 'migrate/from-jb-compose', label: 'Read the migration guide.' } },
      { q: 'Does it still use AWT or Swing?', a: 'No window goes through AWT: Tao, the Rust windowing library behind Tauri, drives every window. AWT classes that need no window, such as BufferedImage or ImageIO, keep working.' },
      { q: 'JVM or native binary?', a: 'Both, from the same code: a GraalVM native image for a fast start and low memory, or a JDK with an AOT cache for full reflection and dynamic class loading.', link: { href: 'performance', label: 'Compare the runtimes.' } },
      { q: 'Does it run on Android and iOS?', a: 'Nucleus is the desktop layer of a Compose Multiplatform app. Some modules, such as location, speech recognition, authentication, share and widgets, also run on Android and iOS.' },
    ],
    fr: [
      { q: 'Nucleus est-il gratuit ?', a: 'Oui. Nucleus est open source sous licence MIT, y compris pour les apps commerciales.' },
      { q: 'Quelles versions de Kotlin et de Compose faut-il ?', a: 'Nucleus 3.0 demande Kotlin 2.4.21 ou plus récent et Compose Multiplatform 1.13. Le build échoue tôt sur un Compose plus ancien au lieu de planter à l\'exécution.', link: { href: 'start/install#compatibilité', label: 'Voir le tableau de compatibilité.' } },
      { q: 'Puis-je migrer une app Compose Desktop existante ?', a: 'Oui. Garde le plugin Compose de JetBrains et applique le plugin Nucleus à côté. Pour les fenêtres, change l\'import en dev.nucleusframework.application.Window : mêmes paramètres, avec la barre de titre native de chaque OS. Prends DecoratedWindow si tu veux une barre de titre dessinée en Compose.', link: { href: 'migrate/from-jb-compose', label: 'Lire le guide de migration.' } },
      { q: 'Est-ce que ça utilise encore AWT ou Swing ?', a: 'Aucune fenêtre ne passe par AWT : Tao, la bibliothèque de fenêtrage Rust derrière Tauri, gère toutes les fenêtres. Les classes AWT sans fenêtre, comme BufferedImage ou ImageIO, continuent de fonctionner.' },
      { q: 'JVM ou binaire natif ?', a: 'Les deux, depuis le même code : une image native GraalVM pour un démarrage rapide et peu de mémoire, ou un JDK avec cache AOT pour garder la réflexion complète et le chargement dynamique de classes.', link: { href: 'performance', label: 'Comparer les runtimes.' } },
      { q: 'Est-ce que ça tourne sur Android et iOS ?', a: 'Nucleus est la couche desktop d\'une app Compose Multiplatform. Certains modules, comme la localisation, la reconnaissance vocale, l\'authentification, le partage et les widgets, tournent aussi sur Android et iOS.' },
    ],
  } as Bi<FaqItem[]>,
};

export const finalCtaT = {
  title: { en: 'Build your first Nucleus app', fr: 'Construis ta première app Nucleus' } as Bi<string>,
  sub: {
    en: 'Two files, one Gradle command, and a native window on your screen.',
    fr: 'Deux fichiers, une commande Gradle, et une fenêtre native à l\'écran.',
  } as Bi<string>,
  cta: { en: 'Follow the quickstart', fr: 'Suivre le quickstart' } as Bi<string>,
};

export const installT = {
  eyebrow: { en: 'Try the demo', fr: 'Essaie la démo' } as Bi<string>,
  title: {
    en: React.createElement(React.Fragment, null,
      'One line. Real desktop app. ',
      React.createElement('span', { className: 'hero-grad' }, 'Now.'),
    ),
    fr: React.createElement(React.Fragment, null,
      'Une ligne. Vraie app desktop. ',
      React.createElement('span', { className: 'hero-grad' }, 'Maintenant.'),
    ),
  } as Bi,
  sub: {
    en: 'Decorated window, dark-mode-aware, auto-updating. The demo ships with its full source: clone it, build it, make it yours.',
    fr: 'Fenêtre décorée, consciente du mode sombre, mise à jour automatique. La démo est livrée avec son source complet : clone-la, builde-la, fais-en la tienne.',
  } as Bi<string>,
  copied: { en: 'Copied', fr: 'Copié' } as Bi<string>,
  copy: { en: 'Copy', fr: 'Copier' } as Bi<string>,
  meta: {
    en: 'Detects your architecture · downloads · installs · launches.',
    fr: 'Détecte l\'architecture · télécharge · installe · lance.',
  } as Bi<string>,
  readGuide: { en: 'Or read the install guide →', fr: 'Ou lire le guide d\'installation →' } as Bi<string>,
};

// =====================================================================
// Community
// =====================================================================
export const communityT = {
  title: { en: 'Talk with us', fr: 'Discutez avec nous' } as Bi<string>,
  body: {
    en: 'Questions, a stuck migration, or just lurking. #nucleus is on the official Kotlin Slack.',
    fr: 'Une question, une migration coincée, ou juste pour lire. #nucleus est sur le Slack officiel Kotlin.',
  } as Bi<string>,
  cta: { en: 'Open #nucleus', fr: 'Ouvrir #nucleus' } as Bi<string>,
  invite: {
    en: 'New to Kotlin Slack? Get an invite.',
    fr: 'Pas encore sur le Slack Kotlin ? Demandez une invitation.',
  } as Bi<string>,
};

// =====================================================================
// Footer
// =====================================================================
export const footerT = {
  tagline: {
    en: 'The production desktop layer for Compose Multiplatform. Native OS, same Kotlin.',
    fr: 'La couche desktop de production pour Compose Multiplatform. OS natif, même Kotlin.',
  } as Bi<string>,
  docs: { en: 'Docs', fr: 'Docs' } as Bi<string>,
  gettingStarted: { en: 'Getting started', fr: 'Premiers pas' } as Bi<string>,
  runtimeApis: { en: 'Runtime APIs', fr: 'APIs runtime' } as Bi<string>,
  packaging: { en: 'Packaging', fr: 'Empaquetage' } as Bi<string>,
  cicd: { en: 'CI / CD', fr: 'CI / CD' } as Bi<string>,
  platform: { en: 'Platform', fr: 'Plateforme' } as Bi<string>,
  community: { en: 'Community', fr: 'Communauté' } as Bi<string>,
  github: { en: 'GitHub', fr: 'GitHub' } as Bi<string>,
  releases: { en: 'Releases', fr: 'Versions' } as Bi<string>,
  roadmap: { en: 'Roadmap', fr: 'Roadmap' } as Bi<string>,
  slack: { en: 'Kotlin Slack', fr: 'Slack Kotlin' } as Bi<string>,
  legal: { en: 'Legal', fr: 'Légal' } as Bi<string>,
  legalNotice: { en: 'Legal notice', fr: 'Mentions légales' } as Bi<string>,
  privacy: { en: 'Privacy', fr: 'Confidentialité' } as Bi<string>,
  license: { en: 'License (MIT)', fr: 'Licence (MIT)' } as Bi<string>,
  trademark: { en: 'Trademark', fr: 'Marque' } as Bi<string>,
  security: { en: 'Security', fr: 'Sécurité' } as Bi<string>,
  websiteSource: { en: 'Website source', fr: 'Source du site' } as Bi<string>,
  copyright: {
    en: '© 2026 Nucleus Framework. MIT licensed.',
    fr: '© 2026 Nucleus Framework. Sous licence MIT.',
  } as Bi<string>,
  openSource: {
    en: 'This site is open source',
    fr: 'Ce site est open source',
  } as Bi<string>,
  version: {
    en: `${NUCLEUS_VTAG} · Tao backend`,
    fr: `${NUCLEUS_VTAG} · backend Tao`,
  } as Bi<string>,
};
