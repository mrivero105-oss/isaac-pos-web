"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ShieldCheck, Activity, Lock } from "lucide-react";
import { RealSystemShowcase } from "@/components/RealSystemShowcase";
import { IndustrySolutions } from "@/components/IndustrySolutions";
import { InteractivePosDemo } from "@/components/InteractivePosDemo";
import {
  LiveCustomerDisplayPanel,
  LiveBlindAuditPanel,
} from "@/components/LiveHardwareShowcase";

interface ProductAndIndustryHubProps {
  onOpenModal: (plan?: string) => void;
}

const VISOR_STATES = [
  {
    id: "qr" as const,
    code: "01",
    label: "QR Pago Móvil & Binance",
  },
  {
    id: "idle" as const,
    code: "02",
    label: "Modo Espera y Tasa BCV",
  },
];

const CONTROL_VIEWS = [
  {
    id: "arqueo" as const,
    code: "01",
    label: "Arqueo Ciego por Billetes",
    tag: "Anti-Faltantes",
    caption:
      "El cajero declara físicamente cada denominación en USD y Bs. sin conocer el saldo teórico esperado por el sistema.",
    highlights: [
      "Conteo ciego por billetes ($1 a $100) y bolívares",
      "Revelado de diferencia únicamente al cerrar el turno",
      "Firma e impresión de comprobante Corte X / Z",
    ],
  },
  {
    id: "monitoreo" as const,
    code: "02",
    label: "Torre de Control en Vivo",
    tag: "Supervisión LAN / WiFi",
    image: "/real-system/v24_monitoreo_cajas_remoto.png?v=20261117",
    caption:
      "Visualiza la recaudación en gaveta, pagos digitales y el feed de tickets cobrados en todas las cajas simultáneamente.",
    highlights: [
      "Monitoreo multi-caja en tiempo real sin interrumpir el cobro",
      "Desglose vivo entre efectivo, punto, Pago Móvil y divisas",
      "Ejecución de Arqueo X remoto desde gerencia",
    ],
  },
  {
    id: "auditoria" as const,
    code: "03",
    label: "Auditoría Forense HMAC",
    tag: "Registro Inmutable",
    image: "/real-system/v24_centro_auditoria.png?v=20261117",
    caption:
      "Bitácora inalterable con usuario, fecha y hora exacta de cada cambio de PVP, costo, anulación o apertura de gaveta.",
    highlights: [
      "Registro firmado contra borrado o alteración manual",
      "Alertas de cambios de precios, costos y descuentos",
      "Exportación auditable a Excel por usuario y fecha",
    ],
  },
];

