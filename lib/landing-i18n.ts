import * as React from 'react';
import { NUCLEUS_VTAG } from './nucleus-version';
import { MODULE_STATS } from './module-stats';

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

/** Nucleus module count; same source as the "à la carte" stats so the page never disagrees with itself. */
export const MODULE_COUNT = MODULE_STATS.total;

// =====================================================================
// TopNav
// =====================================================================
export const navT = {
  docs: { en: 'Docs', fr: 'Docs' } as Bi<string>,
  nativeApis: { en: 'Native APIs', fr: 'APIs natives' } as Bi<string>,
  packaging: { en: 'Packaging', fr: 'Packaging' } as Bi<string>,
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
      'Kotlin Multiplatform, ',
      React.createElement('span', { className: 'hero-grad' }, 'all the way'),
    ),
    fr: React.createElement(React.Fragment, null,
      'Kotlin Multiplatform, ',
      React.createElement('span', { className: 'hero-grad' }, 'jusqu\'au bout'),
    ),
  } as Bi,
  sub: { en: 'Nucleus takes your KMP project the rest of the way: a native desktop app on Windows, macOS and Linux, native modules on Android, iOS and the web, and publishing to the stores. Take one module or the whole framework.', fr: 'Nucleus emmène ton projet KMP jusqu\'au bout : une app desktop native sous Windows, macOS et Linux, des modules natifs sur Android, iOS et le web, et la publication sur les stores. Prends un seul module ou tout le framework.' } as Bi,
  agentLabel: { en: 'Prompt for your coding agent', fr: 'Prompt pour ton agent de code' } as Bi<string>,
  agentCopy: { en: 'Copy prompt', fr: 'Copier le prompt' } as Bi<string>,
  agentCopied: { en: 'Copied', fr: 'Copié' } as Bi<string>,
  usedBy: { en: 'Used by', fr: 'Utilisé par' } as Bi<string>,
  usedByWindow: { en: 'Native window', fr: 'Fenêtre native' } as Bi<string>,
  usedByModules: { en: 'Modules', fr: 'Modules' } as Bi<string>,
  installLabel: { en: 'build.gradle.kts', fr: 'build.gradle.kts' } as Bi<string>,
  copy: { en: 'Copy', fr: 'Copier' } as Bi<string>,
  copied: { en: 'Copied', fr: 'Copié' } as Bi<string>,
  license: { en: 'MIT licensed', fr: 'Licence MIT' } as Bi<string>,
  ctaPrimary: { en: 'Start the quickstart', fr: 'Suivre le quickstart' } as Bi<string>,
  ctaSecondary: { en: 'Migrate from Compose Desktop', fr: 'Migrer depuis Compose Desktop' } as Bi<string>,
  stars: { en: 'stars', fr: 'étoiles' } as Bi<string>,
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
// Model — one Kotlin core, a native app on every platform
// =====================================================================
export const modelT = {
  title: { en: 'One Kotlin core, a native app on every platform', fr: 'Un cœur Kotlin, une app native sur chaque plateforme' } as Bi<string>,
  subtitle: { en: 'Write and test your logic once in commonMain. You and your agents then build a native UI for each platform on the same state, and Nucleus brings desktop to the level of Android and iOS.', fr: 'Tu écris et testes ta logique une fois dans commonMain. Toi et tes agents construisez ensuite une UI native pour chaque plateforme sur le même état, et Nucleus met le desktop au niveau d\'Android et d\'iOS.' } as Bi<string>,
  coreName: { en: 'Your shared code', fr: 'Ton code partagé' } as Bi<string>,
  coreDesc: {
    en: 'Domain rules, storage, sync, view models. Written and tested once.',
    fr: 'Règles métier, stockage, synchro, view models. Écrits et testés une fois.',
  } as Bi<string>,
  desktopDesc: {
    en: 'Native windows, OS APIs, installers, updates, stores',
    fr: 'Fenêtres natives, APIs de l\'OS, installeurs, mises à jour, stores',
  } as Bi<string>,
  androidDesc: { en: 'Compose or Views', fr: 'Compose ou Views' } as Bi<string>,
  iosDesc: { en: 'Compose or SwiftUI', fr: 'Compose ou SwiftUI' } as Bi<string>,
  webDesc: { en: 'Compose or HTML', fr: 'Compose ou HTML' } as Bi<string>,
  byNucleus: { en: 'by Nucleus', fr: 'par Nucleus' } as Bi<string>,
  band: {
    en: 'Nucleus modules on every target: share, authentication, location, speech, web view, widgets',
    fr: 'Modules Nucleus sur chaque cible : partage, authentification, localisation, voix, WebView, widgets',
  } as Bi<string>,
};

