"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

interface RoiCalculatorProps {
  onOpenModal: (plan?: string) => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onOpenModal }) => {
  const [dailyTickets, setDailyTickets] = useState(120);
  const [terminalsCount, setTerminalsCount] = useState(2);
  const [avgTicketPrice, setAvgTicketPrice] = useState(15);

  const totalMonthlySales = dailyTickets * 30 * terminalsCount;
  const minutesSavedPerDay = (dailyTickets * 4 * terminalsCount) / 60;
  const hoursSavedPerMonth = Math.round((minutesSavedPerDay * 30) / 60);

  const monthlyRevenue = totalMonthlySales * avgTicketPrice;
  const recoveredMoneyPerMonth = Math.round(monthlyRevenue * 0.018);
  const lifetimeInvestment = 199 + Math.max(0, terminalsCount - 1) * 49;
  const paybackDays = Math.max(
    2,
    Math.min(30, Math.round((lifetimeInvestment / Math.max(1, recoveredMoneyPerMonth)) * 30))
  );
  const recommendedPlanKey = terminalsCount === 1 ? "vitalicia" : "pro_anual";

  return (
    <div id="calculadora-roi" className="px-4 sm:px-8 lg:px-12 py-10 sm:py-12">
      <div className="max-w-2xl mb-8">
        <h3 className="text-xl sm:text-2xl font-semibold text-slate-950 dark:text-white tracking-tight mb-2">
          Modelado financiero de amortización y control de mermas.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Ajusta el volumen transaccional de tu establecimiento para estimar las horas operativas recuperadas y la reducción de descuadres de caja.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Parámetros Operativos (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0b0e14] p-6 sm:p-8 rounded-lg border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            Variables operativas del comercio
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Transacciones diarias por caja
              </label>
              <span className="font-mono text-slate-950 dark:text-white font-semibold text-xs bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-800 tabular-nums">
                {dailyTickets} tickets / día
              </span>
            </div>
            <input
              type="range"
              min="20"
              max="500"
              step="10"
              value={dailyTickets}
              onChange={(e) => setDailyTickets(Number(e.target.value))}
              className="w-full accent-slate-900 dark:accent-white h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Terminales activas
              </label>
              <span className="font-mono text-slate-950 dark:text-white font-semibold text-xs bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-800 tabular-nums">
                {terminalsCount} {terminalsCount === 1 ? "terminal" : "terminales"}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="8"
              step="1"
              value={terminalsCount}
              onChange={(e) => setTerminalsCount(Number(e.target.value))}
              className="w-full accent-slate-900 dark:accent-white h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Ticket promedio ($ USD)
              </label>
              <span className="font-mono text-slate-950 dark:text-white font-semibold text-xs bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-800 tabular-nums">
                ${avgTicketPrice} USD
              </span>
            </div>
            <input
              type="range"
              min="3"
              max="80"
              step="1"
              value={avgTicketPrice}
              onChange={(e) => setAvgTicketPrice(Number(e.target.value))}
              className="w-full accent-slate-900 dark:accent-white h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          <p className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500">
            Proyección calculada sobre un índice conservador de 1.8% en prevención de faltantes de efectivo y ahorro de tiempo en conversión cambiaria.
          </p>
        </div>

        {/* Estado de Resultados Proyectado (5 cols) */}
        <div className="lg:col-span-5 bg-slate-50/80 dark:bg-[#0d1118] rounded-lg border border-slate-200 dark:border-slate-800 p-6 sm:p-7 font-mono text-xs">
          <div className="pb-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="font-semibold text-slate-950 dark:text-white uppercase tracking-wider">
              Resumen de Impacto Mensual
            </span>
            <span className="text-[11px] text-slate-500">USD</span>
          </div>

          <div className="py-4 space-y-2.5 border-b border-slate-200 dark:border-slate-800 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-500">Volumen mensual estimado</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200 tabular-nums">
                {totalMonthlySales.toLocaleString()} op.
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Facturación bruta proyectada</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200 tabular-nums">
                ${monthlyRevenue.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Tiempo operativo liberado</span>
              <span className="font-semibold text-slate-900 dark:text-slate-200 tabular-nums">
                ~{hoursSavedPerMonth} h / mes
              </span>
            </div>
          </div>

          <div className="py-4 space-y-2 border-b border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-baseline">
              <span className="text-slate-600 dark:text-slate-400">Fugas y mermas prevenidas</span>
              <span className="text-base font-semibold text-slate-950 dark:text-white tabular-nums">
                +${recoveredMoneyPerMonth.toLocaleString()} / mes
              </span>
            </div>
            <div className="flex justify-between items-baseline text-[11px]">
              <span className="text-slate-500">Amortización Licencia (${lifetimeInvestment})</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                ~{paybackDays} días operativos
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal(recommendedPlanKey)}
            className="mt-5 w-full py-2.5 px-4 rounded-md bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-950 font-sans font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>
              {terminalsCount === 1
                ? "Solicitar Licencia Perpetua ($199)"
                : `Cotizar configuración para ${terminalsCount} terminales`}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
