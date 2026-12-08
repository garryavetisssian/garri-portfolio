import type { Metadata } from "next";
import { Righteous, Nunito_Sans, Noto_Sans_Armenian, Pacifico, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@/lib/constants";
import "./globals.css";
import "lenis/dist/lenis.css";
import "./vice-theme.css";
import ImageLightbox from "@/components/ui/ImageLightbox";

const righteous = Righteous({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-righteous",
  weight: "400",
});

const nunito = Nunito_Sans({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-nunito",
  weight: "variable",
});

const armenian = Noto_Sans_Armenian({
  subsets: ["armenian"],
  display: "swap",
  variable: "--font-armenian",
  weight: "variable",
});

const pacifico = Pacifico({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-pacifico",
  weight: "400",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-jetbrains",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: "/en",
    languages: {
      en: "/en",
      ru: "/ru",
      hy: "/hy",
      "x-default": "/en",
    },
  },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: `${SITE.url}/en`,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [{
      url: "/opengraph-image?v=2",
      width: 1200,
      height: 630,
      alt: "GA — Garri Avetisyan, Senior Product Designer",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/opengraph-image?v=2"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${righteous.variable} ${nunito.variable} ${armenian.variable} ${pacifico.variable} ${jetbrains.variable} h-full`}>
      <head><script dangerouslySetInnerHTML={{ __html: `(function(){var t;try{t=localStorage.getItem('portfolio-theme')}catch(e){}document.documentElement.dataset.theme=t==='light'?'light':'dark';window.addEventListener('storage',function(e){if(e.key==='portfolio-theme')document.documentElement.dataset.theme=e.newValue==='light'?'light':'dark'})})();` }} /></head>
      <body className="min-h-full font-sans antialiased" suppressHydrationWarning>
        {children}
        <ImageLightbox />
        <Analytics />
      </body>
    </html>
  );
}