// =====================================================================
// Showcase — apps whose latest release runs on the Nucleus window
// =====================================================================
export const showcaseT = {
  subtitle: { en: 'Apps already running in the native window', fr: 'Des apps qui tournent déjà dans la fenêtre native' } as Bi<string>,
  credits: { en: 'Screenshots from each project.', fr: 'Captures fournies par chaque projet.' } as Bi<string>,
  more: { en: 'Also in the native window:', fr: 'Aussi dans la fenêtre native :' } as Bi<string>,
  modulesLine: { en: 'Nucleus modules in:', fr: 'Modules Nucleus dans :' } as Bi<string>,
  gives: { en: 'What these apps give their users with the native window:', fr: 'Ce que la fenêtre native apporte aux utilisateurs de ces apps :' } as Bi<string>,
  prev: { en: 'Previous apps', fr: 'Apps précédentes' } as Bi<string>,
  next: { en: 'More apps', fr: 'Plus d\'apps' } as Bi<string>,
  perks: [
    { label: { en: 'Touchscreens', fr: 'Écrans tactiles' }, docs: 'input/pen-stylus' },
    { label: { en: 'Trackpad gestures', fr: 'Gestes du trackpad' }, docs: 'input/trackpad-gestures' },
    { label: { en: 'Native Wayland, fractional scaling', fr: 'Wayland natif, mise à l\'échelle fractionnaire' }, docs: 'windows/linux-wayland' },
    { label: { en: 'Screen readers', fr: 'Lecteurs d\'écran' }, docs: 'input/accessibility' },
  ] as Array<{ label: Bi<string>; docs: string }>,
  kinds: {
    ketch: { en: 'Download manager', fr: 'Gestionnaire de téléchargements' },
    lightshare: { en: 'Cross-platform file transfer', fr: 'Transfert de fichiers multiplateforme' },
    pipixiv: { en: 'Pixiv client', fr: 'Client Pixiv' },
    spotube: { en: 'Music player', fr: 'Lecteur de musique' },
    metrolist: { en: 'YouTube Music client', fr: 'Client YouTube Music' },
    qplayer: { en: 'Music player', fr: 'Lecteur de musique' },
    hammer: { en: 'Writing app for novelists', fr: 'Éditeur pour romanciers' },
    zonepane: { en: 'Client for Mastodon, Bluesky and Misskey', fr: 'Client Mastodon, Bluesky et Misskey' },
    wgtunnel: { en: 'WireGuard client', fr: 'Client WireGuard' },
  } as Record<string, Bi<string>>,
};

// =====================================================================
// Coding with an agent
// =====================================================================
export const aiT = {
  title: { en: 'Built to code with an agent', fr: 'Pensé pour coder avec un agent' } as Bi<string>,
  subtitle: { en: 'An agent writes the Kotlin call above the water. The native work below it already ships in Nucleus, typed, documented and tested on each OS.', fr: 'Un agent écrit l\'appel Kotlin au-dessus de l\'eau. Le travail natif en dessous est déjà livré dans Nucleus, typé, documenté et testé sur chaque OS.' } as Bi<string>,
  promptTitle: { en: 'A setup prompt', fr: 'Un prompt de démarrage' } as Bi<string>,
  promptBody: {
    en: 'Paste it into Claude Code, Cursor or Codex inside your project. It sends the agent to the current docs, which cover 3.0.',
    fr: 'Colle-le dans Claude Code, Cursor ou Codex, dans ton projet. Il envoie l\'agent vers la doc à jour, qui couvre la 3.0.',
  } as Bi<string>,
  copy: { en: 'Copy the prompt', fr: 'Copier le prompt' } as Bi<string>,
  copied: { en: 'Copied', fr: 'Copié' } as Bi<string>,
  docsTitle: { en: 'The docs in one file', fr: 'La doc en un fichier' } as Bi<string>,
  docsBody: { en: 'llms.txt for the index, llms-full.txt to search every page, and a migration skill the agent follows step by step.', fr: 'llms.txt pour l\'index, llms-full.txt pour chercher dans toutes les pages, et un skill de migration que l\'agent suit étape par étape.' } as Bi<string>,
  migrate: { en: 'Migrate with an agent', fr: 'Migrer avec un agent' } as Bi<string>,
  skill: { en: 'Migration skill', fr: 'Skill de migration' } as Bi<string>,
  cliTitle: { en: 'Commands an agent can run', fr: 'Des commandes qu\'un agent peut lancer' } as Bi<string>,
  cliBody: {
    en: 'Gradle tasks with no prompts: the agent runs the app and builds the installer itself to check its own work.',
    fr: 'Des tâches Gradle sans question interactive : l\'agent lance l\'app et construit l\'installeur lui-même pour vérifier son travail.',
  } as Bi<string>,
  typedTitle: { en: 'Mistakes caught by the compiler', fr: 'Les erreurs attrapées par le compilateur' } as Bi<string>,
  typedBody: {
    en: 'Typed Kotlin APIs, KDoc on every public declaration and a frozen ABI. A wrong call is a compile error.',
    fr: 'Des APIs Kotlin typées, une KDoc sur chaque déclaration publique et une ABI gelée. Un mauvais appel est une erreur de compilation.',
  } as Bi<string>,
};

