import { ConsoleHero } from "@/components/console/ConsoleHero";
import { HybridDisputesSection } from "@/components/landing/HybridDisputesSection";
import { IdentityPrivacySection } from "@/components/landing/IdentityPrivacySection";
import { IntegratorSection } from "@/components/landing/IntegratorSection";
import { ProtocolExplanationSection } from "@/components/landing/ProtocolExplanationSection";
import { ProtocolGuaranteesSection } from "@/components/landing/ProtocolGuaranteesSection";
import { VerticalsSection } from "@/components/landing/VerticalsSection";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <ConsoleHero />
        <ProtocolExplanationSection />
        <VerticalsSection />
        <IdentityPrivacySection />
        <HybridDisputesSection />
        <IntegratorSection />
        <ProtocolGuaranteesSection />
      </main>
      <footer className="border-t border-[#E3E8EE] bg-white py-6 px-6 md:px-10 text-xs font-mono text-[#64748B]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <span>PACTUM · PROTOCOLO DE ESCROW Y REPUTACIÓN</span>
          <span>MARKETPLACES · ROLES PORTABLES · DISPUTAS P2P</span>
        </div>
      </footer>
    </div>
  );
}
