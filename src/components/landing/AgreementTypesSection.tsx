"use client";

import { IconCalendar, IconFileText } from "@tabler/icons-react";
import { useState } from "react";

import { AgreementPanelFechas } from "@/components/landing/AgreementPanelFechas";
import { AgreementPanelHitos } from "@/components/landing/AgreementPanelHitos";
import type { AgreementTabKey } from "@/types/landing";

export function AgreementTypesSection() {
  const [activeTab, setActiveTab] = useState<AgreementTabKey>("hitos");

  return (
    <section
      className="mx-auto max-w-[1360px] px-5 py-16 lg:px-10 lg:py-20"
      id="tipos"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[720px]">
          <h2 className="landing-display text-[30px] font-medium leading-[36px] tracking-[-0.015em] sm:text-[38px] sm:leading-[44px]">
            Dos flujos de acuerdo
          </h2>
          <p className="mt-3 max-w-[62ch] text-[16px] leading-[26px] text-[#331E36]/70">
            Los hitos liberan por entregable; las reservas bloquean días del
            calendario y liberan al completar el rango.
          </p>
        </div>

        <div
          aria-label="Tipo de acuerdo"
          className="inline-flex w-fit items-center gap-1 rounded-full p-1"
          role="tablist"
          style={{ background: "rgba(51,30,54,0.07)" }}
        >
          <button
            aria-controls="panel-hitos"
            aria-selected={activeTab === "hitos"}
            className="inline-flex h-10 w-[118px] cursor-pointer items-center justify-center gap-2 rounded-full text-[14px] font-medium transition-colors"
            onClick={() => setActiveTab("hitos")}
            role="tab"
            style={
              activeTab === "hitos"
                ? { background: "#41337A", color: "#ECFEE8" }
                : { background: "transparent", color: "#331E36" }
            }
            type="button"
          >
            <IconFileText size={15} />
            Hitos
          </button>

          <button
            aria-controls="panel-fechas"
            aria-selected={activeTab === "fechas"}
            className="inline-flex h-10 w-[118px] cursor-pointer items-center justify-center gap-2 rounded-full text-[14px] font-medium transition-colors"
            onClick={() => setActiveTab("fechas")}
            role="tab"
            style={
              activeTab === "fechas"
                ? { background: "#41337A", color: "#ECFEE8" }
                : { background: "transparent", color: "#331E36" }
            }
            type="button"
          >
            <IconCalendar size={15} />
            Fechas
          </button>
        </div>
      </div>

      {activeTab === "hitos" ? (
        <AgreementPanelHitos />
      ) : (
        <AgreementPanelFechas />
      )}
    </section>
  );
}
