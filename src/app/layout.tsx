import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Syne } from "next/font/google";
import "remixicon/fonts/remixicon.css";
import "./globals.css";
import { Cursor } from "@/components/layout/cursor";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { DeferSections } from "@/components/layout/defer-sections";
import { LiquidButtons } from "@/components/layout/liquid-buttons";
import { INTRO_SCRIPT, Preloader } from "@/components/layout/preloader";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { WhatsappFab } from "@/components/layout/whatsapp-fab";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SITE } from "@/config/site";

const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

const title = `${SITE.name} | ${SITE.descriptor} in Lahore, Pakistan`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: `%s · ${SITE.name} — ${SITE.descriptor}` },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title,
    description: SITE.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${manrope.variable} ${jetbrains.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <noscript>
          <style>{`[style*="opacity:0"],[style*="translateY(115%)"],[style*="inset(100%"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body className="grain">
        <ThemeProvider>
          <LenisProvider>
            <DeferSections />
            <LiquidButtons />
            <a
              href="#main"
              className="fixed top-3 left-3 z-[90] -translate-y-24 rounded-full bg-primary px-5 py-3 font-bold text-on-primary focus:translate-y-0"
            >
              Skip to content
            </a>
            <Preloader />
            <ScrollProgress />
            <Navbar />
            {children}
            <Footer />
            <WhatsappFab />
            <Cursor />
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