// =====================================================================
// Desktop compare — vanilla Compose Desktop vs Nucleus
// =====================================================================
export const desktopCompareT = {
  title: { en: 'What Nucleus adds to Compose Desktop', fr: 'Ce que Nucleus ajoute à Compose Desktop' } as Bi<string>,
};

// =====================================================================
// Shipped components — "one API, every platform" shelf
// =====================================================================
export const componentsT = {
  title: { en: 'Also on Android, iOS and the web', fr: 'Aussi sur Android, iOS et le web' } as Bi,
  subtitle: { en: 'These components wrap each platform\'s own engine, listed under each one, with the same Kotlin API on every target.', fr: 'Ces composants s\'appuient sur le moteur propre à chaque plateforme, listé sous chacun, avec la même API Kotlin sur chaque cible.' } as Bi<string>,
  wraps: { en: 'wraps', fr: 's\'appuie sur' } as Bi<string>,
  comingSoon: { en: 'Coming soon', fr: 'Prochainement' } as Bi<string>,
};

// =====================================================================
// Features (runtime modules grid)
// =====================================================================
export const osModulesT = {
  youWrite: { en: 'What you write', fr: 'Ce que tu écris' } as Bi<string>,
  underneath: { en: 'What Nucleus already did underneath', fr: 'Ce que Nucleus a déjà fait en dessous' } as Bi<string>,
  layers: [
    { label: { en: 'Native code', fr: 'Code natif' }, mac: 'Objective-C, Swift', win: 'C++, WinRT, COM', linux: 'C, D-Bus, GTK' },
    { label: { en: 'Toolchains', fr: 'Toolchains' }, mac: 'Xcode, clang, cargo', win: 'MSVC, cargo', linux: 'gcc, cargo' },
    { label: { en: 'Threads', fr: 'Threads' }, mac: { en: 'AppKit main thread', fr: 'thread principal AppKit' }, win: { en: 'COM apartments, message pump', fr: 'apartments COM, boucle de messages' }, linux: { en: 'GLib main loop', fr: 'boucle principale GLib' } },
    { label: { en: 'Binaries', fr: 'Binaires' }, mac: 'x64 · arm64', win: 'x64 · arm64', linux: 'x64 · arm64' },
    { label: { en: 'Sandbox', fr: 'Sandbox' }, mac: { en: 'App Sandbox for the App Store PKG', fr: 'App Sandbox pour le PKG App Store' }, win: { en: 'AppX and MSIX, full trust', fr: 'AppX et MSIX, en confiance totale' }, linux: { en: 'Flatpak, through the portals', fr: 'Flatpak, via les portails' } },
    { label: { en: 'JNI bridge', fr: 'Pont JNI' }, all: { en: 'Callbacks into Kotlin, pending exceptions cleared, a Kotlin fallback when the native library is missing', fr: 'Callbacks vers Kotlin, exceptions en attente nettoyées, un repli Kotlin quand la bibliothèque native manque' } },
    { label: { en: 'Packaging', fr: 'Packaging' }, all: { en: 'Built in CI, shipped next to the app, signed with it and loaded in place at run time', fr: 'Compilés en CI, livrés à côté de l\'app et signés avec elle, chargés sur place à l\'exécution' } },
    { label: { en: 'GraalVM', fr: 'GraalVM' }, all: { en: 'Reachability metadata in every module, so a native image keeps the bridge', fr: 'Métadonnées de reachability dans chaque module, pour qu\'une image native garde le pont' } },
    { label: { en: 'Tests', fr: 'Tests' }, all: { en: 'End to end on each OS; the public API is frozen by a binary-compatibility check', fr: 'De bout en bout sur chaque OS ; l\'API publique est gelée par un contrôle de compatibilité binaire' } },
  ] as Array<{ label: Bi<string>; mac?: string | Bi<string>; win?: string | Bi<string>; linux?: string | Bi<string>; all?: Bi<string> }>,
  categories: [
    {
      name: { en: 'Windows and input', fr: 'Fenêtres et entrées' },
      items: [
        { name: { en: 'Native windows', fr: 'Fenêtres natives' }, docs: 'windows' },
        { name: { en: 'Touchscreens', fr: 'Écrans tactiles' }, docs: 'input/pen-stylus' },
        { name: { en: 'Trackpad gestures', fr: 'Gestes du trackpad' }, docs: 'input/trackpad-gestures' },
        { name: { en: 'Native Wayland', fr: 'Wayland natif' }, docs: 'windows/linux-wayland' },
        { name: { en: 'NativeView', fr: 'NativeView' }, docs: 'native-content/native-views' },
        { name: { en: 'Screen readers', fr: 'Lecteurs d\'écran' }, docs: 'input/accessibility' },
      ],
    },
    {
      name: { en: 'OS integration', fr: 'Intégration à l\'OS' },
      items: [
        { name: { en: 'Notifications', fr: 'Notifications' }, docs: 'os/notifications' },
        { name: { en: 'System tray', fr: 'Zone de notification' }, docs: 'os/tray' },
        { name: { en: 'Global hotkeys', fr: 'Raccourcis globaux' }, docs: 'os/global-hotkey' },
        { name: { en: 'Dock and taskbar', fr: 'Dock et barre des tâches' }, docs: 'os/dock-taskbar' },
        { name: { en: 'Menu bar and context menus', fr: 'Barre de menus et menus contextuels' }, docs: 'os/menus/menu-bar' },
        { name: { en: 'Spell check', fr: 'Correction orthographique' }, docs: 'os/spell-check' },
        { name: { en: 'Dark mode and accent color', fr: 'Mode sombre et couleur d\'accent' }, docs: 'os/theme/dark-mode' },
        { name: { en: 'Deep links', fr: 'Liens profonds' }, docs: 'lifecycle/deep-links' },
        { name: { en: 'Sandboxing', fr: 'Sandboxing' }, docs: 'packaging/sandboxing' },
      ],
    },
    {
      name: { en: 'System and media', fr: 'Système et médias' },
      items: [
        { name: { en: 'Video player', fr: 'Lecteur vidéo' } },
        { name: { en: 'Background tasks', fr: 'Tâches en arrière-plan' }, docs: 'lifecycle/background/scheduler' },
        { name: { en: 'Launch at login', fr: 'Lancement au démarrage' }, docs: 'lifecycle/background/launch-at-login' },
        { name: { en: 'Screen capture', fr: 'Capture d\'écran' }, docs: 'os/screen-capture' },
        { name: { en: 'Biometric unlock', fr: 'Déverrouillage biométrique' }, docs: 'os/authentication' },
        { name: { en: 'System info', fr: 'Infos système' }, docs: 'os/system-info' },
        { name: { en: 'File watching', fr: 'Surveillance de fichiers' }, docs: 'lifecycle/fs-watcher' },
        { name: { en: 'Native HTTP and SSL', fr: 'HTTP et SSL natifs' }, docs: 'performance/native-ssl' },
      ],
    },
  ] as Array<{ name: Bi<string>; items: Array<{ name: Bi<string>; docs?: string }> }>,
  alacarte: { en: 'À la carte', fr: 'À la carte' } as Bi<string>,
  withoutWindow: { en: 'modules without the Nucleus window', fr: 'modules sans la fenêtre Nucleus' } as Bi<string>,
  withoutPlugin: { en: 'without the Gradle plugin', fr: 'sans le plugin Gradle' } as Bi<string>,
  standalone: { en: 'with neither', fr: 'sans aucun des deux' } as Bi<string>,
  requirements: { en: 'What each module needs', fr: 'Ce que demande chaque module' } as Bi<string>,
  subtitle: { en: 'Compose Desktop draws your UI in an AWT window. Nucleus replaces that window and adds the OS. Each module is a Kotlin call; the native work underneath is already written, built and tested on every OS.', fr: 'Compose Desktop dessine ton UI dans une fenêtre AWT. Nucleus remplace cette fenêtre et ajoute l\'OS. Chaque module est un appel Kotlin ; le travail natif en dessous est déjà écrit, compilé et testé sur chaque OS.' } as Bi<string>,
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
    fr: 'Embarque un NSView, HWND ou GtkWidget dans le layout Compose, avec le même cycle de vie de slot qu\'AndroidView.',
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
  coldStart: { en: 'cold start', fr: 'démarrage à froid' } as Bi<string>,
  ram: { en: 'RAM at idle', fr: 'RAM au repos' } as Bi<string>,
  installer: { en: 'NSIS installer', fr: 'installeur NSIS' } as Bi<string>,
  native: { en: 'GraalVM native image', fr: 'Image native GraalVM' } as Bi<string>,
  jvm: { en: 'JDK 25 + AOT cache', fr: 'JDK 25 + cache AOT' } as Bi<string>,
  compare: { en: 'Compare the two runtimes', fr: 'Comparer les deux runtimes' } as Bi<string>,
  title: { en: 'What a Nucleus app costs at run time', fr: 'Ce que coûte une app Nucleus à l\'exécution' } as Bi,
  subtitle: { en: 'The same Hello World on both runtimes. The native image starts fastest and weighs least; the JDK with an AOT cache keeps full reflection and plugins.', fr: 'Le même Hello World sur les deux runtimes. L\'image native démarre le plus vite et pèse le moins ; le JDK avec cache AOT garde la réflexion complète et les plugins.' } as Bi<string>,
  footnote: {
    en: '* Hello World builds, measured on Windows 11. Installer size is NSIS with maximum compression. A real app adds its own code and libraries on top.',
    fr: '* Builds Hello World, mesurés sous Windows 11. La taille de l’installeur correspond à NSIS avec compression maximale. Une vraie app ajoute son propre code et ses bibliothèques par-dessus.',
  } as Bi<string>,
};

