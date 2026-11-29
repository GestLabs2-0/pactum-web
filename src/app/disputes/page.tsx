import { DecentralizedDisputesBoard } from "@/components/disputes/DecentralizedDisputesBoard";
import { Navbar } from "@/components/layout/Navbar";

export default function DisputesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#ECFEE8] text-[#331E36]">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-5 lg:px-10 pt-10 pb-16">
        <div className="mb-8">
          <span className="font-mono text-[11px] font-semibold text-[#41337A] uppercase">
            Pactum Disputes · Kleros Híbrido
          </span>
          <h1 className="landing-display text-3xl font-medium tracking-[-0.015em] mt-1">
            Disputas descentralizadas y Jury Pool
          </h1>
          <p className="text-sm text-[#331E36]/70 mt-1">
            Supervisa casos en negociación P2P, aporta stake como jurado y vota
            en disputas escaladas.
          </p>
        </div>

        <DecentralizedDisputesBoard />
      </main>
    </div>
  );
}
