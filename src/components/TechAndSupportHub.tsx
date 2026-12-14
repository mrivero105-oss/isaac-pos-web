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
      className="relative bg-white dark:bg-[#0b1120] text-[#0c1829] dark:text-slate-100 border-b border-blue-100 dark:border-slate-800 transition-colors duration-200"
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
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 pt-10 sm:pt-12 pb-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1d4ed8] dark:text-blue-400 font-semibold mb-2">
            03 // Ingeniería, Hardware &amp; Retorno
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[#0c1829] dark:text-white leading-tight">
            Hardware abierto, arquitectura local y despliegue asistido.
          </h2>
        </div>

        {/* Selector en Pills */}
        <div className="p-1 rounded-2xl bg-[#f0f7ff] dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 overflow-x-auto scrollbar-none shrink-0">
          <div className="flex items-center gap-1 min-w-max">
            {TECH_TABS.map((t) => {
              const isSelected = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[#1d4ed8] text-white font-bold shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-[#0c1829] dark:hover:text-white font-medium"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-80">
                    {t.code}
                  </span>
                  <span>{t.shortLabel}</span>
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
