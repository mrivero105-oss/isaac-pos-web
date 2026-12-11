"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Play,
  Maximize2,
  X,
  ArrowDown,
  ShieldCheck,
  Database,
  Printer,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { useBcvRate } from "@/lib/useBcvRate";
import {
  LiveCustomerDisplayPanel,
  LiveBlindAuditPanel,
} from "./LiveHardwareShowcase";

interface HeroProps {
  onOpenModal: (plan?: string) => void;
  onOpenAiChat?: () => void;
  onOpenVideoDemo?: () => void;
}

type StageView = "pos" | "visor" | "arqueo";

const STAGE_TABS: {
  id: StageView;
  code: string;
  label: string;
  badge: string;
  caption: string;
}[] = [
  {
    id: "pos",
    code: "01",
    label: "Terminal Cajero",
    badge: "PostgreSQL 16 Local · USD / Bs",
    caption: "Despacho láser continuo, catálogo táctil y cobro mixto instantáneo.",
  },
  {
    id: "visor",
    code: "02",
    label: "Visor Cliente QR",
    badge: "Segunda Pantalla HDMI · Vector HD",
    caption: "El comprador audita su cuenta en vivo y escanea QR Pago Móvil o Binance.",
  },
  {
    id: "arqueo",
    code: "03",
    label: "Arqueo Ciego",
    badge: "Simulador Vivo · Cierre X / Z",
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
    STAGE_TABS.find((v) => v.id === activeView) || STAGE_TABS[0];

  const metrics = [
    {
      value: "< 1.8 seg",
      label: "Velocidad de despacho",
      detail: "Lectura láser continua y cobro mixto sin demoras.",
    },
    {
      value: "100% Local",
      label: "Continuidad offline",
      detail: "PostgreSQL 16 local y SQLite WAL en cajas Android.",
    },
    {
      value: "USD / Bs.",
      label: "Paridad oficial BCV",
      detail: "Conversión en pantalla, visor QR y comprobante.",
    },
    {
      value: "Corte X / Z",
      label: "Arqueo ciego de caja",
      detail: "Declaración física de billetes sin saldo visible.",
    },
  ];

  return (
    <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 bg-gradient-to-b from-white via-[#f8fafc] to-white dark:from-[#070a10] dark:via-[#0b0f17] dark:to-[#070a10] text-[#0b0f17] dark:text-slate-100 border-b border-slate-200/80 dark:border-slate-800/80 overflow-hidden transition-colors duration-200">
      {/* Brillo sutil superior (luz blanca corporativa sin ruido) */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] bg-gradient-to-b from-[#10439f]/[0.06] to-transparent dark:from-blue-500/[0.08] blur-3xl"
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera Monumental Centrada */}
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs text-[11px] font-mono uppercase tracking-[0.14em] text-slate-600 dark:text-slate-300">
            <span className="w-2 h-2 rounded-full bg-[#10439f] dark:bg-blue-400" />
            <span>Isaac POS · Edición Ultra V24.04</span>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
            <span className="hidden sm:inline text-[#10439f] dark:text-blue-400 font-semibold">
              PostgreSQL 16 + SENIAT
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-[-0.035em] leading-[1.03] text-[#0b0f17] dark:text-white">
            Ingeniería de punto de venta{" "}
            <span className="text-[#10439f] dark:text-blue-400">
              que nunca detiene tu caja.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Plataforma POS y ERP sobre motor local PostgreSQL 16 (con app Android
            offline-first). Factura en dólares y bolívares a tasa oficial BCV,
            imprime en térmicas ESC/POS o máquinas fiscales SENIAT, proyecta QR
            en segunda pantalla y blinda tus cierres con arqueo ciego.
          </p>

          {/* Acciones Principales */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal("demo_gratis")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#10439f] hover:bg-[#0d3784] dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-[#10439f]/20 transition-all"
            >
              <span>Agendar demostración guiada</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {onOpenVideoDemo && (
              <button
                type="button"
                onClick={onOpenVideoDemo}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-sm font-semibold text-[#0b0f17] dark:text-white shadow-xs transition-all"
              >
                <Play className="w-4 h-4 fill-current text-[#10439f] dark:text-blue-400" />
                <span>Recorrido técnico (40s)</span>
              </button>
            )}

            <a
              href="#simulador"
              className="inline-flex items-center gap-1.5 px-4 py-3.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#10439f] dark:hover:text-blue-400 transition-colors"
            >
              <span>Probar terminal</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-[12px] font-mono text-slate-500 dark:text-slate-400">
            Cero comisiones por venta · Desde $12/mes o Licencia Perpetua $199
          </p>
        </div>

        {/* Escenario Interactivo Principal (100% nítido: 720px max captura + paneles vectoriales HD) */}
        <div className="mt-10 sm:mt-12 max-w-[1160px] mx-auto">
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0b0f17] shadow-[0_24px_64px_-16px_rgba(11,15,23,0.12)] dark:shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)] overflow-hidden">
            {/* Barra superior de selección */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-[#f8fafc] dark:bg-slate-900/60">
              <div className="flex flex-wrap items-center gap-1.5">
                {STAGE_TABS.map((tab) => {
                  const isActive = tab.id === activeView;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveView(tab.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
                        isActive
                          ? "bg-[#0b0f17] dark:bg-blue-600 text-white shadow-xs"
                          : "text-slate-600 dark:text-slate-400 hover:text-[#0b0f17] dark:hover:text-white hover:bg-white dark:hover:bg-slate-800"
                      }`}
                    >
                      <span className="font-mono opacity-65">{tab.code}</span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isBcvLive ? "bg-emerald-500" : "bg-amber-500"
                    }`}
                  />
                  <span>BCV EN VIVO: Bs. {rateValue.toFixed(2)}</span>
                </div>
                {activeView === "pos" && (
                  <button
                    type="button"
                    onClick={() => setIsZoomed(true)}
                    aria-label="Ampliar captura del terminal a tamaño real"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#10439f] dark:hover:text-blue-400 transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Ampliar 1:1</span>
                  </button>
                )}
              </div>
            </div>

            {/* Contenido del Escenario */}
            <AnimatePresence mode="wait">
              {activeView === "pos" && (
                <motion.div
                  key="pos"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 p-4 sm:p-6 bg-[#f8fafc]/60 dark:bg-[#080b11]"
                >
                  {/* Captura Real acotada a <= 720px para máxima nitidez (0 upscaling) */}
                  <div className="lg:col-span-8">
                    <div
                      onClick={() => setIsZoomed(true)}
                      className="group relative max-w-[730px] mx-auto rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-[#0b0f17] shadow-lg cursor-zoom-in"
                    >
                      <Image
                        src="/real-system/v24_pos_terminal.png?v=20261117"
                        alt="Terminal Cajero Isaac POS Edición Ultra V24.04"
                        width={1024}
                        height={551}
                        priority
                        unoptimized
                        className="w-full h-auto block"
                      />
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#0b0f17]/90 text-white text-[11px] font-medium flex items-center gap-1.5 shadow-md">
                        <Maximize2 className="w-3 h-3" />
                        <span>Ver detalle 1024px</span>
                      </div>
                    </div>
                  </div>

                  {/* Panel Lateral HD Nativo (reemplaza estirar la captura a 1280px) */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#10439f] dark:text-blue-400 font-semibold">
                          Telemetría del Núcleo
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          ONLINE / OFFLINE
                        </span>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                          <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                            <Database className="w-3.5 h-3.5 text-[#10439f] dark:text-blue-400" />
                            Motor SQL
                          </span>
                          <span className="font-mono font-semibold">
                            PostgreSQL 16
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                          <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                            <Zap className="w-3.5 h-3.5 text-amber-500" />
                            Tasa Oficial
                          </span>
                          <span className="font-mono font-semibold tabular-nums">
                            Bs. {rateValue.toFixed(2)} / $
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                          <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                            <Printer className="w-3.5 h-3.5 text-emerald-500" />
                            Fiscales
                          </span>
                          <span className="font-mono font-semibold">
                            Bixolon / HKA / ESC
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                          <span className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                            Cierre
                          </span>
                          <span className="font-mono font-semibold">
                            Arqueo Ciego X/Z
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2 shadow-xs">
                      <p className="text-xs font-semibold text-[#0b0f17] dark:text-white">
                        Lo que el cajero hace en 1 pantalla:
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>Escanea código o pesa en balanza USB</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>Cobra mixto ($ + Bs + Pago Móvil + Biopago)</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>Emite comprobante sin depender de internet</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeView === "visor" && (
                <motion.div
                  key="visor"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="p-4 sm:p-6 bg-[#f8fafc] dark:bg-[#080b11]"
                >
                  <LiveCustomerDisplayPanel initialTab="qr" />
                </motion.div>
              )}

              {activeView === "arqueo" && (
                <motion.div
                  key="arqueo"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="p-4 sm:p-6 bg-[#070a10]"
                >
                  <LiveBlindAuditPanel />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pie descriptivo del Escenario */}
            <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b0f17] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-700 dark:text-slate-300 font-semibold">
                {currentStage.badge}
              </span>
              <span>{currentStage.caption}</span>
            </div>
          </div>
        </div>

        {/* Cinta de 4 Métricas Clave en tarjetas limpias */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-[#0b0f17] dark:text-white">
                {m.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#10439f] dark:text-blue-400">
                {m.label}
              </div>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {m.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Ampliación 1:1 (Resolución nativa max 1024px) */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-[#070a10]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative max-w-[1024px] w-full rounded-2xl bg-[#0b0f17] border border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 text-xs text-slate-300">
              <span className="font-mono">
                Terminal Cajero · Resolución Original 1024×551px
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <Image
              src="/real-system/v24_pos_terminal.png?v=20261117"
              alt="Terminal Cajero Isaac POS detalle original"
              width={1024}
              height={551}
              unoptimized
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}
    </section>
  );
};
