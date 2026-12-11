"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play, Maximize2, X, ArrowDown } from "lucide-react";
import { useBcvRate } from "@/lib/useBcvRate";

interface HeroProps {
  onOpenModal: (plan?: string) => void;
  onOpenAiChat?: () => void;
  onOpenVideoDemo?: () => void;
}

type StageView = "pos" | "visor" | "arqueo";

const STAGE_VIEWS: {
  id: StageView;
  code: string;
  label: string;
  subtitle: string;
  image: string;
  caption: string;
}[] = [
  {
    id: "pos",
    code: "01",
    label: "Terminal Cajero",
    subtitle: "PostgreSQL 16 Local · Facturación Bimonetaria USD / Bs",
    image: "/real-system/v24_pos_terminal.png?v=20261117",
    caption: "Despacho láser continuo, catálogo táctil y cobro mixto instantáneo.",
  },
  {
    id: "visor",
    code: "02",
    label: "Visor Cliente QR",
    subtitle: "Segunda Pantalla HDMI / Red · QR Pago Móvil & Binance Pay",
    image: "/real-system/v24_visor_cliente_qr.png?v=20261117",
    caption: "El comprador audita su cuenta en vivo y escanea el monto exacto en Bs.",
  },
  {
    id: "arqueo",
    code: "03",
    label: "Arqueo Ciego",
    subtitle: "Cierre Correlativo X / Z · Declaración Física Anti-Faltantes",
    image: "/real-system/v24_control_caja_arqueo.png?v=20261117",
    caption: "Conteo por denominación de billetes sin revelar el saldo del sistema.",
  },
];

