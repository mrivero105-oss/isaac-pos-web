"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { RealSystemShowcase } from "@/components/RealSystemShowcase";
import { IndustrySolutions } from "@/components/IndustrySolutions";
import { InteractivePosDemo } from "@/components/InteractivePosDemo";

interface ProductAndIndustryHubProps {
  onOpenModal: (plan?: string) => void;
}

const VISOR_STATES = [
  {
    id: "qr",
    code: "01",
    label: "Cobro Activo · QR Pago Móvil & Binance",
    image: "/real-system/v24_visor_cliente_qr.png?v=20261117",
    spec: "Monto exacto en Bs. a tasa BCV oficial",
  },
  {
    id: "idle",
    code: "02",
    label: "Modo Espera · Marca y Tasa del Día",
    image: "/real-system/v24_visor_cliente_idle.png?v=20261117",
    spec: "Exhibición continua de identidad y métodos",
  },
] as const;

const CONTROL_VIEWS = [
  {
    id: "arqueo",
    code: "01",
    label: "Arqueo Ciego por Billetes",
    tag: "Anti-Robo Hormiga",
    image: "/real-system/v24_control_caja_arqueo.png?v=20261117",
    caption:
      "El cajero declara físicamente cada denominación en USD y Bs. sin conocer el saldo teórico esperado por el sistema.",
  },
  {
    id: "monitoreo",
    code: "02",
    label: "Torre de Control en Vivo",
    tag: "Supervisión LAN / WiFi",
    image: "/real-system/v24_monitoreo_cajas_remoto.png?v=20261117",
    caption:
      "Visualiza la recaudación en gaveta, pagos digitales y el feed de tickets cobrados en todas las cajas simultáneamente.",
  },
  {
    id: "auditoria",
    code: "03",
    label: "Auditoría Forense HMAC",
    tag: "Registro Inmutable",
    image: "/real-system/v24_centro_auditoria.png?v=20261117",
    caption:
      "Bitácora inalterable con usuario, fecha y hora exacta de cada cambio de PVP, costo, anulación o apertura de gaveta.",
  },
] as const;

