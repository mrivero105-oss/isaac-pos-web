import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAdsTag } from "@/components/GoogleAdsTag";
import { CHRISTMAS_PROMO, formatUsd, getPlanPricing, isChristmasPromoActive } from "@/lib/promo";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function getSafeMetadataBase(): URL {
  const raw = (process.env.NEXT_PUBLIC_APP_URL || "https://www.isaacventas.com").trim();
  try {
    return new URL(raw);
  } catch {
    return new URL("https://www.isaacventas.com");
  }
}

export const metadata: Metadata = {
  metadataBase: getSafeMetadataBase(),
  alternates: {
    canonical: "/",
  },
  title: "Isaac Ventas | Isaac POS V24.04 Ultra - Sistema de Punto de Venta en Venezuela",
  description:
    "Isaac Ventas (isaacventas.com) es la plataforma oficial de Isaac POS V24.04 Ultra: sistema POS y ERP sobre PostgreSQL 16 offline-first con facturación bimonetaria BCV, impresoras fiscales SENIAT (HKA/Bixolon), visor QR Pago Móvil, Bot WhatsApp IA, contabilidad NIIF, nómina y arqueo ciego en Venezuela.",
  keywords: [
    "Isaac Ventas",
    "isaac ventas",
    "isaacventas.com",
    "Isaac POS",
    "Isaac POS Ultra",
    "Isaac Ventas Venezuela",
    "punto de venta",
    "POS",
    "punto de venta Venezuela",
    "software de cobro",
    "impresora fiscal SENIAT HKA Bixolon",
    "visor de cliente 2da pantalla",
    "bot whatsapp IA ventas",
    "contabilidad NIIF nomina Venezuela",
    "produccion BOM recetas",
    "inventario bimonetario",
    "tasa BCV",
    "PostgreSQL 16 offline",
    "Android POS",
    "seguridad bancaria",
    "corte de caja",
    "arqueo ciego",
  ],
  authors: [{ name: "Isaac POS Engineering Team" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/icon-192x192.png"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Isaac Ventas | Isaac POS V24.04 Ultra - Sistema de Punto de Venta y Facturación",
    description:
      "Isaac Ventas (isaacventas.com) es el portal oficial del sistema de punto de venta Isaac POS V24.04 Ultra. Opera 100% offline, visor 2da pantalla con QR Pago Móvil, tasa BCV en vivo y arqueo ciego.",
    url: "https://www.isaacventas.com",
    type: "website",
    locale: "es_VE",
    siteName: "Isaac Ventas (Isaac POS)",
    images: [
      {
        url: "https://www.isaacventas.com/isaac-logo-horizontal.png",
        width: 796,
        height: 259,
        alt: "Logo Oficial Isaac POS",
      },
      {
        url: "https://www.isaacventas.com/real-system/v24_pos_terminal.png",
        width: 1024,
        height: 551,
        alt: "Isaac POS V24.04 Ultra - Terminal de Ventas Bimonetario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Isaac POS V24.04 Ultra - Punto de Venta Bimonetario 100% Offline",
    description:
      "Cobra en menos de 2 segundos a tasa oficial BCV, visor 2da pantalla con QR de Pago Móvil y arqueo ciego anti-faltantes.",
    images: ["https://www.isaacventas.com/isaac-logo-horizontal.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.isaacventas.com/#website",
      name: "Isaac Ventas",
      alternateName: ["Isaac POS", "Isaac POS V24.04 Ultra", "Isaac Ventas POS", "isaacventas.com"],
      url: "https://www.isaacventas.com",
      description:
        "Sitio web oficial de Isaac Ventas (Isaac POS V24.04 Ultra), sistema de punto de venta, inventario y facturación bimonetaria USD/Bs con tasa BCV para comercios en Venezuela y Latinoamérica.",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.isaacventas.com/#software",
      name: "Isaac Ventas (Isaac POS V24.04 Ultra)",
      alternateName: ["Isaac Ventas", "Isaac POS", "Sistema Isaac Ventas"],
      applicationCategory: "BusinessApplication",
      operatingSystem:
        "Windows 10/11 64-bit (Servidor Principal), Windows 7/8.1/10/11 y Android 7.0+ (Cajas LAN)",
      url: "https://www.isaacventas.com",
      offers: [
        {
          "@type": "Offer",
          price: formatUsd(getPlanPricing("vitalicia").priceUsd),
          priceCurrency: "USD",
          ...(isChristmasPromoActive()
            ? { priceValidUntil: CHRISTMAS_PROMO.priceValidUntil }
            : {}),
          name: isChristmasPromoActive()
            ? `Versión PC - Oferta Navideña ${getPlanPricing("vitalicia").discountPercent}% OFF hasta el ${CHRISTMAS_PROMO.deadlineShort} (Pago Único)`
            : "Versión PC - Licencia Vitalicia (Pago Único)",
        },
        {
          "@type": "Offer",
          price: formatUsd(getPlanPricing("vitalicia_android").priceUsd),
          priceCurrency: "USD",
          ...(isChristmasPromoActive()
            ? { priceValidUntil: CHRISTMAS_PROMO.priceValidUntil }
            : {}),
          name: isChristmasPromoActive()
            ? `Pack PC + App Android - Oferta Navideña ${getPlanPricing("vitalicia_android").discountPercent}% OFF hasta el ${CHRISTMAS_PROMO.deadlineShort} (Pago Único)`
            : "Pack PC + App Android - Licencia Vitalicia (Pago Único)",
        },
      ],
      description:
        "Isaac Ventas (Isaac POS V24.04 Ultra) es un sistema empresarial de punto de venta (POS) y ERP sobre PostgreSQL 16 local 100% offline-first (y app Android con SQLite WAL), con facturación bimonetaria USD/Bs a tasa BCV, soporte de impresoras térmicas ESC/POS y fiscales SENIAT (HKA, Bixolon, Aclas), visor de cliente con QR Pago Móvil y Binance, Bot WhatsApp con IA, contabilidad NIIF, nómina Venezuela y arqueo ciego anti-faltantes.",
      disambiguatingDescription:
        "Plataforma tecnológica oficial de software de punto de venta y gestión comercial para negocios, minimarkets, farmacias, carnicerías y ferreterías en Venezuela (isaacventas.com).",
    },
    {
      "@type": "Organization",
      "@id": "https://www.isaacventas.com/#organization",
      name: "Isaac Ventas",
      legalName: "Isaac POS Sistemas",
      alternateName: ["Isaac POS", "Isaac Ventas Venezuela", "isaacventas.com"],
      url: "https://www.isaacventas.com",
      description:
        "Empresa desarrolladora de Isaac Ventas (Isaac POS V24.04 Ultra), software de punto de venta bimonetario, inventario multialmacén y facturación offline para comercios en Venezuela.",
      logo: {
        "@type": "ImageObject",
        url: "https://www.isaacventas.com/icon-512x512.png",
        width: 512,
        height: 512,
      },
      image: "https://www.isaacventas.com/isaac-logo-horizontal.png",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+58-424-8302226",
        email: "isaacpospage@gmail.com",
        contactType: "customer support",
        areaServed: "VE",
        availableLanguage: ["Spanish"],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Qué es Isaac Ventas (Isaac POS) y cuál es su sitio oficial?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Isaac Ventas (accesible en su portal oficial https://www.isaacventas.com) es el sistema de punto de venta y ERP comercial Isaac POS V24.04 Ultra para negocios en Venezuela y Latinoamérica. Opera 100% offline en red local sobre PostgreSQL 16 (con app Android en SQLite WAL), cobra en dólares y bolívares a tasa oficial BCV, integra impresoras fiscales SENIAT y térmicas ESC/POS, visor de cliente con QR Pago Móvil, Bot WhatsApp IA, contabilidad automática, nómina y arqueo ciego.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué sucede si se corta el internet o la señal en mi local?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "La operación de mostrador de Isaac POS es 100% offline sobre PostgreSQL 16 local en el servidor PC y SQLite WAL en terminales Android. Puedes seguir registrando ventas, cobrando en bolívares o divisas a tasa BCV e imprimiendo tickets térmicos o fiscales sin depender de internet; los módulos opcionales de IA, OCR y espejo en nube se sincronizan al recuperar conexión.",
          },
        },
        {
          "@type": "Question",
          name: "¿Qué precio tiene Isaac POS y cómo funciona el pago único sin mensualidades?",
          acceptedAnswer: {
            "@type": "Answer",
            text: isChristmasPromoActive()
              ? `Isaac POS es de pago único definitivo, sin mensualidades ni rentas recurrentes. Con la Oferta Navideña (hasta ${CHRISTMAS_PROMO.maxDiscountPercent}% OFF, válida hasta el ${CHRISTMAS_PROMO.deadlineWithTime}), la Versión PC queda en $${formatUsd(getPlanPricing("vitalicia").priceUsd)} USD (antes $250, ${getPlanPricing("vitalicia").discountPercent}% OFF, incluye 1 Admin + 1 Caja PC) y el Pack Completo PC + App Android en $${formatUsd(getPlanPricing("vitalicia_android").priceUsd)} USD (antes $300, ${getPlanPricing("vitalicia_android").discountPercent}% OFF, ahorras $${formatUsd(getPlanPricing("vitalicia_android").savingsUsd)}), con opción de agregar cajas extra por $49 USD pago único.`
              : `Isaac POS es de pago único definitivo, sin mensualidades ni rentas recurrentes. La Versión PC cuesta $${formatUsd(getPlanPricing("vitalicia").priceUsd)} USD (incluye 1 Admin + 1 Caja PC) y el Pack Completo PC + App Android cuesta $${formatUsd(getPlanPricing("vitalicia_android").priceUsd)} USD, con opción de agregar cajas extra por $49 USD pago único.`,
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo funciona el Visor de Cliente en 2da pantalla con QR de Pago Móvil?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Al conectar un segundo monitor o tablet orientado al comprador, Isaac POS muestra cada producto escaneado en dólares y bolívares a tasa oficial BCV y genera automáticamente un código QR de Pago Móvil con el monto exacto en Bolívares para escanear desde cualquier app bancaria.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo evita Isaac POS el robo hormiga o faltantes de caja?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Implementa Arqueo Ciego Certificado: al cerrar turno, el cajero debe declarar el conteo físico de billetes en dólares y bolívares sin que el sistema le muestre el monto esperado. Cualquier diferencia queda auditada al instante en el Corte Z.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("isaac_theme");if(t==="dark"){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${geistSans.variable} ${geistMono.variable} font-sans antialiased min-h-screen flex flex-col bg-white dark:bg-[#0b1120] text-[#0c1829] dark:text-slate-100 selection:bg-[#1d4ed8]/15 dark:selection:bg-[#2563eb]/30 transition-colors duration-200`}>
        <GoogleAdsTag />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
