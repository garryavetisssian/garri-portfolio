import type { Metadata } from "next";
import { Unbounded, Manrope, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@/lib/constants";
import "./globals.css";
import "lenis/dist/lenis.css";
import ImageLightbox from "@/components/ui/ImageLightbox";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-unbounded",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700", "800"],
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
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${unbounded.variable} ${manrope.variable} ${jetbrains.variable} h-full`}>
      <head><script dangerouslySetInnerHTML={{ __html: `(function(){var t;try{t=localStorage.getItem('portfolio-theme')}catch(e){}document.documentElement.dataset.theme=t==='light'?'light':'dark';window.addEventListener('storage',function(e){if(e.key==='portfolio-theme')document.documentElement.dataset.theme=e.newValue==='light'?'light':'dark'})})();` }} /></head>
      <body className="min-h-full font-sans antialiased" suppressHydrationWarning>
        {children}
        <ImageLightbox />
        <Analytics />
      </body>
    </html>
  );
}
