import { ConsoleHero } from "@/components/ConsoleHero";
import { Navbar } from "@/components/Navbar";
import { PactumConsole } from "@/components/PactumConsole";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <ConsoleHero />
        <PactumConsole />
      </main>
      <footer className="border-t border-[#E3E8EE] bg-white py-6 px-6 md:px-10 text-xs font-mono text-[#64748B]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <span>PACTUM · CONSOLA DEL PROTOCOLO</span>
          <span>MARKETPLACES · ROLES PORTABLES · ESCROW Y DISPUTAS P2P</span>
        </div>
      </footer>
    </div>
  );
}
