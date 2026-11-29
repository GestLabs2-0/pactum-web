import { Navbar } from "@/components/layout/Navbar";
import { ProfileWorkspace } from "@/components/profile/ProfileWorkspace";

export default function ProfilePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#ECFEE8] text-[#331E36]">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto px-5 lg:px-10 pt-10 pb-16">
        <div className="mb-8">
          <span className="font-mono text-[11px] font-semibold text-[#41337A] uppercase">
            Identidad y wallet Privy
          </span>
          <h1 className="landing-display text-3xl font-medium tracking-[-0.015em] mt-1">
            Mi perfil
          </h1>
          <p className="text-sm text-[#331E36]/70 mt-1">
            Gestiona tu cuenta, wallet Solana embebida y verificación con Solana
            Attestation Service.
          </p>
        </div>

        <ProfileWorkspace />
      </main>
    </div>
  );
}
