"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { useBcvRate } from "@/lib/useBcvRate";

interface HeroProps {
  onOpenModal: (plan?: string) => void;
  onOpenAiChat?: () => void;
  onOpenVideoDemo?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenModal,
  onOpenVideoDemo,
}) => {
  const { rate: rateValue } = useBcvRate();

  return (
    <section className="pt-16 border-b border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0b0e14] transition-colors duration-200">
      {/* Cuerpo Editorial Asimétrico */}
      <div className="px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna Izquierda: Declaración Corporativa */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              <span className="w-6 h-px bg-slate-900 dark:bg-slate-300" />
              <span>Arquitectura de Punto de Venta · V24.04</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.035em] text-slate-950 dark:text-white leading-[1.08]">
              Infraestructura de facturación y control de caja para operar sin interrupciones.
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              Software nativo sobre motor local SQLite diseñado para el comercio minorista y mayorista. Procesa cobros mixtos a tasa oficial BCV en menos de dos segundos, proyecta códigos QR de Pago Móvil en pantalla secundaria y audita cada turno con protocolo de arqueo ciego.
            </p>

            {/* Botones Ejecutivos */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenModal("demo_gratis")}
                className="px-5 py-3 rounded-md bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Agendar demostración guiada</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              {onOpenVideoDemo && (
                <button
                  type="button"
                  onClick={onOpenVideoDemo}
                  className="px-5 py-3 rounded-md bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-medium text-sm transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span>Recorrido técnico (40s)</span>
                </button>
              )}
            </div>

            {/* Referencia de Licenciamiento Sobria */}
            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span>Cero comisiones por venta</span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <a
                href="#precios"
                className="text-slate-800 dark:text-slate-200 underline underline-offset-4 decoration-slate-300 dark:decoration-slate-700 hover:decoration-slate-900 dark:hover:decoration-white transition-colors"
              >
                Suscripción desde $12/mes o Licencia Perpetua $199
              </a>
            </div>
          </div>

          {/* Columna Derecha: Marco Arquitectónico de Producto Real */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Ventana Principal: Terminal de Cajero */}
              <div
                onClick={() => onOpenVideoDemo && onOpenVideoDemo()}
                className="rounded-xl bg-[#0b0f17] border border-slate-300 dark:border-slate-800 p-1.5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18)] cursor-pointer group overflow-hidden"
              >
                <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800/90 text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-700 inline-block" />
                    <span className="w-2 h-2 rounded-full bg-slate-700 inline-block" />
                    <span className="w-2 h-2 rounded-full bg-slate-700 inline-block" />
                    <span className="ml-1.5 text-slate-300">Isaac POS V24.04 — Terminal Principal</span>
                  </div>
                  <span className="text-[10px] text-slate-500">SQLite Local</span>
                </div>
                <div className="relative rounded-b-lg overflow-hidden bg-[#0b0f17]">
                  <Image
                    src="/real-system/v24_pos_terminal.png?v=20261117"
                    alt="Isaac POS V24.04 - Terminal de Facturación"
                    width={1024}
                    height={551}
                    unoptimized
                    priority
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
              </div>

              {/* Ventana Secundaria Superpuesta: Visor QR del Comprador */}
              <div className="hidden sm:block absolute -bottom-5 -right-3 w-[48%] rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 p-1 shadow-[0_18px_40px_-10px_rgba(15,23,42,0.22)]">
                <div className="flex items-center justify-between px-2.5 py-1 border-b border-slate-200 dark:border-slate-800 text-[9px] font-mono text-slate-500 dark:text-slate-400">
                  <span>2da Pantalla · Visor QR</span>
                  <span className="tabular-nums text-slate-800 dark:text-slate-200 font-semibold">
                    {rateValue ? `BCV ${rateValue.toFixed(2)}` : "BCV Activo"}
                  </span>
                </div>
                <Image
                  src="/real-system/v24_visor_cliente_qr.png?v=20261117"
                  alt="Visor Secundario con QR de Pago Móvil"
                  width={512}
                  height={246}
                  unoptimized
                  className="w-full h-auto rounded-b object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Franja Estructural de Especificaciones Operativas (4 Celdas Exactas) */}
      <div className="border-t border-slate-200/90 dark:border-slate-800/90 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/90 dark:divide-slate-800/90 bg-slate-50/60 dark:bg-[#0d1118]">
        <div className="px-5 sm:px-8 py-5">
          <div className="text-lg sm:text-xl font-semibold font-mono text-slate-950 dark:text-white tabular-nums tracking-tight">
            &lt; 2.0 seg
          </div>
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
            Velocidad de despacho
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
            Captura láser continua y cobro mixto instantáneo.
          </p>
        </div>

        <div className="px-5 sm:px-8 py-5">
          <div className="text-lg sm:text-xl font-semibold font-mono text-slate-950 dark:text-white tracking-tight">
            100% Local
          </div>
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
            Operación sin internet
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
            Base de datos SQLite residente en tu propio equipo.
          </p>
        </div>

        <div className="px-5 sm:px-8 py-5 border-t lg:border-t-0 border-slate-200/90 dark:border-slate-800/90">
          <div className="text-lg sm:text-xl font-semibold font-mono text-slate-950 dark:text-white tracking-tight">
            USD / Bs.
          </div>
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
            Bimonetario nativo BCV
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
            Conversión simultánea en pantalla, visor QR y ticket.
          </p>
        </div>

        <div className="px-5 sm:px-8 py-5 border-t lg:border-t-0 border-slate-200/90 dark:border-slate-800/90">
          <div className="text-lg sm:text-xl font-semibold font-mono text-slate-950 dark:text-white tracking-tight">
            Corte X / Z
          </div>
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
            Arqueo ciego de caja
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
            Conteo físico por denominación sin saldo teórico visible.
          </p>
        </div>
      </div>
    </section>
  );
};
