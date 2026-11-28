import { Navbar } from "@/components/layout/Navbar";
import { ProfileWorkspace } from "@/components/profile/ProfileWorkspace";

export default function ProfilePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 md:px-10 pt-28 pb-16">
        <div className="mb-8">
          <span className="font-mono text-[11px] font-semibold text-[#4F46E5] uppercase">
            Identidad y wallet Privy
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight mt-1">
            Mi perfil
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Gestiona tu cuenta, wallet Solana embebida y verificación con Solana
            Attestation Service.
          </p>
        </div>

        <ProfileWorkspace />
      </main>
    </div>
  );
}
