import { AgreementsInbox } from "@/components/agreements/AgreementsInbox";
import { Navbar } from "@/components/layout/Navbar";

export default function AgreementsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-10 pt-28 pb-16">
        <div className="mb-8">
          <span className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
            Ciclo de vida Fixed
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight mt-1">
            Mis acuerdos
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Supervisa tus tratos en escrow como Cliente o Proveedor.
          </p>
        </div>

        <AgreementsInbox />
      </main>
    </div>
  );
}
