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
      className="relative bg-white dark:bg-[#12151c] text-[#0e1014] dark:text-[#f4f3ee] border-b border-[#dcdad0] dark:border-white/10 transition-colors duration-200"
    >
      <span id="seguridad" className="absolute -top-20 left-0 pointer-events-none" />
      <span id="edicion-ultra" className="absolute -top-20 left-0 pointer-events-none" />
      <span id="hardware" className="absolute -top-20 left-0 pointer-events-none" />
      <span id="calculadora-roi" className="absolute -top-20 left-0 pointer-events-none" />
      <span id="soporte-humano" className="absolute -top-20 left-0 pointer-events-none" />

      {/* Cabecera Editorial Suiza */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8">
        <div className="max-w-3xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#10439f] dark:text-blue-400 font-semibold mb-2">
            Capítulo 07 · Ingeniería, Hardware &amp; Retorno
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0e1014] dark:text-white leading-tight">
            Especificaciones de hardware abierto, arquitectura local y despliegue asistido.
          </h2>
        </div>
      </div>

      {/* Selector Tabular 1px */}
      <div className="border-y border-[#dcdad0] dark:border-white/10 bg-[#f4f3ee] dark:bg-[#0b0d11]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-none">
          <div className="flex items-center divide-x divide-[#dcdad0] dark:divide-white/10 border-x border-[#dcdad0] dark:border-white/10 min-w-max">
            {TECH_TABS.map((t) => {
              const isSelected = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`px-5 py-3.5 text-xs transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[#10439f] text-white font-semibold"
                      : "text-[#52555e] dark:text-slate-400 hover:bg-white dark:hover:bg-[#151820] hover:text-[#0e1014] dark:hover:text-white font-medium"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">{t.code}</span>
                  <span className="hidden sm:inline">{t.label}</span>
                  <span className="sm:hidden">{t.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {activeTab === "seguridad" && <SecurityTrust />}
      {activeTab === "offline" && <UltraEditionShowcase onOpenModal={onOpenModal} />}
      {activeTab === "hardware" && <HardwareSection />}
      {activeTab === "roi" && <RoiCalculator onOpenModal={onOpenModal} />}
      {activeTab === "soporte" && <HumanSupportSection />}
    </section>
  );
};
