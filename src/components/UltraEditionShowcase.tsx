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
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-8">
        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0b0f17] dark:text-white mb-2">
          Motor PostgreSQL 16 local en servidor y SQLite WAL en cajas móviles.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          Las aplicaciones web puras se detienen cuando falla el proveedor de
          internet. Isaac POS V24.04 opera offline-first en tu red local sobre
          PostgreSQL 16 ACID con respaldos cifrados AES-256-GCM en Google Drive,
          OneDrive, MEGA o Dropbox.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Especificaciones Técnicas del Motor (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-[#070a10] text-white border border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 block mb-1.5">
              Arquitectura de Persistencia
            </span>
            <h4 className="font-display text-lg font-bold text-white mb-3">
              PostgreSQL 16 Local + Espejo Cifrado AES-256
            </h4>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
              Diseñado para concurrencia real multi-caja sin bloqueos de
              archivo, aislamiento por empresa (RLS) y precisión aritmética
              Vortex. Los módulos opcionales de IA, OCR y Bot WhatsApp operan
              cuando existe conexión.
            </p>

            <div className="divide-y divide-slate-800 border-t border-slate-800 text-xs">
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-400">Base de datos servidor PC</span>
                <span className="font-mono font-semibold text-white">
                  PostgreSQL 16 ACID
                </span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-400">
                  Almacenamiento móvil offline
                </span>
                <span className="font-mono font-semibold text-white">
                  SQLite WAL / IndexedDB
                </span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-400">
                  Respaldos y licenciamiento
                </span>
                <span className="font-mono font-semibold text-white">
                  AES-256-GCM · RSA-2048
                </span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-400">Operación de mostrador</span>
                <span className="font-mono font-semibold text-blue-400">
                  100% Offline en LAN
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modalidades de Despliegue (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-2xl p-6 sm:p-7 flex flex-col justify-between bg-[#f8fafc] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#10439f] dark:text-blue-400 font-semibold block mb-1.5">
                Servidor Win 10/11 x64 · Cajas Win 7/8.1/10/11
              </span>
              <h4 className="font-display text-base font-bold text-[#0b0f17] dark:text-white mb-2">
                Edición Estación de Mostrador
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-5">
                Servidor principal en Windows 10/11 de 64-bit con soporte para
                estaciones adicionales en red local (incluso PCs Windows
                7/8.1).
              </p>

              <div className="space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#10439f] dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    Impresoras térmicas ESC/POS y fiscales SENIAT (HKA, Bixolon)
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#10439f] dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    Balanzas por puerto COM/USB en Windows (Torrey, CAS, Toledo)
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#10439f] dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    Disparo de gaveta RJ11 + espejo cifrado en Drive/OneDrive
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (onOpenModal) {
                  onOpenModal("demo_gratis");
                } else {
                  trackGoogleAdsEvent("click_whatsapp", {
                    source: "cta_ultra_edition_pc",
                  });
                  window.open(
                    "https://wa.me/584248302226",
                    "_blank",
                    "noopener,noreferrer"
                  );
                }
              }}
              className="mt-6 w-full py-2.5 px-4 rounded-xl bg-[#10439f] hover:bg-[#0d3784] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Solicitar despliegue PC</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="rounded-2xl p-6 sm:p-7 flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#10439f] dark:text-blue-400 font-semibold block mb-1.5">
                Android 7.0 o Superior
              </span>
              <h4 className="font-display text-base font-bold text-[#0b0f17] dark:text-white mb-2">
                Edición Móvil &amp; Tablet
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-5">
                Para preventa en piso comercial, recepción de almacén o
                terminales portátiles (SUNMI, PAX).
              </p>

              <div className="space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#10439f] dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>Sincronización LAN/WiFi local con estación central</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#10439f] dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>Impresoras térmicas portátiles vía Bluetooth</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#10439f] dark:text-blue-400 shrink-0 mt-0.5" />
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
                  trackGoogleAdsEvent("click_whatsapp", {
                    source: "cta_ultra_edition_android",
                  });
                  window.open(
                    "https://wa.me/584248302226",
                    "_blank",
                    "noopener,noreferrer"
                  );
                }
              }}
              className="mt-6 w-full py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-[#0b0f17] hover:text-white dark:hover:bg-white dark:hover:text-[#0b0f17] text-[#0b0f17] dark:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
