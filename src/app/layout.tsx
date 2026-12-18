import type { Metadata, Viewport } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF6F0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://serenityflow-massoterapia.vercel.app"),
  title: {
    default: "SerenityFlow | Massoterapia em Aracoiaba - Rayssa Batista",
    template: "%s | SerenityFlow Massoterapia",
  },
  description:
    "Proporcione alívio das tensões e bem-estar profundo para seu corpo e mente. Atendimento presencial em Aracoiaba, Ceará com Rayssa Batista. Agende pelo WhatsApp!",
  keywords: [
    "massoterapia aracoiaba",
    "massagem presencial aracoiaba",
    "drenagem linfatica aracoiaba",
    "rayssa batista massoterapeuta",
    "serenityflow massoterapia",
    "massagem relaxante ceara",
    "ventosaterapia aracoiaba",
    "liberacao miofascial",
  ],
  authors: [{ name: "Rayssa Batista" }],
  creator: "SerenityFlow Massoterapia",
  publisher: "SerenityFlow Massoterapia",
  formatDetection: {
    telephone: true,
    email: false,
    address: true,
  },
  openGraph: {
    title: "SerenityFlow | Massoterapia em Aracoiaba por Rayssa Batista",
    description:
      "Alívio de dores, relaxamento e renovação em Aracoiaba, CE. Agende seu horário pelo WhatsApp (85) 98673-1750.",
    url: "https://serenityflow-massoterapia.vercel.app",
    siteName: "SerenityFlow Massoterapia",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/foto_perfil_rayssa.jpeg",
        width: 800,
        height: 800,
        alt: "Rayssa Batista - Massoterapeuta Profissional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SerenityFlow | Massoterapia em Aracoiaba por Rayssa Batista",
    description:
      "Massagem relaxante, drenagem linfática e terapêutica em Aracoiaba, CE. Agende via WhatsApp!",
    images: ["/foto_perfil_rayssa.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://serenityflow-massoterapia.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: "SerenityFlow Massoterapia",
    url: "https://serenityflow-massoterapia.vercel.app",
    telephone: "+55-85-98673-1750",
    image: "https://serenityflow-massoterapia.vercel.app/foto_perfil_rayssa.jpeg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "R. Juvenal Galeno, S/N",
      addressLocality: "Aracoiaba",
      addressRegion: "CE",
      addressCountry: "BR",
    },
    sameAs: ["https://www.instagram.com/serenityflow_/"],
    hasMap: "https://maps.app.goo.gl/jhre7KrGbmn5Qp6X8",
  };

  return (
    <html lang="pt-BR" className={`${playfair.variable} ${outfit.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
