"use client";

import React from "react";
import { Check, Minus } from "lucide-react";

export const SecurityTrust: React.FC = () => {
  return (
    <div id="seguridad" className="px-4 sm:px-8 lg:px-12 py-10 sm:py-12">
      <div className="max-w-2xl mb-8">
        <h3 className="text-xl sm:text-2xl font-semibold text-slate-950 dark:text-white tracking-tight mb-2">
          Protocolo bancario de arqueo ciego para blindar el efectivo en caja.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Las discrepancias de tesorería suelen originarse en cierres de turno con saldos expuestos. Isaac POS exige declaración física por denominación sin revelar el monto esperado por el sistema.
        </p>
      </div>

      {/* Comparativa Sobria de 2 Columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800 mb-8">
        {/* Esquema Convencional */}
        <div className="p-6 sm:p-8 bg-slate-50/70 dark:bg-slate-900/40 flex flex-col justify-between">
          <div>
            <div className="pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                Esquema Convencional
              </span>
              <h4 className="font-semibold text-slate-900 dark:text-white text-base">
                Caja tradicional con saldo expuesto
              </h4>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-start gap-3">
                <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-slate-200 font-semibold block">
                    Visibilidad previa del saldo teórico:
                  </strong>
                  El operador conoce de antemano cuánto efectivo espera el sistema, facilitando cuadres artificiales o retención de excedentes.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-slate-200 font-semibold block">
                    Anulaciones y descuentos discrecionales:
                  </strong>
                  Reversión de cobros en efectivo sin trazabilidad ni requerimiento de clave gerencial.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-slate-200 font-semibold block">
                    Dependencia de conectividad externa:
                  </strong>
                  Interrupción del registro transaccional ante caídas de red durante el cambio de turno.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 text-[11px] font-mono text-slate-500">
            Exposición operativa a faltantes recurrentes
          </div>
        </div>

        {/* Protocolo Isaac POS */}
        <div className="p-6 sm:p-8 bg-white dark:bg-[#0d1118] flex flex-col justify-between">
          <div>
            <div className="pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 font-semibold block mb-1">
                Estándar Isaac POS V24.04
              </span>
              <h4 className="font-semibold text-slate-950 dark:text-white text-base">
                Arqueo ciego y bitácora forense inmutable
              </h4>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-slate-950 dark:text-white shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-950 dark:text-white font-semibold block">
                    Declaración física obligatoria a ciegas:
                  </strong>
                  El cajero registra la cantidad exacta de billetes en dólares y bolívares sin acceso al saldo calculado por el sistema.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-slate-950 dark:text-white shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-950 dark:text-white font-semibold block">
                    Autorización mediante PIN de supervisor:
                  </strong>
                  Toda devolución, descuento o apertura manual de gaveta exige credencial administrativa y queda grabada con hora y responsable.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-4 h-4 text-slate-950 dark:text-white shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-950 dark:text-white font-semibold block">
                    Persistencia local inmediata:
                  </strong>
                  Escritura atómica en disco local que preserva cada operación frente a cortes eléctricos o de internet.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 text-[11px] font-mono text-slate-800 dark:text-slate-200 flex items-center justify-between">
            <span>Auditoría exacta de sobrantes y faltantes</span>
            <span>Corte Z correlativo</span>
          </div>
        </div>
      </div>

      {/* 3 Pilares de Gobernanza */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        <div className="p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0b0e14]">
          <div className="text-[11px] font-mono text-slate-400 mb-1.5">01 · PERMISOLOGÍA</div>
          <h5 className="font-semibold text-slate-950 dark:text-white text-sm mb-1">
            Segregación de roles
          </h5>
          <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
            Perfiles independientes para cajeros, encargados de almacén y gerencia, restringiendo visibilidad de márgenes y costos.
          </p>
        </div>

        <div className="p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0b0e14]">
          <div className="text-[11px] font-mono text-slate-400 mb-1.5">02 · TRAZABILIDAD</div>
          <h5 className="font-semibold text-slate-950 dark:text-white text-sm mb-1">
            Cortes correlativos X y Z
          </h5>
          <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
            Numeración secuencial inalterable para cierres parciales de supervisión (X) y cierres definitivos de jornada (Z).
          </p>
        </div>

        <div className="p-5 rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0b0e14]">
          <div className="text-[11px] font-mono text-slate-400 mb-1.5">03 · SOBERANÍA DE DATOS</div>
          <h5 className="font-semibold text-slate-950 dark:text-white text-sm mb-1">
            Custodia local íntegra
          </h5>
          <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
            Tu historial de ventas, proveedores y cartera de clientes permanece almacenado en tu propia infraestructura física.
          </p>
        </div>
      </div>
    </div>
  );
};
