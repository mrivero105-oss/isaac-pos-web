"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "¿Qué es Isaac Ventas (Isaac POS) y para qué tipo de comercios está diseñado?",
    a: "Isaac Ventas (isaacventas.com) es la plataforma oficial de Isaac POS V24.04 Ultra en Venezuela y Latinoamérica. Combina punto de venta bimonetario (USD/Bs. a tasa BCV), impresoras fiscales SENIAT (HKA, Bixolon, Aclas), inventario multialmacén, visor secundario con QR Pago Móvil y Binance, Bot WhatsApp con IA, contabilidad NIIF, nómina Venezuela y arqueo ciego para minimarkets, farmacias, carnicerías, panaderías y ferreterías.",
  },
  {
    q: "¿Qué sucede si se interrumpe el internet o la conexión en el local?",
    a: "Toda la operación comercial de mostrador funciona 100% offline sobre PostgreSQL 16 local en tu servidor PC (y SQLite WAL en cajas Android por red WiFi LAN). Puedes facturar, cobrar en divisas o bolívares, cerrar caja e imprimir tickets térmicos o fiscales sin internet. Los módulos opcionales en la nube (Importador de facturas con IA, Bot WhatsApp IA y espejo cifrado en Google Drive/OneDrive) se activan al contar con conexión.",
  },
  {
    q: "¿Qué computadoras y periféricos necesito para instalarlo?",
    a: "El servidor principal corre en cualquier PC o laptop con Windows 10 u 11 de 64-bit (donde se aloja PostgreSQL 16). Las cajas cliente adicionales pueden operar en equipos con Windows 7, 8.1, 10, 11 o tablets Android 7.0+ en la misma red local. Es compatible con impresoras térmicas ESC/POS (58/80mm), máquinas fiscales homologadas SENIAT (The Factory HKA, Bixolon, Custom, BMC, Dascom, Aclas), balanzas por puerto COM en Windows y lectores de barras estándar.",
  },
  {
    q: "¿Cómo previene el sistema los faltantes o el robo hormiga en caja?",
    a: "Mediante Arqueo Ciego Certificado: al finalizar el turno, el operador declara físicamente los billetes por denominación en dólares y bolívares sin visualizar el total teórico del sistema. Adicionalmente, anulaciones y descuentos exigen autorización mediante PIN de supervisor.",
  },
  {
    q: "¿Incluyen asistencia para migrar mi inventario desde Excel?",
    a: "Sí. Nuestro equipo técnico importa tu catálogo desde hojas de cálculo Excel, reportes previos o listas de distribuidores para que el negocio inicie operaciones sin transcripción manual.",
  },
  {
    q: "¿Cuál es la diferencia entre la Licencia Perpetua y la Suscripción?",
    a: "La Licencia Perpetua ($199 USD pago único) otorga propiedad definitiva para 1 Administrador y 1 Caja sin mensualidades recurrentes (cajas extra +$49 pago único). La suscripción mensual o anual permite iniciar con baja inversión inicial e incluye actualizaciones y soporte continuo.",
  },
  {
    q: "¿Qué medios de pago aceptan para la activación?",
    a: "Pago Móvil y transferencias bancarias nacionales a tasa oficial BCV, Zelle, efectivo en divisas y Binance Pay (USDT). La instalación se realiza de forma remota vía AnyDesk tras la confirmación.",
  },
];

export const Faq: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="relative bg-white dark:bg-[#070a10] transition-colors duration-200"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Columna Izquierda (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f8fafc] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase tracking-[0.16em] text-[#10439f] dark:text-blue-400 font-semibold">
              Capítulo 09 · Consultas Frecuentes
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0b0f17] dark:text-white leading-tight">
              Especificaciones operativas y dudas antes de implementar.
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Respuestas directas sobre autonomía offline, periféricos
              compatibles, modalidades de licencia y migración.
            </p>
          </div>

          {/* Columna Derecha Acordeón Moderno (8 cols) */}
          <div className="lg:col-span-8 rounded-2xl bg-[#f8fafc] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 px-6 sm:px-8 shadow-xs">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full text-left flex items-start justify-between gap-4 font-semibold text-[#0b0f17] dark:text-slate-100 text-sm sm:text-base focus:outline-none cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <span className="text-[#10439f] dark:text-blue-400 shrink-0 mt-0.5">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pt-3 pr-8 text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
