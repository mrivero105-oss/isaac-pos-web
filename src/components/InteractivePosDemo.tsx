"use client";

import React from "react";
import { IsaacPosRealTerminal } from "@/components/IsaacPosRealTerminal";

interface InteractivePosDemoProps {
  onOpenModal?: (plan?: string) => void;
}

export const InteractivePosDemo: React.FC<InteractivePosDemoProps> = ({ onOpenModal }) => {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#dcdad0] dark:border-white/10">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#10439f] dark:text-blue-400 font-semibold mb-2">
            Capítulo 05 · Simulador Interactivo en Vivo
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0e1014] dark:text-white tracking-[-0.03em]">
            Prueba el flujo de facturación y la segunda pantalla QR aquí mismo.
          </h2>
        </div>
        <p className="text-[#52555e] dark:text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
          Selecciona artículos del catálogo para auditar la conversión bimonetaria automática a tasa BCV y alterna entre la pantalla del cajero y el visor del comprador.
        </p>
      </div>

      <div className="rounded-lg overflow-hidden border border-[#232732] shadow-[0_28px_60px_-22px_rgba(14,16,20,0.3)]">
        <IsaacPosRealTerminal isCompactHero={false} onOpenCheckoutModal={onOpenModal} />
      </div>
    </div>
  );
};
