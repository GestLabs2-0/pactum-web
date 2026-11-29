import type { Metadata } from "next";
import {
  Archivo,
  JetBrains_Mono,
  Outfit,
  Readex_Pro,
  Work_Sans,
} from "next/font/google";

import { Providers } from "@/components/layout/Providers";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const readexPro = Readex_Pro({
  variable: "--font-readex-pro",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Pactum — Consola del Protocolo Comercial",
  description:
    "Crea marketplaces, registra proveedores y clientes, y prueba acuerdos con pago protegido en vivo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${workSans.variable} ${jetbrainsMono.variable} ${outfit.variable} ${readexPro.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#ECFEE8] text-[#331E36] landing-shell">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
