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
    label: "Arqueo Ciego & Control",
    shortLabel: "Arqueo Ciego",
  },
  {
    id: "offline",
    code: "02",
    label: "Motor SQLite Offline",
    shortLabel: "Motor Offline",
  },
  {
    id: "hardware",
    code: "03",
    label: "Periféricos & Hardware",
    shortLabel: "Hardware",
  },
  {
    id: "roi",
    code: "04",
    label: "Proyección Financiera",
    shortLabel: "Retorno ROI",
  },
  {
    id: "soporte",
    code: "05",
    label: "Despliegue & Soporte",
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
      className="relative border-b border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0b0e14] transition-colors duration-200"
    >
      <span id="seguridad" className="absolute -top-20 left-0 pointer-events-none" />
      <span id="edicion-ultra" className="absolute -top-20 left-0 pointer-events-none" />
      <span id="hardware" className="absolute -top-20 left-0 pointer-events-none" />
      <span id="calculadora-roi" className="absolute -top-20 left-0 pointer-events-none" />
      <span id="soporte-humano" className="absolute -top-20 left-0 pointer-events-none" />

      {/* Cabecera Editorial de Sección 03 */}
      <div className="px-4 sm:px-8 lg:px-12 pt-14 sm:pt-16 pb-6">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-2">
            03 / Infraestructura & Operaciones
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-slate-950 dark:text-white">
            Ingeniería local, compatibilidad universal y puesta en marcha asistida.
          </h2>
        </div>
      </div>

      {/* Barra de Pestañas Corporativa con Indicador Inferior */}
      <div className="px-4 sm:px-8 lg:px-12 border-b border-slate-200/90 dark:border-slate-800/90 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-6 min-w-max">
          {TECH_TABS.map((t) => {
            const isSelected = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`py-3.5 text-xs border-b-2 transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? "border-slate-950 dark:border-white text-slate-950 dark:text-white font-semibold"
                    : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium"
                }`}
              >
                <span className="font-mono text-[10px] opacity-60">{t.code}</span>
                <span className="hidden sm:inline">{t.label}</span>
                <span className="sm:hidden">{t.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contenido de la Pestaña Activa */}
      {activeTab === "seguridad" && <SecurityTrust />}
      {activeTab === "offline" && <UltraEditionShowcase onOpenModal={onOpenModal} />}
      {activeTab === "hardware" && <HardwareSection />}
      {activeTab === "roi" && <RoiCalculator onOpenModal={onOpenModal} />}
      {activeTab === "soporte" && <HumanSupportSection />}
    </section>
  );
};
