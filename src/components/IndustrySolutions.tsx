"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ShoppingBasket,
  Pill,
  Scale,
  Wrench,
  Building2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { LiveBlindAuditPanel } from "@/components/LiveHardwareShowcase";
import { formatUsd, getPlanPricing } from "@/lib/promo";
import { CHRISTMAS_PROMO, usePromoStatus } from "@/lib/usePromoStatus";

interface IndustrySolutionsProps {
  onOpenModal: (plan?: string) => void;
}

interface IndustryItem {
  id: string;
  name: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  headline: string;
  painPointSolved: string;
  features: string[];
  image?: string;
  useLiveAudit?: boolean;
  recommendedPlanKey: string;
  recommendedPlanLabel: string;
}

const INDUSTRIES: IndustryItem[] = [
  {
    id: "minimarket",
    name: "Minimarkets, Bodegones & Abastos",
    shortLabel: "Minimarkets & Bodegones",
    icon: ShoppingBasket,
    badge: "ALTA ROTACIÓN EN CAJA",
    headline:
      "Despacha colas en horas pico con cobro mixto y QR de Pago Móvil en 2da pantalla.",
    painPointSolved:
      "Elimina las colas por sacar cuentas con calculadora cuando el cliente paga una parte en billetes de dólar, otra en bolívares y el resto por Pago Móvil.",
    features: [
      "Visor de Cliente en 2da pantalla con QR automático de Pago Móvil y Binance Pay por el monto exacto.",
      "Facturación en impresoras térmicas ESC/POS o máquinas fiscales homologadas SENIAT (HKA, Bixolon, Aclas).",
      "Lectura instantánea de código de barras, catálogo táctil con fotos reales y Bot WhatsApp IA para pedidos 24/7.",
      "Arqueo Ciego al cierre de turno para detectar faltantes de efectivo en dólares o bolívares al instante.",
    ],
    image: "/real-system/v24_pos_terminal.png",
    recommendedPlanKey: "vitalicia_android",
    recommendedPlanLabel: "Pack PC + Android ($189.99 · 37% OFF)",
  },
  {
    id: "farmacia",
    name: "Farmacias & Casas Médicas",
    shortLabel: "Farmacias & Salud",
    icon: Pill,
    badge: "MODO FARMACIA INTEGRADO",
    headline:
      "Control estricto de fechas de vencimiento, psicotrópicos y búsqueda por principio activo.",
    painPointSolved:
      "Evita pérdidas por medicamentos vencidos en estantería y permite que el farmaceuta encuentre sustitutos por componente activo en segundos.",
    features: [
      "Filtro nativo de Modo Farmacia: control de Psicotrópicos / Récipe y alertas de vencimiento (< 60 días).",
      "Búsqueda instantánea por nombre comercial, código de barra, laboratorio o principio activo.",
      "Actualización masiva de costos desde facturas de droguerías con protección de margen en divisas.",
      "Kardex auditable de entradas y salidas por lote FEFO y operador responsable.",
    ],
    image: "/real-system/v24_inventario_kardex.png",
    recommendedPlanKey: "vitalicia_android",
    recommendedPlanLabel: "Pack PC + Android ($189.99 · 37% OFF)",
  },
  {
    id: "carniceria",
    name: "Carnicerías, Charcuterías & Panaderías",
    shortLabel: "Carnicerías & Charcuterías",
    icon: Scale,
    badge: "PESAJE ELECTRÓNICO EN VIVO",
    headline:
      "Conexión directa con tu balanza digital para cobrar por gramos o kilos sin errores de tipeo.",
    painPointSolved:
      "Impide que el empleado digite mal el peso o el precio por kilo de quesos, embutidos y cortes de carne, protegiendo cada gramo de mercancía.",
    features: [
      "Lectura directa del peso desde balanzas electrónicas (Torrey, CAS, Dibal, Toledo) por puerto COM/USB en Windows.",
      "Cálculo automático de fracciones (ej. 0.385 kg) en Dólares y Bolívares a tasa oficial BCV.",
      "Control de mermas, desposte y recetas de producción (BOM) con rebaja automática de insumos.",
      "Arqueo Ciego de caja por denominación de billetes ($1, $5, $10, $20, $50, $100) al cambio de turno.",
    ],
    useLiveAudit: true,
    recommendedPlanKey: "vitalicia",
    recommendedPlanLabel: "Versión PC ($164.99 Pago Único · 34% OFF)",
  },
  {
    id: "ferreteria",
    name: "Ferreterías, Repuestos & Mayoristas",
    shortLabel: "Ferreterías & Repuestos",
    icon: Wrench,
    badge: "CATÁLOGOS DE MILES DE SKUs",
    headline:
      "Domina inventarios extensos e importa listas de precios de proveedores con visión IA.",
    painPointSolved:
      "Ahorra días enteros de transcribir facturas de proveedores a mano y evita vender por debajo del costo de reposición.",
    features: [
      "Importador de Facturas y Catálogos con IA (PDF/Foto/Excel): actualiza cientos de costos y márgenes en minutos.",
      "Valorización en tiempo real de todo tu almacén a costo de inversión ($) y precio proyectado de venta.",
      "Cotizaciones, notas de entrega, cuentas por cobrar y contabilidad automática PUC Venezuela.",
      "Sugerencias predictivas de reposición según la velocidad real de rotación de cada referencia.",
    ],
    image: "/real-system/v24_importador_facturas_ocr.png",
    recommendedPlanKey: "vitalicia",
    recommendedPlanLabel: "Versión PC ($164.99 Pago Único · 34% OFF)",
  },
  {
    id: "multisede",
    name: "Cadenas, Licorerías & Multi-Sucursales",
    shortLabel: "Multi-Caja & Sucursales",
    icon: Building2,
    badge: "GESTIÓN CENTRALIZADA",
    headline:
      "Supervisa múltiples cajas y sucursales con auditoría forense inmutable en tiempo real.",
    painPointSolved:
      "Te da control absoluto de tus tiendas aunque no estés físicamente en el local, auditando cada descuento, anulación o apertura de gaveta.",
    features: [
      "Panel Multi-Sede: administra Casa Matriz, sucursales, depósitos y nómina Venezuela (IVSS/FAOV/RPE).",
      "Torre de Control en vivo: monitorea cada ticket cobrado y ejecuta Arqueos X remotos sin detener la caja.",
      "Centro de Auditoría Inmutable con firma HMAC y respaldos cifrados AES-256-GCM en tu nube.",
      "Sincronización en red local (LAN/WiFi) sobre PostgreSQL 16 sin depender de internet externo.",
    ],
    image: "/real-system/v24_red_sucursales_multisede.png",
    recommendedPlanKey: "vitalicia_android",
    recommendedPlanLabel: "Pack PC + Android + Cajas Extra",
  },
];

