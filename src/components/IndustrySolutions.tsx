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
} from "lucide-react";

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
  image: string;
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
    headline: "Despacha colas en horas pico con cobro mixto y QR de Pago Móvil en 2da pantalla.",
    painPointSolved:
      "Elimina las colas por sacar cuentas con calculadora cuando el cliente paga una parte en billetes de dólar, otra en bolívares y el resto por Pago Móvil.",
    features: [
      "Visor de Cliente en 2da pantalla con QR automático de Pago Móvil y Binance Pay por el monto exacto.",
      "Facturación en impresoras térmicas ESC/POS o máquinas fiscales homologadas SENIAT (HKA, Bixolon, Aclas).",
      "Lectura instantánea de código de barras, catálogo táctil con fotos reales y Bot WhatsApp IA para pedidos 24/7.",
      "Arqueo Ciego al cierre de turno para detectar faltantes de efectivo en dólares o bolívares al instante.",
    ],
    image: "/real-system/v24_pos_terminal.png",
    recommendedPlanKey: "pro_anual",
    recommendedPlanLabel: "Plan Profesional o Vitalicia",
  },
  {
    id: "farmacia",
    name: "Farmacias & Casas Médicas",
    shortLabel: "Farmacias & Salud",
    icon: Pill,
    badge: "MODO FARMACIA INTEGRADO",
    headline: "Control estricto de fechas de vencimiento, psicotrópicos y búsqueda por principio activo.",
    painPointSolved:
      "Evita pérdidas por medicamentos vencidos en estantería y permite que el farmaceuta encuentre sustitutos por componente activo en segundos.",
    features: [
      "Filtro nativo de Modo Farmacia: control de Psicotrópicos / Récipe y alertas de vencimiento (< 60 días).",
      "Búsqueda instantánea por nombre comercial, código de barra, laboratorio o principio activo.",
      "Actualización masiva de costos desde facturas de droguerías con protección de margen en divisas.",
      "Kardex auditable de entradas y salidas por lote FEFO y operador responsable.",
    ],
    image: "/real-system/v24_inventario_kardex.png",
    recommendedPlanKey: "pro_anual",
    recommendedPlanLabel: "Plan Profesional (Hasta 3 Cajas)",
  },
  {
    id: "carniceria",
    name: "Carnicerías, Charcuterías & Panaderías",
    shortLabel: "Carnicerías & Charcuterías",
    icon: Scale,
    badge: "PESAJE ELECTRÓNICO EN VIVO",
    headline: "Conexión directa con tu balanza digital para cobrar por gramos o kilos sin errores de tipeo.",
    painPointSolved:
      "Impide que el empleado digite mal el peso o el precio por kilo de quesos, embutidos y cortes de carne, protegiendo cada gramo de mercancía.",
    features: [
      "Lectura directa del peso desde balanzas electrónicas (Torrey, CAS, Dibal, Toledo) por puerto COM/USB en Windows.",
      "Cálculo automático de fracciones (ej. 0.385 kg) en Dólares y Bolívares a tasa oficial BCV.",
      "Control de mermas, desposte y recetas de producción (BOM) con rebaja automática de insumos.",
      "Arqueo Ciego de caja por denominación de billetes ($1, $5, $10, $20, $50, $100) al cambio de turno.",
    ],
    image: "/real-system/v24_control_caja_arqueo.png",
    recommendedPlanKey: "vitalicia",
    recommendedPlanLabel: "Licencia Vitalicia ($199 Pago Único)",
  },
  {
    id: "ferreteria",
    name: "Ferreterías, Repuestos & Mayoristas",
    shortLabel: "Ferreterías & Repuestos",
    icon: Wrench,
    badge: "CATÁLOGOS DE MILES DE SKUs",
    headline: "Domina inventarios extensos e importa listas de precios de proveedores con visión IA.",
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
    recommendedPlanLabel: "Licencia Vitalicia ($199 Pago Único)",
  },
  {
    id: "multisede",
    name: "Cadenas, Licorerías & Multi-Sucursales",
    shortLabel: "Multi-Caja & Sucursales",
    icon: Building2,
    badge: "GESTIÓN CENTRALIZADA",
    headline: "Supervisa múltiples cajas y sucursales con auditoría forense inmutable en tiempo real.",
    painPointSolved:
      "Te da control absoluto de tus tiendas aunque no estés físicamente en el local, auditando cada descuento, anulación o apertura de gaveta.",
    features: [
      "Panel Multi-Sede: administra Casa Matriz, sucursales, depósitos y nómina Venezuela (IVSS/FAOV/RPE).",
      "Torre de Control en vivo: monitorea cada ticket cobrado y ejecuta Arqueos X remotos sin detener la caja.",
      "Centro de Auditoría Inmutable con firma HMAC y respaldos cifrados AES-256-GCM en tu nube.",
      "Sincronización en red local (LAN/WiFi) sobre PostgreSQL 16 sin depender de internet externo.",
    ],
    image: "/real-system/v24_red_sucursales_multisede.png",
    recommendedPlanKey: "vitalicia",
    recommendedPlanLabel: "Licencia Vitalicia + Cajas Extra",
  },
];

