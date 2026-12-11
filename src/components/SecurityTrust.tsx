"use client";

import React from "react";
import { Check, Minus } from "lucide-react";

export const SecurityTrust: React.FC = () => {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-8">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b0f17] dark:text-white tracking-tight mb-2">
          Protocolo bancario de arqueo ciego para blindar el efectivo en caja.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Las discrepancias de tesorería suelen originarse en cierres con
          saldos expuestos. Isaac POS exige declaración física por denominación
          sin revelar el monto calculado por el servidor.
        </p>
      </div>

      {/* Comparativa Moderna de 2 Tarjetas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Esquema Convencional */}
        <div className="rounded-2xl p-6 sm:p-8 bg-[#f8fafc] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-xs">
          <div>
            <div className="pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                Esquema Convencional
              </span>
              <h4 className="font-display font-bold text-[#0b0f17] dark:text-slate-200 text-base">
                Caja tradicional con saldo expuesto
              </h4>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-start gap-3">
                <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0b0f17] dark:text-slate-200 font-semibold block">
                    Visibilidad previa del saldo teórico:
                  </strong>
                  El operador conoce de antemano cuánto efectivo espera el
                  sistema, facilitando cuadres artificiales o retención de
                  excedentes.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0b0f17] dark:text-slate-200 font-semibold block">
                    Anulaciones y descuentos discrecionales:
                  </strong>
                  Reversión de cobros en efectivo sin trazabilidad ni
                  requerimiento de clave gerencial.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0b0f17] dark:text-slate-200 font-semibold block">
                    Dependencia de conectividad externa:
                  </strong>
                  Interrupción del registro transaccional ante caídas de red
                  durante el cambio de turno.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-500">
            Exposición operativa a faltantes recurrentes
          </div>
        </div>

        {/* Protocolo Isaac POS */}
        <div className="rounded-2xl p-6 sm:p-8 bg-[#070a10] text-white border border-blue-500/30 flex flex-col justify-between shadow-lg">
          <div>
            <div className="pb-4 mb-5 border-b border-slate-800">
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-semibold block mb-1">
                Estándar Isaac POS V24.04
              </span>
              <h4 className="font-display font-bold text-white text-base">
                Arqueo ciego y bitácora forense inmutable
              </h4>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-200">
              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white font-semibold block">
                    Declaración física obligatoria a ciegas:
                  </strong>
                  El cajero registra la cantidad exacta de billetes en dólares y
                  bolívares sin acceso al saldo calculado por el sistema.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white font-semibold block">
                    Autorización mediante PIN de supervisor:
                  </strong>
                  Toda devolución, descuento o apertura manual de gaveta exige
                  credencial administrativa y queda grabada con hora y
                  responsable.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white font-semibold block">
                    Persistencia atómica PostgreSQL 16:
                  </strong>
                  Escritura transaccional ACID en servidor local que preserva
                  cada operación ante cortes eléctricos o de internet.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] font-mono text-blue-300 flex items-center justify-between">
            <span>Auditoría exacta de sobrantes y faltantes</span>
            <span>Corte Z correlativo</span>
          </div>
        </div>
      </div>

      {/* 3 Pilares de Gobernanza */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl p-6 bg-[#f8fafc] dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-mono text-[#10439f] dark:text-blue-400 mb-1.5 font-semibold">
            01 · PERMISOLOGÍA
          </div>
          <h5 className="font-display font-bold text-[#0b0f17] dark:text-white text-sm mb-1">
            Segregación de roles
          </h5>
          <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
            Perfiles independientes para cajeros, encargados de almacén y
            gerencia, restringiendo visibilidad de márgenes y costos.
          </p>
        </div>

        <div className="rounded-xl p-6 bg-[#f8fafc] dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-mono text-[#10439f] dark:text-blue-400 mb-1.5 font-semibold">
            02 · TRAZABILIDAD
          </div>
          <h5 className="font-display font-bold text-[#0b0f17] dark:text-white text-sm mb-1">
            Cortes correlativos X y Z
          </h5>
          <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
            Numeración secuencial inalterable para cierres parciales de
            supervisión (X) y cierres definitivos de jornada (Z).
          </p>
        </div>

        <div className="rounded-xl p-6 bg-[#f8fafc] dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-mono text-[#10439f] dark:text-blue-400 mb-1.5 font-semibold">
            03 · SOBERANÍA DE DATOS
          </div>
          <h5 className="font-display font-bold text-[#0b0f17] dark:text-white text-sm mb-1">
            Custodia local íntegra
          </h5>
          <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
            Tu historial de ventas, proveedores y cartera de clientes permanece
            almacenado en tu propia infraestructura física.
          </p>
        </div>
      </div>
    </div>
  );
};
