import type {
  AgreementRecord,
  ConsoleEvent,
  MarketplaceRecord,
  RoleProfile,
} from "@/types/console";

interface LedgerInspectorProps {
  marketplace: MarketplaceRecord | null;
  provider: RoleProfile | null;
  client: RoleProfile | null;
  agreement: AgreementRecord | null;
  events: ConsoleEvent[];
}

export function LedgerInspector({
  marketplace,
  provider,
  client,
  agreement,
  events,
}: LedgerInspectorProps) {
  const lockedTotal =
    agreement &&
    (agreement.status === "Funded" ||
      agreement.status === "Submitted" ||
      agreement.status === "DisputedP2P")
      ? agreement.amountUsdc + agreement.providerBondUsdc
      : 0;

  return (
    <aside id="estado" className="space-y-5">
      {/* Escrow Vault Summary */}
      <div className="bg-white border border-[#E3E8EE] rounded-lg p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            Bóveda de Resguardo (EscrowVault)
          </span>
          <span className="font-mono text-[11px] text-[#4F46E5]">
            {agreement ? agreement.status : "SIN ACUERDO"}
          </span>
        </div>
        <div className="font-mono text-3xl font-bold text-[#0F172A] tabular-nums">
          ${lockedTotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}{" "}
          USDC
        </div>
        <p className="text-xs text-[#64748B] mt-1">
          {agreement
            ? `Flete: $${agreement.amountUsdc} + Fianza proveedor: $${agreement.providerBondUsdc}`
            : "Crea y fondea un acuerdo para ver los fondos apartados aquí."}
        </p>
      </div>

      {/* Derived Accounts */}
      <div className="bg-white border border-[#E3E8EE] rounded-lg p-6">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-4">
          Cuentas del Protocolo
        </h3>
        <div className="space-y-3 text-xs">
          <div className="flex justify-between items-center py-2 border-b border-[#F1F5F9]">
            <span className="text-[#475569]">Marketplace</span>
            <span className="font-mono text-[#0F172A]">
              {marketplace ? `${marketplace.name} (${marketplace.pda})` : "—"}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[#F1F5F9]">
            <span className="text-[#475569]">Provider</span>
            <span className="font-mono text-[#0F172A]">
              {provider
                ? `${provider.name} · ${provider.reputationScore}`
                : "—"}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[#F1F5F9]">
            <span className="text-[#475569]">Client</span>
            <span className="font-mono text-[#0F172A]">
              {client ? `${client.name} · ${client.reputationScore}` : "—"}
            </span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-[#475569]">Agreement PDA</span>
            <span className="font-mono text-[#0F172A]">
              {agreement ? agreement.pda : "—"}
            </span>
          </div>
        </div>
      </div>

      {/* Live Event Console */}
      <div className="bg-white border border-[#E3E8EE] rounded-lg p-6">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-3">
          Registro de Eventos
        </h3>
        {events.length === 0 ? (
          <p className="font-mono text-xs text-[#94A3B8]">
            Esperando primera transacción en la consola…
          </p>
        ) : (
          <ul className="space-y-2.5 max-h-60 overflow-y-auto">
            {events.map((ev) => (
              <li
                key={ev.id}
                className="font-mono text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded p-2.5"
              >
                <div className="flex justify-between text-[10px] text-[#64748B] mb-1">
                  <span className="text-[#4F46E5] font-semibold">
                    {ev.program}
                  </span>
                  <span>{ev.timestamp}</span>
                </div>
                <div className="text-[#0F172A]">{ev.message}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
