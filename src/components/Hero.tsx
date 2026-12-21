"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Play,
  Maximize2,
  X,
  ShieldCheck,
  Database,
  Printer,
  Zap,
  CheckCircle2,
  MonitorPlay,
} from "lucide-react";
import { useBcvRate } from "@/lib/useBcvRate";
import { CHRISTMAS_PROMO, usePromoStatus } from "@/lib/usePromoStatus";
import { formatUsd, getPlanPricing } from "@/lib/promo";
import {
  LiveCustomerDisplayPanel,
  LiveBlindAuditPanel,
} from "./LiveHardwareShowcase";

interface HeroProps {
  onOpenModal: (plan?: string) => void;
  onOpenAiChat?: () => void;
  onOpenVideoDemo?: () => void;
  onOpenTerminal?: () => void;
}

type StageView = "pos" | "visor" | "arqueo" | "estres";
type LoadLevel = 1 | 3 | 5;

const CARBON_LOAD_PROFILES: Record<
  LoadLevel,
  {
    badge: string;
    cajas: string;
    planTag: string;
    latency: string;
    throughput: string;
    bar1: string;
    bar2: string;
    bar3: string;
    statusLabel: string;
  }
> = {
  1: {
    badge: "Normal (1x)",
    cajas: "01 CAJA",
    planTag: "Plan Emprendedor / Base",
    latency: "180 ms",
    throughput: "180 / HR",
    bar1: "30%",
    bar2: "18%",
    bar3: "32%",
    statusLabel: "ESTABLE",
  },
  3: {
    badge: "Quincena (3x)",
    cajas: "03 CAJAS",
    planTag: "Plan Profesional LAN",
    latency: "195 ms",
    throughput: "540 / HR",
    bar1: "65%",
    bar2: "22%",
    bar3: "68%",
    statusLabel: "SIN COLAS",
  },
  5: {
    badge: "Extremo (5x)",
    cajas: "08+ CAJAS",
    planTag: "Multi-Caja LAN PGSQL 16",
    latency: "210 ms",
    throughput: "920 / HR",
    bar1: "100%",
    bar2: "26%",
    bar3: "96%",
    statusLabel: "FLUIDO",
  },
};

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
    caption:
      "Despacho láser continuo, catálogo táctil y cobro mixto instantáneo.",
  },
  {
    id: "visor",
    code: "02",
    label: "Visor Cliente QR",
    badge: "Segunda Pantalla HDMI · Vector HD",
    caption:
      "El comprador audita su cuenta en vivo y escanea QR Pago Móvil o Binance.",
  },
  {
    id: "arqueo",
    code: "03",
    label: "Arqueo Ciego",
    badge: "Simulador Vivo · Cierre X / Z",
    caption:
      "Conteo por denominación de billetes sin revelar el saldo del sistema.",
  },
  {
    id: "estres",
    code: "04",
    label: "Carga Hora Pico",
    badge: "Simulación referencial en LAN local (PGSQL 16)",
    caption:
      "Cero congelamientos en quincenas o cierre de mes: procesa localmente sin depender de internet.",
  },
];

