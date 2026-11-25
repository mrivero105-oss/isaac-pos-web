"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ShoppingCart,
  Receipt,
  Package,
  Truck,
  Users,
  Database,
  Landmark,
  CheckCircle2,
  ShieldCheck,
  Maximize2,
  Banknote,
  BrainCircuit,
  TrendingUp,
  Warehouse,
  Hammer,
  FileSpreadsheet,
  Settings,
  Monitor,
  Activity,
  BarChart3,
  FileText,
} from "lucide-react";

interface SubModule {
  id: string;
  name: string;
  badge: string;
  icon: any;
  title: string;
  description: string;
  image?: string;
  highlights: string[];
  isDisplayDemo?: boolean;
}

interface PillarCategory {
  id: string;
  name: string;
  icon: any;
  badge: string;
  subModules: SubModule[];
}

const PILLARS: PillarCategory[] = [
  {
    id: "ventas",
    name: "Ventas & Mostrador",
    icon: ShoppingCart,
    badge: "OPERACIÓN EXPRESS",
    subModules: [
      {
        id: "pos",
        name: "POS Táctil Bimonetario",
        badge: "Cobro Dual USD / Bs",
        icon: ShoppingCart,
        title: "Terminal de Venta con Catálogo Táctil y Tasa BCV Oficial",
        description:
          "Facturación ultra rápida para bodegas, farmacias y minimarkets. Catálogo visual con fotos reales, 10+ categorías, cálculo en vivo a tasa oficial BCV, balanza electrónica y cobro multimoneda.",
        image: "/real-system/v24_pos_terminal.png",
        highlights: [
          "Catálogo visual con fotos reales y categorías filtrables",
          "Cálculo automático de bolívares según la tasa BCV del día",
          "Cobro multimoneda: Efectivo $, Pago Móvil, Punto, Zelle, Transferencia",
          "Integración con balanzas electrónicas por peso al instante",
        ],
      },
      {
        id: "display",
        name: "Visor Cliente (QR Pago Móvil)",
        badge: "QR Dinámico en Vivo",
        icon: Monitor,
        title: "Visor Secundario con QR de Pago Móvil para el Comprador",
        description:
          "Conecta una segunda pantalla o tablet orientada al cliente. El comprador audita su cuenta en tiempo real y el sistema genera automáticamente el código QR de Pago Móvil con el monto exacto para escanear y pagar sin teclear datos.",
        image: "/real-system/v24_visor_cliente_qr.png",
        highlights: [
          "Generación instantánea de código QR con datos bancarios y monto en Bs.",
          "Visualización bimonetaria transparente en USD y Bs a tasa BCV",
          "Reduce colas y elimina errores al transcribir números de teléfono o cédula",
          "Pantalla personalizable con el logo y bienvenida de tu comercio",
        ],
      },
      {
        id: "display_idle",
        name: "Visor Cliente (Modo Bienvenida)",
        badge: "Identidad Comercial",
        icon: Monitor,
        title: "Pantalla de Bienvenida del Cliente con Tasa BCV y Métodos de Pago",
        description:
          "Cuando la caja está disponible esperando al próximo cliente, el segundo monitor proyecta el emblema de tu negocio, la tasa oficial BCV vigente del día y los métodos de pago aceptados.",
        image: "/real-system/v24_visor_cliente_idle.png",
        highlights: [
          "Exhibición permanente de la Tasa Oficial BCV para transparencia total",
          "Personalización con el nombre, logo y mensaje de tu comercio",
          "Indicador en vivo de métodos de pago (Pago Móvil, Punto, Divisas)",
          "Conmutación automática al carrito de compras apenas se escanea el primer artículo",
        ],
      },
      {
        id: "arqueo",
        name: "Arqueo Ciego de Caja",
        badge: "Anti-Robo Hormiga",
        icon: Banknote,
        title: "Control de Caja & Conteo Ciego por Billetes",
        description:
          "El cajero cuenta físicamente los billetes en su gaveta ($1, $5, $10, $20, $50, $100) y declara el dinero sin ver el total del sistema. Evita robos hormiga y fugas de efectivo con cierre correlativo Corte Z.",
        image: "/real-system/v24_control_caja_arqueo.png",
        highlights: [
          "Declaración a ciegas: el cajero no ve el saldo teórico del sistema",
          "Conteo rápido por denominación de billetes en dólares y bolívares",
          "Detección instantánea de cualquier faltante o sobrante de caja",
          "Apertura de gaveta RJ11 e impresión de comprobante de turno",
        ],
      },
      {
        id: "monitoreo",
        name: "Monitoreo en Tiempo Real",
        badge: "Torre de Control",
        icon: Activity,
        title: "Supervisión Central de Cajas y Feed de Cobros en Vivo",
        description:
          "Monitorea en tiempo real todas las cajas activas en tu negocio. Visualiza recaudación acumulada, efectivo físico en gaveta, cobros digitales y un feed segundo a segundo de cada ticket cobrado.",
        image: "/real-system/v24_monitoreo_cajas_remoto.png",
        highlights: [
          "Vista unificada de todas las terminales en red local (LAN/WiFi)",
          "Auditoría en vivo de ventas cobradas (débito, pago móvil, divisas)",
          "Historial de expedientes por cajero y cierres de turno",
          "Arqueo X remoto para supervisar sin interrumpir el mostrador",
        ],
      },
    ],
  },
  {
    id: "inventario",
    name: "Inventario & Reposición",
    icon: Package,
    badge: "CONTROL TOTAL DE STOCK",
    subModules: [
      {
        id: "stock",
        name: "Control de Stock & Kardex",
        badge: "895+ SKUs Activos",
        icon: Package,
        title: "Catálogo Centralizado de Artículos & Valorización de Almacén",
        description:
          "Monitoreo completo de inventario con valorización total de inversión a costo ($11,666.79) y retail proyectado con margen de ganancia (+31.7%). Incluye modo farmacia para psicotrópicos y fechas de vencimiento.",
        image: "/real-system/v24_inventario_kardex.png",
        highlights: [
          "Kardex con entradas, salidas y valorización total del almacén",
          "Modo Farmacia con control de recetas médicas y psicotrópicos",
          "Alertas visuales de productos próximos a vencer (< 60 días)",
          "Exportación e importación masiva a Excel y generación de catálogo PDF",
        ],
      },
      {
        id: "reposicion",
        name: "Sugerencias de Reposición",
        badge: "Analítica Predictiva",
        icon: TrendingUp,
        title: "Monitoreo Predictivo de Quiebres y Sugerencias de Compra",
        description:
          "Algoritmo analítico que calcula la velocidad de rotación de cada producto en los últimos 30 días y te indica exactamente cuántos días de stock te quedan y qué productos debes reponer hoy para no quedarte sin mercancía.",
        image: "/real-system/v24_sugerencias_reposicion.png",
        highlights: [
          "Detección automática de existencias críticas y productos agotados",
          "Cálculo analítico de velocidad de venta diaria por artículo",
          "Estimación de días restantes de inventario antes de quiebre",
          "Botón directo de reposición rápida (+1, +10 unidades)",
        ],
      },
      {
        id: "proveedores",
        name: "Proveedores & Compras",
        badge: "Abastecimiento",
        icon: Truck,
        title: "Directorio de Distribuidores con Pedidos por WhatsApp",
        description:
          "Administra los datos de tus mayoristas y distribuidores. Control de facturas de compra a crédito, cuentas por pagar y botón para generar y enviar pedidos directamente por WhatsApp con 1 clic.",
        image: "/real-system/v24_proveedores_compras.png",
        highlights: [
          "Directorio comercial con teléfonos, RIF y balances contables al día",
          "Botón de 'Pedir' directo a WhatsApp con lista de productos requeridos",
          "Control de órdenes en tránsito y facturas digitalizadas",
          "Gestión de cuentas por pagar y estado de solvencia",
        ],
      },
      {
        id: "importador",
        name: "Importador de Facturas (OCR)",
        badge: "Lectura Óptica OCR",
        icon: FileText,
        title: "Importador de Catálogos y Facturas de Proveedores (PDF/Foto)",
        description:
          "Digitaliza facturas de mayoristas escaneadas o en PDF. El motor lee automáticamente los códigos, bultos y nuevos precios de compra para actualizar tus costos y márgenes sin transcribir a mano.",
        image: "/real-system/v24_importador_facturas_ocr.png",
        highlights: [
          "Captura directa desde escáner USB, cámara web o archivo PDF/JPG",
          "Lectura óptica de comprobantes con detección de códigos y montos",
          "Asociación automática al catálogo de productos del inventario",
          "Actualización masiva de costos cuidando tus márgenes de ganancia",
        ],
      },
    ],
  },
  {
    id: "seguridad",
    name: "Seguridad & Gerencia",
    icon: ShieldCheck,
    badge: "CONTROL Y PROTECCIÓN",
    subModules: [
      {
        id: "auditoria",
        name: "Centro de Auditoría Inmutable",
        badge: "Registro Inmutable",
        icon: ShieldCheck,
        title: "Centro de Auditoría Inmutable y Trazabilidad de Eventos",
        description:
          "Bitácora blindada que registra con fecha, hora y usuario responsable cada cambio de costo, aumento de PVP, inicio de sesión o apertura de gaveta. Nada se puede borrar ni alterar a espaldas del dueño.",
        image: "/real-system/v24_centro_auditoria.png",
        highlights: [
          "Auditoría forense de miles de eventos con usuario y fecha exacta",
          "Seguimiento riguroso a cambios de precios y ajustes de costos",
          "Trazabilidad de aperturas de gaveta y retiro de dinero",
          "Filtros por cajero, fecha, tipo de acción y exportación a Excel",
        ],
      },
      {
        id: "bi",
        name: "Inteligencia Empresarial (BI)",
        badge: "Indicadores En Vivo",
        icon: BarChart3,
        title: "Tablero Ejecutivo de Inteligencia Empresarial y Rentabilidad",
        description:
          "Métricas clave de rentabilidad en tiempo real: margen bruto, ticket promedio, evolución horaria de ventas vs ganancia neta y mapa de calor de intensidad horaria para optimizar el horario de tus cajeros.",
        image: "/real-system/v24_inteligencia_empresarial.png",
        highlights: [
          "Gráfica horaria de Ventas vs Utilidad neta del día en tiempo real",
          "Cálculo de rentabilidad por rubro y categoría de producto",
          "Mapa de intensidad horaria por turnos (madrugada, mañana, tarde, noche)",
          "Alertas gerenciales de stock crítico para compras estratégicas",
        ],
      },
      {
        id: "gastos",
        name: "Control de Gastos & Caja Chica",
        badge: "Caja Chica Activa",
        icon: Receipt,
        title: "Control de Gastos Operativos, Servicios y Deducciones",
        description:
          "Registra cada salida de dinero por servicios (luz, flete, bolsas, almuerzos) con comprobantes digitalizados, garantizando que el dinero retirado no altere el cuadre ni el arqueo del turno.",
        image: "/real-system/v24_control_gastos_caja_chica.png",
        highlights: [
          "Registro de egresos operativos categorizados por mayor rubro",
          "Gestión independiente de fondos para caja chica",
          "Soporte de comprobantes y facturas digitalizadas adjuntas",
          "Cálculo a tasa oficial BCV del día para gastos bimonetarios",
        ],
      },
      {
        id: "sucursales",
        name: "Red de Sucursales (Multi-Sede)",
        badge: "Multi-Sede",
        icon: Warehouse,
        title: "Gestión Centralizada de Sucursales y Almacenes en Red",
        description:
          "Conecta tu tienda principal (Casa Matriz) con depósitos secundarios y sucursales. Monitorea operadores activos, existencias por local y traslados de mercancía desde un único panel administrativo.",
        image: "/real-system/v24_red_sucursales_multisede.png",
        highlights: [
          "Gestión centralizada de múltiples tiendas y depósitos remotos",
          "Monitoreo de operadores y personal asignado por sucursal",
          "Control de inventario consolidado e independiente por sede",
          "Cambio de contexto de sesión entre Casa Matriz y sucursales",
        ],
      },
    ],
  },
];

