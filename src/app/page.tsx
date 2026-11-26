import { AboutProtocolSection } from "@/components/AboutProtocolSection";
import { FreightRouteSection } from "@/components/FreightRouteSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#161B19]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FreightRouteSection />
        <AboutProtocolSection />
      </main>
      <footer
        id="corredores"
        className="border-t border-[#D8D4C8] bg-white py-8 px-6 md:px-12 text-xs font-mono text-[#4A5550]"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <span>PACTUM CARGA · ESCROW USDC SOBRE SOLANA</span>
          <span>
            PTO. CABELLO · VALENCIA · LA GUAIRA · BARQUISIMETO · MARACAIBO
          </span>
        </div>
      </footer>
    </div>
  );
}
