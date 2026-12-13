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
  Gauge,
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
];

export const Hero: React.FC<HeroProps> = ({
  onOpenModal,
  onOpenVideoDemo,
}) => {
  const [activeView, setActiveView] = useState<StageView>("pos");
  const [isZoomed, setIsZoomed] = useState(false);
  const [loadLevel, setLoadLevel] = useState<LoadLevel>(1);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const { rate: rateValue, isLive: isBcvLive } = useBcvRate();

  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsZoomed(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isZoomed]);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 2800);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const handleLoadChange = (lvl: LoadLevel) => {
    setLoadLevel(lvl);
    const prof = CARBON_LOAD_PROFILES[lvl];
    setToastMsg(
      `Simulación LAN ${lvl}x activa (${prof.cajas}): respuesta estimada en ${prof.latency}.`
    );
  };

  const currentStage =
    STAGE_TABS.find((v) => v.id === activeView) || STAGE_TABS[0];
  const currentLoad = CARBON_LOAD_PROFILES[loadLevel];

  return (
    <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 carbon-surface text-[#f4f4f5] border-b border-white/10 overflow-hidden">
      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera Carbon Pro */}
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#ea580c]">
            <span className="w-2 h-2 rounded-full bg-[#ea580c] animate-pulse" />
            <span>Alto Volumen · Minimarkets, Farmacias &amp; Ferreterías</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-[-0.03em] leading-[1.03] text-white">
            Construido para acelerar{" "}
            <span className="text-[#ea580c]">
              cuando tu tienda está al límite.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
            Días de quincena, cierre de mes o temporada alta. Mientras otros
            sistemas en la nube se congelan,{" "}
            <strong className="text-zinc-200 font-semibold">
              Isaac POS V24.04
            </strong>{" "}
            corre localmente sobre PostgreSQL 16, cobra en dólares y bolívares a
            tasa BCV, imprime en fiscales SENIAT y blinda tus cierres con arqueo
            ciego.
          </p>

          {/* Botones de Acción */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal("demo_gratis")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg shadow-orange-950/50 transition-all cursor-pointer"
            >
              <span>Solicitar Demo en Vivo</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => handleLoadChange(5)}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#1c1e22] hover:bg-zinc-800 border border-white/10 text-zinc-200 text-xs sm:text-sm font-mono uppercase tracking-wider transition-all cursor-pointer"
            >
              <Gauge className="w-4 h-4 text-[#ea580c]" />
              <span>Probar Carga Extrema (5x)</span>
            </button>

            {onOpenVideoDemo && (
              <button
                type="button"
                onClick={onOpenVideoDemo}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm font-semibold text-white transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-[#ea580c]" />
                <span>Recorrido (40s)</span>
              </button>
            )}

            <a
              href="#simulador"
              className="inline-flex items-center gap-1.5 px-3 py-3 text-xs sm:text-sm font-semibold text-zinc-400 hover:text-white transition-colors"
            >
              <span>Operar terminal</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-[12px] font-mono text-zinc-500">
            Cero comisiones por venta · Desde $12/mes o Licencia Perpetua $199
          </p>
        </div>

        {/* SIMULADOR INTERACTIVO DE ESTRÉS EN HORA PICO */}
        <div className="mt-10 bg-[#1c1e22] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#ea580c]">
                Simulación referencial en LAN local (PostgreSQL 16)
              </span>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                Prueba de Estrés en Hora Pico
              </h2>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-[#111214] p-1.5 rounded-xl border border-white/10 font-mono text-xs self-start sm:self-auto">
              {([1, 3, 5] as LoadLevel[]).map((lvl) => {
                const isSelected = loadLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handleLoadChange(lvl)}
                    className={`px-3.5 py-2 rounded-lg transition cursor-pointer ${
                      isSelected
                        ? "bg-[#ea580c] text-white font-bold shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {CARBON_LOAD_PROFILES[lvl].badge}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5 font-mono">
            {/* Indicador 1: Terminales en Red */}
            <div className="bg-[#111214] rounded-xl p-5 border border-white/5">
              <div className="flex items-center justify-between text-[11px] text-zinc-400 uppercase">
                <span>Cajas Simultáneas</span>
                <span className="text-zinc-500">{currentLoad.planTag}</span>
              </div>
              <div className="mt-2 text-3xl font-bold text-white tabular-nums">
                {currentLoad.cajas}
              </div>
              <div className="mt-4 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#ea580c] transition-all duration-300"
                  style={{ width: currentLoad.bar1 }}
                />
              </div>
            </div>

            {/* Indicador 2: Emisión Local */}
            <div className="bg-[#111214] rounded-xl p-5 border border-white/5">
              <div className="flex items-center justify-between text-[11px] text-zinc-400 uppercase">
                <span>Emisión Local</span>
                <span className="text-emerald-400 font-semibold">
                  {currentLoad.statusLabel}
                </span>
              </div>
              <div className="mt-2 text-3xl font-bold text-[#ea580c] tabular-nums">
                {currentLoad.latency}
              </div>
              <div className="mt-4 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all duration-300"
                  style={{ width: currentLoad.bar2 }}
                />
              </div>
            </div>

            {/* Indicador 3: Ritmo por Hora */}
            <div className="bg-[#111214] rounded-xl p-5 border border-white/5">
              <div className="flex items-center justify-between text-[11px] text-zinc-400 uppercase">
                <span>Capacidad Estimada</span>
                <span className="text-zinc-500">OFFLINE LAN</span>
              </div>
              <div className="mt-2 text-3xl font-bold text-white tabular-nums">
                {currentLoad.throughput}
              </div>
              <div className="mt-4 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-300"
                  style={{ width: currentLoad.bar3 }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ESCENARIO INTERACTIVO DE CAPTURAS REALES + VISOR + ARQUEO */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#1c1e22] shadow-2xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#16181c]">
            <div className="flex flex-wrap items-center gap-1.5">
              {STAGE_TABS.map((tab) => {
                const isActive = tab.id === activeView;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveView(tab.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                      isActive
                        ? "bg-[#ea580c] text-white shadow-sm"
                        : "text-zinc-400 hover:text-white hover:bg-white/5"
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
              <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-zinc-400">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isBcvLive ? "bg-emerald-400" : "bg-[#ea580c]"
                  }`}
                />
                <span>BCV EN VIVO: Bs. {rateValue.toFixed(2)}</span>
              </div>
              {activeView === "pos" && (
                <button
                  type="button"
                  onClick={() => setIsZoomed(true)}
                  aria-label="Ampliar captura del terminal a tamaño real"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 bg-[#111214] text-[11px] font-medium text-zinc-300 hover:text-[#ea580c] transition-colors cursor-pointer"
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
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 p-4 sm:p-6 bg-[#111214]"
              >
                {/* Captura Real acotada <= 730px */}
                <div className="lg:col-span-8">
                  <div
                    onClick={() => setIsZoomed(true)}
                    className="group relative max-w-[730px] mx-auto rounded-xl overflow-hidden border border-white/10 bg-[#0b0c0e] shadow-2xl cursor-zoom-in"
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
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#111214]/90 border border-white/10 text-white text-[11px] font-medium flex items-center gap-1.5 shadow-md">
                      <Maximize2 className="w-3 h-3 text-[#ea580c]" />
                      <span>Ver detalle 1024px</span>
                    </div>
                  </div>
                </div>

                {/* Panel Lateral Telemetría Carbon Pro */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="rounded-xl bg-[#1c1e22] border border-white/10 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#ea580c] font-semibold">
                        Telemetría del Núcleo
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        ONLINE / OFFLINE
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                        <span className="flex items-center gap-2 text-zinc-400">
                          <Database className="w-3.5 h-3.5 text-[#ea580c]" />
                          Motor SQL
                        </span>
                        <span className="font-mono font-semibold text-white">
                          PostgreSQL 16
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                        <span className="flex items-center gap-2 text-zinc-400">
                          <Zap className="w-3.5 h-3.5 text-amber-400" />
                          Tasa Oficial
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-white">
                          Bs. {rateValue.toFixed(2)} / $
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                        <span className="flex items-center gap-2 text-zinc-400">
                          <Printer className="w-3.5 h-3.5 text-emerald-400" />
                          Fiscales
                        </span>
                        <span className="font-mono font-semibold text-white">
                          Bixolon / HKA / ESC
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="flex items-center gap-2 text-zinc-400">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#ea580c]" />
                          Cierre
                        </span>
                        <span className="font-mono font-semibold text-white">
                          Arqueo Ciego X/Z
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#1c1e22] border border-white/10 p-4 space-y-2">
                    <p className="text-xs font-semibold text-white">
                      Lo que el cajero hace en 1 pantalla:
                    </p>
                    <ul className="space-y-1.5 text-xs text-zinc-400">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Escanea código o pesa en balanza USB</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Cobra mixto ($ + Bs + Pago Móvil + Biopago)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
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
                className="p-4 sm:p-6 bg-[#111214]"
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
                className="p-4 sm:p-6 bg-[#111214]"
              >
                <LiveBlindAuditPanel />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="px-5 py-3 border-t border-white/10 bg-[#16181c] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-400">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-200 font-semibold">
              {currentStage.badge}
            </span>
            <span>{currentStage.caption}</span>
          </div>
        </div>
      </div>

      {/* Notificación Toast flotante */}
      {toastMsg && (
        <div className="fixed bottom-20 right-5 z-50 max-w-sm px-4 py-3 rounded-xl bg-[#1c1e22]/95 text-white text-xs font-medium shadow-2xl border border-[#ea580c]/40 backdrop-blur-md">
          {toastMsg}
        </div>
      )}

      {/* Modal Zoom 1:1 (max 1024px) */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-[#111214]/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative max-w-[1024px] w-full rounded-2xl bg-[#1c1e22] border border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 text-xs text-zinc-300">
              <span className="font-mono">
                Terminal Cajero · Resolución Original 1024×551px
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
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
