import * as React from 'react';
import Link from 'next/link';
import { CodeBlock, type CodeTab } from '@/components/landing/CodeBlock';
import { type Lang, quickStartT, pick } from '@/lib/landing-i18n';
import { NUCLEUS_VERSION } from '@/lib/nucleus-version';

interface QuickStartProps {
  lang: Lang;
}

// The two files of the Quickstart page, with the live version filled in.
const TABS: CodeTab[] = [
  {
    filename: 'Main.kt',
    lang: 'kotlin',
    code: `package com.example

import androidx.compose.material.Text
import dev.nucleusframework.application.DecoratedWindow
import dev.nucleusframework.application.nucleusApplication

fun main(args: Array<String>) = nucleusApplication(args) {
    DecoratedWindow(onCloseRequest = ::exitApplication, title = "MyApp") {
        Text("Hello from Nucleus")
    }
}`,
  },
  {
    filename: 'build.gradle.kts',
    lang: 'kotlin',
    code: `import dev.nucleusframework.desktop.application.dsl.TargetFormat

plugins {
    kotlin("jvm") version "2.4.21"
    kotlin("plugin.compose") version "2.4.21"
    id("org.jetbrains.compose") version "1.13.0"
    id("dev.nucleusframework") version "${NUCLEUS_VERSION}"
}

repositories {
    mavenCentral()
    google()
}

dependencies {
    implementation(compose.desktop.currentOs)
    implementation("dev.nucleusframework:nucleus.nucleus-application:${NUCLEUS_VERSION}")
}

nucleus.application {
    mainClass = "com.example.MainKt"

    nativeDistributions {
        packageName = "MyApp"
        packageVersion = "1.0.0"
        targetFormats(TargetFormat.Dmg, TargetFormat.Msi, TargetFormat.Deb)
    }
}`,
  },
];

export function QuickStart({ lang }: QuickStartProps) {
  const quickstartHref = `/${lang}/docs/start/quickstart`;
  return (
    <section className="qs" aria-labelledby="qs-title">
      <div className="section-inner qs-grid">
        <div>
          <h2 className="qs-title" id="qs-title">{pick(quickStartT.title, lang)}</h2>
          <p className="qs-sub">{pick(quickStartT.sub, lang)}</p>
          <ol className="qs-steps">
            {pick(quickStartT.steps, lang).map((step) => (
              <li key={step.text}>
                {step.text}
                {step.code && <> <code>{step.code}</code></>}
              </li>
            ))}
          </ol>
          <Link href={quickstartHref} className="qs-link">
            {pick(quickStartT.link, lang)} →
          </Link>
        </div>
        <CodeBlock
          tabs={TABS}
          copyLabel={pick(quickStartT.copy, lang)}
          copiedLabel={pick(quickStartT.copied, lang)}
        />
      </div>
    </section>
  );
}
