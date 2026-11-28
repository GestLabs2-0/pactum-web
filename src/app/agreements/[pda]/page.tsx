import Link from "next/link";
import { Suspense } from "react";

import { AgreementDetailView } from "@/components/agreements/AgreementDetailView";
import { Navbar } from "@/components/layout/Navbar";

async function AgreementContent({
  params,
}: {
  params: Promise<{ pda: string }>;
}) {
  const { pda } = await params;

  return <AgreementDetailView pda={pda} />;
}

export default function AgreementDetailPage({
  params,
}: {
  params: Promise<{ pda: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0F172A]">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 md:px-10 pt-28 pb-16">
        <div className="mb-6">
          <Link
            href="/agreements"
            className="font-mono text-xs text-[#4F46E5] hover:underline"
          >
            ← Volver a mis acuerdos
          </Link>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight mt-2">
            Detalle del acuerdo
          </h1>
        </div>

        <Suspense
          fallback={
            <p className="font-mono text-xs text-[#64748B]">
              Cargando detalle del acuerdo…
            </p>
          }
        >
          <AgreementContent params={params} />
        </Suspense>
      </main>
    </div>
  );
}