export const rmodeT = {
  cpuThroughput: { en: 'CPU throughput', fr: 'Débit CPU' } as Bi<string>,
  cppBaseline: { en: 'C++/Rust baseline', fr: 'Référence C++/Rust' } as Bi<string>,
  bestFor: { en: 'Best for', fr: 'Idéal pour' } as Bi<string>,

  // Native image card
  nativeTag: { en: 'Closed world', fr: 'Closed world' } as Bi<string>,
  nativeName: { en: 'GraalVM Native Image', fr: 'GraalVM Native Image' } as Bi<string>,
  nativeTagline: { en: 'For a fast start and a small footprint.', fr: 'Pour démarrer vite et consommer peu.' } as Bi<string>,
  nativeDesc: { en: 'Your whole app is AOT-compiled to a standalone binary, with no JVM startup and no class loading.', fr: 'L\'app entière est compilée AOT en binaire autonome, sans démarrage de JVM ni chargement de classes.' } as Bi<string>,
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
  aotTagline: { en: 'For peak throughput and a dynamic JVM.', fr: 'Pour le meilleur débit et une JVM dynamique.' } as Bi<string>,
  aotDesc: {
    en: "Once warm, HotSpot's C2 JIT runs hot paths faster than a native image. JDK 25's AOT cache primes class metadata so you skip the warm-up. You also keep everything closed-world gives up: dynamic class loading, full reflection, JVM agents, scripting engines, live plugins and extensions.",
    fr: "Une fois chaud, le JIT C2 de HotSpot exécute les chemins chauds plus vite qu'une image native. Le cache AOT de JDK 25 amorce les métadonnées de classes : plus de warm-up. Tout ce que le closed-world abandonne reste accessible : chargement dynamique, réflexion totale, agents JVM, moteurs de scripting, plugins et extensions à chaud.",
  } as Bi<string>,
  aotThruLabel: { en: '≈ C++ / Rust on hot paths', fr: '≈ C++ / Rust sur les chemins chauds' } as Bi<string>,
  aotThruNote: { en: 'HotSpot C2 · escape analysis · vectorization', fr: 'HotSpot C2 · escape analysis · vectorisation' } as Bi<string>,
  aotBest1: { en: 'Plugin & extension hosts', fr: 'Hôtes de plugins / extensions' } as Bi<string>,
  aotBest2: { en: 'IDE-like tools', fr: 'Outils de type IDE' } as Bi<string>,
  aotBest3: { en: 'Long-running apps', fr: 'Apps long-running' } as Bi<string>,
  aotBest4: { en: 'Scripting & DSL runtimes', fr: 'Runtimes scripting / DSL' } as Bi<string>,
};

