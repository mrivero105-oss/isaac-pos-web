"use client";

import React from "react";
import { IsaacPosRealTerminal } from "@/components/IsaacPosRealTerminal";

interface InteractivePosDemoProps {
  onOpenModal?: (plan?: string) => void;
}

export const InteractivePosDemo: React.FC<InteractivePosDemoProps> = ({ onOpenModal }) => {
  return (
    <div className="px-4 sm:px-8 lg:px-12 py-10 sm:py-12">
      <div className="max-w-2xl mb-6">
        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
          Entorno de Demostración Interactivo
        </div>
        <h3 className="text-xl sm:text-2xl font-semibold text-slate-950 dark:text-white tracking-tight mb-1.5">
          Prueba el flujo real de facturación y la segunda pantalla QR.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Selecciona artículos del catálogo para auditar la conversión bimonetaria automática y alterna entre la pantalla del cajero y el visor secundario del comprador.
        </p>
      </div>

      <div className="rounded-xl overflow-hidden border border-slate-300 dark:border-slate-800 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)]">
        <IsaacPosRealTerminal isCompactHero={false} onOpenCheckoutModal={onOpenModal} />
      </div>
    </div>
  );
};
