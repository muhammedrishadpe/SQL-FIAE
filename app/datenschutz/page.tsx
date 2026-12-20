"use client";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { useLang } from "@/lib/i18n";
import { GOATCOUNTER_CODE, OPERATOR } from "@/lib/config";
import { OPT_OUT_KEY } from "@/components/Analytics";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card space-y-2 p-6">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
      <div className="space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{children}</div>
    </section>
  );
}

export default function Datenschutz() {
  const { tr } = useLang();
  const [optedOut, setOptedOut] = useState(false);

  useEffect(() => setOptedOut(!!localStorage.getItem(OPT_OUT_KEY)), []);

  const toggleOptOut = () => {
    if (optedOut) localStorage.removeItem(OPT_OUT_KEY);
    else localStorage.setItem(OPT_OUT_KEY, "1");
    setOptedOut(!optedOut);
  };

  const link = (href: string, label: string) => (
    <a href={href} target="_blank" rel="noreferrer" className="text-brand-600 underline dark:text-brand-300">{label}</a>
  );

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader eyebrow={tr("Rechtliches", "Legal")} title={tr("Datenschutz", "Privacy")}>
        {tr(
          "Kurz gesagt: keine Cookies, keine Werbung, kein Tracking über Seiten hinweg. Dein Lernfortschritt bleibt auf deinem Gerät.",
          "In short: no cookies, no ads, no cross-site tracking. Your learning progress stays on your device.",
        )}
      </PageHeader>

      <div className="space-y-4">
        {OPERATOR.name && (
          <Section title={tr("Verantwortlich", "Controller")}>
            <p>
              {OPERATOR.name}
              {OPERATOR.email && <><br />{OPERATOR.email}</>}
            </p>
          </Section>
        )}

        <Section title={tr("Hosting", "Hosting")}>
          <p>
            {tr(
              "Die Seite liegt auf GitHub Pages (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie deine IP-Adresse, um die Seite auszuliefern und vor Missbrauch zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.",
              "The site is hosted on GitHub Pages (GitHub Inc., USA). When you open it, GitHub processes technically necessary data such as your IP address to deliver the site and protect it from abuse. Legal basis: Art. 6(1)(f) GDPR.",
            )}{" "}
            {link("https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement", tr("Datenschutzerklärung von GitHub", "GitHub privacy statement"))}
          </p>
        </Section>

        <Section title={tr("Besucherstatistik (GoatCounter)", "Visitor statistics (GoatCounter)")}>
          {GOATCOUNTER_CODE ? (
            <>
              <p>
                {tr(
                  "Um zu sehen, welche Seiten genutzt werden, zählen wir Aufrufe mit GoatCounter. Dabei werden keine Cookies gesetzt und keine IP-Adressen gespeichert. Erfasst werden die aufgerufene Seite, die verweisende Seite, Browser, Betriebssystem, Bildschirmgröße und das Land.",
                  "To see which pages are used, we count visits with GoatCounter. No cookies are set and no IP addresses are stored. What is recorded: the page, the referring page, browser, operating system, screen size and country.",
                )}
              </p>
              <p>
                {tr(
                  "Damit mehrere Aufrufe derselben Person nicht doppelt als Besucher zählen, bildet GoatCounter aus IP-Adresse und Browserkennung kurz im Arbeitsspeicher eine Sitzung, die nach 8 Stunden verworfen wird. Gespeichert wird nur eine zufällige ID. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.",
                  "So that repeat visits by the same person don't count as new visitors, GoatCounter briefly builds a session in memory from the IP address and browser identifier and discards it after 8 hours. Only a random ID is stored. Legal basis: Art. 6(1)(f) GDPR.",
                )}{" "}
                {link("https://www.goatcounter.com/help/privacy", tr("Datenschutz bei GoatCounter", "GoatCounter privacy"))}
              </p>
              <button className="btn-ghost mt-2" onClick={toggleOptOut}>
                {optedOut ? tr("Zählung wieder erlauben", "Allow counting again") : tr("Mich nicht mitzählen", "Don't count me")}
              </button>
              {optedOut && <p className="text-xs text-emerald-600 dark:text-emerald-400">{tr("Auf diesem Gerät wirst du nicht mehr gezählt.", "You are no longer counted on this device.")}</p>}
            </>
          ) : (
            <p>{tr("Derzeit ist keine Besucherstatistik aktiv.", "No visitor statistics are active at the moment.")}</p>
          )}
        </Section>

        <Section title={tr("Speicherung auf deinem Gerät", "Storage on your device")}>
          <p>
            {tr(
              "Lernfortschritt, gewählte Sprache, Hell/Dunkel-Modus und die Daten der CRUD-Demo werden im localStorage deines Browsers gespeichert. Diese Daten verlassen dein Gerät nicht. Du kannst sie jederzeit über die Browser-Einstellungen löschen.",
              "Learning progress, chosen language, light/dark mode and the CRUD demo data are stored in your browser's localStorage. This data never leaves your device. You can delete it any time in your browser settings.",
            )}
          </p>
        </Section>

        <Section title={tr("KI-Tutor (Puter)", "AI tutor (Puter)")}>
          <p>
            {tr(
              "Der KI-Tutor ist freiwillig. Erst wenn du ihn öffnest und dich bei Puter (Puter Technologies Inc., USA) anmeldest, werden deine Fragen und SQL-Abfragen an Puter gesendet. Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Ohne Anmeldung wird nichts übertragen.",
              "The AI tutor is optional. Only when you open it and sign in with Puter (Puter Technologies Inc., USA) are your questions and SQL queries sent to Puter. Legal basis: your consent (Art. 6(1)(a) GDPR). Nothing is sent without signing in.",
            )}{" "}
            {link("https://puter.com", "puter.com")}
          </p>
        </Section>

        <Section title={tr("Schriftarten", "Fonts")}>
          <p>{tr("Alle Schriftarten werden von dieser Seite selbst geladen. Es gibt keine Verbindung zu Google Fonts.", "All fonts are served by this site itself. There is no connection to Google Fonts.")}</p>
        </Section>

        <Section title={tr("Deine Rechte", "Your rights")}>
          <p>
            {tr(
              "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch (Art. 15–21 DSGVO) sowie auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde.",
              "You have the right to access, rectification, erasure, restriction of processing and objection (Art. 15–21 GDPR), and the right to lodge a complaint with a data protection authority.",
            )}
          </p>
        </Section>
      </div>
    </div>
  );
}
