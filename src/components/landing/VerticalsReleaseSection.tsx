export function VerticalsReleaseSection() {
  return (
    <section className="border-y border-[#331E36]/15">
      <div className="mx-auto max-w-[1360px] px-5 py-16 lg:px-10 lg:py-20">
        <h2 className="landing-display max-w-[720px] text-[30px] font-medium leading-[36px] tracking-[-0.015em] sm:text-[38px] sm:leading-[44px]">
          Verticales y evento de liberación
        </h2>

        <div className="mt-8">
          <div className="hidden gap-6 py-3 text-[14px] text-[#331E36]/60 md:grid md:grid-cols-[1.1fr_1fr_1.3fr]">
            <div>Vertical</div>
            <div>Tipo de acuerdo</div>
            <div>Evento de liberación</div>
          </div>

          <div
            className="grid gap-2 py-5 md:grid-cols-[1.1fr_1fr_1.3fr] md:items-center md:gap-6"
            style={{ borderTop: "1px solid rgba(51,30,54,0.12)" }}
          >
            <div className="landing-display text-[17px] font-medium">
              Alojamiento y equipos
            </div>
            <div className="text-[15px] leading-[24px]">
              <span className="text-[14px] text-[#331E36]/60 md:hidden">
                Tipo de acuerdo:{" "}
              </span>
              Reserva por fechas · BookingDays
            </div>
            <div className="text-[15px] leading-[24px]">
              <span className="text-[14px] text-[#331E36]/60 md:hidden">
                Evento de liberación:{" "}
              </span>
              Salida del rango reservado
            </div>
          </div>

          <div
            className="grid gap-2 py-5 md:grid-cols-[1.1fr_1fr_1.3fr] md:items-center md:gap-6"
            style={{ borderTop: "1px solid rgba(51,30,54,0.12)" }}
          >
            <div className="landing-display text-[17px] font-medium">
              Logística y carga
            </div>
            <div className="text-[15px] leading-[24px]">
              <span className="text-[14px] text-[#331E36]/60 md:hidden">
                Tipo de acuerdo:{" "}
              </span>
              Acuerdo por hitos
            </div>
            <div className="text-[15px] leading-[24px]">
              <span className="text-[14px] text-[#331E36]/60 md:hidden">
                Evento de liberación:{" "}
              </span>
              Entrega en destino
            </div>
          </div>

          <div
            className="grid gap-2 py-5 md:grid-cols-[1.1fr_1fr_1.3fr] md:items-center md:gap-6"
            style={{ borderTop: "1px solid rgba(51,30,54,0.12)" }}
          >
            <div className="landing-display text-[17px] font-medium">
              Servicios digitales
            </div>
            <div className="text-[15px] leading-[24px]">
              <span className="text-[14px] text-[#331E36]/60 md:hidden">
                Tipo de acuerdo:{" "}
              </span>
              Acuerdo por hitos
            </div>
            <div className="text-[15px] leading-[24px]">
              <span className="text-[14px] text-[#331E36]/60 md:hidden">
                Evento de liberación:{" "}
              </span>
              Aprobación del entregable con hash
            </div>
          </div>

          <div
            className="grid gap-2 py-5 md:grid-cols-[1.1fr_1fr_1.3fr] md:items-center md:gap-6"
            style={{
              borderTop: "1px solid rgba(51,30,54,0.12)",
              borderBottom: "1px solid rgba(51,30,54,0.12)",
            }}
          >
            <div className="landing-display text-[17px] font-medium">
              Acuerdos programables
            </div>
            <div className="text-[15px] leading-[24px]">
              <span className="text-[14px] text-[#331E36]/60 md:hidden">
                Tipo de acuerdo:{" "}
              </span>
              Integración CPI
            </div>
            <div className="text-[15px] leading-[24px]">
              <span className="text-[14px] text-[#331E36]/60 md:hidden">
                Evento de liberación:{" "}
              </span>
              Liquidación por CPI
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
