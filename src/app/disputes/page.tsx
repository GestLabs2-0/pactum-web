import { DecentralizedDisputesBoard } from "@/components/disputes/DecentralizedDisputesBoard";
import { Navbar } from "@/components/layout/Navbar";

export default function DisputesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-10 pt-28 pb-16">
        <div className="mb-8">
          <span className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
            Pactum Disputes · Kleros Híbrido
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight mt-1">
            Disputas descentralizadas y Jury Pool
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Supervisa casos en negociación P2P, aporta stake como jurado y vota
            en disputas escaladas.
          </p>
        </div>

        <DecentralizedDisputesBoard />
      </main>
    </div>
  );
}
