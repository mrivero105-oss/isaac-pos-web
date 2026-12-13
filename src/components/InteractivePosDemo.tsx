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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 mb-8 border-b border-white/10">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#60a5fa] font-semibold">
            05 // Simulación Interactiva Real
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white leading-tight">
            Opera el Terminal Cajero ahora mismo desde tu navegador.
          </h2>
        </div>

        <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3">
          <p className="text-xs sm:text-sm text-zinc-400 lg:text-right leading-relaxed">
            Escanea o selecciona artículos del catálogo, verifica la conversión
            automática a bolívares con la tasa BCV en vivo y ejecuta cobros
            mixtos.
          </p>
          {onOpenModal && (
            <button
              type="button"
              onClick={() => onOpenModal("demo_gratis")}
              className="px-4 py-2 rounded-xl border border-white/15 bg-[#1c1e22] hover:border-[#2563eb] text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
            >
              Instalar en mi PC (Demo Guiada)
            </button>
          )}
        </div>
      </div>

      {/* Marco Contenedor del Simulador Interactivo */}
      <div className="rounded-2xl border border-white/10 bg-[#111214] shadow-2xl overflow-hidden">
        <IsaacPosRealTerminal />
      </div>
    </div>
  );
};