export const Hero: React.FC<HeroProps> = ({
  onOpenModal,
  onOpenVideoDemo,
  onOpenTerminal,
}) => {
  const [activeView, setActiveView] = useState<StageView>("pos");
  const [isZoomed, setIsZoomed] = useState(false);
  const [loadLevel, setLoadLevel] = useState<LoadLevel>(3);
  const { rate: rateValue, isLive: isBcvLive } = useBcvRate();
  const { isActive: promoActive } = usePromoStatus();
  const pcPlan = getPlanPricing("vitalicia", promoActive ? 0 : Number.MAX_SAFE_INTEGER);
  const comboPlan = getPlanPricing("vitalicia_android", promoActive ? 0 : Number.MAX_SAFE_INTEGER);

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
  const currentLoad = CARBON_LOAD_PROFILES[loadLevel];

  return (
    <section className="relative pt-32 sm:pt-[8.25rem] pb-10 sm:pb-12 ice-surface text-[#0c1829] dark:text-slate-100 border-b border-blue-100 dark:border-slate-800 overflow-hidden">
      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* LAYOUT PANORÁMICO SPLIT: Izquierda Propuesta + Telemetría | Derecha Escenario Interactivo */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-start">
          {/* COLUMNA IZQUIERDA (4 cols) */}
          <div className="xl:col-span-4 space-y-5 pt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0f7ff] dark:bg-slate-900 border border-blue-200/80 dark:border-slate-700 font-mono text-[11px] uppercase tracking-[0.16em] text-[#1d4ed8] dark:text-blue-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
              <span>Alto Volumen · Comercios &amp; Cadenas</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl xl:text-[2.85rem] 2xl:text-[3.3rem] font-bold tracking-[-0.03em] leading-[1.04] text-[#0c1829] dark:text-white">
              Construido para acelerar{" "}
              <span className="text-[#1d4ed8] dark:text-blue-400">
                cuando tu tienda está al límite.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Sistema POS y ERP sobre{" "}
              <strong className="text-[#0c1829] dark:text-white font-semibold">
                PostgreSQL 16 local
              </strong>
              . Factura en USD y Bolívares a tasa BCV, imprime en fiscales
              SENIAT, proyecta QR en segunda pantalla y blinda tus cierres con
              arqueo ciego, incluso sin internet.
            </p>

            {/* Botones de Acción (Azul Rey + Esmeralda) */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenModal("demo_gratis")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
              >
                <span>Solicitar Demo en Vivo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {onOpenTerminal ? (
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-[#f0f7ff] dark:hover:bg-slate-800 border border-blue-200 dark:border-slate-700 text-[#0c1829] dark:text-white text-xs sm:text-sm font-semibold shadow-xs transition-all cursor-pointer"
                >
                  <MonitorPlay className="w-4 h-4 text-[#1d4ed8] dark:text-blue-400" />
                  <span>Abrir Terminal</span>
                </button>
              ) : (
                <a
                  href="#simulador"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-[#f0f7ff] dark:hover:bg-slate-800 border border-blue-200 dark:border-slate-700 text-[#0c1829] dark:text-white text-xs sm:text-sm font-semibold shadow-xs transition-all"
                >
                  <MonitorPlay className="w-4 h-4 text-[#1d4ed8] dark:text-blue-400" />
                  <span>Abrir Terminal</span>
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-mono text-slate-600 dark:text-slate-300">
              <a
                href="#precios"
                className="inline-flex items-center gap-1.5 text-red-600 dark:text-amber-300 font-bold hover:underline"
              >
                <span>
                  {promoActive
                    ? `Navidad hasta ${CHRISTMAS_PROMO.maxDiscountPercent}% OFF: $${formatUsd(pcPlan.priceUsd)} PC · $${formatUsd(comboPlan.priceUsd)} PC + Android · Hasta el ${CHRISTMAS_PROMO.deadlineShort}`
                    : `Licencia Vitalicia: $${formatUsd(pcPlan.priceUsd)} PC · $${formatUsd(comboPlan.priceUsd)} PC + Android (Pago Único)`}
                </span>
              </a>
              {onOpenVideoDemo && (
                <button
                  type="button"
                  onClick={onOpenVideoDemo}
                  className="inline-flex items-center gap-1.5 text-[#1d4ed8] dark:text-blue-400 hover:underline transition-colors cursor-pointer font-semibold"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Recorrido técnico (40s)</span>
                </button>
              )}
            </div>

            {/* Tarjeta de Especificaciones de Mostrador */}
            <div className="rounded-2xl bg-[#f0f7ff] dark:bg-slate-900/80 border border-blue-200/80 dark:border-slate-800 p-4 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#1d4ed8] dark:text-blue-400 font-semibold">
                  Especificaciones de Mostrador
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#059669] dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                  OFFLINE / LAN
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#0b1120] border border-blue-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                    <Database className="w-3 h-3 text-[#1d4ed8] dark:text-blue-400" />
                    <span>Motor SQL</span>
                  </div>
                  <div className="mt-1 font-mono font-bold text-[#0c1829] dark:text-white">
                    PostgreSQL 16
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-white dark:bg-[#0b1120] border border-blue-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                    <Zap className="w-3 h-3 text-amber-500" />
                    <span>Tasa BCV</span>
                  </div>
                  <div className="mt-1 font-mono font-bold text-[#059669] dark:text-emerald-400 tabular-nums">
                    Bs. {rateValue.toFixed(2)}
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-white dark:bg-[#0b1120] border border-blue-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                    <Printer className="w-3 h-3 text-[#059669]" />
                    <span>Fiscales</span>
                  </div>
                  <div className="mt-1 font-mono font-bold text-[#0c1829] dark:text-white">
                    HKA / Bixolon / ESC
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-white dark:bg-[#0b1120] border border-blue-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                    <ShieldCheck className="w-3 h-3 text-[#1d4ed8] dark:text-blue-400" />
                    <span>Cierre</span>
                  </div>
                  <div className="mt-1 font-mono font-bold text-[#0c1829] dark:text-white">
                    Arqueo Ciego X/Z
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA (8 cols): Escenario Interactivo Unificado de 4 Pestañas */}
          <div className="xl:col-span-8 rounded-2xl border border-blue-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_24px_60px_-15px_rgba(12,24,41,0.12)] dark:shadow-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-blue-100 dark:border-slate-800 bg-[#f0f7ff]/80 dark:bg-slate-950/60">
              <div className="flex flex-wrap items-center gap-1.5">
                {STAGE_TABS.map((tab) => {
                  const isActive = tab.id === activeView;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveView(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                        isActive
                          ? "bg-[#1d4ed8] text-white shadow-sm"
                          : "text-slate-600 dark:text-slate-400 hover:text-[#0c1829] dark:hover:text-white hover:bg-white dark:hover:bg-slate-800"
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-80">
                        {tab.code}
                      </span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isBcvLive ? "bg-[#059669]" : "bg-amber-500"
                    }`}
                  />
                  <span>BCV: Bs. {rateValue.toFixed(2)}</span>
                </div>
                {activeView === "pos" && (
                  <button
                    type="button"
                    onClick={() => setIsZoomed(true)}
                    aria-label="Ampliar captura del terminal a tamaño real"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:text-[#1d4ed8] dark:hover:text-blue-400 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Ampliar 1:1</span>
                  </button>
                )}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeView === "pos" && (
                <motion.div
                  key="pos"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="p-4 sm:p-5 bg-[#f8fbff] dark:bg-[#0b1120] grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
                >
                  <div className="lg:col-span-9">
                    <div
                      onClick={() => setIsZoomed(true)}
                      className="group relative max-w-[720px] mx-auto rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[#0c1829] shadow-lg cursor-zoom-in"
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
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#0c1829]/90 text-white text-[11px] font-medium flex items-center gap-1.5 shadow-md">
                        <Maximize2 className="w-3 h-3 text-blue-400" />
                        <span>Ver detalle 1024px</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-3 space-y-2.5">
                    <div className="rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 p-3.5 space-y-2 shadow-xs">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#1d4ed8] dark:text-blue-400 font-semibold">
                        Flujo de Caja
                      </p>
                      <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                          <span>Código de barras y balanza USB</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                          <span>Cobro mixto USD + Bs + Pago Móvil</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                          <span>2da pantalla QR y Corte Z</span>
                        </li>
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveView("estres")}
                      className="w-full py-2.5 px-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-[#f0f7ff] dark:hover:bg-slate-800 border border-blue-200 dark:border-slate-700 text-[11px] font-mono text-[#0c1829] dark:text-slate-200 flex items-center justify-between transition-colors cursor-pointer shadow-xs"
                    >
                      <span>Probar Estrés 5x</span>
                      <ArrowRight className="w-3 h-3 text-[#1d4ed8] dark:text-blue-400" />
                    </button>
                  </div>
                </motion.div>
              )}

              {activeView === "visor" && (
                <motion.div
                  key="visor"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="p-4 sm:p-5 bg-[#f8fbff] dark:bg-[#0b1120]"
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
                  transition={{ duration: 0.16 }}
                  className="p-4 sm:p-5 bg-[#f8fbff] dark:bg-[#0b1120]"
                >
                  <LiveBlindAuditPanel />
                </motion.div>
              )}

              {activeView === "estres" && (
                <motion.div
                  key="estres"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="p-5 sm:p-7 bg-[#f8fbff] dark:bg-[#0b1120]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-blue-100 dark:border-slate-800">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[#1d4ed8] dark:text-blue-400 font-semibold">
                        Simulación referencial en LAN local (PostgreSQL 16)
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#0c1829] dark:text-white">
                        Prueba de Estrés en Hora Pico
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-1.5 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-blue-100 dark:border-slate-800 font-mono text-xs self-start sm:self-auto">
                      {([1, 3, 5] as LoadLevel[]).map((lvl) => {
                        const isSelected = loadLevel === lvl;
                        return (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setLoadLevel(lvl)}
                            className={`px-3.5 py-2 rounded-lg transition cursor-pointer ${
                              isSelected
                                ? "bg-[#1d4ed8] text-white font-bold shadow-sm"
                                : "text-slate-600 dark:text-slate-400 hover:text-[#0c1829] dark:hover:text-white"
                            }`}
                          >
                            {CARBON_LOAD_PROFILES[lvl].badge}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
                    <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-blue-100 dark:border-slate-800 shadow-xs">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 uppercase">
                        <span>Cajas Simultáneas</span>
                        <span>{currentLoad.planTag}</span>
                      </div>
                      <div className="mt-2 text-3xl font-bold text-[#0c1829] dark:text-white tabular-nums">
                        {currentLoad.cajas}
                      </div>
                      <div className="mt-4 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#1d4ed8] transition-all duration-300"
                          style={{ width: currentLoad.bar1 }}
                        />
                      </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-blue-100 dark:border-slate-800 shadow-xs">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 uppercase">
                        <span>Emisión Local</span>
                        <span className="text-[#059669] dark:text-emerald-400 font-semibold">
                          {currentLoad.statusLabel}
                        </span>
                      </div>
                      <div className="mt-2 text-3xl font-bold text-[#059669] dark:text-emerald-400 tabular-nums">
                        {currentLoad.latency}
                      </div>
                      <div className="mt-4 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#059669] transition-all duration-300"
                          style={{ width: currentLoad.bar2 }}
                        />
                      </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-blue-100 dark:border-slate-800 shadow-xs">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 uppercase">
                        <span>Capacidad Estimada</span>
                        <span>OFFLINE LAN</span>
                      </div>
                      <div className="mt-2 text-3xl font-bold text-[#0c1829] dark:text-white tabular-nums">
                        {currentLoad.throughput}
                      </div>
                      <div className="mt-4 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0c1829] dark:bg-white transition-all duration-300"
                          style={{ width: currentLoad.bar3 }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="px-5 py-2.5 border-t border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#0c1829] dark:text-slate-200 font-semibold">
                {currentStage.badge}
              </span>
              <span>{currentStage.caption}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Zoom 1:1 (max 1024px) */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-[#0c1829]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative max-w-[1024px] w-full rounded-2xl bg-[#0c1829] border border-slate-700 shadow-2xl overflow-hidden"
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
