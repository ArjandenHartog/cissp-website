import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CommandMenuProvider } from "@/components/command-menu";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import "./learn-content.css";
import { Insights } from "@infaris/insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cissp.arjandenhartog.com"),
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "nl_NL", url: "./" },
  title: "CISSP · 400 Begrippen",
  description:
    "Leer 400 CISSP-begrippen met snelle zoekfunctie, flashcards, quiz en voortgangstracking.",
};

const themeScript = `(function(){try{var t=localStorage.getItem("cissp-theme");if(t==="dark")document.documentElement.classList.add("dark");}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <TooltipProvider>
          <ThemeProvider>
            <LanguageProvider>
              <CommandMenuProvider>{children}</CommandMenuProvider>
            </LanguageProvider>
          </ThemeProvider>
        </TooltipProvider>
        {/* Cookieloze statistieken van Infaris: niets op het apparaat, uit bij Do Not Track. Zie /privacy. */}
        <Insights apiKey="ins_1656bcfa94888b2ad28465e3d3b9c6ee39a600c4464faf6b" />
      </body>
    </html>
  );
}
