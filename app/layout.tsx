import type { Metadata } from "next";
import {
  Archivo,
  Geist_Mono,
  Noto_Naskh_Arabic,
  Reem_Kufi,
} from "next/font/google";
import "./globals.css";
import { SettingsProvider } from "@/components/providers";
import { BottomNav } from "@/components/nav/bottom-nav";

// Workhorse grotesk with a width axis: expanded black for poster headlines,
// normal width for reading (D33).
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
});

// Geometric Kufic display face for unvowelled root letters at poster scale.
// Never used for vowelled text: ḥarakāt belong to the Naskh face.
const kufi = Reem_Kufi({
  variable: "--font-kufi",
  subsets: ["arabic"],
  weight: ["600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Naskh face renders ḥarakāt cleanly; medium weight available (UI spec §9).
const naskh = Noto_Naskh_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Classical Arabic, built from the root",
  description:
    "Learn how Arabic words are built: three-letter roots poured into patterns, practised with active recall and spaced repetition. Free, no account.",
};

const DIRECTION_CONTRACT = `<!--
THESIS: The root is the headline. Three colour-coded root letters at poster scale, poured live into patterns; refuses the screenshot-beside-headline language-app hero.
OWN-WORLD: 1960s Beirut/Cairo modernist poster. Saffron and ink-black flat fields on paper, vermilion/cobalt/green root slots, Reem Kufi roots, Noto Naskh vowelled words, Archivo expanded black Latin. Square corners, no shadows.
STORY: Visitor sees a root become words, understands Arabic is generative, learns how sessions teach it honestly, starts lesson 1.
FIRST VIEWPORT: Saffron field. Headline top-left; the pattern machine (giant root, pattern rail, built word) fills the right half on desktop, below the headline on phones; "Start lesson 1" in ink under the subline.
FORM: Arab modernist poster, candidate 4 of 7. Seed 0dd523ac.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${kufi.variable} ${geistMono.variable} ${naskh.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <template
          data-direction-contract
          dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }}
        />
        <SettingsProvider>
          {/* pb leaves room for the fixed bottom nav (hidden during review and
              on the public landing page, which marks itself data-landing). */}
          <div className="flex flex-1 flex-col pb-24 has-[[data-landing]]:pb-0">
            {children}
          </div>
          <BottomNav />
        </SettingsProvider>
      </body>
    </html>
  );
}