export const IndustrySolutions: React.FC<IndustrySolutionsProps> = ({
  onOpenModal,
}) => {
  const [selectedId, setSelectedId] = useState<string>("minimarket");
  const { isActive: promoActive } = usePromoStatus();
  const refNow = promoActive ? 0 : Number.MAX_SAFE_INTEGER;
  const pcPlan = getPlanPricing("vitalicia", refNow);
  const comboPlan = getPlanPricing("vitalicia_android", refNow);

  const activeIndustry =
    INDUSTRIES.find((item) => item.id === selectedId) || INDUSTRIES[0];

  const dynamicRecommendedLabel =
    activeIndustry.recommendedPlanKey === "vitalicia_android"
      ? promoActive
        ? `Pack PC + Android ($${formatUsd(comboPlan.priceUsd)} · ${comboPlan.discountPercent}% OFF hasta el ${CHRISTMAS_PROMO.deadlineShort})`
        : `Pack PC + Android ($${formatUsd(comboPlan.priceUsd)} Pago Único)`
      : activeIndustry.recommendedPlanKey === "vitalicia"
      ? promoActive
        ? `Versión PC ($${formatUsd(pcPlan.priceUsd)} · ${pcPlan.discountPercent}% OFF hasta el ${CHRISTMAS_PROMO.deadlineShort})`
        : `Versión PC ($${formatUsd(pcPlan.priceUsd)} Pago Único)`
      : activeIndustry.recommendedPlanLabel;

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 pt-6 pb-4">
      {/* Selector Horizontal en Pills */}
      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 shadow-xs mb-8">
        {INDUSTRIES.map((ind) => {
          const Icon = ind.icon;
          const isSelected = ind.id === selectedId;
          return (
            <button
              key={ind.id}
              type="button"
              onClick={() => setSelectedId(ind.id)}
              className={`flex-1 min-w-[165px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#1d4ed8] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:bg-[#f0f7ff] dark:hover:bg-slate-800 hover:text-[#0c1829] dark:hover:text-white"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{ind.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Ficha Ejecutiva del Sector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex px-2.5 py-1 rounded-full bg-white dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-[10px] font-mono uppercase tracking-wider text-[#1d4ed8] dark:text-blue-400 font-semibold shadow-xs">
            {activeIndustry.badge}
          </div>

          <h3 className="font-display text-2xl font-bold tracking-tight text-[#0c1829] dark:text-white leading-snug">
            {activeIndustry.headline}
          </h3>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed shadow-xs">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#1d4ed8] dark:text-blue-400 font-semibold block mb-1">
              Desafío operativo resuelto
            </span>
            {activeIndustry.painPointSolved}
          </div>

          <div className="space-y-2.5 pt-2">
            {activeIndustry.features.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-blue-200/70 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                Licenciamiento sugerido
              </span>
              <span className="text-xs font-semibold text-[#0c1829] dark:text-white">
                {dynamicRecommendedLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal(activeIndustry.recommendedPlanKey)}
              className="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer shrink-0"
            >
              <span>Solicitar configuración</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          {activeIndustry.useLiveAudit ? (
            <LiveBlindAuditPanel />
          ) : (
            <div className="rounded-2xl bg-[#0c1829] border border-blue-200/60 dark:border-slate-800 overflow-hidden shadow-xl max-w-[720px] mx-auto">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#0c1829] border-b border-slate-800 text-[11px] font-mono text-slate-200">
                <span>{activeIndustry.name}</span>
                <span className="text-[10px] text-emerald-400">
                  PostgreSQL 16 · BCV
                </span>
              </div>
              <div className="bg-[#0c1829]">
                <Image
                  src={`${activeIndustry.image}?v=20261117`}
                  alt={activeIndustry.name}
                  width={1024}
                  height={551}
                  unoptimized
                  className="w-full h-auto block"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
