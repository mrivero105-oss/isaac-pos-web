"use client";

import React from "react";
import { IsaacPosRealTerminal } from "@/components/IsaacPosRealTerminal";

interface InteractivePosDemoProps {
  onOpenModal?: (plan?: string) => void;
}

export const InteractivePosDemo: React.FC<InteractivePosDemoProps> = ({ onOpenModal }) => {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="max-w-2xl mb-6">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[#10439f] dark:text-blue-400 font-semibold mb-1.5">
          Entorno de Demostración Interactivo
        </div>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#071226] dark:text-white tracking-tight mb-1.5">
          Prueba el flujo real de facturación y la segunda pantalla QR.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Selecciona artículos del catálogo para auditar la conversión bimonetaria automática y alterna entre la pantalla del cajero y el visor secundario del comprador.
        </p>
      </div>

      <div className="rounded-xl overflow-hidden border border-slate-300 dark:border-slate-800 shadow-[0_24px_55px_-16px_rgba(7,18,38,0.18)]">
        <IsaacPosRealTerminal isCompactHero={false} onOpenCheckoutModal={onOpenModal} />
      </div>
    </div>
  );
};
