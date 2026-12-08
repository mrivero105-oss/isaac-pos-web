"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Play, Maximize2, X } from "lucide-react";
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
    subtitle: "Facturación Dual USD / Bs · PostgreSQL 16 Local",
    image: "/real-system/v24_pos_terminal.png?v=20261117",
    caption: "Catálogo visual, lectura láser continua y cobro mixto instantáneo.",
  },
  {
    id: "visor",
    code: "02",
    label: "Visor Cliente QR",
    subtitle: "Segunda Pantalla · QR Pago Móvil & Binance",
    image: "/real-system/v24_visor_cliente_qr.png?v=20261117",
    caption: "Auditoría en vivo para el comprador con monto exacto a tasa oficial BCV.",
  },
  {
    id: "arqueo",
    code: "03",
    label: "Arqueo Ciego",
    subtitle: "Cierre Correlativo X / Z · Anti-Faltantes",
    image: "/real-system/v24_control_caja_arqueo.png?v=20261117",
    caption: "Declaración física de billetes por denominación sin exponer el saldo teórico.",
  },
];

export const Hero: React.FC<HeroProps> = ({
  onOpenModal,
  onOpenVideoDemo,
}) => {
  const [activeView, setActiveView] = useState<StageView>("pos");
  const [isZoomed, setIsZoomed] = useState(false);
  const { rate: rateValue } = useBcvRate();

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
    <section className="relative pt-16 bg-[#071226] text-white overflow-hidden">
      {/* Iluminación cenital sutil de estudio zafiro (cero neón artificial) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(65% 55% at 75% 15%, rgba(29, 78, 216, 0.24) 0%, rgba(16, 67, 159, 0.08) 45%, transparent 100%)",
        }}
      />

      {/* Cuerpo Editorial Asimétrico */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna Izquierda: Propuesta Corporativa (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.16em] text-blue-300/80">
              <span className="w-6 h-px bg-[#3b82f6]" />
              <span>Isaac POS · Plataforma V24.04</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-bold tracking-[-0.03em] text-white leading-[1.09]">
              Infraestructura de punto de venta diseñada para no detener tu mostrador.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Plataforma POS y ERP sobre motor local PostgreSQL 16 (con app Android offline-first) para el comercio minorista y mayorista. Factura en dólares y bolívares a tasa oficial BCV, imprime en térmicas ESC/POS o máquinas fiscales SENIAT, proyecta QR de Pago Móvil en segunda pantalla y blinda tus cierres con arqueo ciego.
            </p>

            {/* Botones Ejecutivos */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenModal("demo_gratis")}
                className="px-5 py-3 rounded-md bg-white hover:bg-slate-100 text-[#071226] font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Agendar demostración</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              {onOpenVideoDemo && (
                <button
                  type="button"
                  onClick={onOpenVideoDemo}
                  className="px-5 py-3 rounded-md bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-medium text-sm transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span>Recorrido técnico (40s)</span>
                </button>
              )}
            </div>

            {/* Referencia de Licenciamiento Sobria */}
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 font-mono">
              <span>Cero comisiones por transacción</span>
              <span className="text-white/20">·</span>
              <a
                href="#precios"
                className="text-slate-200 underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
              >
                Desde $12/mes o Licencia Perpetua $199
              </a>
            </div>
          </div>

          {/* Columna Derecha: Escenario Dual Interactivo de 3 Vistas (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-[#0b1830] border border-white/15 shadow-[0_32px_70px_-18px_rgba(0,0,0,0.65)] overflow-hidden">
              {/* Barra Superior: Conmutador de Vistas + Telemetría BCV */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 bg-[#060f20] border-b border-white/10">
                <div className="flex items-center gap-1">
                  {STAGE_VIEWS.map((view) => {
                    const isSelected = activeView === view.id;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => setActiveView(view.id)}
                        className={`px-2.5 sm:px-3 py-1.5 rounded-md text-[11px] font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? "bg-[#10439f] text-white font-semibold"
                            : "text-slate-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <span className="font-mono text-[10px] opacity-70">{view.code}</span>
                        <span>{view.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2.5 text-[11px] font-mono text-slate-400">
                  <span className="hidden sm:inline tabular-nums text-slate-300">
                    BCV: Bs. {rateValue ? rateValue.toFixed(2) : "—"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsZoomed(true)}
                    className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    title="Ampliar vista"
                    aria-label="Ampliar captura del sistema"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Captura Activa del Sistema Real */}
              <div
                onClick={() => setIsZoomed(true)}
                className="relative bg-[#071226] cursor-zoom-in overflow-hidden"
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
              </div>

              {/* Pie de Consola con Descripción Técnica de la Vista */}
              <div className="px-4 py-2.5 bg-[#060f20] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px]">
                <span className="font-mono text-blue-300/90 uppercase tracking-wider text-[10px]">
                  {currentStage.subtitle}
                </span>
                <span className="text-slate-400">{currentStage.caption}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Franja Inferior Auditada de 4 Cifras Operativas (Full-Bleed Navy) */}
      <div className="relative z-10 border-t border-white/10 bg-[#0a1830]">
        <div className="max-w-[1240px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <div className="px-5 sm:px-8 py-5">
            <div className="text-lg sm:text-xl font-semibold font-mono text-white tabular-nums tracking-tight">
              &lt; 2.0 seg
            </div>
            <div className="text-xs font-medium text-blue-200 mt-0.5">
              Velocidad de despacho
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
              Captura láser continua y cobro mixto instantáneo.
            </p>
          </div>

          <div className="px-5 sm:px-8 py-5">
            <div className="text-lg sm:text-xl font-semibold font-mono text-white tracking-tight">
              100% Local
            </div>
            <div className="text-xs font-medium text-blue-200 mt-0.5">
              Continuidad sin internet
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
              PostgreSQL 16 en tu servidor local y SQLite WAL en cajas Android.
            </p>
          </div>

          <div className="px-5 sm:px-8 py-5 border-t lg:border-t-0 border-white/10">
            <div className="text-lg sm:text-xl font-semibold font-mono text-white tracking-tight">
              USD / Bs.
            </div>
            <div className="text-xs font-medium text-blue-200 mt-0.5">
              Paridad oficial BCV
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
              Conversión en pantalla, visor QR y comprobante.
            </p>
          </div>

          <div className="px-5 sm:px-8 py-5 border-t lg:border-t-0 border-white/10">
            <div className="text-lg sm:text-xl font-semibold font-mono text-white tracking-tight">
              Corte X / Z
            </div>
            <div className="text-xs font-medium text-blue-200 mt-0.5">
              Arqueo ciego de caja
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
              Declaración física de billetes sin saldo visible.
            </p>
          </div>
        </div>
      </div>

      {/* Modal de Inspección en Alta Resolución */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-[#040914]/90 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center animate-fadeIn"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] overflow-auto rounded-xl border border-white/15 bg-[#071226] p-1.5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 text-xs font-mono text-slate-300 mb-1.5">
              <span>
                Isaac POS V24.04 · {currentStage.label} ({currentStage.subtitle})
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Cerrar vista ampliada"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <Image
              src={currentStage.image}
              alt={`Isaac POS V24.04 - ${currentStage.label}`}
              width={1024}
              height={551}
              unoptimized
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
};