export const IndustrySolutions: React.FC<IndustrySolutionsProps> = ({ onOpenModal }) => {
  const [selectedId, setSelectedId] = useState<string>("minimarket");

  const activeIndustry =
    INDUSTRIES.find((item) => item.id === selectedId) || INDUSTRIES[0];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Selector Horizontal 1px de Sector */}
      <div className="flex flex-wrap border border-[#dcdad0] dark:border-white/10 bg-white dark:bg-[#12151c] divide-y sm:divide-y-0 sm:divide-x divide-[#dcdad0] dark:divide-white/10 mb-8">
        {INDUSTRIES.map((ind) => {
          const Icon = ind.icon;
          const isSelected = ind.id === selectedId;
          return (
            <button
              key={ind.id}
              type="button"
              onClick={() => setSelectedId(ind.id)}
              className={`flex-1 min-w-[170px] flex items-center gap-2 px-4 py-3 text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#0e1014] dark:bg-[#10439f] text-white font-semibold"
                  : "text-[#52555e] dark:text-slate-400 hover:bg-[#eae8e0]/60 dark:hover:bg-white/5 hover:text-[#0e1014] dark:hover:text-white"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{ind.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Ficha Ejecutiva del Sector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#10439f] dark:text-blue-400 font-semibold">
            {activeIndustry.badge}
          </div>

          <h3 className="font-display text-2xl font-bold tracking-tight text-[#0e1014] dark:text-white leading-snug">
            {activeIndustry.headline}
          </h3>

          <div className="p-4 bg-white dark:bg-[#12151c] border border-[#dcdad0] dark:border-white/10 text-xs text-[#52555e] dark:text-slate-300 leading-relaxed">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#10439f] dark:text-blue-400 font-semibold block mb-1">
              Desafío operativo resuelto
            </span>
            {activeIndustry.painPointSolved}
          </div>

          <div className="border-t border-[#dcdad0] dark:border-white/10 divide-y divide-[#dcdad0] dark:divide-white/10">
            {activeIndustry.features.map((feat, idx) => (
              <div
                key={idx}
                className="py-3 flex items-start gap-3 text-xs sm:text-sm text-[#0e1014] dark:text-slate-200"
              >
                <span className="font-mono text-[11px] text-[#10439f] dark:text-blue-400 font-semibold pt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{feat}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#dcdad0] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#52555e] dark:text-slate-400 block">
                Licenciamiento sugerido
              </span>
              <span className="text-xs font-semibold text-[#0e1014] dark:text-white">
                {activeIndustry.recommendedPlanLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal(activeIndustry.recommendedPlanKey)}
              className="px-4 py-2.5 rounded-sm bg-[#10439f] hover:bg-[#0c3582] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
            >
              <span>Solicitar configuración</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-[#0e1014] rounded-md border border-[#232732] overflow-hidden shadow-[0_24px_50px_-20px_rgba(14,16,20,0.3)]">
            <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/10 text-[11px] font-mono text-slate-300">
              <span>{activeIndustry.name}</span>
              <span className="text-[10px] text-blue-300">PostgreSQL 16 · BCV</span>
            </div>
            <div className="bg-[#090b0e]">
              <Image
                src={`${activeIndustry.image}?v=20261117`}
                alt={activeIndustry.name}
                width={1024}
                height={551}
                unoptimized
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
