"use client";

import React, { useState, useEffect } from "react";
import { SecurityTrust } from "@/components/SecurityTrust";
import { UltraEditionShowcase } from "@/components/UltraEditionShowcase";
import { HardwareSection } from "@/components/HardwareSection";
import { RoiCalculator } from "@/components/RoiCalculator";
import { HumanSupportSection } from "@/components/HumanSupportSection";

interface TechAndSupportHubProps {
  onOpenModal: (plan?: string) => void;
}

type TechTabId = "seguridad" | "offline" | "hardware" | "roi" | "soporte";

const TECH_TABS: {
  id: TechTabId;
  code: string;
  label: string;
  shortLabel: string;
}[] = [
  {
    id: "seguridad",
    code: "01",
    label: "Protocolo Anti-Faltantes",
    shortLabel: "Seguridad",
  },
  {
    id: "offline",
    code: "02",
    label: "Motor PostgreSQL 16",
    shortLabel: "PostgreSQL",
  },
  {
    id: "hardware",
    code: "03",
    label: "Fiscales & Periféricos",
    shortLabel: "Hardware",
  },
  {
    id: "roi",
    code: "04",
    label: "Calculadora ROI",
    shortLabel: "ROI",
  },
  {
    id: "soporte",
    code: "05",
    label: "Despliegue 1 a 1",
    shortLabel: "Soporte",
  },
];

export const TechAndSupportHub: React.FC<TechAndSupportHubProps> = ({
  onOpenModal,
}) => {
  const [activeTab, setActiveTab] = useState<TechTabId>("seguridad");

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === "#seguridad") setActiveTab("seguridad");
      else if (hash === "#edicion-ultra") setActiveTab("offline");
      else if (hash === "#hardware") setActiveTab("hardware");
      else if (hash === "#calculadora-roi") setActiveTab("roi");
      else if (hash === "#soporte-humano") setActiveTab("soporte");
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <section
      id="tecnologia"
      className="relative bg-[#16181c] text-[#f4f4f5] border-b border-white/10"
    >
      <span
        id="seguridad"
        className="absolute -top-20 left-0 pointer-events-none"
      />
      <span
        id="edicion-ultra"
        className="absolute -top-20 left-0 pointer-events-none"
      />
      <span
        id="hardware"
        className="absolute -top-20 left-0 pointer-events-none"
      />
      <span
        id="calculadora-roi"
        className="absolute -top-20 left-0 pointer-events-none"
      />
      <span
        id="soporte-humano"
        className="absolute -top-20 left-0 pointer-events-none"
      />

      {/* Cabecera */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8">
        <div className="max-w-3xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ea580c] font-semibold mb-2">
            07 // Ingeniería, Hardware &amp; Retorno
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-white leading-tight">
            Especificaciones de hardware abierto, arquitectura local y despliegue
            asistido.
          </h2>
        </div>
      </div>

      {/* Selector en Pills */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-1.5 rounded-2xl bg-[#111214] border border-white/10 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5 min-w-max">
            {TECH_TABS.map((t) => {
              const isSelected = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex-1 px-4 py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[#ea580c] text-white font-bold shadow-sm"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white font-medium"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-80">
                    {t.code}
                  </span>
                  <span className="hidden sm:inline">{t.label}</span>
                  <span className="sm:hidden">{t.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {activeTab === "seguridad" && <SecurityTrust />}
      {activeTab === "offline" && (
        <UltraEditionShowcase onOpenModal={onOpenModal} />
      )}
      {activeTab === "hardware" && <HardwareSection />}
      {activeTab === "roi" && <RoiCalculator onOpenModal={onOpenModal} />}
      {activeTab === "soporte" && <HumanSupportSection />}
    </section>
  );
};