// =====================================================================
// Install CTA
// =====================================================================
// =====================================================================
// Publish — the tag-to-release pipeline and the stores
// =====================================================================
export const publishT = {
  directCards: [
    {
      key: 'installers',
      name: { en: 'Installers', fr: 'Installeurs' },
      os: { en: 'Windows · macOS · Linux', fr: 'Windows · macOS · Linux' },
      api: 'targetFormats(Dmg, Nsis, Deb, …)',
      pkg: 'nucleus.application { nativeDistributions { } }',
      points: {
        en: ['DMG and PKG on macOS, with universal arm64 + x64 builds', 'NSIS, MSI and portable builds on Windows', 'DEB, RPM, Pacman and AppImage on Linux', 'One Gradle task per OS, the same in CI and locally'],
        fr: ['DMG et PKG sur macOS, avec des builds universels arm64 + x64', 'NSIS, MSI et builds portables sur Windows', 'DEB, RPM, Pacman et AppImage sur Linux', 'Une tâche Gradle par OS, la même en CI et en local'],
      },
      docs: 'packaging',
      link: { en: 'Read the packaging guide', fr: 'Lire le guide du packaging' },
    },
    {
      key: 'signing',
      name: { en: 'Signing', fr: 'Signature' },
      os: { en: 'Windows · macOS', fr: 'Windows · macOS' },
      api: 'macOS { signing { } }',
      pkg: 'windows { signing { } }',
      points: {
        en: ['Developer ID signing, notarization and stapling on macOS', 'On Windows, the launchers and DLLs are signed along with the installer', 'Certificates read from CI secrets by the setup actions', 'No unsigned-app warning on first launch'],
        fr: ['Signature Developer ID, notarisation et staple sur macOS', 'Sur Windows, les lanceurs et les DLL sont signés avec l\'installeur', 'Certificats lus depuis les secrets de la CI par les actions de setup', 'Pas d\'alerte d\'app non signée au premier lancement'],
      },
      docs: 'packaging/code-signing',
      link: { en: 'Read the signing guide', fr: 'Lire le guide de signature' },
    },
    {
      key: 'updates',
      name: { en: 'Auto-update', fr: 'Mise à jour auto' },
      os: { en: 'Windows · macOS · Linux', fr: 'Windows · macOS · Linux' },
      api: 'NucleusUpdater { provider = … }',
      pkg: 'dev.nucleusframework:nucleus.updater-runtime',
      points: {
        en: ['Updates from your own HTTPS server, a CDN or GitHub, public, private or Enterprise', 'Only the changed blocks downloaded, checked with SHA-512', 'NSIS installs update while the app stays on screen', 'Test updates locally before you publish'],
        fr: ['Mises à jour depuis ton serveur HTTPS, un CDN ou GitHub, public, privé ou Enterprise', 'Seuls les blocs modifiés sont téléchargés, vérifiés en SHA-512', 'Les installations NSIS se mettent à jour sans que l\'app quitte l\'écran', 'Teste les mises à jour en local avant de publier'],
      },
      docs: 'packaging/auto-update',
      link: { en: 'Read the auto-update guide', fr: 'Lire le guide de mise à jour' },
    },
  ] as Array<{ key: string; name: Bi<string>; os: Bi<string>; api: string; pkg: string; points: Bi<string[]>; docs: string; link: Bi<string> }>,
  title: { en: 'Publish directly or through the stores', fr: 'Publie en direct ou via les stores' } as Bi<string>,
  subtitle: { en: 'A tag push runs the same CI either way: build, sign and package for each OS. Only the destination changes.', fr: 'Un push de tag lance la même CI dans les deux cas : build, signature et packaging pour chaque OS. Seule la destination change.' } as Bi<string>,
  directTag: { en: 'Direct distribution', fr: 'Distribution directe' } as Bi<string>,
  directDesc: { en: 'You publish the installers on your own server, a CDN or GitHub Releases. The Nucleus updater reads new versions from there and updates installed apps, downloading only the blocks that changed.', fr: 'Tu publies les installeurs sur ton propre serveur, un CDN ou GitHub Releases. Le module de mise à jour de Nucleus y lit les nouvelles versions et met à jour les apps installées en ne téléchargeant que les blocs modifiés.' } as Bi<string>,
  storeTag: { en: 'Store distribution', fr: 'Distribution via les stores' } as Bi<string>,
  storeDesc: { en: 'The store hosts, installs and updates the app. The installed app talks to the store in Kotlin: licenses, trials, purchases and updates.', fr: 'Le store héberge, installe et met à jour l\'app. L\'app installée parle au store en Kotlin : licences, essais, achats et mises à jour.' } as Bi<string>,
};

