"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ShoppingCart,
  Receipt,
  Package,
  Truck,
  ShieldCheck,
  Maximize2,
  Banknote,
  TrendingUp,
  Warehouse,
  Monitor,
  Activity,
  BarChart3,
  FileText,
  X,
  CheckCircle2,
} from "lucide-react";
import {
  LiveCustomerDisplayPanel,
  LiveBlindAuditPanel,
} from "@/components/LiveHardwareShowcase";

interface SubModule {
  id: string;
  name: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  image?: string;
  liveMode?: "visor_qr" | "visor_idle" | "arqueo";
  highlights: string[];
}

interface PillarCategory {
  id: string;
  name: string;
  subModules: SubModule[];
}

const PILLARS: PillarCategory[] = [
  {
    id: "ventas",
    name: "01 · Ventas & Mostrador",
    subModules: [
      {
        id: "pos",
        name: "POS Táctil Bimonetario",
        badge: "Cobro Dual USD / Bs",
        icon: ShoppingCart,
        title: "Terminal de Venta con Catálogo Táctil y Tasa BCV Oficial",
        description:
          "Facturación ágil para bodegas, farmacias y minimarkets. Catálogo visual con fotos reales, cálculo en vivo a tasa oficial BCV, balanza por puerto COM y cobro mixto.",
        image: "/real-system/v24_pos_terminal.png",
        highlights: [
          "Catálogo visual con fotos reales y categorías filtrables",
          "Cálculo automático de bolívares según la tasa BCV del día",
          "Cobro multimoneda: Efectivo $, Pago Móvil, Punto, Zelle, Transferencia",
          "Lectura directa de balanzas electrónicas por puerto COM/USB",
        ],
      },
      {
        id: "display",
        name: "Visor Cliente (QR Pago Móvil)",
        badge: "QR Pago Móvil & Binance",
        icon: Monitor,
        title: "Visor Secundario con QR de Pago Móvil y Binance Pay",
        description:
          "Segunda pantalla orientada al cliente vía HDMI/VGA o red local (Socket.IO). El comprador audita su cuenta en tiempo real y escanea el código QR con el monto exacto.",
        liveMode: "visor_qr",
        highlights: [
          "Generación instantánea de código QR de Pago Móvil y Binance Pay",
          "Visualización bimonetaria transparente en USD y Bs a tasa BCV",
          "Elimina errores al transcribir teléfonos o cédulas en hora pico",
          "Pantalla personalizable con el logo y bienvenida de tu comercio",
        ],
      },
      {
        id: "display_idle",
        name: "Visor Cliente (Modo Bienvenida)",
        badge: "Identidad Comercial",
        icon: Monitor,
        title: "Pantalla de Bienvenida con Tasa BCV y Métodos de Pago",
        description:
          "Cuando la caja espera al próximo cliente, el segundo monitor proyecta el emblema de tu negocio, la tasa oficial BCV vigente y los medios de pago aceptados.",
        liveMode: "visor_idle",
        highlights: [
          "Exhibición permanente de la tasa oficial BCV vigente",
          "Personalización con nombre, logo y mensaje de tu establecimiento",
          "Indicador en vivo de métodos aceptados (Pago Móvil, Punto, Divisas)",
          "Conmutación automática al carrito al escanear el primer artículo",
        ],
      },
      {
        id: "arqueo",
        name: "Arqueo Ciego de Caja",
        badge: "Anti-Robo Hormiga",
        icon: Banknote,
        title: "Control de Caja & Conteo Ciego por Billetes",
        description:
          "El cajero cuenta físicamente los billetes en gaveta ($1, $5, $10, $20, $50, $100) y declara el dinero sin ver el saldo teórico calculado en servidor.",
        liveMode: "arqueo",
        highlights: [
          "Declaración a ciegas: el operador no ve el saldo esperado",
          "Conteo rápido por denominación en dólares y bolívares",
          "Detección instantánea de cualquier faltante o sobrante",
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
          "Supervisa todas las cajas activas en red local. Visualiza recaudación acumulada, efectivo físico en gaveta, cobros digitales y feed de cada ticket emitido.",
        image: "/real-system/v24_monitoreo_cajas_remoto.png",
        highlights: [
          "Vista unificada de todas las terminales en red local (LAN/WiFi)",
          "Auditoría en vivo de ventas cobradas por medio de pago",
          "Historial de expedientes por cajero y cierres de turno",
          "Arqueo X remoto para supervisar sin detener el mostrador",
        ],
      },
    ],
  },
  {
    id: "inventario",
    name: "02 · Inventario & Abastecimiento",
    subModules: [
      {
        id: "stock",
        name: "Control de Stock & Kardex",
        badge: "Inventario + Modo Farmacia",
        icon: Package,
        title: "Catálogo Centralizado de Artículos & Valorización de Almacén",
        description:
          "Control completo con valorización total a costo y retail proyectado. Incluye Modo Farmacia para principios activos, lotes FEFO, psicotrópicos y fechas de vencimiento.",
        image: "/real-system/v24_inventario_kardex.png",
        highlights: [
          "Kardex con entradas, salidas y valorización del almacén",
          "Modo Farmacia con control de recetas médicas y psicotrópicos",
          "Alertas visuales de productos próximos a vencer (< 60 días)",
          "Importación masiva desde Excel y catálogo PDF comercial",
        ],
      },
      {
        id: "reposicion",
        name: "Sugerencias de Reposición",
        badge: "Analítica Predictiva",
        icon: TrendingUp,
        title: "Monitoreo Predictivo de Quiebres y Sugerencias de Compra",
        description:
          "Calcula la velocidad de rotación de cada referencia (ventana configurable de 14 a 30 días) y estima cuántos días de inventario quedan antes del quiebre.",
        image: "/real-system/v24_sugerencias_reposicion.png",
        highlights: [
          "Detección automática de existencias críticas y agotados",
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
          "Administra tus mayoristas, cuentas por pagar y facturas de compra a crédito, con envío directo de órdenes de reposición por WhatsApp en 1 clic.",
        image: "/real-system/v24_proveedores_compras.png",
        highlights: [
          "Directorio comercial con teléfonos, RIF y balances al día",
          "Botón 'Pedir' directo a WhatsApp con lista de artículos",
          "Control de órdenes en tránsito y facturas digitalizadas",
          "Gestión de cuentas por pagar y estado de solvencia",
        ],
      },
      {
        id: "importador",
        name: "Importador de Facturas (IA)",
        badge: "Visión IA · Con Internet",
        icon: FileText,
        title: "Importador Inteligente de Facturas SENIAT y Catálogos (PDF/Foto)",
        description:
          "Digitaliza facturas de proveedores, tickets fiscales o listas de precios en PDF/imagen. El motor de visión por IA (módulo opcional con internet) interpreta bultos, tasa BCV y costos.",
        image: "/real-system/v24_importador_facturas_ocr.png",
        highlights: [
          "Lectura multimodal de facturas SENIAT y catálogos PDF/JPG",
          "Distingue precios unitarios vs bultos cerrados y tasa BCV impresa",
          "Asociación automática al catálogo de productos del inventario",
          "Actualización masiva de costos protegiendo tus márgenes",
        ],
      },
    ],
  },
  {
    id: "seguridad",
    name: "03 · Gerencia, Auditoría & Sedes",
    subModules: [
      {
        id: "auditoria",
        name: "Centro de Auditoría Inmutable",
        badge: "Registro Forense HMAC",
        icon: ShieldCheck,
        title: "Bitácora Inmutable y Trazabilidad de Eventos",
        description:
          "Registra con fecha, hora y usuario cada cambio de costo, aumento de PVP, inicio de sesión o apertura de gaveta. Protegido contra borrado o alteración.",
        image: "/real-system/v24_centro_auditoria.png",
        highlights: [
          "Auditoría de eventos firmada con usuario y marca temporal exacta",
          "Seguimiento riguroso a cambios de precios y ajustes de costos",
          "Trazabilidad de aperturas de gaveta y retiros de efectivo",
          "Filtros por cajero, fecha, acción y exportación a Excel",
        ],
      },
      {
        id: "bi",
        name: "Inteligencia Empresarial (BI)",
        badge: "Indicadores En Vivo",
        icon: BarChart3,
        title: "Tablero Ejecutivo de Rentabilidad y Momentum Horario",
        description:
          "Indicadores en tiempo real sobre PostgreSQL 16: margen bruto, ticket promedio, ventas vs utilidad neta y mapa de intensidad horaria por turnos.",
        image: "/real-system/v24_inteligencia_empresarial.png",
        highlights: [
          "Gráfica horaria de Ventas vs Utilidad neta del día",
          "Cálculo de rentabilidad por rubro y categoría",
          "Mapa de calor por franja horaria para planificar turnos",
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
          "Registra salidas de dinero por servicios o fletes con comprobantes adjuntos, manteniendo separado el fondo de caja chica sin distorsionar el arqueo.",
        image: "/real-system/v24_control_gastos_caja_chica.png",
        highlights: [
          "Registro de egresos operativos categorizados por rubro",
          "Gestión independiente de fondos para caja chica",
          "Soporte de comprobantes y facturas digitalizadas adjuntas",
          "Cálculo a tasa oficial BCV para gastos bimonetarios",
        ],
      },
      {
        id: "sucursales",
        name: "Red de Sucursales (Multi-Sede)",
        badge: "Multi-Sede",
        icon: Warehouse,
        title: "Gestión Centralizada de Sucursales y Almacenes en Red",
        description:
          "Conecta tu Casa Matriz con depósitos secundarios y sucursales. Monitorea operadores activos, existencias por local y traslados de mercancía.",
        image: "/real-system/v24_red_sucursales_multisede.png",
        highlights: [
          "Gestión centralizada de múltiples tiendas y depósitos",
          "Control de operadores y personal asignado por sucursal",
          "Inventario consolidado e independiente por cada sede",
          "Traslados auditados de mercancía entre almacenes",
        ],
      },
    ],
  },
];

const ERP_CAPABILITIES = [
  {
    code: "01",
    tag: "Cumplimiento SENIAT",
    title: "Impresoras Fiscales Homologadas",
    desc: "Driver integrado por puerto COM, WinSpool y Spooler para The Factory HKA, Bixolon, Custom, BMC, Dascom y Aclas. Reportes X/Z, IVA/Exentos e IGTF 3% (SNAT/2022/000013).",
  },
  {
    code: "02",
    tag: "Automatización Comercial · Con Internet",
    title: "Bot Vendedor WhatsApp con IA 24/7",
    desc: "Conectado a tu inventario y tasa BCV en vivo. Comprende texto, notas de voz y fotos, valida disponibilidad, arma presupuestos y entrega tus datos de Pago Móvil.",
  },
  {
    code: "03",
    tag: "Contabilidad PUC / NIIF",
    title: "Contabilidad General Automática",
    desc: "Plan único de cuentas estándar Venezuela con asientos automáticos en PostgreSQL 16 por ventas, compras, caja y bancos, períodos contables y diferencial cambiario.",
  },
  {
    code: "04",
    tag: "Gestión Laboral Venezuela",
    title: "Nómina, Comisiones y Parafiscales",
    desc: "Cálculo semanal, quincenal o mensual en USD/VES con Cestaticket, comisiones vinculadas a ventas reales y deducciones legales (IVSS 4%, FAOV 1% y RPE 0.5%).",
  },
  {
    code: "05",
    tag: "Operación Extendida",
    title: "Producción BOM, Crédito y Catálogo Web",
    desc: "Recetas con descuento automático de materias primas y mermas, cuentas por cobrar con cobranza inteligente, cotizaciones, activos fijos y tienda online.",
  },
  {
    code: "06",
    tag: "Seguridad & Continuidad",
    title: "Respaldo Cifrado AES-256 en tu Nube",
    desc: "Copias de seguridad AES-256-GCM con espejo automático hacia Google Drive, OneDrive, MEGA o Dropbox, búsqueda semántica pgvector, bóveda DPAPI y licencias RSA-2048.",
  },
];

export const RealSystemShowcase: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>("ventas");
  const [activeSubModuleId, setActiveSubModuleId] = useState<string>("pos");
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsZoomed(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isZoomed]);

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
      {/* Navegador de Pilares en Pills Limpias */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#f8fafc] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-8">
        {PILLARS.map((pillar) => {
          const isSelected = activePillarId === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => handlePillarChange(pillar.id)}
              className={`px-4 py-3 rounded-xl text-xs font-mono text-left transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#10439f] dark:bg-blue-600 text-white font-semibold shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-[#0b0f17] dark:hover:text-white"
              }`}
            >
              {pillar.name}
            </button>
          );
        })}
      </div>

      {/* Selector de Sub-Módulo + Ficha Técnica + Vista Nítida */}
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b0f17] shadow-[0_20px_50px_-20px_rgba(11,15,23,0.1)] dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
        {/* Índice Lateral de Sub-Módulos (3 cols) */}
        <div className="lg:col-span-3 bg-[#f8fafc] dark:bg-slate-900/70 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 p-2 space-y-1">
          {activePillar.subModules.map((sub, idx) => {
            const isSubSelected = activeSubModuleId === sub.id;
            const Icon = sub.icon;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setActiveSubModuleId(sub.id)}
                className={`w-full px-3.5 py-3 rounded-xl text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                  isSubSelected
                    ? "bg-white dark:bg-slate-800 text-[#10439f] dark:text-blue-400 font-semibold shadow-xs border border-slate-200/80 dark:border-slate-700"
                    : "text-slate-600 dark:text-slate-400 hover:bg-white/70 dark:hover:bg-slate-800/50 hover:text-[#0b0f17] dark:hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5 text-xs">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{sub.name}</span>
                </span>
                <span className="font-mono text-[10px] opacity-60">
                  0{idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detalle y Pantalla Real (9 cols) */}
        <div className="lg:col-span-9 p-6 sm:p-8 bg-white dark:bg-[#0b0f17]">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <div className="xl:col-span-5 space-y-4">
              <div className="inline-flex px-2.5 py-1 rounded-full bg-[#10439f]/10 dark:bg-blue-500/15 text-[10px] font-mono uppercase tracking-[0.14em] text-[#10439f] dark:text-blue-400 font-semibold">
                {activeSubModule.badge}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0b0f17] dark:text-white leading-snug">
                {activeSubModule.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeSubModule.description}
              </p>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                {activeSubModule.highlights.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="xl:col-span-7">
              {activeSubModule.liveMode === "visor_qr" ? (
                <LiveCustomerDisplayPanel initialTab="qr" />
              ) : activeSubModule.liveMode === "visor_idle" ? (
                <LiveCustomerDisplayPanel initialTab="idle" />
              ) : activeSubModule.liveMode === "arqueo" ? (
                <LiveBlindAuditPanel />
              ) : (
                <div className="rounded-xl bg-[#070a10] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg">
                  <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-900 border-b border-slate-800 text-[11px] font-mono text-slate-300">
                    <span>{activeSubModule.name}</span>
                    <button
                      type="button"
                      onClick={() => setIsZoomed(true)}
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3 h-3" />
                      <span>Ampliar 1:1</span>
                    </button>
                  </div>
                  <div
                    className="cursor-zoom-in bg-[#070a10]"
                    onClick={() => setIsZoomed(true)}
                  >
                    <Image
                      src={`${activeSubModule.image}?v=20261117`}
                      alt={activeSubModule.title}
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
      </div>

      {/* Grilla Moderna de Capacidades ERP, Fiscales & Bot IA */}
      <div className="mt-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#10439f] dark:text-blue-400 font-semibold mb-1">
              Capacidades ERP, Fiscales &amp; Automatización en el Núcleo V24.04
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0b0f17] dark:text-white">
              Mucho más que un punto de venta: infraestructura administrativa
              integral.
            </h3>
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
            PostgreSQL 16 · POS Offline + Módulos IA Opcionales
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ERP_CAPABILITIES.map((cap) => (
            <div
              key={cap.code}
              className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-[#f8fafc] dark:bg-slate-900/60 hover:border-[#10439f]/40 dark:hover:border-blue-500/40 transition-colors flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#10439f] dark:text-blue-400 font-semibold">
                    {cap.tag}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {cap.code}
                  </span>
                </div>
                <h4 className="font-display text-base font-bold text-[#0b0f17] dark:text-white mb-2">
                  {cap.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Inspección en Alta Resolución (acotado 1:1 max 1024px) */}
      {isZoomed && activeSubModule.image && (
        <div
          className="fixed inset-0 z-50 bg-[#070a10]/92 backdrop-blur-sm p-4 sm:p-8 flex flex-col items-center justify-center"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative max-w-[1024px] w-full max-h-[90vh] overflow-auto rounded-2xl border border-slate-700 shadow-2xl bg-[#0b0f17]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center px-4 py-3 text-xs font-mono text-slate-300 border-b border-slate-800">
              <span className="text-white font-semibold">
                {activeSubModule.title}
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white cursor-pointer"
              >
                <span>Cerrar [ESC]</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <Image
              src={`${activeSubModule.image}?v=20261117`}
              alt={activeSubModule.title}
              width={1024}
              height={551}
              unoptimized
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}
    </div>
  );
};
