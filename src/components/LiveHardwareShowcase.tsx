"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShieldCheck, QrCode, Lock, CheckCircle2, Smartphone, RefreshCw } from "lucide-react";
import { useBcvRate } from "@/lib/useBcvRate";

/**
 * Matriz SVG nítida estilo código QR real (siempre vectorial 4K sin pixelación)
 */
const VectorQrCode: React.FC<{ variant?: "pagomovil" | "binance" }> = ({ variant = "pagomovil" }) => {
  const accent = variant === "binance" ? "#d97706" : "#ea580c";
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-28 h-28 sm:w-32 sm:h-32"
      role="img"
      aria-label="Código QR de pago dinámico"
    >
      <rect width="120" height="120" rx="8" fill="#ffffff" />
      {/* Esquinas de alineación QR */}
      <path d="M12 12h28v28H12z M18 18v16h16V18z M22 22h8v8h-8z" fill="#0b0f17" fillRule="evenodd" />
      <path d="M80 12h28v28H80z M86 18v16h16V18z M90 22h8v8h-8z" fill="#0b0f17" fillRule="evenodd" />
      <path d="M12 80h28v28H12z M18 86v16h16V86z M22 90h8v8h-8z" fill="#0b0f17" fillRule="evenodd" />
      {/* Patrón de datos vectorial */}
      <g fill="#0b0f17">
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
      {/* Centro distintivo */}
      <rect x="51" y="51" width="18" height="18" rx="4" fill={accent} />
      <circle cx="60" cy="60" r="4" fill="#ffffff" />
    </svg>
  );
};

