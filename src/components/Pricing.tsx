"use client";

import React, { useState } from "react";
import {
  Check,
  X as XIcon,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  ChevronDown,
  ChevronUp,
  Layers,
} from "lucide-react";

interface PricingProps {
  onOpenModal: (plan?: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenModal }) => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "yearly"
  );
  const [showMatrix, setShowMatrix] = useState<boolean>(false);

  const comparisonCategories = [
    {
      name: "Operación de Mostrador & Ventas",
      features: [
        {
          name: "Terminales de caja activas",
          emprendedor: "1 Caja (PC o Móvil)",
          profesional: "Hasta 3 Cajas en Red",
          vitalicia: "1 Admin + 1 Caja (+$49/caja extra)",
        },
        {
          name: "Ventas y emisión de tickets ilimitados",
          emprendedor: true,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Cobro bimonetario dual (USD y Bs a tasa BCV en vivo)",
          emprendedor: true,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Modo 100% Offline (vende sin conexión a internet)",
          emprendedor: true,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Visor de Cliente en 2da pantalla con desglose dual",
          emprendedor: false,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Ventas en espera / carritos simultáneos",
          emprendedor: "Hasta 3 pedidos",
          profesional: "Ilimitados",
          vitalicia: "Ilimitados",
        },
      ],
    },
    {
      name: "Seguridad & Blindaje de Caja",
      features: [
        {
          name: "Corte de caja estándar (Reportes X y Z)",
          emprendedor: true,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Arqueo Ciego Certificado (cajero cuenta sin ver saldo del sistema)",
          emprendedor: false,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Control de cajeros con PIN individual de seguridad",
          emprendedor: "PIN Básico",
          profesional: "Perfiles & Jerarquías",
          vitalicia: "Perfiles & Jerarquías",
        },
        {
          name: "Auditoría de anulaciones, descuentos y aperturas de gaveta",
          emprendedor: false,
          profesional: true,
          vitalicia: true,
        },
      ],
    },
    {
      name: "Inventario, Almacenes & Kardex",
      features: [
        {
          name: "Catálogo de productos y códigos de barras",
          emprendedor: "Ilimitado",
          profesional: "Ilimitado",
          vitalicia: "Ilimitado",
        },
        {
          name: "Alertas visuales de stock mínimo y reabastecimiento",
          emprendedor: true,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Gestión multialmacén y transferencias entre depósitos",
          emprendedor: "1 Almacén único",
          profesional: "Multialmacén",
          vitalicia: "Multialmacén",
        },
        {
          name: "Kardex detallado con historial de costo y márgenes de ganancia",
          emprendedor: false,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Importación masiva de productos desde Excel (.xlsx)",
          emprendedor: "Guía paso a paso",
          profesional: "Asistida por AnyDesk",
          vitalicia: "Realizada por un Ingeniero 1 a 1",
        },
      ],
    },
    {
      name: "Hardware & Compatibilidad de Periféricos",
      features: [
        {
          name: "Impresoras térmicas ESC/POS (58mm y 80mm vía USB/Red/Bluetooth)",
          emprendedor: true,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Lectores de código de barras 1D y 2D (QR)",
          emprendedor: true,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Apertura automática de gaveta de dinero (puerto RJ11)",
          emprendedor: true,
          profesional: true,
          vitalicia: true,
        },
        {
          name: "Integración con balanzas electrónicas (puerto RS232 / USB)",
          emprendedor: false,
          profesional: true,
          vitalicia: true,
        },
      ],
    },
    {
      name: "Licenciamiento, Datos & Soporte Humano",
      features: [
        {
          name: "Modelo de inversión y recurrencia",
          emprendedor: "Suscripción mensual/anual",
          profesional: "Suscripción mensual/anual",
          vitalicia: "Pago Único Perpetuo (Sin rentas futuras)",
        },
        {
          name: "Propiedad de la base de datos (PostgreSQL 16 local)",
          emprendedor: "100% Local en tu equipo",
          profesional: "100% Local en tu equipo",
          vitalicia: "100% Local bajo tu custodia perpetua",
        },
        {
          name: "Instalación y configuración de impresoras",
          emprendedor: "Manual & Vídeos",
          profesional: "Remota vía AnyDesk",
          vitalicia: "Remota 1 a 1 vía AnyDesk incluida",
        },
        {
          name: "Canal de soporte y tiempo de respuesta",
          emprendedor: "WhatsApp Comercial",
          profesional: "Prioritario WhatsApp & AnyDesk",
          vitalicia: "Mesa Técnica VIP AnyDesk & WhatsApp",
        },
        {
          name: "Garantía de satisfacción de 30 días",
          emprendedor: true,
          profesional: true,
          vitalicia: true,
        },
      ],
    },
  ];

  return (
    <section
      id="precios"
      className="relative border-b border-blue-100 dark:border-slate-800 bg-white dark:bg-[#0b1120] text-[#0c1829] dark:text-slate-100 transition-colors duration-200"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-12">
        {/* Cabecera de Licenciamiento */}
        <div className="pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1d4ed8] dark:text-blue-400 font-semibold mb-2">
              02 // Licenciamiento Corporativo
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-[-0.03em] text-[#0c1829] dark:text-white leading-tight">
              Estructura transparente en suscripción o propiedad perpetua.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
              Liquidación en divisas o en bolívares a tasa oficial BCV, sin
              comisiones ni porcentajes sobre tu facturación.
            </p>
          </div>

          {/* Selector de Ciclo */}
          <div className="inline-flex items-center bg-[#f0f7ff] dark:bg-slate-900 p-1 rounded-xl border border-blue-200/80 dark:border-slate-800 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-[#1d4ed8] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-[#0c1829] dark:hover:text-white"
              }`}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                billingCycle === "yearly"
                  ? "bg-[#1d4ed8] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-[#0c1829] dark:hover:text-white"
              }`}
            >
              <span>Anual</span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-[#059669] dark:text-emerald-300 font-bold">
                -17%
              </span>
            </button>
          </div>
        </div>

        {/* 4 Tarjetas Panorámicas de Licenciamiento */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {/* Plan 1: Emprendedor */}
          <div className="rounded-2xl bg-[#f0f7ff]/60 dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <h3 className="font-display text-lg font-bold text-[#0c1829] dark:text-white">
                  Plan Emprendedor
                </h3>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700 px-2.5 py-1 rounded-full font-semibold">
                  1 Terminal
                </span>
              </div>

              <div className="pb-6 mb-6 border-b border-blue-200/60 dark:border-slate-800">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold text-[#0c1829] dark:text-white font-mono tabular-nums tracking-tight">
                    ${billingCycle === "yearly" ? "9.90" : "12"}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 text-xs font-mono">
                    USD / mes
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-mono">
                  {billingCycle === "yearly"
                    ? "Facturado anualmente ($99 USD/año)"
                    : "Facturación mensual sin permanencia"}
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>1 terminal activa en Windows o Android</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Facturación dual USD / Bs. a tasa BCV</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Operación 100% offline e impresión ESC/POS</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Catálogo ilimitado y reportes de corte X/Z</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenModal(
                  billingCycle === "yearly" ? "basico_anual" : "basico_mensual"
                )
              }
              className="mt-8 w-full py-3 px-4 rounded-xl border border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#1d4ed8] hover:text-[#1d4ed8] dark:hover:text-white text-[#0c1829] dark:text-white font-semibold text-xs transition-all cursor-pointer shadow-xs"
            >
              Seleccionar Emprendedor
            </button>
          </div>

          {/* Plan 2: Profesional (Destacado Azul Rey + Esmeralda) */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 text-[#0c1829] dark:text-white border-2 border-[#1d4ed8] p-6 sm:p-7 flex flex-col justify-between relative shadow-[0_20px_50px_-15px_rgba(29,78,216,0.18)]">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <h3 className="font-display text-lg font-bold text-[#0c1829] dark:text-white">
                  Plan Profesional
                </h3>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#1d4ed8] dark:text-blue-300 bg-[#f0f7ff] dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-2.5 py-1 rounded-full font-semibold">
                  Hasta 3 Cajas
                </span>
              </div>

              <div className="pb-6 mb-6 border-b border-blue-100 dark:border-slate-800">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold text-[#1d4ed8] dark:text-white font-mono tabular-nums tracking-tight">
                    ${billingCycle === "yearly" ? "19" : "24"}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 text-xs font-mono">
                    USD / mes
                  </span>
                </div>
                <div className="text-xs text-[#059669] dark:text-emerald-400 mt-1.5 font-mono font-semibold">
                  {billingCycle === "yearly"
                    ? "Facturado anualmente ($190 USD/año)"
                    : "Suscripción corporativa multi-terminal"}
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Hasta 3 cajas en red local + balanzas serial/USB</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Protocolo de Arqueo Ciego anti-faltantes</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Visor secundario con QR dinámico de Pago Móvil</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Inventario multialmacén + despliegue AnyDesk</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenModal(
                  billingCycle === "yearly" ? "pro_anual" : "pro_mensual"
                )
              }
              className="mt-8 w-full py-3.5 px-4 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <span>Seleccionar Profesional</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Plan 3: Licencia Perpetua (Azul Marino Institucional del Logo) */}
          <div className="rounded-2xl bg-[#0c1829] text-white border border-slate-800 p-6 sm:p-7 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <h3 className="font-display text-lg font-bold text-white">
                  Licencia Perpetua
                </h3>
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 rounded-full font-semibold">
                  Pago Único
                </span>
              </div>

              <div className="pb-6 mb-6 border-b border-white/10">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold text-white font-mono tabular-nums tracking-tight">
                    $199
                  </span>
                  <span className="text-slate-400 text-xs font-mono">
                    USD definitivo
                  </span>
                </div>
                <div className="text-xs text-blue-300 mt-1.5 font-mono">
                  Propiedad perpetua sin cargos recurrentes
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-200">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    1 Administrador + 1 Caja perpetua (+$49/caja extra)
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Suite POS + ERP completa (Fiscal SENIAT, Arqueo, QR, BI)
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Base de datos PostgreSQL 16 local bajo custodia propia
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Puesta en marcha AnyDesk y migración desde Excel</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal("vitalicia")}
              className="mt-8 w-full py-3.5 px-4 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-bold text-xs transition-all cursor-pointer shadow-md"
            >
              Adquirir Licencia Perpetua
            </button>
          </div>

          {/* Bloque 4: Despliegue Multi-Sede & Garantía */}
          <div className="rounded-2xl bg-[#f0f7ff] dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <h3 className="font-display text-lg font-bold text-[#0c1829] dark:text-white">
                  Proyecto Multi-Sede
                </h3>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#1d4ed8] dark:text-blue-400 bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700 px-2.5 py-1 rounded-full font-semibold">
                  A Medida
                </span>
              </div>

              <div className="pb-6 mb-6 border-b border-blue-200/60 dark:border-slate-800">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-[#0c1829] dark:text-white font-mono tracking-tight">
                    4+ Cajas
                  </span>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 font-mono">
                  Cadenas, supermercados y almacenes en red
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Garantía comercial de 30 días sin riesgo</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Instalación remota 1 a 1 vía AnyDesk</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Migración inicial de catálogo Excel incluida</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Pago Móvil BCV · Transferencia · Zelle · USDT</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal("demo_gratis")}
              className="mt-8 w-full py-3.5 px-4 rounded-xl border border-blue-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-[#1d4ed8] hover:text-white hover:border-[#1d4ed8] text-[#1d4ed8] dark:text-white font-semibold text-xs transition-all cursor-pointer shadow-xs"
            >
              Cotizar Multi-Terminal
            </button>
          </div>
        </div>

        {/* Garantía + Medios de Pago + Matriz Desplegable */}
        <div className="mt-8 pt-6 border-t border-blue-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" />
              <span>
                <strong className="text-[#0c1829] dark:text-white font-semibold">
                  Garantía comercial de 30 días:
                </strong>{" "}
                reembolso íntegro de conformidad.
              </span>
            </span>
            <span className="hidden xl:inline text-blue-200 dark:text-slate-700">
              |
            </span>
            <span className="flex items-center gap-2 font-mono text-[11px]">
              <CreditCard className="w-3.5 h-3.5 shrink-0 text-[#1d4ed8] dark:text-blue-400" />
              <span>Pago Móvil BCV · Transferencia · Zelle · USDT</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowMatrix(!showMatrix)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f0f7ff] dark:bg-slate-900 border border-blue-200 dark:border-slate-800 text-xs font-semibold text-[#1d4ed8] dark:text-blue-400 hover:border-[#1d4ed8] cursor-pointer self-start md:self-auto shrink-0 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>
              {showMatrix
                ? "Ocultar matriz técnica"
                : "Comparar especificaciones completas"}
            </span>
            {showMatrix ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {showMatrix && (
          <div className="mt-6 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-blue-100 dark:border-slate-800 bg-[#f0f7ff] dark:bg-slate-950 text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                    <th className="py-3.5 px-5 w-2/5">Capacidad / Módulo</th>
                    <th className="py-3.5 px-5 w-1/5 text-center text-[#0c1829] dark:text-white">
                      Emprendedor
                    </th>
                    <th className="py-3.5 px-5 w-1/5 text-center text-[#1d4ed8] dark:text-blue-300 bg-blue-100/50 dark:bg-blue-950/30">
                      Profesional
                    </th>
                    <th className="py-3.5 px-5 w-1/5 text-center text-[#0c1829] dark:text-white">
                      Perpetua
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-50 dark:divide-slate-800 text-xs">
                  {comparisonCategories.map((category, catIndex) => (
                    <React.Fragment key={catIndex}>
                      <tr className="bg-[#f8fbff] dark:bg-slate-900/80 border-t border-blue-100 dark:border-slate-800">
                        <td
                          colSpan={4}
                          className="py-2.5 px-5 font-semibold text-[11px] text-[#0c1829] dark:text-slate-200 uppercase font-mono tracking-wider"
                        >
                          {category.name}
                        </td>
                      </tr>
                      {category.features.map((feat, fIndex) => (
                        <tr
                          key={fIndex}
                          className="hover:bg-[#f0f7ff]/50 dark:hover:bg-slate-800/30"
                        >
                          <td className="py-3 px-5 text-[#0c1829] dark:text-slate-200">
                            {feat.name}
                          </td>
                          <td className="py-3 px-5 text-center text-slate-600 dark:text-slate-400">
                            {typeof feat.emprendedor === "boolean" ? (
                              feat.emprendedor ? (
                                <Check className="w-3.5 h-3.5 text-[#059669] mx-auto" />
                              ) : (
                                <XIcon className="w-3.5 h-3.5 text-slate-300 dark:text-slate-700 mx-auto" />
                              )
                            ) : (
                              <span className="font-medium">
                                {feat.emprendedor}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-5 text-center text-[#0c1829] dark:text-white bg-blue-50/40 dark:bg-blue-950/15 font-medium">
                            {typeof feat.profesional === "boolean" ? (
                              feat.profesional ? (
                                <Check className="w-3.5 h-3.5 text-[#059669] mx-auto" />
                              ) : (
                                <XIcon className="w-3.5 h-3.5 text-slate-300 dark:text-slate-700 mx-auto" />
                              )
                            ) : (
                              <span>{feat.profesional}</span>
                            )}
                          </td>
                          <td className="py-3 px-5 text-center text-[#0c1829] dark:text-white font-medium">
                            {typeof feat.vitalicia === "boolean" ? (
                              feat.vitalicia ? (
                                <Check className="w-3.5 h-3.5 text-[#059669] mx-auto" />
                              ) : (
                                <XIcon className="w-3.5 h-3.5 text-slate-300 dark:text-slate-700 mx-auto" />
                              )
                            ) : (
                              <span>{feat.vitalicia}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-4 bg-[#f0f7ff] dark:bg-slate-950 border-t border-blue-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-slate-600 dark:text-slate-400">
                ¿Operación multi-sucursal o despliegues superiores a 3
                terminales?
              </span>
              <button
                type="button"
                onClick={() => onOpenModal("demo_gratis")}
                className="px-4 py-2 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                Consultar proyecto corporativo
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
