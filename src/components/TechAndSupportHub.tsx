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
      className="relative bg-white dark:bg-[#070a10] text-[#0b0f17] dark:text-slate-100 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200"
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

      {/* Cabecera Moderna */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f8fafc] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase tracking-[0.16em] text-[#10439f] dark:text-blue-400 font-semibold mb-3">
            Capítulo 07 · Ingeniería, Hardware &amp; Retorno
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-[#0b0f17] dark:text-white leading-tight">
            Especificaciones de hardware abierto, arquitectura local y despliegue
            asistido.
          </h2>
        </div>
      </div>

      {/* Selector en Pills Moderno */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-1.5 rounded-2xl bg-[#f8fafc] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto scrollbar-none">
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
                      ? "bg-[#10439f] dark:bg-blue-600 text-white font-semibold shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-[#0b0f17] dark:hover:text-white font-medium"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">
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
