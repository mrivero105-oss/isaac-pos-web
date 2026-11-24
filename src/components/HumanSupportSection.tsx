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
      "Configuramos en tu estación las impresoras térmicas (58/80mm), puertos seriales de balanzas, lectores ópticos y apertura de gaveta.",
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
    <div id="soporte-humano" className="px-4 sm:px-8 lg:px-12 py-10 sm:py-12">
      <div className="max-w-2xl mb-8">
        <h3 className="text-xl sm:text-2xl font-semibold text-slate-950 dark:text-white tracking-tight mb-2">
          Protocolo de implementación guiada 1 a 1.
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
          No entregamos instaladores desatendidos. Un ingeniero de soporte se conecta a tu equipo, estructura tu inventario inicial y deja el mostrador operativo.
        </p>
      </div>

      {/* 4 Fases Estructurales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 dark:border-slate-800 mb-8">
        {DEPLOYMENT_STEPS.map((item) => (
          <div
            key={item.step}
            className="p-6 border-r border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b0e14] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-4">
                <span>FASE {item.step}</span>
                <span>{item.scope}</span>
              </div>
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white mb-2">
                {item.title}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-mono text-slate-700 dark:text-slate-300">
              {item.deliverable}
            </div>
          </div>
        ))}
      </div>

      {/* Bloque Ejecutivo de Coordinación */}
      <div className="rounded-lg bg-slate-50 dark:bg-[#0d1118] border border-slate-200 dark:border-slate-800 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1">
            Mesa de Ingeniería Comercial
          </div>
          <h4 className="text-base sm:text-lg font-semibold text-slate-950 dark:text-white">
            ¿Deseas validar la compatibilidad con los equipos actuales de tu local?
          </h4>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1">
            Coordinamos una sesión diagnóstica remota de 15 minutos por AnyDesk antes de tu adquisición.
          </p>
        </div>

        <a
          href="https://wa.me/584248302226?text=Hola%2C%20solicito%20coordinar%20una%20sesi%C3%B3n%20diagn%C3%B3stica%20sobre%20Isaac%20POS."
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGoogleAdsEvent("click_whatsapp", { location: "human_support" })}
          className="px-5 py-2.5 rounded-md bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-xs inline-flex items-center justify-center gap-2 transition-colors shrink-0"
        >
          <span>Contactar especialista (+58 424-8302226)</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
