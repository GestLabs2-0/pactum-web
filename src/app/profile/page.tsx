import { Navbar } from "@/components/layout/Navbar";

export default function ProfilePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-10 pt-28 pb-16">
        <span className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
          Identidad y wallet Privy
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight mt-1 mb-8">
          Mi perfil
        </h1>
        <div className="bg-white border border-[#E3E8EE] rounded-xl p-8 text-sm text-[#475569]">
          Datos off-chain del usuario, dirección Solana embebida de Privy y
          emisión de attestation de prueba.
        </div>
      </main>
    </div>
  );
}