/**
 * Visor de Cliente HD Vectorial en Vivo (cero pixelación, cero parches manuales)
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
    <div className="rounded-2xl bg-[#181a1e] border border-white/10 shadow-2xl overflow-hidden text-[#f4f4f5]">
      {/* Barra Superior Auténtica del Visor */}
      <div className="px-4 sm:px-5 py-3 bg-[#111214] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image
            src="/isaac-logo-horizontal-dark.png"
            alt="Isaac POS"
            width={130}
            height={42}
            unoptimized
            className="h-7 w-auto object-contain"
          />
          <span className="hidden sm:inline-block h-4 w-px bg-white/15" />
          <span className="hidden sm:inline text-xs font-medium text-zinc-300">
            Caja 1 · Visor de Cliente (Segunda Pantalla)
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-[#1c1e22] p-1 rounded-lg border border-white/10 text-[11px]">
          <button
            type="button"
            onClick={() => setMode("qr")}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              mode === "qr"
                ? "bg-[#ea580c] text-white font-semibold"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            QR Pago Móvil
          </button>
          <button
            type="button"
            onClick={() => setMode("binance")}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              mode === "binance"
                ? "bg-[#ea580c] text-white font-semibold"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            QR Binance
          </button>
          <button
            type="button"
            onClick={() => setMode("idle")}
            className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
              mode === "idle"
                ? "bg-[#ea580c] text-white font-semibold"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            Bienvenida
          </button>
        </div>
      </div>

      {/* Cuerpo del Visor */}
      {mode === "idle" ? (
        <div className="p-8 sm:p-12 text-center space-y-6 bg-[#111214]">
          <div className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-[#1c1e22] border border-white/10 shadow-sm">
            <Image
              src="/isaac-logo-horizontal-dark.png"
              alt="Isaac POS"
              width={220}
              height={72}
              unoptimized
              className="h-12 w-auto object-contain"
            />
          </div>

          <div className="space-y-1.5">
            <h4 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Bienvenido a <span className="text-[#ea580c]">Comercial Demo C.A.</span>
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400">
              Pase sus artículos por caja. Todos los montos se calculan automáticamente a tasa oficial BCV.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
            <div className="p-4 rounded-xl bg-[#1c1e22] border border-white/10">
              <div className="text-[10px] font-mono uppercase text-zinc-400">
                Tasa Oficial BCV
              </div>
              <div className="text-lg font-bold font-mono text-emerald-400 mt-1 tabular-nums">
                Bs. {rate.toFixed(2)} / $
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#1c1e22] border border-white/10">
              <div className="text-[10px] font-mono uppercase text-zinc-400">
                Medios Aceptados
              </div>
              <div className="text-xs font-semibold text-white mt-1.5">
                Pago Móvil · Punto · Divisas · USDT
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#1c1e22] border border-white/10">
              <div className="text-[10px] font-mono uppercase text-zinc-400">
                Estado de Caja
              </div>
              <div className="text-xs font-semibold text-[#ea580c] mt-1.5 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Disponible para atenderle
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch bg-[#111214]">
          {/* Izquierda: Carrito Auditado en Vivo (7 cols) */}
          <div className="lg:col-span-7 bg-[#1c1e22] rounded-xl border border-white/10 p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-zinc-400 pb-3 mb-3 border-b border-white/10">
                <span>Artículos en Caja ({items.length})</span>
                <span>Subtotal Dual</span>
              </div>

              <div className="divide-y divide-white/5">
                {items.map((item, idx) => {
                  const subUsd = item.qty * item.usd;
                  const subBs = subUsd * rate;
                  return (
                    <div key={idx} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-[#ea580c]/15 text-[#ea580c] border border-[#ea580c]/30 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {item.qty}x
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-white truncate">
                            {item.name}
                          </div>
                          <div className="text-[11px] font-mono text-zinc-400">
                            ${item.usd.toFixed(2)} c/u
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0 font-mono">
                        <div className="text-xs sm:text-sm font-bold text-white tabular-nums">
                          ${subUsd.toFixed(2)}
                        </div>
                        <div className="text-[11px] text-zinc-400 tabular-nums">
                          Bs. {subBs.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span>Referencia Oficial BCV:</span>
              <span className="font-semibold text-zinc-200 tabular-nums">
                1 USD = Bs. {rate.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Derecha: Total + QR Dinámico Vectorial (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-[#1c1e22] rounded-xl border border-white/10 p-4 sm:p-5">
              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                Total a Pagar
              </div>
              <div className="flex items-baseline justify-between gap-2 mt-1">
                <span className="text-2xl sm:text-3xl font-bold font-mono text-white tabular-nums">
                  ${totalUsd.toFixed(2)}
                </span>
                <span className="text-sm sm:text-base font-bold font-mono text-[#ea580c] tabular-nums">
                  Bs. {totalBs.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="bg-[#1c1e22] rounded-xl border border-[#ea580c]/30 p-4 sm:p-5 flex-1 flex flex-col items-center justify-center text-center">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#ea580c] uppercase tracking-wider mb-3">
                {mode === "binance" ? <QrCode className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
                <span>{mode === "binance" ? "Binance Pay · USDT" : "Pago Móvil · Escanea y Paga"}</span>
              </div>

              <div className="p-2 rounded-xl border border-white/10 bg-white shadow-sm">
                <VectorQrCode variant={mode === "binance" ? "binance" : "pagomovil"} />
              </div>

              <div className="w-full mt-3 pt-3 border-t border-white/10 text-[11px] font-mono space-y-1 text-zinc-300">
                {mode === "binance" ? (
                  <>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Red:</span>
                      <span className="font-semibold">Binance Pay Instantáneo</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Monto exacto:</span>
                      <span className="font-bold text-white">{totalUsd.toFixed(2)} USDT</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Banco:</span>
                      <span className="font-semibold">0102 · Banco de Venezuela</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">RIF Comercio:</span>
                      <span className="font-semibold">J-40192837-1</span>
                    </div>
                    <div className="flex justify-between text-[#ea580c] font-bold pt-0.5">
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
 * Simulador HD Interactivo del Arqueo Ciego (sin screenshot pixelado)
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
    <div className="rounded-2xl bg-[#181a1e] border border-white/10 shadow-2xl overflow-hidden text-white">
      <div className="px-5 py-3.5 bg-[#111214] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono">
          <Lock className="w-3.5 h-3.5 text-[#ea580c]" />
          <span className="font-semibold">Control de Caja · Declaración Ciega de Turno</span>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ea580c]/15 border border-[#ea580c]/30 text-[#fb923c]">
          Saldo teórico oculto al cajero
        </span>
      </div>

      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Conteo por Denominación (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between text-xs text-zinc-300">
            <span>Declara los billetes físicos en gaveta (USD):</span>
            <button
              type="button"
              onClick={() => {
                setCounts({ 100: 1, 50: 2, 20: 4, 10: 3, 5: 4, 1: 7 });
                setBsCash(4850);
                setClosed(false);
              }}
              className="text-[11px] font-mono text-zinc-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reiniciar</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[100, 50, 20, 10, 5, 1].map((denom) => (
              <div
                key={denom}
                className="p-3 rounded-xl bg-[#111214] border border-white/10 flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-bold text-white">${denom}</div>
                  <div className="text-[10px] font-mono text-zinc-400">
                    = ${(counts[denom] || 0) * denom}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => adjustBill(denom, -1)}
                    className="w-6 h-6 rounded-md bg-white/5 hover:bg-white/15 text-xs font-bold cursor-pointer"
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
                    className="w-6 h-6 rounded-md bg-[#ea580c] hover:bg-[#c2410c] text-xs font-bold cursor-pointer"
                    aria-label={`Sumar billete de $${denom}`}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#111214] border border-white/10 flex items-center justify-between gap-4">
            <label htmlFor="blind-bs-input" className="text-xs text-zinc-300">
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
              className="w-32 px-3 py-1.5 rounded-lg bg-[#1c1e22] border border-white/15 text-right font-mono text-xs font-bold text-white focus:outline-none focus:border-[#ea580c]"
            />
          </div>
        </div>

        {/* Resumen del Arqueo (5 cols) */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-[#111214] border border-white/10 space-y-4 font-mono">
          <div className="text-[11px] uppercase tracking-wider text-[#ea580c] font-semibold">
            Acta de Arqueo · Caja 1
          </div>

          <div className="space-y-2.5 text-xs border-y border-white/10 py-3.5">
            <div className="flex justify-between">
              <span className="text-zinc-400">Saldo esperado (sistema):</span>
              <span className="text-amber-300 font-semibold">
                {closed ? "$335.00 · Auditado" : "[OCULTO HASTA CIERRE]"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Efectivo USD declarado:</span>
              <span className="text-white font-bold tabular-nums">
                ${totalUsdDeclared.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Efectivo Bs declarado:</span>
              <span className="text-white font-bold tabular-nums">
                Bs. {bsCash.toLocaleString("es-VE", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {closed ? (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-300 flex items-start gap-2">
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
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 text-[11px] text-zinc-400 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
              <span>
                Prueba cambiar los billetes y presiona cerrar turno para ver la auditoría instantánea.
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setClosed(true)}
            className="w-full py-2.5 px-4 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] text-white font-sans font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer"
          >
            {closed ? "Corte Z Sellado ✓" : "Sellar Declaración y Generar Corte Z"}
          </button>
        </div>
      </div>
    </div>
  );
};
