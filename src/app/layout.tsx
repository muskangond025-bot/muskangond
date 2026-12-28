import type { Metadata } from "next";
import {
  Noto_Sans_Devanagari,
  Outfit,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { Agentation } from "agentation";
import PreferencesProvider from "@/components/PreferencesProvider";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://muskangond.vercel.app"
  ),
  title: "Muskan Gond — Website Design & Frontend Development",
  description:
    "Personal portfolio of Muskan Gond — designing and building modern, responsive websites and frontends for businesses, brands, and special moments.",
  keywords: [
    "Muskan Gond",
    "Muskan Web Studio",
    "website design",
    "frontend development",
    "wedding invitation websites",
    "landing page design",
    "Next.js portfolio",
  ],
  openGraph: {
    title: "Muskan Gond — Website Design & Frontend Development",
    description:
      "Modern, responsive websites and frontends for businesses, brands, and special moments. Open for freelance projects.",
    url: "https://muskangond.vercel.app",
    siteName: "Muskan Gond",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://muskangond.vercel.app/og-image.jpg",
        secureUrl: "https://muskangond.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Muskan Gond — Website Design & Frontend Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muskan Gond — Website Design & Frontend Development",
    description:
      "Modern, responsive websites and frontends for businesses, brands, and special moments.",
    images: ["https://muskangond.vercel.app/og-image.jpg"],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('mws-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      // Keep light mode as intentional default unless user explicitly toggled dark
    }
    var lang = localStorage.getItem('mws-lang');
    if (lang === 'hi' || lang === 'mr' || lang === 'en') {
      document.documentElement.lang = lang;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${outfit.variable} ${playfairDisplay.variable} ${notoDevanagari.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink transition-colors duration-300">
        <PreferencesProvider>
          <ScrollProgress />
          {children}
        </PreferencesProvider>
        {process.env.NODE_ENV === "development" && (
          <Agentation endpoint="http://localhost:4747" />
        )}
      </body>
    </html>
  );
}
