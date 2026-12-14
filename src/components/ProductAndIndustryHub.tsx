"use client";

import React, { useState, useEffect } from "react";
import { Layers, Building2 } from "lucide-react";
import { RealSystemShowcase } from "@/components/RealSystemShowcase";
import { IndustrySolutions } from "@/components/IndustrySolutions";
import { InteractivePosDemo } from "@/components/InteractivePosDemo";

interface ProductAndIndustryHubProps {
  onOpenModal: (plan?: string) => void;
  onOpenTerminal?: () => void;
}

export const ProductAndIndustryHub: React.FC<ProductAndIndustryHubProps> = ({
  onOpenModal,
  onOpenTerminal,
}) => {
  const [hubTab, setHubTab] = useState<"modulos" | "rubros">("modulos");

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#rubros") {
        setHubTab("rubros");
      } else if (window.location.hash === "#sistema-real") {
        setHubTab("modulos");
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <section
      id="sistema-real"
      className="relative bg-[#f0f7ff]/65 dark:bg-[#0f172a] border-b border-blue-100 dark:border-slate-800 text-[#0c1829] dark:text-slate-100 py-10 sm:py-12 transition-colors duration-200"
    >
      <span
        id="rubros"
        className="absolute -top-20 left-0 pointer-events-none"
      />

      {/* Cabecera Compacta + Switch Módulos / Rubros */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 pb-5 border-b border-blue-200/70 dark:border-slate-800 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1d4ed8] dark:text-blue-400 font-semibold mb-2">
            01 // Arquitectura Operativa &amp; Rubros
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.03em] text-[#0c1829] dark:text-white leading-tight">
            {hubTab === "modulos"
              ? "Explora cada módulo del sistema real y su suite ERP."
              : "Configurado para la realidad física de tu mostrador."}
          </h2>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 shadow-xs self-start lg:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setHubTab("modulos")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-all cursor-pointer ${
              hubTab === "modulos"
                ? "bg-[#1d4ed8] text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-[#0c1829] dark:hover:text-white"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Módulos &amp; ERP (13+)</span>
          </button>
          <button
            type="button"
            onClick={() => setHubTab("rubros")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-all cursor-pointer ${
              hubTab === "rubros"
                ? "bg-[#1d4ed8] text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-[#0c1829] dark:hover:text-white"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Por Rubro Comercial</span>
          </button>
        </div>
      </div>

      {/* Contenido Dinámico Unificado */}
      {hubTab === "modulos" ? (
        <RealSystemShowcase />
      ) : (
        <IndustrySolutions onOpenModal={onOpenModal} />
      )}

      {/* Franja Ejecutiva Compacta del Simulador Terminal */}
      <InteractivePosDemo
        onOpenModal={onOpenModal}
        onOpenTerminal={onOpenTerminal}
      />
    </section>
  );
};
