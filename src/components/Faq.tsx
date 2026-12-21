"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { formatUsd, getPlanPricing } from "@/lib/promo";
import { CHRISTMAS_PROMO, usePromoStatus } from "@/lib/usePromoStatus";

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
    q: "¿Debo pagar mensualidades o es un pago único definitivo?",
    a: "Es 100% pago único, sin mensualidades ni comisiones sobre tus ventas. Con la Oferta Navideña (hasta 37% OFF, válida hasta el 26 de diciembre de 2026), la Versión PC queda en $164.99 USD (antes $250, 34% OFF, incluye 1 Admin + 1 Caja PC) y el Pack PC + App Android queda en $189.99 USD (antes $300, 37% OFF, ahorras $110.01). Si necesitas más terminales, cada caja adicional cuesta +$49 USD pago único.",
  },
  {
    q: "¿Puedo probar el sistema gratis antes de comprar?",
    a: "Sí. Puedes solicitar una demostración gratuita de 7 días sin tarjeta ni compromiso. Te activamos la versión de prueba con acompañamiento remoto 1 a 1 vía AnyDesk para que evalúes facturación USD/Bs. a tasa BCV, inventario, visor QR y arqueo ciego en tu negocio antes de adquirir tu licencia de pago único.",
  },
  {
    q: "¿Qué medios de pago aceptan para la activación?",
    a: "Pago Móvil y transferencias bancarias nacionales a tasa oficial BCV, Zelle, efectivo en divisas y Binance Pay (USDT). La instalación se realiza de forma remota vía AnyDesk tras la confirmación.",
  },
];

export const Faq: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { isActive: promoActive } = usePromoStatus();
  const refNow = promoActive ? 0 : Number.MAX_SAFE_INTEGER;
  const pcPlan = getPlanPricing("vitalicia", refNow);
  const comboPlan = getPlanPricing("vitalicia_android", refNow);

  const faqItems = FAQ_ITEMS.map((item) =>
    item.q === "¿Debo pagar mensualidades o es un pago único definitivo?"
      ? {
          ...item,
          a: promoActive
            ? `Es 100% pago único, sin mensualidades ni comisiones sobre tus ventas. Con la Oferta Navideña (hasta ${CHRISTMAS_PROMO.maxDiscountPercent}% OFF, válida hasta el ${CHRISTMAS_PROMO.deadlineWithTime}), la Versión PC queda en $${formatUsd(pcPlan.priceUsd)} USD (antes $${pcPlan.regularPriceUsd}, ${pcPlan.discountPercent}% OFF, incluye 1 Admin + 1 Caja PC) y el Pack PC + App Android queda en $${formatUsd(comboPlan.priceUsd)} USD (antes $${comboPlan.regularPriceUsd}, ${comboPlan.discountPercent}% OFF, ahorras $${formatUsd(comboPlan.savingsUsd)}). Si necesitas más terminales, cada caja adicional cuesta +$49 USD pago único.`
            : `Es 100% pago único, sin mensualidades ni comisiones sobre tus ventas. La Versión PC cuesta $${formatUsd(pcPlan.priceUsd)} USD (incluye 1 Admin + 1 Caja PC) y el Pack PC + App Android cuesta $${formatUsd(comboPlan.priceUsd)} USD. Si necesitas más terminales, cada caja adicional cuesta +$49 USD pago único.`,
        }
      : item
  );

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div id="faq" className="scroll-mt-20 text-[#0c1829] dark:text-slate-100 space-y-6">
      <div className="pb-5 border-b border-blue-200/70 dark:border-slate-800 space-y-1.5">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1d4ed8] dark:text-blue-400 font-semibold">
          05 // Consultas Frecuentes
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0c1829] dark:text-white">
          Especificaciones y dudas operativas.
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Autonomía offline, periféricos compatibles, modalidades de licencia y
          migración.
        </p>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 divide-y divide-blue-100 dark:divide-slate-800 px-5 sm:px-7 shadow-sm">
        {faqItems.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="py-4">
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full text-left flex items-start justify-between gap-4 font-semibold text-[#0c1829] dark:text-white text-xs sm:text-sm focus:outline-none cursor-pointer"
              >
                <span>{item.q}</span>
                <span className="text-[#1d4ed8] dark:text-blue-400 shrink-0 mt-0.5">
                  {isOpen ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </span>
              </button>
              {isOpen && (
                <div className="pt-2.5 pr-6 text-slate-600 dark:text-slate-300 text-xs sm:text-[13px] leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