export const ProductAndIndustryHub: React.FC<ProductAndIndustryHubProps> = ({
  onOpenModal,
}) => {
  const [visorMode, setVisorMode] = useState<"qr" | "idle">("qr");
  const [controlView, setControlView] = useState<
    "arqueo" | "monitoreo" | "auditoria"
  >("arqueo");

  const activeControl =
    CONTROL_VIEWS.find((v) => v.id === controlView) || CONTROL_VIEWS[0];

  return (
    <section id="sistema-real" className="relative">
      {/* CAPÍTULO 01: EL MOSTRADOR DUAL Y VISOR QR (Sobre Perla Limpio #f8fafc) */}
      <div className="bg-[#f8fafc] dark:bg-[#0b0f17] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase tracking-[0.16em] text-[#10439f] dark:text-blue-400 font-semibold">
                Capítulo 01 · Transparencia en el Mostrador
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#0b0f17] dark:text-white">
                Segunda pantalla orientada al cliente con QR exacto de Pago Móvil.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Conecta cualquier monitor HDMI/VGA o tablet Android vía red
                local. El comprador sigue cada producto escaneado y al pagar
                escanea el QR dinámico con tu banco, RIF y monto exacto en
                Bolívares o Binance Pay.
              </p>
              <div className="inline-flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                {VISOR_STATES.map((item) => {
                  const selected = visorMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setVisorMode(item.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        selected
                          ? "bg-[#10439f] dark:bg-blue-600 text-white shadow-xs"
                          : "text-slate-600 dark:text-slate-400 hover:text-[#0b0f17] dark:hover:text-white"
                      }`}
                    >
                      <span className="font-mono text-[10px] mr-1.5 opacity-75">
                        {item.code}
                      </span>
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pantalla Vectorial HD Interactiva del Visor QR (Cero pixelación) */}
          <div className="rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(11,15,23,0.14)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.6)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={visorMode}
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.6 }}
                transition={{ duration: 0.18 }}
              >
                <LiveCustomerDisplayPanel initialTab={visorMode} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tres Beneficios Operativos en Tarjetas Limpias */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
              <div className="text-[11px] font-mono uppercase text-[#10439f] dark:text-blue-400 font-semibold mb-1.5">
                01 · Cero dictado de datos
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                Elimina filas causadas por dictar cédula, banco y teléfono en
                hora pico.
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
              <div className="text-[11px] font-mono uppercase text-[#10439f] dark:text-blue-400 font-semibold mb-1.5">
                02 · Socket.IO en tiempo real
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                Funciona en segundo monitor físico o tablet Android en tu WiFi
                LAN.
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
              <div className="text-[11px] font-mono uppercase text-[#10439f] dark:text-blue-400 font-semibold mb-1.5">
                03 · Pago Móvil &amp; Binance
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                Proyección automática en Bolívares a tasa BCV y soporte QR para
                USDT.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CAPÍTULO 02: BLINDAJE DE CAJA Y AUDITORÍA (Bloque Inmersivo Carbón Profundo #070a10) */}
      <div className="bg-[#070a10] text-slate-100 border-b border-slate-800">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono uppercase tracking-[0.16em] text-blue-400 font-semibold">
                Capítulo 02 · Blindaje de Tesorería
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.06] text-white">
                Cierre ciego por denominación de billetes y auditoría inmutable.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeControl.caption}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CONTROL_VIEWS.map((view) => {
                  const selected = controlView === view.id;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setControlView(view.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selected
                          ? "bg-[#10439f] border-blue-500 text-white shadow-sm"
                          : "bg-slate-900/90 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                      }`}
                    >
                      <span className="font-mono text-[10px] mr-1.5 opacity-75">
                        {view.code}
                      </span>
                      {view.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {controlView === "arqueo" ? (
              <motion.div
                key="arqueo-live"
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.6 }}
                transition={{ duration: 0.18 }}
              >
                <LiveBlindAuditPanel />
              </motion.div>
            ) : (
              <motion.div
                key={activeControl.id}
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.6 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl bg-[#0b0f17] border border-slate-800 overflow-hidden shadow-2xl"
              >
                <div className="px-5 py-3 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-white font-semibold">
                    {activeControl.label}
                  </span>
                  <span className="text-blue-400 uppercase">
                    {activeControl.tag}
                  </span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-5 sm:p-6">
                  {/* Imagen acotada a <= 730px para nitidez absoluta sin upscaling */}
                  <div className="lg:col-span-8">
                    <div className="max-w-[730px] mx-auto rounded-xl overflow-hidden border border-slate-800 bg-[#070a10] shadow-lg">
                      <Image
                        src={activeControl.image!}
                        alt={activeControl.label}
                        width={1024}
                        height={551}
                        unoptimized
                        className="w-full h-auto block"
                      />
                    </div>
                  </div>
                  {/* Panel lateral nativo HD en código */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-blue-400">
                        {controlView === "monitoreo" ? (
                          <Activity className="w-4 h-4" />
                        ) : (
                          <Lock className="w-4 h-4" />
                        )}
                        <span>Arquitectura de Control</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {activeControl.caption}
                      </p>
                      <ul className="space-y-2 pt-2 border-t border-slate-800">
                        {activeControl.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs text-slate-200"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl bg-[#10439f]/15 border border-blue-500/30 p-3.5 flex items-center gap-2.5 text-xs text-blue-200">
                      <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>
                        Cada evento se firma localmente en PostgreSQL 16 sin
                        depender de internet.
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* CAPÍTULO 03: CATÁLOGO TÉCNICO DE MÓDULOS + SUITE ERP & FISCAL SENIAT (Blanco Puro) */}
      <div className="bg-white dark:bg-[#070a10] border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f8fafc] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase tracking-[0.16em] text-[#10439f] dark:text-blue-400 font-semibold mb-3">
              Capítulo 03 · Arquitectura Completa POS + ERP
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0b0f17] dark:text-white leading-tight">
              Cada módulo del sistema real, documentado con su interfaz operativa.
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
            13 vistas operativas + 6 módulos ERP &amp; IA
          </span>
        </div>

        <RealSystemShowcase />
      </div>

      {/* CAPÍTULO 04: SOLUCIONES VERTICALES POR SECTOR COMERCIAL (Perla #f8fafc) */}
      <div
        id="rubros"
        className="bg-[#f8fafc] dark:bg-[#0b0f17] border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase tracking-[0.16em] text-[#10439f] dark:text-blue-400 font-semibold mb-3">
            Capítulo 04 · Despliegue por Rubro Comercial
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0b0f17] dark:text-white">
            Configurado para la realidad física de tu mostrador.
          </h2>
        </div>

        <IndustrySolutions onOpenModal={onOpenModal} />
      </div>

      {/* CAPÍTULO 05: TERMINAL INTERACTIVA EN VIVO (Blanco Puro) */}
      <div
        id="simulador"
        className="bg-white dark:bg-[#070a10] border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <InteractivePosDemo onOpenModal={onOpenModal} />
      </div>
    </section>
  );
};
