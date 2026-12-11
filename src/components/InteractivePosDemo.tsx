"use client";

import React from "react";
import { IsaacPosRealTerminal } from "@/components/IsaacPosRealTerminal";

interface InteractivePosDemoProps {
  onOpenModal?: (plan?: string) => void;
}

export const InteractivePosDemo: React.FC<InteractivePosDemoProps> = ({
  onOpenModal,
}) => {
  return (
    <div className="py-16 sm:py-24 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 mb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f8fafc] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase tracking-[0.16em] text-[#10439f] dark:text-blue-400 font-semibold">
            Capítulo 05 · Simulación Interactiva Real
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0b0f17] dark:text-white leading-tight">
            Opera el Terminal Cajero ahora mismo desde tu navegador.
          </h2>
        </div>

        <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 lg:text-right leading-relaxed">
            Escanea o selecciona artículos del catálogo, verifica la conversión
            automática a bolívares con la tasa BCV en vivo y ejecuta cobros
            mixtos.
          </p>
          {onOpenModal && (
            <button
              type="button"
              onClick={() => onOpenModal("demo_gratis")}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#10439f] text-xs font-semibold text-[#0b0f17] dark:text-white transition-colors cursor-pointer shrink-0 shadow-xs"
            >
              Instalar en mi PC (Demo Guiada)
            </button>
          )}
        </div>
      </div>

      {/* Marco Contenedor del Simulador Interactivo */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#0b0f17] shadow-[0_28px_70px_-20px_rgba(11,15,23,0.22)] dark:shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65)] overflow-hidden">
        <IsaacPosRealTerminal />
      </div>
    </div>
  );
};
