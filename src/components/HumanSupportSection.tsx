"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { trackGoogleAdsEvent } from "@/lib/gtag";

const DEPLOYMENT_STEPS = [
  {
    step: "01",
    scope: "Datos & Catálogo",
    title: "Migración asistida desde Excel",
    description:
      "Importamos tu maestro de artículos, códigos de barra, costos y precios desde hojas de cálculo o sistemas previos sin transcripción manual.",
    deliverable: "Carga inicial incluida",
  },
  {
    step: "02",
    scope: "Periféricos",
    title: "Calibración remota vía AnyDesk",
    description:
      "Configuramos en tu estación las impresoras térmicas o fiscales SENIAT, puertos COM de balanzas, lectores ópticos y apertura de gaveta.",
    deliverable: "Verificación de puertos COM/USB",
  },
  {
    step: "03",
    scope: "Personal",
    title: "Inducción operativa en 20 minutos",
    description:
      "Entrenamiento directo a cajeros y supervisores sobre cobro mixto USD/Bs., visor secundario QR y ejecución del cierre ciego.",
    deliverable: "Puesta en marcha el mismo día",
  },
  {
    step: "04",
    scope: "Continuidad",
    title: "Asistencia técnica directa",
    description:
      "Atención por especialistas de lunes a sábado (8:00 AM a 8:00 PM) vía WhatsApp y conexión remota sin intermediarios automatizados.",
    deliverable: "Tiempo medio de respuesta < 5 min",
  },
];

export const HumanSupportSection: React.FC = () => {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-8">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b0f17] dark:text-white tracking-tight mb-2">
          Protocolo de implementación guiada 1 a 1.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          No entregamos instaladores desatendidos. Un ingeniero de soporte se
          conecta a tu equipo, estructura tu inventario inicial y deja el
          mostrador operativo.
        </p>
      </div>

      {/* 4 Fases Estructurales en Tarjetas Modernas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {DEPLOYMENT_STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl p-6 bg-[#f8fafc] dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#10439f] dark:text-blue-400 font-semibold mb-4">
                <span>FASE {item.step}</span>
                <span className="text-slate-500 dark:text-slate-400 font-normal">
                  {item.scope}
                </span>
              </div>
              <h4 className="font-display text-sm font-bold text-[#0b0f17] dark:text-white mb-2">
                {item.title}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-[#10439f] dark:text-blue-400 font-medium">
              {item.deliverable}
            </div>
          </div>
        ))}
      </div>

      {/* Bloque Ejecutivo de Coordinación */}
      <div className="rounded-2xl bg-[#070a10] text-white border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-blue-400 mb-1">
            Mesa de Ingeniería Comercial
          </div>
          <h4 className="font-display text-base sm:text-lg font-bold text-white">
            ¿Deseas validar la compatibilidad con los equipos actuales de tu
            local?
          </h4>
          <p className="text-slate-300 text-xs sm:text-sm mt-1">
            Coordinamos una sesión diagnóstica remota de 15 minutos por AnyDesk
            antes de tu adquisición.
          </p>
        </div>

        <a
          href="https://wa.me/584248302226?text=Hola%2C%20solicito%20coordinar%20una%20sesi%C3%B3n%20diagn%C3%B3stica%20sobre%20Isaac%20POS."
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackGoogleAdsEvent("click_whatsapp", { location: "human_support" })
          }
          className="px-5 py-3 rounded-xl bg-[#10439f] hover:bg-blue-600 text-white font-semibold text-xs inline-flex items-center justify-center gap-2 transition-colors shrink-0 shadow-sm"
        >
          <span>Solicitar diagnóstico técnico</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
