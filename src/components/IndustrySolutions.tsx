"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ShoppingBasket,
  Pill,
  Scale,
  Wrench,
  Building2,
  CheckCircle2,
  ArrowRight,
  Store,
} from "lucide-react";

interface IndustrySolutionsProps {
  onOpenModal: (plan?: string) => void;
}

interface IndustryItem {
  id: string;
  name: string;
  shortLabel: string;
  icon: any;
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
      "Visor de Cliente en 2da pantalla con generación automática de QR de Pago Móvil por el monto exacto en Bs.",
      "Cobro mixto instantáneo: combina Efectivo USD + Pago Móvil + Punto de Venta en un mismo ticket.",
      "Lectura continua de código de barras (< 12ms) y catálogo táctil con fotos reales para productos sin etiqueta.",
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
      "Kardex auditable de entradas y salidas por lote y operador responsable.",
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
      "Lectura automática del peso desde balanzas electrónicas (Torrey, Systel, CAS, Toledo) vía RS232 o USB.",
      "Cálculo automático de fracciones (ej. 0.385 kg) en Dólares y Bolívares a tasa oficial BCV.",
      "Control de mermas, desposte y recetas de producción (BOM) para panaderías y charcuterías.",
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
    headline: "Domina inventarios extensos e importa listas de precios de proveedores con lectura óptica OCR.",
    painPointSolved:
      "Ahorra días enteros de transcribir facturas de proveedores a mano y evita vender por debajo del costo de reposición.",
    features: [
      "Importador de Facturas y Catálogos (OCR / PDF / Excel): actualiza cientos de costos y márgenes en minutos.",
      "Valorización en tiempo real de todo tu almacén a costo de inversión ($) y precio proyectado de venta.",
      "Emisión de cotizaciones y presupuestos en PDF/WhatsApp indexados en dólares.",
      "Sugerencias predictivas de reposición según la velocidad de venta de los últimos 30 días.",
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
      "Panel Multi-Sede: administra Casa Matriz, sucursales y depósitos desde una sola vista gerencial.",
      "Torre de Control en vivo: monitorea cada ticket cobrado y ejecuta Arqueos X remotos sin detener la caja.",
      "Centro de Auditoría Inmutable: registro imborrable con fecha, hora y usuario de cada ajuste de precio o costo.",
      "Sincronización en red local (LAN/WiFi) a máxima velocidad sin depender de internet.",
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
    <div className="px-4 sm:px-8 lg:px-12 py-10 sm:py-12">
      {/* Selector de Sector Comercial */}
      <div className="flex flex-wrap gap-2 pb-8 border-b border-slate-200/80 dark:border-slate-800/80 mb-8">
        {INDUSTRIES.map((ind) => {
          const Icon = ind.icon;
          const isSelected = ind.id === selectedId;
          return (
            <button
              key={ind.id}
              type="button"
              onClick={() => setSelectedId(ind.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium transition-colors border cursor-pointer ${
                isSelected
                  ? "bg-slate-950 dark:bg-white text-white dark:text-slate-950 border-slate-950 dark:border-white font-semibold"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{ind.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Ficha Ejecutiva del Sector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {activeIndustry.badge}
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-950 dark:text-white leading-snug">
            {activeIndustry.headline}
          </h3>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-900 dark:text-slate-200 font-semibold block mb-1">
              Desafío operativo resuelto
            </span>
            {activeIndustry.painPointSolved}
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {activeIndustry.features.map((feat, idx) => (
              <div
                key={idx}
                className="py-2.5 flex items-start gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
              >
                <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 pt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{feat}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 dark:text-slate-500 block">
                Licenciamiento sugerido
              </span>
              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                {activeIndustry.recommendedPlanLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal(activeIndustry.recommendedPlanKey)}
              className="px-4 py-2.5 rounded-md bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
            >
              <span>Solicitar configuración</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-[#0b0f17] rounded-xl border border-slate-300 dark:border-slate-800 p-1.5 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.15)] overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800/90 text-[11px] font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-700 inline-block" />
                <span className="w-2 h-2 rounded-full bg-slate-700 inline-block" />
                <span className="w-2 h-2 rounded-full bg-slate-700 inline-block" />
                <span className="ml-1.5 text-slate-300">{activeIndustry.name}</span>
              </div>
              <span className="text-[10px] text-slate-500">SQLite Offline · BCV</span>
            </div>

            <div className="rounded-b-lg overflow-hidden bg-[#0b0f17]">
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