export const ProductAndIndustryHub: React.FC<ProductAndIndustryHubProps> = ({
  onOpenModal,
}) => {
  const [visorMode, setVisorMode] = useState<"qr" | "idle">("qr");
  const [controlView, setControlView] = useState<"arqueo" | "monitoreo" | "auditoria">("arqueo");

  const activeVisor = VISOR_STATES.find((v) => v.id === visorMode) || VISOR_STATES[0];
  const activeControl =
    CONTROL_VIEWS.find((v) => v.id === controlView) || CONTROL_VIEWS[0];

  return (
    <section id="sistema-real" className="relative">
      {/* CAPÍTULO 01: EL MOSTRADOR DUAL Y VISOR QR (Full-Width Showcase sobre Marfil) */}
      <div className="bg-[#f4f3ee] dark:bg-[#0b0d11] border-b border-[#dcdad0] dark:border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#10439f] dark:text-blue-400 font-semibold">
                Capítulo 01 · Transparencia en el Mostrador
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.03] text-[#0e1014] dark:text-white">
                Segunda pantalla orientada al cliente con QR exacto de Pago Móvil.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-[#52555e] dark:text-slate-300 leading-relaxed">
                Conecta cualquier monitor HDMI/VGA o tablet Android vía red local. El comprador sigue cada producto escaneado y al pagar escanea el QR dinámico con tu banco, RIF y monto exacto en Bolívares o Binance Pay.
              </p>
              <div className="inline-flex border border-[#dcdad0] dark:border-white/15 bg-white dark:bg-[#12151c] p-1 rounded-sm">
                {VISOR_STATES.map((item) => {
                  const selected = visorMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setVisorMode(item.id)}
                      className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#10439f] text-white font-semibold"
                          : "text-[#52555e] dark:text-slate-400 hover:text-[#0e1014] dark:hover:text-white"
                      }`}
                    >
                      <span className="font-mono text-[10px] mr-1.5 opacity-75">
                        {item.code}
                      </span>
                      {item.id === "qr" ? "QR Pago Móvil" : "Modo Espera"}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pantalla Ancha Protagonista del Visor QR */}
          <div className="rounded-lg bg-[#0e1014] border border-[#232732] overflow-hidden shadow-[0_28px_60px_-22px_rgba(14,16,20,0.35)]">
            <div className="px-4 py-2.5 bg-[#14171f] border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-300">
              <span>{activeVisor.label}</span>
              <span className="hidden sm:inline text-blue-300">{activeVisor.spec}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVisor.id}
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.2 }}
              >
                <Image
                  src={activeVisor.image}
                  alt={activeVisor.label}
                  width={1024}
                  height={551}
                  unoptimized
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tres Datos Técnicos Suizos 1px */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 border border-[#dcdad0] dark:border-white/10 bg-white dark:bg-[#12151c] divide-y md:divide-y-0 md:divide-x divide-[#dcdad0] dark:divide-white/10">
            <div className="p-5">
              <div className="text-[11px] font-mono uppercase text-[#10439f] dark:text-blue-400 mb-1">
                01 · Cero dictado de datos
              </div>
              <p className="text-xs sm:text-sm text-[#0e1014] dark:text-slate-200">
                Elimina filas causadas por dictar cédula, banco y teléfono en hora pico.
              </p>
            </div>
            <div className="p-5">
              <div className="text-[11px] font-mono uppercase text-[#10439f] dark:text-blue-400 mb-1">
                02 · Socket.IO en tiempo real
              </div>
              <p className="text-xs sm:text-sm text-[#0e1014] dark:text-slate-200">
                Funciona en segundo monitor físico o tablet Android en tu WiFi LAN.
              </p>
            </div>
            <div className="p-5">
              <div className="text-[11px] font-mono uppercase text-[#10439f] dark:text-blue-400 mb-1">
                03 · Pago Móvil &amp; Binance
              </div>
              <p className="text-xs sm:text-sm text-[#0e1014] dark:text-slate-200">
                Proyección automática en Bolívares a tasa BCV y soporte QR para USDT.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CAPÍTULO 02: BLINDAJE DE CAJA Y AUDITORÍA (Bloque Inmersivo Carbón Mate #0e1014) */}
      <div className="bg-[#0e1014] text-[#f4f3ee] border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-400 font-semibold">
                Capítulo 02 · Blindaje de Tesorería
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.03] text-white">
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
                      className={`px-3 py-1.5 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#10439f] border-[#2563eb] text-white font-semibold"
                          : "bg-[#151820] border-white/10 text-slate-400 hover:text-white"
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

          <div className="rounded-lg bg-[#090b0e] border border-white/15 overflow-hidden">
            <div className="px-4 py-2.5 bg-[#151820] border-b border-white/10 flex items-center justify-between text-[11px] font-mono">
              <span className="text-white">{activeControl.label}</span>
              <span className="text-blue-400 uppercase">{activeControl.tag}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeControl.id}
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.2 }}
              >
                <Image
                  src={activeControl.image}
                  alt={activeControl.label}
                  width={1024}
                  height={551}
                  unoptimized
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* CAPÍTULO 03: CATÁLOGO TÉCNICO DE MÓDULOS + SUITE ERP & FISCAL SENIAT (Blanco Puro) */}
      <div className="bg-white dark:bg-[#12151c] border-b border-[#dcdad0] dark:border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8 border-b border-[#dcdad0] dark:border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#10439f] dark:text-blue-400 font-semibold mb-2">
              Capítulo 03 · Arquitectura Completa POS + ERP
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0e1014] dark:text-white leading-tight">
              Cada módulo del sistema real, documentado con su interfaz operativa.
            </h2>
          </div>
          <span className="text-xs font-mono text-[#52555e] dark:text-slate-400 shrink-0">
            13 vistas operativas + 6 módulos ERP &amp; IA
          </span>
        </div>

        <RealSystemShowcase />
      </div>

      {/* CAPÍTULO 04: SOLUCIONES VERTICALES POR SECTOR COMERCIAL (Marfil) */}
      <div id="rubros" className="bg-[#f4f3ee] dark:bg-[#0b0d11] border-b border-[#dcdad0] dark:border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-6 border-b border-[#dcdad0] dark:border-white/10">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#10439f] dark:text-blue-400 font-semibold mb-2">
            Capítulo 04 · Despliegue por Rubro Comercial
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0e1014] dark:text-white">
            Configurado para la realidad física de tu mostrador.
          </h2>
        </div>

        <IndustrySolutions onOpenModal={onOpenModal} />
      </div>

      {/* CAPÍTULO 05: TERMINAL INTERACTIVA EN VIVO (Blanco Puro) */}
      <div id="simulador" className="bg-white dark:bg-[#12151c] border-b border-[#dcdad0] dark:border-white/10">
        <InteractivePosDemo onOpenModal={onOpenModal} />
      </div>
    </section>
  );
};
