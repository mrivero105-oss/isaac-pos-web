"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShieldCheck, QrCode, Lock, CheckCircle2, Smartphone, RefreshCw } from "lucide-react";
import { useBcvRate } from "@/lib/useBcvRate";

/**
 * Matriz SVG nítida estilo código QR real (siempre vectorial sin pixelación)
 */
const VectorQrCode: React.FC<{ variant?: "pagomovil" | "binance" }> = ({ variant = "pagomovil" }) => {
  const accent = variant === "binance" ? "#d97706" : "#059669";
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-28 h-28 sm:w-32 sm:h-32"
      role="img"
      aria-label="Código QR de pago dinámico"
    >
      <rect width="120" height="120" rx="8" fill="#ffffff" />
      <path d="M12 12h28v28H12z M18 18v16h16V18z M22 22h8v8h-8z" fill="#0c1829" fillRule="evenodd" />
      <path d="M80 12h28v28H80z M86 18v16h16V18z M90 22h8v8h-8z" fill="#0c1829" fillRule="evenodd" />
      <path d="M12 80h28v28H12z M18 86v16h16V86z M22 90h8v8h-8z" fill="#0c1829" fillRule="evenodd" />
      <g fill="#0c1829">
        <rect x="46" y="14" width="6" height="6" />
        <rect x="58" y="14" width="6" height="6" />
        <rect x="70" y="14" width="4" height="12" />
        <rect x="46" y="26" width="12" height="6" />
        <rect x="64" y="26" width="6" height="6" />
        <rect x="46" y="38" width="6" height="6" />
        <rect x="58" y="38" width="12" height="6" />
        <rect x="14" y="46" width="12" height="6" />
        <rect x="32" y="46" width="6" height="12" />
        <rect x="44" y="46" width="6" height="6" />
        <rect x="68" y="46" width="12" height="6" />
        <rect x="86" y="46" width="6" height="6" />
        <rect x="98" y="46" width="10" height="6" />
        <rect x="14" y="58" width="6" height="12" />
        <rect x="26" y="64" width="12" height="6" />
        <rect x="44" y="64" width="6" height="6" />
        <rect x="70" y="58" width="6" height="12" />
        <rect x="82" y="58" width="12" height="6" />
        <rect x="100" y="64" width="8" height="6" />
        <rect x="46" y="76" width="12" height="6" />
        <rect x="64" y="76" width="6" height="12" />
        <rect x="76" y="76" width="12" height="6" />
        <rect x="94" y="76" width="14" height="6" />
        <rect x="46" y="88" width="6" height="10" />
        <rect x="58" y="94" width="12" height="6" />
        <rect x="76" y="88" width="6" height="12" />
        <rect x="88" y="88" width="6" height="6" />
        <rect x="100" y="88" width="8" height="12" />
        <rect x="46" y="102" width="18" height="6" />
        <rect x="70" y="102" width="10" height="6" />
        <rect x="88" y="102" width="14" height="6" />
      </g>
      <rect x="51" y="51" width="18" height="18" rx="4" fill={accent} />
      <circle cx="60" cy="60" r="4" fill="#ffffff" />
    </svg>
  );
};

/**
 * Visor de Cliente HD Vectorial en Vivo (Tema Claro Azul Hielo & Esmeralda + Dark opcional)
 */
