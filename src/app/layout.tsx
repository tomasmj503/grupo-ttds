import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import ConteoMesa from "@/components/ConteoMesa";
import { GROUP_INFO, SITE } from "@/config/site";
import "./globals.css";

// Google Tag Manager (mide visitas en Google Analytics). Va en el layout raíz: carga una sola vez en todas las páginas.
const GTM_ID = "GTM-KPCC7MCT";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  width: "device-width",
  initialScale: 1,
};

// Miniatura al compartir el link: src/app/opengraph-image.png (1200×630). Todo va dentro del cuadro central
// porque Instagram y WhatsApp recortan los lados. Fondo oscuro obligatorio: el logo es blanco.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.grupottds.com"),
  title: SITE.title,
  description: SITE.description,
  keywords: SITE.keywords,
  openGraph: {
    title: SITE.title,
    description: SITE.ogDescription,
    url: SITE.url,
    siteName: GROUP_INFO.displayName,
    locale: SITE.locale,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.ogDescription },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${jakarta.variable} bg-[#050505] text-[#F5F5F0] antialiased selection:bg-[#F5F5F0] selection:text-[#050505]`}
    >
      <body className="min-h-screen bg-[#050505] text-[#F5F5F0] font-sans overflow-x-hidden">
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
        <ConteoMesa />
        {children}
      </body>
    </html>
  );
}
