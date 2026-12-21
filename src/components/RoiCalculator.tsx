"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { formatUsd, getPlanPricing } from "@/lib/promo";
import { CHRISTMAS_PROMO, usePromoStatus } from "@/lib/usePromoStatus";

interface RoiCalculatorProps {
  onOpenModal: (plan?: string) => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({
  onOpenModal,
}) => {
  const [dailyTickets, setDailyTickets] = useState(120);
  const [terminalsCount, setTerminalsCount] = useState(2);
  const [avgTicketPrice, setAvgTicketPrice] = useState(15);
  const { isActive: promoActive } = usePromoStatus();
  const refNow = promoActive ? 0 : Number.MAX_SAFE_INTEGER;
  const pcPlan = getPlanPricing("vitalicia", refNow);

  const totalMonthlySales = dailyTickets * 30 * terminalsCount;
  const minutesSavedPerDay = (dailyTickets * 4 * terminalsCount) / 60;
  const hoursSavedPerMonth = Math.round((minutesSavedPerDay * 30) / 60);

  const monthlyRevenue = totalMonthlySales * avgTicketPrice;
  const recoveredMoneyPerMonth = Math.round(monthlyRevenue * 0.018);
  const lifetimeInvestment = Number((pcPlan.priceUsd + Math.max(0, terminalsCount - 1) * 49).toFixed(2));
  const paybackDays = Math.max(
    1,
    Math.round((lifetimeInvestment / Math.max(1, recoveredMoneyPerMonth)) * 30)
  );
  const paybackLabel =
    paybackDays <= 60
      ? `~${paybackDays} ${paybackDays === 1 ? "día" : "días"} operativos`
      : `~${(paybackDays / 30).toFixed(1)} meses`;
  const recommendedPlanKey = terminalsCount === 1 ? "vitalicia" : "vitalicia_android";

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 py-6 sm:py-8">
      <div className="max-w-2xl mb-6">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0c1829] dark:text-white tracking-tight mb-2">
          Modelado financiero de amortización y control de mermas.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Ajusta el volumen transaccional de tu establecimiento para estimar las
          horas operativas recuperadas y la reducción de descuadres de caja.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-[#f0f7ff]/80 dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="text-xs font-mono uppercase tracking-wider text-[#1d4ed8] dark:text-blue-400 font-semibold pb-3 border-b border-blue-200/60 dark:border-slate-800">
            Variables operativas del comercio
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="roi-daily-tickets"
                className="text-xs font-semibold text-[#0c1829] dark:text-slate-200"
              >
                Transacciones diarias por caja
              </label>
              <span className="font-mono text-[#0c1829] dark:text-white font-semibold text-xs bg-white dark:bg-slate-800 px-3 py-1 rounded-lg border border-blue-100 dark:border-slate-700 tabular-nums">
                {dailyTickets} tickets / día
              </span>
            </div>
            <input
              id="roi-daily-tickets"
              aria-label="Transacciones diarias por caja"
              type="range"
              min="20"
              max="500"
              step="10"
              value={dailyTickets}
              onChange={(e) => setDailyTickets(Number(e.target.value))}
              className="w-full accent-[#1d4ed8] h-1.5 bg-blue-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="roi-terminals-count"
                className="text-xs font-semibold text-[#0c1829] dark:text-slate-200"
              >
                Terminales activas
              </label>
              <span className="font-mono text-[#0c1829] dark:text-white font-semibold text-xs bg-white dark:bg-slate-800 px-3 py-1 rounded-lg border border-blue-100 dark:border-slate-700 tabular-nums">
                {terminalsCount}{" "}
                {terminalsCount === 1 ? "terminal" : "terminales"}
              </span>
            </div>
            <input
              id="roi-terminals-count"
              aria-label="Terminales activas"
              type="range"
              min="1"
              max="8"
              step="1"
              value={terminalsCount}
              onChange={(e) => setTerminalsCount(Number(e.target.value))}
              className="w-full accent-[#1d4ed8] h-1.5 bg-blue-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="roi-avg-ticket"
                className="text-xs font-semibold text-[#0c1829] dark:text-slate-200"
              >
                Ticket promedio ($ USD)
              </label>
              <span className="font-mono text-[#0c1829] dark:text-white font-semibold text-xs bg-white dark:bg-slate-800 px-3 py-1 rounded-lg border border-blue-100 dark:border-slate-700 tabular-nums">
                ${avgTicketPrice} USD
              </span>
            </div>
            <input
              id="roi-avg-ticket"
              aria-label="Ticket promedio en dólares"
              type="range"
              min="3"
              max="80"
              step="1"
              value={avgTicketPrice}
              onChange={(e) => setAvgTicketPrice(Number(e.target.value))}
              className="w-full accent-[#1d4ed8] h-1.5 bg-blue-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          <p className="pt-3 border-t border-blue-200/60 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
            Proyección calculada sobre un índice conservador de 1.8% en
            prevención de faltantes de efectivo y ahorro de tiempo en conversión
            cambiaria.
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#0c1829] text-white border border-slate-800 p-6 sm:p-8 font-mono text-xs flex flex-col justify-between shadow-xl">
          <div>
            <div className="pb-4 border-b border-white/10 flex items-center justify-between">
              <span className="font-semibold text-white uppercase tracking-wider">
                Resumen de Impacto Mensual
              </span>
              <span className="text-[11px] text-emerald-400">USD</span>
            </div>

            <div className="py-4 space-y-2.5 border-b border-white/10 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-400">Volumen mensual estimado</span>
                <span className="font-semibold text-slate-100 tabular-nums">
                  {totalMonthlySales.toLocaleString()} op.
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  Facturación bruta proyectada
                </span>
                <span className="font-semibold text-slate-100 tabular-nums">
                  ${monthlyRevenue.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Tiempo operativo liberado</span>
                <span className="font-semibold text-slate-100 tabular-nums">
                  ~{hoursSavedPerMonth} h / mes
                </span>
              </div>
            </div>

            <div className="py-4 space-y-2 border-b border-white/10">
              <div className="flex justify-between items-baseline">
                <span className="text-slate-300">
                  Fugas y mermas prevenidas
                </span>
                <span className="text-base font-semibold text-emerald-400 tabular-nums">
                  +${recoveredMoneyPerMonth.toLocaleString()} / mes
                </span>
              </div>
              <div className="flex justify-between items-baseline text-[11px]">
                <span className="text-slate-400">
                  Amortización Licencia (${formatUsd(lifetimeInvestment)})
                </span>
                <span className="font-semibold text-blue-300">
                  {paybackLabel}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal(recommendedPlanKey)}
            className="mt-6 w-full py-3.5 px-4 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-sans font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>
              {terminalsCount === 1
                ? promoActive
                  ? `Solicitar Versión PC ($${formatUsd(pcPlan.priceUsd)} · Hasta ${CHRISTMAS_PROMO.deadlineShort})`
                  : `Solicitar Versión PC ($${formatUsd(pcPlan.priceUsd)} Pago Único)`
                : `Cotizar configuración para ${terminalsCount} terminales`}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
