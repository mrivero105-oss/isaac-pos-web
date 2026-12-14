"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { MonitorPlay, ArrowRight, X, Loader2 } from "lucide-react";

const IsaacPosRealTerminal = dynamic(
  () =>
    import("@/components/IsaacPosRealTerminal").then(
      (m) => m.IsaacPosRealTerminal
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-col items-center justify-center py-24 gap-3 text-zinc-400 font-mono text-xs">
        <Loader2 className="w-6 h-6 text-[#2563eb] animate-spin" />
        <span>Cargando Terminal Cajero interactiva...</span>
      </div>
    ),
  }
);

interface InteractivePosDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCheckoutModal?: (plan?: string) => void;
}

export const InteractivePosDemoModal: React.FC<
  InteractivePosDemoModalProps
> = ({ isOpen, onClose, onOpenCheckoutModal }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111214]/92 backdrop-blur-md p-2 sm:p-5 flex items-center justify-center animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1380px] max-h-[94vh] flex flex-col rounded-2xl bg-[#111214] border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-3 bg-[#1c1e22] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs font-semibold text-white">
              Simulador Interactivo · Terminal Cajero Isaac POS V24.04
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {onOpenCheckoutModal && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCheckoutModal("demo_gratis");
                }}
                className="px-3.5 py-1.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Instalar en mi PC
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-[#111214] text-xs font-mono text-zinc-300 hover:text-white cursor-pointer"
            >
              <span>Cerrar [ESC]</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#0b0c0e]">
          <IsaacPosRealTerminal />
        </div>
      </div>
    </div>
  );
};

interface InteractivePosDemoProps {
  onOpenModal?: (plan?: string) => void;
  onOpenTerminal?: () => void;
}

export const InteractivePosDemo: React.FC<InteractivePosDemoProps> = ({
  onOpenModal,
  onOpenTerminal,
}) => {
  return (
    <div id="simulador" className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 pt-4 pb-0">
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-sm">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#1d4ed8] dark:text-blue-400 font-semibold">
            <MonitorPlay className="w-3.5 h-3.5" />
            <span>Terminal Interactiva en Vivo</span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#0c1829] dark:text-white tracking-tight">
            ¿Quieres operar la caja bimonetaria directamente en tu navegador?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Escanea artículos del catálogo, prueba la tasa BCV en vivo y ejecuta
            cobros mixtos sin saturar la pantalla principal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {onOpenTerminal && (
            <button
              type="button"
              onClick={onOpenTerminal}
              className="px-5 py-3 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <span>Abrir Terminal en Vivo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
          {onOpenModal && (
            <button
              type="button"
              onClick={() => onOpenModal("demo_gratis")}
              className="px-4 py-3 rounded-xl border border-blue-200 dark:border-slate-700 bg-[#f0f7ff] dark:bg-slate-800 hover:border-[#1d4ed8] text-xs font-semibold text-[#0c1829] dark:text-white transition-colors cursor-pointer"
            >
              Agendar Demo Guiada
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
