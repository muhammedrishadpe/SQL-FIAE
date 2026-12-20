import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { themeScript } from "@/components/ThemeToggle";
import { ErrorToast } from "@/components/ErrorToast";
import { LangProvider } from "@/lib/i18n";
import { LanguagePicker } from "@/components/LanguagePicker";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

// Google Übersetzer ersetzt Textknoten durch <font>-Elemente. React findet seine Knoten dann nicht mehr
// und bricht beim nächsten Update ab (z. B. beim Anzeigen des Ergebnisses). Das hier fängt das ab.
const translateFix = `(function(){if(typeof Node!=='function')return;var r=Node.prototype.removeChild;Node.prototype.removeChild=function(c){if(c.parentNode!==this)return c;return r.apply(this,arguments)};var i=Node.prototype.insertBefore;Node.prototype.insertBefore=function(n,ref){if(ref&&ref.parentNode!==this)ref=null;return i.call(this,n,ref)}})()`;

export const metadata: Metadata = {
  title: "SQL Akademie · FIAE",
  description: "SQL lernen für die Ausbildung zum Fachinformatiker Anwendungsentwicklung – interaktiv, visuell, kostenlos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning className={`${inter.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: translateFix }} />
      </head>
      <body className="min-h-screen font-sans">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="pointer-events-none fixed -top-40 left-1/2 -z-10 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[120px] dark:bg-brand-500/20" />
        <LangProvider>
          <Sidebar />
          <ErrorToast />
          <LanguagePicker />
          <Analytics />
          <main className="lg:pl-72">
            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 lg:py-12">{children}</div>
            <Footer />
          </main>
        </LangProvider>
      </body>
    </html>
  );
}
