"use client";

import React from "react";
import { Printer, Barcode, Coins, Scale, Cpu, Monitor } from "lucide-react";

interface HardwareDevice {
  name: string;
  category: string;
  protocol: string;
  description: string;
  compatibility: string[];
  icon: any;
}

const HARDWARE_DEVICES: HardwareDevice[] = [
  {
    name: "Impresoras Térmicas",
    category: "Emisión de Comprobantes",
    protocol: "ESC/POS · USB / Bluetooth / Ethernet",
    description:
      "Impresión inmediata de tickets, cortes X/Z y actas de arqueo en formato de 58mm y 80mm con soporte de cortador automático.",
    compatibility: ["Epson TM-T20 / TM-T88", "Xprinter 58/80mm", "Bixolon, Rongta, POS-D"],
    icon: Printer,
  },
  {
    name: "Balanzas Electrónicas",
    category: "Pesaje Comercial",
    protocol: "RS232 / USB Serial · Lectura Continua",
    description:
      "Captura directa del peso desde el plato hacia el carrito bimonetario, suprimiendo errores de digitación en productos por fracción.",
    compatibility: ["Torrey (L-EQ, PCR)", "Systel, Dibal, CAS", "Protocolo Toledo"],
    icon: Scale,
  },
  {
    name: "Escáneres 1D / 2D QR",
    category: "Identificación Óptica",
    protocol: "USB HID · Inalámbrico Bluetooth",
    description:
      "Lectura continua de códigos EAN-13, UPC y códigos bidimensionales para despacho ágil en mostrador y carga de inventario.",
    compatibility: ["Pistolas láser USB", "Omnidireccionales de mesa", "Zebra, Honeywell, Datalogic"],
    icon: Barcode,
  },
  {
    name: "Gavetas Portamonedas",
    category: "Custodia de Efectivo",
    protocol: "Pulso 12V / 24V vía RJ11",
    description:
      "Apertura eléctrica sincronizada exclusivamente con transacciones autorizadas o cierres supervisados.",
    compatibility: ["Interfaz vía impresora térmica", "Gavetas metálicas 4/5 rieles", "Llave de emergencia"],
    icon: Coins,
  },
  {
    name: "Visor Secundario Cliente",
    category: "Transparencia Bimonetaria",
    protocol: "HDMI / VGA / Red Local",
    description:
      "Proyección en tiempo real del detalle de compra en USD y Bs. junto al código QR dinámico de Pago Móvil.",
    compatibility: ["Monitores HDMI o VGA", "Tablets Android en red local", "Terminales doble pantalla"],
    icon: Monitor,
  },
  {
    name: "Estaciones & Terminales",
    category: "Cómputo Local",
    protocol: "Windows 7–11 (32/64-bit)",
    description:
      "Ejecución fluida sobre el equipamiento existente en tu comercio sin necesidad de adquirir hardware propietario.",
    compatibility: ["PC de escritorio y laptops", "All-In-One táctiles", "Intel Celeron / Core i3+"],
    icon: Cpu,
  },
];

export const HardwareSection: React.FC = () => {
  return (
    <div id="hardware" className="px-4 sm:px-8 lg:px-12 py-10 sm:py-12">
      <div className="max-w-2xl mb-8">
        <h3 className="text-xl sm:text-2xl font-semibold text-slate-950 dark:text-white tracking-tight mb-2">
          Compatibilidad abierta con periféricos estándar de la industria.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Opera con el equipamiento que ya posees sin ataduras a contratos de hardware propietario. Nuestro equipo calibra tus puertos durante la instalación remota.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 dark:border-slate-800">
        {HARDWARE_DEVICES.map((dev, idx) => {
          const Icon = dev.icon;
          return (
            <div
              key={idx}
              className="p-6 border-r border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b0e14] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-8 h-8 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-800 dark:text-slate-200">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase">
                    {dev.category}
                  </span>
                </div>

                <h4 className="text-base font-semibold text-slate-950 dark:text-white mb-1">
                  {dev.name}
                </h4>

                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 block mb-3">
                  {dev.protocol}
                </span>

                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-5">
                  {dev.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-1.5">
                {dev.compatibility.map((c, cIdx) => (
                  <span
                    key={cIdx}
                    className="text-[11px] bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded border border-slate-200/80 dark:border-slate-800"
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