// =====================================================================
// Ship pipeline (CI/CD)
// =====================================================================
export const shipT = {
  // Pipeline stages
  stageTrigger: { en: 'Trigger', fr: 'Déclenchement' } as Bi<string>,
  stageTriggerLine: { en: 'git push tag v1.0.0', fr: 'git push tag v1.0.0' } as Bi<string>,
  stageBuild: { en: 'Matrix build', fr: 'Build matriciel' } as Bi<string>,
  stageBuildSub: { en: '6 parallel runners', fr: '6 runners en parallèle' } as Bi<string>,
  stageSign: { en: 'Sign · bundle · notarize', fr: 'Signer · bundler · notariser' } as Bi<string>,
  stageSignSub: { en: 'lipo universal · MSIX · staple', fr: 'lipo universal · MSIX · staple' } as Bi<string>,
  stageRelease: { en: 'GitHub Release', fr: 'GitHub Release' } as Bi<string>,
  stageReleaseSub: { en: 'installers + block maps + update YAML', fr: 'installeurs + block maps + YAML update' } as Bi<string>,
  stageStores: { en: 'Store packages', fr: 'Packages des stores' } as Bi<string>,
  stageStoresSub: { en: 'MSIX to Partner Center · App Store PKG · Flathub manifest', fr: 'MSIX vers Partner Center · PKG App Store · manifeste Flathub' } as Bi<string>,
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
      'StoreKit Testing with runStoreKit, without an Apple account or Xcode',
    ],
    fr: [
      'Achats intégrés et abonnements via StoreKit 2',
      'La preuve d\'achat d\'une app payante, vérifiée sur ce Mac',
      'Le PKG App Store, depuis un build JVM ou une image native GraalVM',
      'StoreKit Testing avec runStoreKit, sans compte Apple ni Xcode',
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
  title: { en: 'Questions before you start', fr: 'Les questions avant de commencer' } as Bi<string>,
  items: {
    en: [
      { q: 'Is Nucleus free?', a: 'Yes. Nucleus is open source under the MIT license, for commercial apps too.' },
      { q: 'Can I adopt only part of Nucleus?', a: `Yes. Each module is its own dependency. ${MODULE_STATS.withoutWindow} of the ${MODULE_STATS.total} modules work without the Nucleus window, in a Compose Desktop, Swing or plain JVM app, and ${MODULE_STATS.withoutPlugin} work without the Gradle plugin. Each module page says what it needs.`, link: { href: 'modules', label: 'See the modules.' } },
      { q: 'Which Kotlin and Compose versions does it need?', a: 'Nucleus 3.0 needs Kotlin 2.4.21 or later and Compose Multiplatform 1.13. An older Compose version stops the build with an explicit error.', link: { href: 'start/install#compatibility', label: 'See the compatibility table.' } },
      { q: 'Can I move an existing Compose Desktop app?', a: 'Yes. Keep the JetBrains Compose plugin and apply the Nucleus plugin next to it. For windows, change the import to dev.nucleusframework.application.Window: same parameters, with the native title bar of each OS. Use DecoratedWindow if you want a title bar drawn in Compose.', link: { href: 'migrate/from-jb-compose', label: 'Read the migration guide.' } },
      { q: 'JVM or native binary?', a: 'Both, from the same code: a GraalVM native image for a fast start and low memory, or a JDK with an AOT cache for full reflection and dynamic class loading.', link: { href: 'performance', label: 'Compare the runtimes.' } },
      { q: 'Does it still use AWT or Swing?', a: 'No window goes through AWT: Tao, the Rust windowing library behind Tauri, drives every window. AWT classes that need no window, such as BufferedImage or ImageIO, keep working.' },
      { q: 'Does it run on Android and iOS?', a: 'Partly. Authentication, share, location, speech recognition, the web view and widgets are Kotlin Multiplatform modules that also run on Android and iOS, and some of them on the web. Windows, packaging and most OS modules are desktop only.' },
    ],
    fr: [
      { q: 'Nucleus est-il gratuit ?', a: 'Oui. Nucleus est open source sous licence MIT, y compris pour les apps commerciales.' },
      { q: 'Puis-je n\'adopter qu\'une partie de Nucleus ?', a: `Oui. Chaque module est une dépendance à part. ${MODULE_STATS.withoutWindow} des ${MODULE_STATS.total} modules fonctionnent sans la fenêtre Nucleus, dans une app Compose Desktop, Swing ou JVM classique, et ${MODULE_STATS.withoutPlugin} sans le plugin Gradle. La page de chaque module indique ce dont il a besoin.`, link: { href: 'modules', label: 'Voir les modules.' } },
      { q: 'Quelles versions de Kotlin et de Compose faut-il ?', a: 'Nucleus 3.0 demande Kotlin 2.4.21 ou plus récent et Compose Multiplatform 1.13. Une version plus ancienne de Compose arrête le build avec une erreur explicite.', link: { href: 'start/install#compatibilité', label: 'Voir le tableau de compatibilité.' } },
      { q: 'Puis-je migrer une app Compose Desktop existante ?', a: 'Oui. Garde le plugin Compose de JetBrains et applique le plugin Nucleus à côté. Pour les fenêtres, change l\'import en dev.nucleusframework.application.Window : mêmes paramètres, avec la barre de titre native de chaque OS. Prends DecoratedWindow si tu veux une barre de titre dessinée en Compose.', link: { href: 'migrate/from-jb-compose', label: 'Lire le guide de migration.' } },
      { q: 'JVM ou binaire natif ?', a: 'Les deux, depuis le même code : une image native GraalVM pour un démarrage rapide et peu de mémoire, ou un JDK avec cache AOT pour garder la réflexion complète et le chargement dynamique de classes.', link: { href: 'performance', label: 'Comparer les runtimes.' } },
      { q: 'Est-ce que ça utilise encore AWT ou Swing ?', a: 'Aucune fenêtre ne passe par AWT : Tao, la bibliothèque de fenêtrage Rust derrière Tauri, gère toutes les fenêtres. Les classes AWT sans fenêtre, comme BufferedImage ou ImageIO, continuent de fonctionner.' },
      { q: 'Est-ce que ça tourne sur Android et iOS ?', a: 'En partie. L\'authentification, le partage, la localisation, la reconnaissance vocale, la WebView et les widgets sont des modules Kotlin Multiplatform qui tournent aussi sur Android et iOS, et certains sur le web. Les fenêtres, le packaging et la plupart des modules OS sont réservés au desktop.' },
    ],
  } as Bi<FaqItem[]>,
};

