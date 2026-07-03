import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amistadcumbres.com"),
  title: {
    default: "Amistad Cumbres | Iglesia en Cumbres, Monterrey",
    template: "%s | Amistad Cumbres",
  },
  description:
    "Amistad Cumbres (AMCU) es una iglesia moderna y cercana en Cumbres, Monterrey. Conoce lo que creemos, nuestros horarios, prédicas y ministerios.",
  keywords: [
    "iglesia",
    "Amistad Cumbres",
    "AMCU",
    "Monterrey",
    "Cumbres",
    "prédicas",
    "cristiana",
  ],
  openGraph: {
    title: "Amistad Cumbres",
    description:
      "Una familia donde puedes encontrar fe, amistad y propósito. Conócenos en Cumbres, Monterrey.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${archivo.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-petrol antialiased">
        {children}
      </body>
    </html>
  );
}