export const LiveCustomerDisplayPanel: React.FC<{ initialTab?: "qr" | "idle" }> = ({
  initialTab = "qr",
}) => {
  const { rate } = useBcvRate();
  const [mode, setMode] = useState<"qr" | "binance" | "idle">(initialTab);

  const items = [
    { name: "Harina Precocida PAN 1 kg", qty: 2, usd: 1.35 },
    { name: "Aceite Vegetal Vatel 1 L", qty: 1, usd: 2.95 },
    { name: "Café Arauca Molido 200 g", qty: 1, usd: 2.80 },
  ];
  const totalUsd = items.reduce((acc, it) => acc + it.qty * it.usd, 0);
  const totalBs = totalUsd * rate;

  return (
    <div className="rounded-2xl bg-[#f0f7ff] dark:bg-[#0f172a] border border-blue-200/80 dark:border-slate-800 shadow-lg overflow-hidden text-[#0c1829] dark:text-white">
      {/* Barra Superior del Visor */}
      <div className="px-4 sm:px-5 py-3 bg-white dark:bg-slate-900 border-b border-blue-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image
            src="/isaac-logo-horizontal.png"
            alt="Isaac POS"
            width={130}
            height={42}
            unoptimized
            className="h-7 w-auto object-contain dark:hidden"
          />
          <Image
            src="/isaac-logo-horizontal-dark.png"
            alt="Isaac POS"
            width={130}
            height={42}
            unoptimized
            className="h-7 w-auto object-contain hidden dark:block"
          />
          <span className="hidden sm:inline-block h-4 w-px bg-blue-100 dark:bg-slate-700" />
          <span className="hidden sm:inline text-xs font-medium text-slate-600 dark:text-slate-300">
            Caja 1 · Visor de Cliente (Segunda Pantalla)
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-[#f0f7ff] dark:bg-slate-800 p-1 rounded-lg border border-blue-100 dark:border-slate-700 text-[11px]">
          <button
            type="button"
            onClick={() => setMode("qr")}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              mode === "qr"
                ? "bg-[#1d4ed8] text-white font-semibold"
                : "text-slate-600 dark:text-slate-300 hover:text-[#0c1829] dark:hover:text-white"
            }`}
          >
            QR Pago Móvil
          </button>
          <button
            type="button"
            onClick={() => setMode("binance")}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              mode === "binance"
                ? "bg-[#1d4ed8] text-white font-semibold"
                : "text-slate-600 dark:text-slate-300 hover:text-[#0c1829] dark:hover:text-white"
            }`}
          >
            QR Binance
          </button>
          <button
            type="button"
            onClick={() => setMode("idle")}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              mode === "idle"
                ? "bg-[#1d4ed8] text-white font-semibold"
                : "text-slate-600 dark:text-slate-300 hover:text-[#0c1829] dark:hover:text-white"
            }`}
          >
            Bienvenida
          </button>
        </div>
      </div>

      {/* Cuerpo del Visor */}
      {mode === "idle" ? (
        <div className="p-8 sm:p-10 text-center space-y-5 bg-gradient-to-b from-[#f0f7ff] to-white dark:from-[#0b1120] dark:to-[#0f172a]">
          <div className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 shadow-sm">
            <Image
              src="/isaac-logo-horizontal.png"
              alt="Isaac POS"
              width={220}
              height={72}
              unoptimized
              className="h-11 w-auto object-contain dark:hidden"
            />
            <Image
              src="/isaac-logo-horizontal-dark.png"
              alt="Isaac POS"
              width={220}
              height={72}
              unoptimized
              className="h-11 w-auto object-contain hidden dark:block"
            />
          </div>

          <div className="space-y-1.5">
            <h4 className="font-display text-2xl sm:text-3xl font-bold text-[#0c1829] dark:text-white">
              Bienvenido a <span className="text-[#1d4ed8] dark:text-blue-400">Comercial Demo C.A.</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Pase sus artículos por caja. Todos los montos se calculan automáticamente a tasa oficial BCV.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
                Tasa Oficial BCV
              </div>
              <div className="text-lg font-bold font-mono text-[#059669] dark:text-emerald-400 mt-1 tabular-nums">
                Bs. {rate.toFixed(2)} / $
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
                Medios Aceptados
              </div>
              <div className="text-xs font-semibold text-[#0c1829] dark:text-white mt-1.5">
                Pago Móvil · Punto · Divisas · USDT
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 shadow-xs">
              <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
                Estado de Caja
              </div>
              <div className="text-xs font-semibold text-[#1d4ed8] dark:text-blue-400 mt-1.5 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#059669]" />
                Disponible para atenderle
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-xl border border-blue-100 dark:border-slate-800 p-4 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 pb-3 mb-2 border-b border-blue-50 dark:border-slate-800">
                <span>Artículos en Caja ({items.length})</span>
                <span>Subtotal Dual</span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {items.map((item, idx) => {
                  const subUsd = item.qty * item.usd;
                  const subBs = subUsd * rate;
                  return (
                    <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-[#f0f7ff] dark:bg-blue-950/60 text-[#1d4ed8] dark:text-blue-300 border border-blue-100 dark:border-blue-800 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {item.qty}x
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-[#0c1829] dark:text-white truncate">
                            {item.name}
                          </div>
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            ${item.usd.toFixed(2)} c/u
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0 font-mono">
                        <div className="text-xs sm:text-sm font-bold text-[#0c1829] dark:text-white tabular-nums">
                          ${subUsd.toFixed(2)}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          Bs. {subBs.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-blue-50 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span>Referencia Oficial BCV:</span>
              <span className="font-semibold text-[#0c1829] dark:text-slate-200 tabular-nums">
                1 USD = Bs. {rate.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-blue-100 dark:border-slate-800 p-4 shadow-xs">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Total a Pagar
              </div>
              <div className="flex items-baseline justify-between gap-2 mt-1">
                <span className="text-2xl sm:text-3xl font-bold font-mono text-[#0c1829] dark:text-white tabular-nums">
                  ${totalUsd.toFixed(2)}
                </span>
                <span className="text-sm sm:text-base font-bold font-mono text-[#059669] dark:text-emerald-400 tabular-nums">
                  Bs. {totalBs.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border border-emerald-200 dark:border-emerald-700/40 p-4 flex-1 flex flex-col items-center justify-center text-center shadow-xs">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#059669] dark:text-emerald-400 uppercase tracking-wider mb-2.5">
                {mode === "binance" ? <QrCode className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
                <span>{mode === "binance" ? "Binance Pay · USDT" : "Pago Móvil · Escanea y Paga"}</span>
              </div>

              <div className="p-2 rounded-xl border border-blue-100 dark:border-slate-700 bg-white shadow-xs">
                <VectorQrCode variant={mode === "binance" ? "binance" : "pagomovil"} />
              </div>

              <div className="w-full mt-3 pt-2.5 border-t border-blue-50 dark:border-slate-800 text-[11px] font-mono space-y-1 text-slate-600 dark:text-slate-300">
                {mode === "binance" ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Red:</span>
                      <span className="font-semibold">Binance Pay Instantáneo</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Monto exacto:</span>
                      <span className="font-bold text-[#0c1829] dark:text-white">{totalUsd.toFixed(2)} USDT</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Banco:</span>
                      <span className="font-semibold">0102 · Banco de Venezuela</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">RIF Comercio:</span>
                      <span className="font-semibold">J-40192837-1</span>
                    </div>
                    <div className="flex justify-between text-[#059669] dark:text-emerald-400 font-bold pt-0.5">
                      <span>Monto en Bs:</span>
                      <span>Bs. {totalBs.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Simulador HD Interactivo del Arqueo Ciego (Azul Hielo & Esmeralda Claro + Dark opcional)
 */
export const LiveBlindAuditPanel: React.FC = () => {
  const [counts, setCounts] = useState<Record<number, number>>({
    100: 1,
    50: 2,
    20: 4,
    10: 3,
    5: 4,
    1: 7,
  });
  const [bsCash, setBsCash] = useState<number>(4850);
  const [closed, setClosed] = useState<boolean>(false);

  const totalUsdDeclared = Object.entries(counts).reduce(
    (sum, [denom, qty]) => sum + Number(denom) * qty,
    0
  );

  const adjustBill = (denom: number, delta: number) => {
    setClosed(false);
    setCounts((prev) => ({
      ...prev,
      [denom]: Math.max(0, (prev[denom] || 0) + delta),
    }));
  };

  return (
    <div className="rounded-2xl bg-[#f0f7ff] dark:bg-[#0f172a] border border-blue-200/80 dark:border-slate-800 shadow-lg overflow-hidden text-[#0c1829] dark:text-white">
      <div className="px-5 py-3 bg-white dark:bg-slate-900 border-b border-blue-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono">
          <Lock className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-blue-400" />
          <span className="font-semibold">Control de Caja · Declaración Ciega de Turno</span>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 dark:bg-amber-500/15 dark:border-amber-500/30 dark:text-amber-300 font-semibold">
          Saldo teórico oculto al cajero
        </span>
      </div>

      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Declara los billetes físicos en gaveta (USD):</span>
            <button
              type="button"
              onClick={() => {
                setCounts({ 100: 1, 50: 2, 20: 4, 10: 3, 5: 4, 1: 7 });
                setBsCash(4850);
                setClosed(false);
              }}
              className="text-[11px] font-mono text-slate-500 dark:text-slate-400 hover:text-[#1d4ed8] dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reiniciar</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {[100, 50, 20, 10, 5, 1].map((denom) => (
              <div
                key={denom}
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 flex items-center justify-between shadow-xs"
              >
                <div>
                  <div className="text-xs font-mono font-bold text-[#0c1829] dark:text-white">${denom}</div>
                  <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    = ${(counts[denom] || 0) * denom}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => adjustBill(denom, -1)}
                    className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold cursor-pointer"
                    aria-label={`Restar billete de $${denom}`}
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-mono text-xs font-bold tabular-nums">
                    {counts[denom] || 0}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustBill(denom, 1)}
                    className="w-6 h-6 rounded-md bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-bold cursor-pointer"
                    aria-label={`Sumar billete de $${denom}`}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 flex items-center justify-between gap-4 shadow-xs">
            <label htmlFor="blind-bs-input" className="text-xs text-slate-700 dark:text-slate-300 font-medium">
              Efectivo físico en Bolívares (Bs.):
            </label>
            <input
              id="blind-bs-input"
              type="number"
              min={0}
              value={bsCash}
              onChange={(e) => {
                setClosed(false);
                setBsCash(Math.max(0, Number(e.target.value) || 0));
              }}
              className="w-32 px-3 py-1.5 rounded-lg bg-[#f0f7ff] dark:bg-[#0b1120] border border-blue-200 dark:border-slate-700 text-right font-mono text-xs font-bold text-[#0c1829] dark:text-white focus:outline-none focus:border-[#1d4ed8]"
            />
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 space-y-4 font-mono shadow-xs">
          <div className="text-[11px] uppercase tracking-wider text-[#1d4ed8] dark:text-blue-400 font-semibold">
            Acta de Arqueo · Caja 1
          </div>

          <div className="space-y-2.5 text-xs border-y border-blue-50 dark:border-slate-800 py-3.5">
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Saldo esperado (sistema):</span>
              <span className="text-amber-600 dark:text-amber-300 font-semibold">
                {closed ? "$335.00 · Auditado" : "[OCULTO HASTA CIERRE]"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Efectivo USD declarado:</span>
              <span className="text-[#0c1829] dark:text-white font-bold tabular-nums">
                ${totalUsdDeclared.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Efectivo Bs declarado:</span>
              <span className="text-[#0c1829] dark:text-white font-bold tabular-nums">
                Bs. {bsCash.toLocaleString("es-VE", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {closed ? (
            <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-[11px] text-[#047857] dark:text-emerald-300 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Corte Z generado. Diferencia detectada en USD:{" "}
                <strong>
                  {totalUsdDeclared - 335 >= 0 ? "+" : ""}
                  {(totalUsdDeclared - 335).toFixed(2)} USD
                </strong>{" "}
                registrada en bitácora gerencial.
              </span>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-[#f0f7ff] dark:bg-slate-800/50 border border-blue-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1d4ed8] dark:text-blue-400 shrink-0 mt-0.5" />
              <span>
                Prueba cambiar los billetes y presiona cerrar turno para ver la auditoría instantánea.
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setClosed(true)}
            className="w-full py-2.5 px-4 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-sans font-bold text-xs transition-colors cursor-pointer shadow-sm"
          >
            {closed ? "Corte Z Sellado ✓" : "Sellar Declaración y Generar Corte Z"}
          </button>
        </div>
      </div>
    </div>
  );
};
