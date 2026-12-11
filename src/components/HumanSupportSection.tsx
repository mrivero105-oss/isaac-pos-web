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
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-8">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0e1014] dark:text-white tracking-tight mb-2">
          Protocolo de implementación guiada 1 a 1.
        </h3>
        <p className="text-[#52555e] dark:text-slate-400 text-sm leading-relaxed">
          No entregamos instaladores desatendidos. Un ingeniero de soporte se conecta a tu equipo, estructura tu inventario inicial y deja el mostrador operativo.
        </p>
      </div>

      {/* 4 Fases Estructurales en Grilla 1px */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#dcdad0] dark:border-white/10 divide-y md:divide-y-0 md:divide-x divide-[#dcdad0] dark:divide-white/10 mb-8">
        {DEPLOYMENT_STEPS.map((item) => (
          <div
            key={item.step}
            className="p-6 bg-[#f4f3ee]/45 dark:bg-[#0b0d11] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#10439f] dark:text-blue-400 font-semibold mb-4">
                <span>FASE {item.step}</span>
                <span className="text-[#52555e] dark:text-slate-400 font-normal">{item.scope}</span>
              </div>
              <h4 className="font-display text-sm font-bold text-[#0e1014] dark:text-white mb-2">
                {item.title}
              </h4>
              <p className="text-[#52555e] dark:text-slate-400 text-xs leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#dcdad0] dark:border-white/10 text-[11px] font-mono text-[#10439f] dark:text-blue-400">
              {item.deliverable}
            </div>
          </div>
        ))}
      </div>

      {/* Bloque Ejecutivo de Coordinación */}
      <div className="bg-[#0e1014] text-white border border-[#232732] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-blue-400 mb-1">
            Mesa de Ingeniería Comercial
          </div>
          <h4 className="font-display text-base sm:text-lg font-bold text-white">
            ¿Deseas validar la compatibilidad con los equipos actuales de tu local?
          </h4>
          <p className="text-slate-300 text-xs sm:text-sm mt-1">
            Coordinamos una sesión diagnóstica remota de 15 minutos por AnyDesk antes de tu adquisición.
          </p>
        </div>

        <a
          href="https://wa.me/584248302226?text=Hola%2C%20solicito%20coordinar%20una%20sesi%C3%B3n%20diagn%C3%B3stica%20sobre%20Isaac%20POS."
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGoogleAdsEvent("click_whatsapp", { location: "human_support" })}
          className="px-5 py-3 rounded-sm bg-[#10439f] hover:bg-[#0c3582] text-white font-semibold text-xs inline-flex items-center justify-center gap-2 transition-colors shrink-0"
        >
          <span>Contactar especialista (+58 424-8302226)</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
