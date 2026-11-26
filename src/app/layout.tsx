import type { Metadata } from "next";
import { Archivo, JetBrains_Mono, Work_Sans } from "next/font/google";

import { Providers } from "@/components/Providers";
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

export const metadata: Metadata = {
  title: "Pactum Carga — Asegura los pagos de tus fletes",
  description:
    "Conectamos gandoleros con clientes garantizando pagos seguros en USDC y entregas responsables sobre Solana.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${workSans.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#F7F6F2] text-[#161B19] font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