export const RealSystemShowcase: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>("ventas");
  const [activeSubModuleId, setActiveSubModuleId] = useState<string>("pos");
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  const activePillar =
    PILLARS.find((p) => p.id === activePillarId) || PILLARS[0];

  const activeSubModule =
    activePillar.subModules.find((s) => s.id === activeSubModuleId) ||
    activePillar.subModules[0];

  const handlePillarChange = (pillarId: string) => {
    setActivePillarId(pillarId);
    const pillar = PILLARS.find((p) => p.id === pillarId);
    if (pillar && pillar.subModules.length > 0) {
      setActiveSubModuleId(pillar.subModules[0].id);
    }
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Barra de Categorías y Sub-Módulos */}
      <div className="flex flex-col gap-4 pb-8 border-b border-slate-200/80 dark:border-slate-800/80 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {PILLARS.map((pillar, pIdx) => {
            const isSelected = activePillarId === pillar.id;
            return (
              <button
                key={pillar.id}
                onClick={() => handlePillarChange(pillar.id)}
                className={`px-4 py-2 rounded-md text-xs font-medium transition-colors border cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? "bg-[#071226] dark:bg-[#10439f] text-white border-[#071226] dark:border-[#10439f] font-semibold"
                    : "bg-white dark:bg-[#0d182d] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-[#10439f]/50 hover:text-[#071226] dark:hover:text-white"
                }`}
              >
                <span className="font-mono text-[10px] opacity-65">0{pIdx + 1}</span>
                <span>{pillar.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {activePillar.subModules.map((sub) => {
            const isSubSelected = activeSubModuleId === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => setActiveSubModuleId(sub.id)}
                className={`px-3 py-1.5 rounded-md text-xs transition-colors border whitespace-nowrap cursor-pointer ${
                  isSubSelected
                    ? "bg-[#eff5ff] dark:bg-blue-950/60 text-[#10439f] dark:text-blue-300 border-[#dbe8fe] dark:border-blue-800 font-semibold"
                    : "bg-transparent text-slate-500 dark:text-slate-400 border-transparent hover:text-[#071226] dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900"
                }`}
              >
                {sub.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contenido Dividido del Módulo Seleccionado */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Ficha Técnica Izquierda (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#10439f] dark:text-blue-400 font-semibold">
            {activeSubModule.badge}
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#071226] dark:text-white leading-snug">
            {activeSubModule.title}
          </h3>

          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            {activeSubModule.description}
          </p>

          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 divide-y divide-slate-100 dark:divide-slate-800/60">
            {activeSubModule.highlights.map((point, idx) => (
              <div
                key={idx}
                className="py-2.5 flex items-start gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
              >
                <span className="font-mono text-[11px] text-[#10439f] dark:text-blue-400 font-semibold pt-0.5 shrink-0 tabular-nums">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ventana de Software Derecha (7 cols) */}
        <div className="lg:col-span-7">
          <div className="rounded-xl bg-[#071226] border border-slate-300 dark:border-slate-800 p-1.5 shadow-[0_24px_55px_-16px_rgba(7,18,38,0.18)] overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 text-[11px] font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white/20 inline-block" />
                <span className="w-2 h-2 rounded-full bg-white/20 inline-block" />
                <span className="w-2 h-2 rounded-full bg-white/20 inline-block" />
                <span className="ml-1.5 text-slate-200">{activeSubModule.name}</span>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                className="inline-flex items-center gap-1.5 text-[11px] text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3 h-3" />
                <span>Ampliar vista</span>
              </button>
            </div>

            {activeSubModule.image && (
              <div
                className="relative rounded-b-lg overflow-hidden cursor-zoom-in bg-[#071226]"
                onClick={() => setIsZoomed(true)}
              >
                <Image
                  src={`${activeSubModule.image}?v=20261117`}
                  alt={activeSubModule.title}
                  width={1024}
                  height={551}
                  unoptimized
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal de Inspección en Alta Resolución */}
      {isZoomed && activeSubModule.image && (
        <div
          className="fixed inset-0 z-50 bg-[#040914]/90 backdrop-blur-sm p-4 sm:p-8 flex flex-col items-center justify-center animate-fadeIn"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] overflow-auto rounded-xl border border-white/15 shadow-2xl bg-[#071226] p-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center px-4 py-2.5 text-xs font-mono text-slate-300 border-b border-white/10 mb-1.5">
              <span className="text-white font-semibold">{activeSubModule.title}</span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                Cerrar [ESC]
              </button>
            </div>
            <Image
              src={`${activeSubModule.image}?v=20261117`}
              alt={activeSubModule.title}
              width={1024}
              height={551}
              unoptimized
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};
