import { IconChevronDown } from "@tabler/icons-react";

const MARCH_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export function AgreementPanelFechas() {
  return (
    <div className="mt-10 fade-in" id="panel-fechas">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="rounded-[16px] border border-[#331E36]/14 p-5">
            <div className="flex items-baseline justify-between gap-3">
              <div className="landing-display text-[16px] font-medium">
                Marzo 2026
              </div>
              <div className="text-[14px] text-[#331E36]/65">
                <span className="tnum">15</span> días ocupados
              </div>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-1">
              {MARCH_DAYS.map((day) => {
                const isEndpoint = day === 12 || day === 26;
                const isRange = day > 12 && day < 26;
                return (
                  <div
                    key={day}
                    className={`tnum flex h-8 items-center justify-center rounded-[6px] text-[14px] ${
                      isEndpoint
                        ? "font-medium"
                        : isRange
                          ? ""
                          : "text-[#331E36]/45"
                    }`}
                    style={
                      isEndpoint
                        ? { background: "#41337A", color: "#ECFEE8" }
                        : isRange
                          ? { background: "#C2EFEB" }
                          : undefined
                    }
                  >
                    {day}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-[#331E36]/12 pt-4 text-[14px]">
              <div>
                <div className="text-[#331E36]/60">Inicio</div>
                <div className="tnum font-medium">12 mar 2026</div>
              </div>
              <div>
                <div className="text-[#331E36]/60">Salida</div>
                <div className="tnum font-medium">26 mar 2026</div>
              </div>
              <div>
                <div className="text-[#331E36]/60">Precio total</div>
                <div className="tnum font-medium">2.400,00 USDC</div>
              </div>
              <div>
                <div className="text-[#331E36]/60">Ocupación por mes</div>
                <div className="tnum font-medium">Marzo · 15/31</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative pl-6">
            <div
              className="absolute bottom-8 left-[5px] top-2 w-px"
              style={{ background: "rgba(51,30,54,0.2)" }}
            />

            <div className="relative pb-7">
              <span
                className="absolute -left-6 top-1.5 h-2.5 w-2.5 rounded-full"
                style={{
                  background: "#331E36",
                  boxShadow: "0 0 0 4px #ECFEE8",
                }}
              />
              <div className="landing-display text-[16px] font-medium">
                Aceptar la reserva
              </div>
              <p className="mt-1.5 text-[14px] leading-[22px] text-[#331E36]/70">
                El proveedor confirma el rango de fechas y su bono.
              </p>
            </div>

            <div className="relative pb-7">
              <span
                className="absolute -left-6 top-1.5 h-2.5 w-2.5 rounded-full"
                style={{
                  background: "#331E36",
                  boxShadow: "0 0 0 4px #ECFEE8",
                }}
              />
              <div className="landing-display text-[16px] font-medium">
                Inicio del rango
              </div>
              <p className="mt-1.5 text-[14px] leading-[22px] text-[#331E36]/70">
                Las fechas quedan bloqueadas en BookingDays.
              </p>
            </div>

            <div className="relative pb-7">
              <span
                className="absolute -left-6 top-1.5 h-2.5 w-2.5 rounded-full"
                style={{
                  background: "#331E36",
                  boxShadow: "0 0 0 4px #ECFEE8",
                }}
              />
              <div className="landing-display text-[16px] font-medium">
                Finalización
              </div>
              <p className="mt-1.5 text-[14px] leading-[22px] text-[#331E36]/70">
                Se registra el cierre del rango reservado.
              </p>
            </div>

            <div className="relative pb-7">
              <span
                className="absolute -left-6 top-1.5 h-2.5 w-2.5 rounded-full"
                style={{
                  background: "#331E36",
                  boxShadow: "0 0 0 4px #ECFEE8",
                }}
              />
              <div className="landing-display text-[16px] font-medium">
                Liberación
              </div>
              <p className="mt-1.5 text-[14px] leading-[22px] text-[#331E36]/70">
                Se libera el importe retenido de la reserva.
              </p>
              <div
                className="mt-2 inline-block rounded-[8px] px-3 py-2"
                style={{ background: "#C2EFEB" }}
              >
                <div className="text-[14px] text-[#331E36]/65">
                  Al proveedor
                </div>
                <div className="tnum text-[15px] font-medium">
                  2.400,00 USDC
                </div>
              </div>
            </div>

            <div className="relative">
              <span
                className="absolute -left-6 top-1.5 h-2.5 w-2.5 rounded-full border border-[#331E36]/40"
                style={{ background: "#ECFEE8" }}
              />
              <div className="landing-display text-[16px] font-medium">
                Cancelación, rechazo o expiración
              </div>
              <p className="mt-1.5 text-[14px] leading-[22px] text-[#331E36]/70">
                Devuelve el importe al cliente y libera las fechas.
              </p>
            </div>
          </div>

          <details className="mt-8 border-t border-[#331E36]/15 pt-5">
            <summary className="flex items-center justify-between gap-4 text-[14px] font-medium">
              Instrucciones y cuentas de la reserva
              <IconChevronDown
                className="chev shrink-0 text-[#331E36]/60"
                size={16}
              />
            </summary>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="font-mono text-[14px] leading-[24px] text-[#331E36]/75 md:col-span-8">
                create_reservation · create_reservation_cross_year ·
                provider_accept_reservation · reservation_starts ·
                reservation_completes · release_reservation_funds
              </div>
              <div className="text-[14px] leading-[24px] text-[#331E36]/70 md:col-span-4">
                Cuentas: bóveda del acuerdo, BookingDays por mes, bono del
                proveedor, GlobalConfig.
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
