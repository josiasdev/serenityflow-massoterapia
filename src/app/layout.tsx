import type { Metadata, Viewport } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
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
    default: "SerenityFlow | Massoterapia a Domicílio em Aracoiaba - Rayssa Batista",
    template: "%s | SerenityFlow Massoterapia",
  },
  description:
    "Proporcione alívio das tensões e bem-estar profundo para seu corpo e mente. Atendimento exclusivo a domicílio em Aracoiaba, Ceará com Rayssa Batista. Agende pelo WhatsApp!",
  keywords: [
    "massoterapia aracoiaba",
    "massagem a domicilio aracoiaba",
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
    title: "SerenityFlow | Massoterapia a Domicílio por Rayssa Batista",
    description:
      "Alívio de dores, relaxamento e renovação no conforto da sua casa em Aracoiaba, CE. Agende seu horário pelo WhatsApp (85) 98673-1750.",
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
    title: "SerenityFlow | Massoterapia a Domicílio por Rayssa Batista",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}
