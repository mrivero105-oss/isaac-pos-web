"use client";

import React from "react";
import { trackGoogleAdsEvent } from "@/lib/gtag";
import { Check, ArrowRight } from "lucide-react";

interface UltraEditionShowcaseProps {
  onOpenModal?: (plan?: string) => void;
}

export const UltraEditionShowcase: React.FC<UltraEditionShowcaseProps> = ({
  onOpenModal,
}) => {
  return (
    <div id="edicion-ultra" className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-8">
        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
          Rendimiento nativo sin exigir servidores ni equipos de última generación.
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          Las aplicaciones web tradicionales se detienen cuando cae el proveedor de internet. Isaac POS opera sobre un motor SQLite local embebido que inicia en menos de tres segundos y consume menos de 150 MB de memoria RAM.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Especificaciones Técnicas del Motor (5 cols) */}
        <div className="lg:col-span-5 rounded-xl bg-[#0c1b36] border border-white/15 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-blue-300 block mb-1.5">
              Arquitectura de Persistencia
            </span>
            <h4 className="font-display text-lg font-bold text-white mb-3">
              Motor SQLite Cifrado de Baja Latencia
            </h4>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
              Sin gestores pesados de base de datos que degraden el rendimiento de Windows. Diseñado para catálogos extensos y facturación continua en horas de alta afluencia.
            </p>

            <div className="divide-y divide-white/10 border-t border-white/10 text-xs">
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-400">Arranque en frío</span>
                <span className="font-mono font-semibold text-white tabular-nums">&lt; 3.0 s</span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-400">Huella en memoria RAM</span>
                <span className="font-mono font-semibold text-white tabular-nums">&lt; 150 MB</span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-400">Búsqueda de artículos / barras</span>
                <span className="font-mono font-semibold text-white tabular-nums">&lt; 12 ms</span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-400">Dependencia de red externa</span>
                <span className="font-mono font-semibold text-blue-300">0% (Autónomo)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modalidades de Despliegue (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-xl bg-[#0b1931] border border-white/10 p-6 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-300/80 block mb-1.5">
                Windows 7 / 8 / 10 / 11 (32 & 64-bit)
              </span>
              <h4 className="font-display text-base font-bold text-white mb-2">
                Edición Estación de Mostrador
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed mb-5">
                Para computadoras de escritorio, portátiles o terminales táctiles All-In-One en cajas principales.
              </p>

              <div className="space-y-2.5 text-xs text-slate-200">
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <span>Impresoras térmicas ESC/POS USB y Red (58/80mm)</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <span>Comunicación directa con balanzas RS232 y USB</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <span>Disparo eléctrico de gaveta portamonedas RJ11</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (onOpenModal) {
                  onOpenModal("demo_gratis");
                } else {
                  trackGoogleAdsEvent("click_whatsapp", { source: "cta_ultra_edition_pc" });
                  window.open("https://wa.me/584248302226", "_blank", "noopener,noreferrer");
                }
              }}
              className="mt-6 w-full py-2.5 px-4 rounded-md bg-white hover:bg-slate-100 text-[#071226] font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Solicitar despliegue PC</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="rounded-xl bg-[#0b1931] border border-white/10 p-6 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-blue-300/80 block mb-1.5">
                Android 7.0 o Superior
              </span>
              <h4 className="font-display text-base font-bold text-white mb-2">
                Edición Móvil & Tablet
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed mb-5">
                Para preventa en piso comercial, recepción de almacén o terminales portátiles (SUNMI, PAX).
              </p>

              <div className="space-y-2.5 text-xs text-slate-200">
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <span>Sincronización LAN/WiFi local con estación central</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <span>Impresoras térmicas portátiles vía Bluetooth</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <span>Lectura de códigos mediante cámara integrada</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (onOpenModal) {
                  onOpenModal("demo_gratis");
                } else {
                  trackGoogleAdsEvent("click_whatsapp", { source: "cta_ultra_edition_android" });
                  window.open("https://wa.me/584248302226", "_blank", "noopener,noreferrer");
                }
              }}
              className="mt-6 w-full py-2.5 px-4 rounded-md bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Consultar terminal Android</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
