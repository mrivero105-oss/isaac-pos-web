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
  Sparkles,
  Smartphone,
  Monitor,
  Building2,
  Clock,
} from "lucide-react";
import { formatUsd, getPlanPricing } from "@/lib/promo";
import { CHRISTMAS_PROMO, usePromoStatus } from "@/lib/usePromoStatus";

interface PricingProps {
  onOpenModal: (plan?: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenModal }) => {
  const [showMatrix, setShowMatrix] = useState<boolean>(false);
  const { isActive: promoActive, remaining: promoRemaining } = usePromoStatus();
  const refNow = promoActive ? 0 : Number.MAX_SAFE_INTEGER;
  const pcPlan = getPlanPricing("vitalicia", refNow);
  const comboPlan = getPlanPricing("vitalicia_android", refNow);

  const comparisonCategories = [
    {
      name: "Operación de Mostrador & Ventas",
      features: [
        {
          name: "Terminales incluidas de por vida",
          pc: "1 Admin + 1 Caja PC (+$49/caja extra)",
          combo: "1 Admin + 1 Caja PC + App Android LAN",
          multisede: "4+ Cajas y sucursales a medida",
        },
        {
          name: "Ventas y emisión de tickets ilimitados",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Cobro bimonetario dual (USD y Bs a tasa BCV en vivo)",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Modo 100% Offline (vende sin conexión a internet)",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "App Móvil Android nativa (Preventa, comandera y escáner)",
          pc: false,
          combo: true,
          multisede: true,
        },
        {
          name: "Visor de Cliente en 2da pantalla con QR Pago Móvil / Binance",
          pc: true,
          combo: true,
          multisede: true,
        },
      ],
    },
    {
      name: "Seguridad & Blindaje de Caja",
      features: [
        {
          name: "Corte de caja estándar (Reportes X y Z)",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Arqueo Ciego Certificado (cajero cuenta sin ver saldo)",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Control de cajeros con PIN individual y jerarquías",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Auditoría forense de anulaciones, descuentos y gaveta",
          pc: true,
          combo: true,
          multisede: true,
        },
      ],
    },
    {
      name: "Inventario, Almacenes & Kardex",
      features: [
        {
          name: "Catálogo ilimitado de productos y códigos de barras",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Modo Farmacia (lotes, FEFO, vencimientos) & Boutique",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Gestión multialmacén, kardex y transferencias",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Importación masiva de catálogo desde Excel (.xlsx)",
          pc: "Asistida por AnyDesk",
          combo: "Realizada 1 a 1 por Ingeniero",
          multisede: "Migración dedicada multi-sede",
        },
      ],
    },
    {
      name: "Hardware & Periféricos Compatibles",
      features: [
        {
          name: "Impresoras térmicas ESC/POS (58mm y 80mm USB/LAN/BT)",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Máquinas fiscales homologadas SENIAT (HKA, Bixolon, Aclas)",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Lectores de código de barras 1D/2D y gaveta RJ11",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Integración con balanzas electrónicas (COM / USB)",
          pc: true,
          combo: true,
          multisede: true,
        },
      ],
    },
    {
      name: "Propiedad, Datos & Soporte Humano",
      features: [
        {
          name: "Modelo de inversión",
          pc: "Pago Único Definitivo (Sin mensualidades)",
          combo: "Pago Único Definitivo (Sin mensualidades)",
          multisede: "Pago Único Corporativo",
        },
        {
          name: "Propiedad de la base de datos (PostgreSQL 16 local)",
          pc: "100% Local bajo tu custodia",
          combo: "100% Local bajo tu custodia",
          multisede: "100% Local + Respaldo cifrado",
        },
        {
          name: "Instalación remota 1 a 1 vía AnyDesk incluida",
          pc: true,
          combo: true,
          multisede: true,
        },
        {
          name: "Garantía de satisfacción de 30 días",
          pc: true,
          combo: true,
          multisede: true,
        },
      ],
    },
  ];

  return (
    <section
      id="precios"
      className="relative border-b border-blue-100 dark:border-slate-800 bg-white dark:bg-[#0b1120] text-[#0c1829] dark:text-slate-100 transition-colors duration-200 scroll-mt-24"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-14">
        {/* Cabecera de Licenciamiento Navideño */}
        <div className="pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[11px] uppercase tracking-[0.16em] font-bold mb-3 ${
                promoActive
                  ? "bg-red-600/10 dark:bg-red-500/15 border-red-500/30 text-red-600 dark:text-red-300"
                  : "bg-[#f0f7ff] dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/30 text-[#1d4ed8] dark:text-blue-300"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {promoActive
                  ? `Oferta Navideña · Hasta ${CHRISTMAS_PROMO.maxDiscountPercent}% de Descuento · Hasta el ${CHRISTMAS_PROMO.deadlineShort}`
                  : "Licenciamiento Vitalicio · Pago Único"}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-[-0.03em] text-[#0c1829] dark:text-white leading-tight">
              Pago único definitivo. Sin mensualidades ni comisiones.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
              {promoActive
                ? `Adquiere tu licencia perpetua con hasta ${CHRISTMAS_PROMO.maxDiscountPercent}% OFF por Navidad (válida hasta el ${CHRISTMAS_PROMO.deadlineWithTime}). Liquidación en divisas o en bolívares a tasa oficial BCV, sin rentas futuras.`
                : "Adquiere tu licencia perpetua en un solo pago definitivo. Liquidación en divisas o en bolívares a tasa oficial BCV, sin rentas futuras."}{" "}
              <button
                type="button"
                onClick={() => onOpenModal("demo_gratis")}
                className="font-semibold text-[#059669] dark:text-emerald-400 hover:underline cursor-pointer"
              >
                ¿Prefieres evaluarlo primero? Solicita una demo gratis de 7 días →
              </button>
            </p>
          </div>

          {promoActive ? (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#0c1829] to-[#7f1d1d] border border-amber-400/40 text-white shadow-md self-start lg:self-auto">
              <div className="flex items-center gap-2 text-xs font-mono">
                <Clock className="w-4 h-4 text-amber-300 shrink-0" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-amber-300 font-bold">
                    Fecha límite de la oferta
                  </div>
                  <div className="font-bold text-white">
                    {CHRISTMAS_PROMO.deadlineLong}
                  </div>
                </div>
              </div>
              {promoRemaining && !promoRemaining.expired && (
                <div className="flex items-center gap-1.5 sm:pl-3 sm:border-l sm:border-white/20 font-mono text-xs tabular-nums">
                  {[
                    { value: String(promoRemaining.days).padStart(2, "0"), label: "D" },
                    { value: String(promoRemaining.hours).padStart(2, "0"), label: "H" },
                    { value: String(promoRemaining.minutes).padStart(2, "0"), label: "M" },
                    { value: String(promoRemaining.seconds).padStart(2, "0"), label: "S" },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="px-2 py-1 rounded-lg bg-black/35 border border-white/15 text-center min-w-[38px]"
                    >
                      <span className="font-extrabold text-amber-300">{unit.value}</span>
                      <span className="text-[9px] text-white/70 ml-0.5">{unit.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#f0f7ff] dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 text-xs font-mono text-[#0c1829] dark:text-slate-200 self-start lg:self-auto">
              <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
              <span>
                Licencia Vitalicia · <strong>0% Mensualidades</strong> · 100% Offline
              </span>
            </div>
          )}
        </div>

        {/* 3 Tarjetas de Pago Único (Oferta Navideña hasta 37% OFF) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Plan 1: Versión PC */}
          <div className="rounded-2xl bg-[#f0f7ff]/70 dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-600/10 dark:bg-blue-500/15 text-[#1d4ed8] dark:text-blue-400 flex items-center justify-center">
                    <Monitor className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0c1829] dark:text-white">
                    Versión PC
                  </h3>
                </div>
                {promoActive && (
                  <span className="text-[10px] font-mono uppercase tracking-wider text-red-600 dark:text-red-300 bg-red-500/10 border border-red-500/30 px-2.5 py-1 rounded-full font-bold">
                    {pcPlan.discountPercent}% OFF · Ahorras ${formatUsd(pcPlan.savingsUsd)}
                  </span>
                )}
              </div>

              <div className="pb-6 mb-6 border-b border-blue-200/60 dark:border-slate-800">
                {promoActive && (
                  <div className="text-sm font-mono text-slate-500 dark:text-slate-400 mb-1">
                    Antes{" "}
                    <span className="line-through decoration-red-500 decoration-2 font-semibold">
                      ${pcPlan.regularPriceUsd} USD
                    </span>
                  </div>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-extrabold text-[#0c1829] dark:text-white font-mono tabular-nums tracking-tight">
                    ${formatUsd(pcPlan.priceUsd)}
                  </span>
                  <span className="text-slate-600 dark:text-slate-300 text-sm font-mono font-bold">
                    USD · Pago único
                  </span>
                </div>
                <div className="text-xs text-[#059669] dark:text-emerald-400 mt-2 font-mono font-semibold">
                  1 Administrador + 1 Caja PC · Sin mensualidades
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>
                    Suite POS + ERP completa en Windows (Fiscal SENIAT, Térmicas,
                    Balanzas)
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>
                    Cobro bimonetario USD / Bs. a tasa BCV en vivo + 100% Offline
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>
                    Visor Cliente 2da pantalla con QR, Arqueo Ciego y Kardex
                    multialmacén
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>
                    Base de datos PostgreSQL 16 local bajo tu custodia perpetua
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>
                    Instalación remota AnyDesk + migración inicial desde Excel
                    (+$49/caja extra)
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal("vitalicia")}
              className="mt-8 w-full py-3.5 px-4 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <span>Adquirir Versión PC (${formatUsd(pcPlan.priceUsd)})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Plan 2: Pack PC + App Android (Más Popular · Destacado Navideño) */}
          <div className="rounded-2xl bg-[#0c1829] text-white border-2 border-amber-400 p-6 sm:p-8 flex flex-col justify-between relative shadow-[0_24px_60px_-15px_rgba(251,191,36,0.28)]">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-red-600 to-red-700 border border-amber-300 text-white font-mono text-[11px] font-extrabold uppercase tracking-wider shadow-lg whitespace-nowrap">
              {promoActive ? `MÁS POPULAR · AHORRAS $${formatUsd(comboPlan.savingsUsd)}` : "MÁS POPULAR · PACK COMPLETO"}
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-5 pt-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-400/15 text-amber-300 flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    PC + App Android
                  </h3>
                </div>
                {promoActive && (
                  <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 bg-amber-400/15 border border-amber-400/35 px-2.5 py-1 rounded-full font-bold">
                    {comboPlan.discountPercent}% OFF
                  </span>
                )}
              </div>

              <div className="pb-6 mb-6 border-b border-white/15">
                {promoActive && (
                  <div className="text-sm font-mono text-slate-400 mb-1">
                    Antes{" "}
                    <span className="line-through decoration-red-500 decoration-2 font-semibold">
                      ${comboPlan.regularPriceUsd} USD
                    </span>
                  </div>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-extrabold text-amber-300 font-mono tabular-nums tracking-tight">
                    ${formatUsd(comboPlan.priceUsd)}
                  </span>
                  <span className="text-slate-200 text-sm font-mono font-bold">
                    USD · Pago único
                  </span>
                </div>
                <div className="text-xs text-emerald-400 mt-2 font-mono font-semibold">
                  Caja PC + App Móvil Android · Sin mensualidades
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-200">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Todo el 100% de la Versión PC:</strong>{" "}
                    POS, Inventario, Farmacia/Lotes, Fiscal SENIAT, Arqueo Ciego y BI
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">App Móvil Android Nativa (APK):</strong>{" "}
                    sincronización instantánea por Wi-Fi local sin gastar internet
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Preventa de pasillo y comandera: toma pedidos y envíalos directo
                    a caja en 1 clic
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Escáner de precios con la cámara del celular, auditoría de stock
                    y ventas en vivo
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Instalación remota VIP vía AnyDesk + migración desde Excel
                    incluida
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal("vitalicia_android")}
              className="mt-8 w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 border border-amber-300/40 transition-all cursor-pointer"
            >
              <span>
                {promoActive
                  ? `Aprovechar Pack PC + Android ($${formatUsd(comboPlan.priceUsd)})`
                  : `Adquirir Pack PC + Android ($${formatUsd(comboPlan.priceUsd)})`}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Plan 3: Proyecto Multi-Sede */}
          <div className="rounded-2xl bg-[#f0f7ff]/70 dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-600/10 dark:bg-emerald-500/15 text-[#059669] dark:text-emerald-400 flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0c1829] dark:text-white">
                    Proyecto Multi-Sede
                  </h3>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#1d4ed8] dark:text-blue-400 bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700 px-2.5 py-1 rounded-full font-semibold">
                  A Medida
                </span>
              </div>

              <div className="pb-6 mb-6 border-b border-blue-200/60 dark:border-slate-800">
                <div className="text-sm font-mono text-slate-500 dark:text-slate-400 mb-1">
                  Cajas adicionales desde +$49 pago único
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-[#0c1829] dark:text-white font-mono tracking-tight">
                    4+ Cajas
                  </span>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-2 font-mono">
                  Supermercados, cadenas y almacenes en red LAN
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>
                    Arquitectura Cliente-Servidor en PostgreSQL 16 para alto tráfico
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>
                    Cajas Windows + App Android sincronizadas en tiempo real
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>
                    Despliegue remoto 1 a 1 vía AnyDesk y capacitación de cajeros
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Garantía comercial de 30 días sin riesgo</span>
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
              className="mt-8 w-full py-3.5 px-4 rounded-xl border border-blue-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-[#1d4ed8] hover:text-white hover:border-[#1d4ed8] text-[#1d4ed8] dark:text-white font-bold uppercase tracking-wider text-xs transition-all cursor-pointer shadow-xs"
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
                  Demo gratis de 7 días
                </strong>{" "}
                + garantía comercial de 30 días sin mensualidades ni cobros ocultos.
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
                      Versión PC (${formatUsd(pcPlan.priceUsd)})
                    </th>
                    <th className="py-3.5 px-5 w-1/5 text-center text-[#1d4ed8] dark:text-amber-300 bg-blue-100/50 dark:bg-amber-950/20">
                      PC + Android (${formatUsd(comboPlan.priceUsd)})
                    </th>
                    <th className="py-3.5 px-5 w-1/5 text-center text-[#0c1829] dark:text-white">
                      Multi-Sede (4+)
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
                            {typeof feat.pc === "boolean" ? (
                              feat.pc ? (
                                <Check className="w-3.5 h-3.5 text-[#059669] mx-auto" />
                              ) : (
                                <XIcon className="w-3.5 h-3.5 text-slate-300 dark:text-slate-700 mx-auto" />
                              )
                            ) : (
                              <span className="font-medium">{feat.pc}</span>
                            )}
                          </td>
                          <td className="py-3 px-5 text-center text-[#0c1829] dark:text-white bg-blue-50/40 dark:bg-amber-950/10 font-medium">
                            {typeof feat.combo === "boolean" ? (
                              feat.combo ? (
                                <Check className="w-3.5 h-3.5 text-[#059669] mx-auto" />
                              ) : (
                                <XIcon className="w-3.5 h-3.5 text-slate-300 dark:text-slate-700 mx-auto" />
                              )
                            ) : (
                              <span>{feat.combo}</span>
                            )}
                          </td>
                          <td className="py-3 px-5 text-center text-[#0c1829] dark:text-white font-medium">
                            {typeof feat.multisede === "boolean" ? (
                              feat.multisede ? (
                                <Check className="w-3.5 h-3.5 text-[#059669] mx-auto" />
                              ) : (
                                <XIcon className="w-3.5 h-3.5 text-slate-300 dark:text-slate-700 mx-auto" />
                              )
                            ) : (
                              <span>{feat.multisede}</span>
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
                ¿Operación multi-sucursal o despliegues superiores a 3 terminales?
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
