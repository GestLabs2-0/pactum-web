import { AgreementsInbox } from "@/components/agreements/AgreementsInbox";
import { Navbar } from "@/components/layout/Navbar";

export default function AgreementsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#ECFEE8] text-[#331E36]">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-5 lg:px-10 pt-10 pb-16">
        <div className="mb-8">
          <span className="font-mono text-[11px] font-semibold text-[#41337A] uppercase">
            Ciclo de vida Fixed
          </span>
          <h1 className="landing-display text-3xl font-medium tracking-[-0.015em] mt-1">
            Mis acuerdos
          </h1>
          <p className="text-sm text-[#331E36]/70 mt-1">
            Supervisa tus tratos en escrow como Cliente o Proveedor.
          </p>
        </div>

        <AgreementsInbox />
      </main>
    </div>
  );
}
