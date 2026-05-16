import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lobo Importaciones | Calidad, Confianza, Compromiso",
  description:
    "Tu tienda de confianza para herramientas, tecnología, accesorios electrónicos y productos innovadores. Prueba antes de comprar.",
  keywords: "importacion, tecnologia, herramientas, accesorios, electronicos, innovacion, lobo importaciones",
  openGraph: {
    title: "Lobo Importaciones | Calidad, Confianza, Compromiso",
    description: "Importamos lo mejor del mundo para vos.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="dark">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