export const Hero: React.FC<HeroProps> = ({
  onOpenModal,
  onOpenVideoDemo,
}) => {
  const [activeView, setActiveView] = useState<StageView>("pos");
  const [isZoomed, setIsZoomed] = useState(false);
  const { rate: rateValue, isLive: isBcvLive } = useBcvRate();

  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsZoomed(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isZoomed]);

  const currentStage =
    STAGE_VIEWS.find((v) => v.id === activeView) || STAGE_VIEWS[0];

  return (
    <section className="relative pt-16 bg-[#f4f3ee] dark:bg-[#0b0d11] text-[#0e1014] dark:text-[#f4f3ee] border-b border-[#dcdad0] dark:border-white/10 transition-colors duration-200">
      {/* Banda Superior de Especificación Suiza */}
      <div className="border-b border-[#dcdad0] dark:border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#52555e] dark:text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#10439f] dark:bg-blue-500" />
            <span>Isaac POS · Edición Ultra V24.04</span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span>PostgreSQL 16 Offline</span>
            <span className="text-[#dcdad0] dark:text-white/15">/</span>
            <span>Fiscales SENIAT</span>
            <span className="text-[#dcdad0] dark:text-white/15">/</span>
            <span>Suite ERP &amp; Bot IA</span>
          </div>
        </div>
      </div>

      {/* Composición Monumental Centrada (Estilo Editorial Suizo / Hardware) */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-12">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.04em] leading-[0.98] text-[#0e1014] dark:text-white">
            Ingeniería de punto de venta{" "}
            <span className="text-[#10439f] dark:text-blue-400">
              que nunca detiene tu caja.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#52555e] dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Sistema POS y ERP sobre motor local <strong className="font-semibold text-[#0e1014] dark:text-white">PostgreSQL 16</strong> (con app Android offline-first). Factura en USD y Bolívares a tasa oficial BCV, imprime en máquinas fiscales SENIAT, proyecta QR de Pago Móvil en segunda pantalla y blinda tus cierres con arqueo ciego.
          </p>

          {/* Barra de Acciones Ejecutivas */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenModal("demo_gratis")}
              className="px-6 py-3.5 rounded-sm bg-[#10439f] hover:bg-[#0c3582] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Agendar demostración 1 a 1</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            {onOpenVideoDemo && (
              <button
                type="button"
                onClick={onOpenVideoDemo}
                className="px-6 py-3.5 rounded-sm bg-white dark:bg-[#12151c] hover:bg-[#eae8e0] dark:hover:bg-[#1a1e28] border border-[#dcdad0] dark:border-white/15 text-[#0e1014] dark:text-white font-medium text-sm transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current text-[#10439f] dark:text-blue-400 shrink-0" />
                <span>Recorrido técnico (40s)</span>
              </button>
            )}

            <a
              href="#simulador"
              className="px-4 py-3.5 text-sm font-medium text-[#52555e] dark:text-slate-300 hover:text-[#10439f] dark:hover:text-blue-400 transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <span>Probar terminal en vivo</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-mono text-[#52555e] dark:text-slate-400">
            <span>Cero comisiones por venta</span>
            <span className="text-[#dcdad0] dark:text-white/20">·</span>
            <a
              href="#precios"
              className="text-[#0e1014] dark:text-slate-200 underline underline-offset-4 decoration-[#10439f]/40 hover:decoration-[#10439f] transition-colors"
            >
              Suscripción desde $12/mes o Licencia Perpetua $199
            </a>
          </div>
        </div>

        {/* Chasis Hardware Full-Width con Captura Real del Sistema */}
        <div className="mt-10 sm:mt-12">
          <div className="rounded-lg bg-[#0e1014] text-white border border-[#232732] shadow-[0_32px_70px_-24px_rgba(14,16,20,0.45)] overflow-hidden">
            {/* Barra de Instrumento Superior */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-3 bg-[#14171f] border-b border-white/10">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                {STAGE_VIEWS.map((view) => {
                  const isSelected = activeView === view.id;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setActiveView(view.id)}
                      className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? "bg-[#10439f] text-white font-semibold"
                          : "text-slate-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-75">{view.code}</span>
                      <span>{view.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 tabular-nums">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isBcvLive ? "bg-emerald-400" : "bg-amber-400"
                    }`}
                  />
                  BCV: Bs. {rateValue ? rateValue.toFixed(2) : "—"}
                </span>
                <button
                  type="button"
                  onClick={() => setIsZoomed(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-white/15 hover:border-white/30 text-slate-200 hover:text-white transition-colors cursor-pointer"
                  title="Inspeccionar captura en pantalla completa"
                  aria-label="Ampliar captura del sistema"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span className="hidden sm:inline">Inspeccionar 1:1</span>
                </button>
              </div>
            </div>

            {/* Pantalla Real del Sistema */}
            <div
              onClick={() => setIsZoomed(true)}
              className="relative bg-[#090b0e] cursor-zoom-in overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={{ opacity: 0.4, scale: 0.995 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <Image
                    src={currentStage.image}
                    alt={`Isaac POS V24.04 - ${currentStage.label}`}
                    width={1024}
                    height={551}
                    unoptimized
                    priority
                    className="w-full h-auto object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pie Técnico de Consola */}
            <div className="px-4 sm:px-5 py-3 bg-[#14171f] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px]">
              <span className="font-mono text-blue-300 uppercase tracking-wider text-[10px]">
                {currentStage.subtitle}
              </span>
              <span className="text-slate-400">{currentStage.caption}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Regla Suiza de 4 Especificaciones Auditadas (1px Architectural Grid) */}
      <div className="border-t border-[#dcdad0] dark:border-white/10 bg-white dark:bg-[#12151c]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#dcdad0] dark:divide-white/10">
          <div className="px-5 sm:px-8 py-6">
            <div className="text-xl sm:text-2xl font-bold font-mono text-[#0e1014] dark:text-white tabular-nums tracking-tight">
              &lt; 2.0 seg
            </div>
            <div className="text-xs font-semibold text-[#10439f] dark:text-blue-400 mt-1">
              Velocidad de despacho
            </div>
            <p className="text-xs text-[#52555e] dark:text-slate-400 mt-1 leading-snug">
              Lectura láser continua y cobro mixto USD / Bs en el mismo ticket.
            </p>
          </div>

          <div className="px-5 sm:px-8 py-6">
            <div className="text-xl sm:text-2xl font-bold font-mono text-[#0e1014] dark:text-white tracking-tight">
              PostgreSQL 16
            </div>
            <div className="text-xs font-semibold text-[#10439f] dark:text-blue-400 mt-1">
              Autonomía offline LAN
            </div>
            <p className="text-xs text-[#52555e] dark:text-slate-400 mt-1 leading-snug">
              Servidor local Windows 10/11 64-bit y cajas Android SQLite WAL.
            </p>
          </div>

          <div className="px-5 sm:px-8 py-6 border-t lg:border-t-0 border-[#dcdad0] dark:border-white/10">
            <div className="text-xl sm:text-2xl font-bold font-mono text-[#0e1014] dark:text-white tracking-tight">
              SENIAT + IGTF
            </div>
            <div className="text-xs font-semibold text-[#10439f] dark:text-blue-400 mt-1">
              Máquinas fiscales y ESC/POS
            </div>
            <p className="text-xs text-[#52555e] dark:text-slate-400 mt-1 leading-snug">
              Driver directo HKA, Bixolon, Custom, BMC, Dascom y Aclas.
            </p>
          </div>

          <div className="px-5 sm:px-8 py-6 border-t lg:border-t-0 border-[#dcdad0] dark:border-white/10">
            <div className="text-xl sm:text-2xl font-bold font-mono text-[#0e1014] dark:text-white tracking-tight">
              Corte X / Z
            </div>
            <div className="text-xs font-semibold text-[#10439f] dark:text-blue-400 mt-1">
              Arqueo ciego de caja
            </div>
            <p className="text-xs text-[#52555e] dark:text-slate-400 mt-1 leading-snug">
              Declaración física por denominación sin exponer el saldo teórico.
            </p>
          </div>
        </div>
      </div>

      {/* Modal de Inspección 1:1 */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-[#090b0e]/92 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center animate-fadeIn"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] overflow-auto rounded-lg border border-white/15 bg-[#0e1014] p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-xs font-mono text-slate-300 mb-2">
              <span>
                Isaac POS V24.04 · {currentStage.label} ({currentStage.subtitle})
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded-sm hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Cerrar vista ampliada"
              >
                <span>Cerrar [ESC]</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <Image
              src={currentStage.image}
              alt={`Isaac POS V24.04 - ${currentStage.label}`}
              width={1024}
              height={551}
              unoptimized
              className="w-full h-auto rounded-sm"
            />
          </div>
        </div>
      )}
    </section>
  );
};
