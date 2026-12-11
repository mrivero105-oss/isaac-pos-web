"use client";

import React from "react";
import { Printer, Barcode, Coins, Scale, Cpu, Monitor } from "lucide-react";

interface HardwareDevice {
  name: string;
  category: string;
  protocol: string;
  description: string;
  compatibility: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const HARDWARE_DEVICES: HardwareDevice[] = [
  {
    name: "Impresoras Térmicas & Fiscales SENIAT",
    category: "Emisión Fiscal y Térmica",
    protocol: "ESC/POS · COM / WinSpool / Spooler Fiscal",
    description:
      "Emite comprobantes térmicos 58/80mm y facturas homologadas en impresoras fiscales con Reportes X/Z e IGTF 3% (Providencia SNAT/2022/000013).",
    compatibility: [
      "The Factory HKA / Bixolon",
      "Custom / BMC / Dascom / Aclas",
      "Epson / Xprinter 58/80mm",
    ],
    icon: Printer,
  },
  {
    name: "Balanzas Electrónicas",
    category: "Pesaje Comercial",
    protocol: "Puerto COM RS232 / USB · Windows",
    description:
      "Lectura directa del peso desde el plato hacia el carrito bimonetario con detección de estabilidad y comandos de Tara/Cero.",
    compatibility: [
      "Torrey (L-EQ, PCR)",
      "CAS / Dibal / Magellan",
      "Protocolo Toledo 8217",
    ],
    icon: Scale,
  },
  {
    name: "Escáneres 1D / 2D QR",
    category: "Identificación Óptica",
    protocol: "USB HID · Inalámbrico Bluetooth",
    description:
      "Lectura instantánea de códigos EAN-13, UPC y códigos bidimensionales para despacho ágil en mostrador y carga de inventario.",
    compatibility: [
      "Pistolas láser USB",
      "Omnidireccionales de mesa",
      "Zebra, Honeywell, Datalogic",
    ],
    icon: Barcode,
  },
  {
    name: "Gavetas Portamonedas",
    category: "Custodia de Efectivo",
    protocol: "Pulso 12V / 24V vía RJ11",
    description:
      "Apertura eléctrica sincronizada exclusivamente con transacciones autorizadas o cierres supervisados.",
    compatibility: [
      "Interfaz vía impresora térmica",
      "Gavetas metálicas 4/5 rieles",
      "Llave de emergencia",
    ],
    icon: Coins,
  },
  {
    name: "Visor Secundario Cliente",
    category: "Transparencia Bimonetaria",
    protocol: "HDMI / VGA / Red Local Socket.IO",
    description:
      "Proyección en tiempo real del detalle de compra en USD y Bs. junto al código QR dinámico de Pago Móvil y Binance Pay.",
    compatibility: [
      "Monitores HDMI o VGA",
      "Tablets Android en red local",
      "Terminales doble pantalla",
    ],
    icon: Monitor,
  },
  {
    name: "Estaciones & Terminales",
    category: "Cómputo Local & LAN",
    protocol: "Servidor Win 10/11 x64 · Cajas Win 7+ / Android 7+",
    description:
      "Servidor PostgreSQL 16 en tu PC principal Windows 10/11 64-bit y terminales adicionales en Windows 7/8.1/10/11 o Android 7+ por red LAN.",
    compatibility: [
      "Servidor Win 10/11 (64-bit)",
      "Cajas LAN Win 7/8.1/10/11",
      "Tablets & POS Android 7+",
    ],
    icon: Cpu,
  },
];

export const HardwareSection: React.FC = () => {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-8">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b0f17] dark:text-white tracking-tight mb-2">
          Compatibilidad abierta con periféricos estándar de la industria.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Opera con el equipamiento que ya posees sin ataduras a contratos de
          hardware propietario. Nuestro equipo calibra tus puertos durante la
          instalación remota.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {HARDWARE_DEVICES.map((dev, idx) => {
          const Icon = dev.icon;
          return (
            <div
              key={idx}
              className="rounded-2xl p-6 border border-slate-200 dark:border-slate-800 bg-[#f8fafc] dark:bg-slate-900/70 hover:border-[#10439f]/40 dark:hover:border-blue-500/40 transition-colors flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#10439f] dark:text-blue-400 shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase font-medium">
                    {dev.category}
                  </span>
                </div>

                <h4 className="font-display text-base font-bold text-[#0b0f17] dark:text-white mb-1">
                  {dev.name}
                </h4>

                <span className="font-mono text-[11px] text-[#10439f] dark:text-blue-400 block mb-3 font-medium">
                  {dev.protocol}
                </span>

                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mb-5">
                  {dev.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5">
                {dev.compatibility.map((c, cIdx) => (
                  <span
                    key={cIdx}
                    className="text-[11px] bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
