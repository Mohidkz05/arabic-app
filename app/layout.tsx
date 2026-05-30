import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { SettingsProvider } from "@/components/providers";
import { BottomNav } from "@/components/nav/bottom-nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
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
  title: "Arabic — retention-first Fuṣḥā",
  description:
    "Learn Classical Arabic (Naḥw, Ṣarf, vocabulary) through active recall and spaced repetition.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${naskh.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SettingsProvider>
          {/* pb leaves room for the fixed bottom nav (hidden during review). */}
          <div className="flex flex-1 flex-col pb-20">{children}</div>
          <BottomNav />
        </SettingsProvider>
      </body>
    </html>
  );
}