export const finalCtaT = {
  title: { en: 'Build your first Nucleus app', fr: 'Construis ta première app Nucleus' } as Bi<string>,
  sub: { en: 'Add the plugin, then follow the quickstart to open your first native window.', fr: 'Ajoute le plugin, puis suis le quickstart pour ouvrir ta première fenêtre native.' } as Bi<string>,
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
  title: { en: 'Talk with us', fr: 'Viens discuter' } as Bi<string>,
  body: { en: 'Ask questions or get help with a migration in #nucleus, on the official Kotlin Slack.', fr: 'Pose tes questions ou fais-toi aider pour une migration dans #nucleus, sur le Slack officiel Kotlin.' } as Bi<string>,
  cta: { en: 'Open #nucleus', fr: 'Ouvrir #nucleus' } as Bi<string>,
  invite: { en: 'Not on the Kotlin Slack yet? Get an invite.', fr: 'Pas encore sur le Slack Kotlin ? Demande une invitation.' } as Bi<string>,
};

// =====================================================================
// Footer
// =====================================================================
export const footerT = {
  tagline: { en: 'Kotlin Multiplatform, all the way: native desktop, native modules, stores.', fr: 'Kotlin Multiplatform, jusqu\'au bout : desktop natif, modules natifs, stores.' } as Bi<string>,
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
