"use client";

import React, { useState, useEffect } from "react";
import { RealSystemShowcase } from "@/components/RealSystemShowcase";
import { IndustrySolutions } from "@/components/IndustrySolutions";
import { InteractivePosDemo } from "@/components/InteractivePosDemo";

interface ProductAndIndustryHubProps {
  onOpenModal: (plan?: string) => void;
}

export const ProductAndIndustryHub: React.FC<ProductAndIndustryHubProps> = ({
  onOpenModal,
}) => {
  const [activeView, setActiveView] = useState<"modules" | "industries" | "simulator">("modules");

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === "#rubros") {
        setActiveView("industries");
      } else if (hash === "#simulador") {
        setActiveView("simulator");
      } else if (hash === "#sistema-real") {
        setActiveView("modules");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <section
      id="sistema-real"
      className="relative border-b border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0b0e14] transition-colors duration-200"
    >
      <span id="rubros" className="absolute -top-20 left-0 pointer-events-none" />
      <span id="simulador" className="absolute -top-20 left-0 pointer-events-none" />

      {/* Cabecera Editorial de Sección 01 */}
      <div className="px-4 sm:px-8 lg:px-12 pt-14 sm:pt-16 pb-8 border-b border-slate-200/80 dark:border-slate-800/80 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-2">
            01 / Arquitectura Funcional
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-slate-950 dark:text-white">
            Operación unificada de mostrador, almacén y auditoría gerencial.
          </h2>
        </div>

        {/* Selector Segmentado Sobrio */}
        <div className="inline-flex flex-wrap p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setActiveView("modules")}
            className={`px-3.5 py-2 rounded-md text-xs font-medium transition-all cursor-pointer ${
              activeView === "modules"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-2xs font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
            }`}
          >
            Módulos del Sistema (13)
          </button>

          <button
            type="button"
            onClick={() => setActiveView("industries")}
            className={`px-3.5 py-2 rounded-md text-xs font-medium transition-all cursor-pointer ${
              activeView === "industries"
                ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-2xs font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
            }`}
          >
            Soluciones por Sector
          </button>

          <button
            type="button"
            onClick={() => setActiveView("simulator")}
            className={`px-3.5 py-2 rounded-md text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
              activeView === "simulator"
                ? "bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-2xs font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
            <span>Terminal Interactiva</span>
          </button>
        </div>
      </div>

      {/* Vista Activa */}
      {activeView === "modules" && <RealSystemShowcase />}
      {activeView === "industries" && <IndustrySolutions onOpenModal={onOpenModal} />}
      {activeView === "simulator" && <InteractivePosDemo onOpenModal={onOpenModal} />}
    </section>
  );
};
