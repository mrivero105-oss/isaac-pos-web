"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Send } from "lucide-react";
import { trackGoogleAdsEvent } from "@/lib/gtag";

interface FloatingWhatsAppProps {
  onOpenAiChat?: () => void;
  className?: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(
    "Hola, solicito información corporativa y demostración sobre Isaac POS V24.04."
  );

  const handleSend = () => {
    trackGoogleAdsEvent("click_whatsapp", {
      location: "floating_widget",
      message_length: message.length,
    });
    const url = `https://wa.me/584248302226?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  return (
    <div className={`flex flex-col items-end pointer-events-auto ${className || ""}`}>
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white dark:bg-[#0d1118] border border-slate-300 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden animate-fadeIn flex flex-col">
          <div className="bg-slate-950 px-4 py-3.5 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-full overflow-hidden border border-slate-700 bg-white">
                <Image
                  src="/icon-192x192.png"
                  alt="Isaac POS"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain p-0.5"
                />
              </div>
              <div>
                <h4 className="font-semibold text-xs text-white">
                  Atención Comercial Directa
                </h4>
                <p className="text-[11px] text-slate-400 font-mono">
                  WhatsApp · +58 424-8302226
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Cerrar ventana"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 text-xs text-slate-700 dark:text-slate-300 space-y-3">
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Escríbenos directamente para coordinar una demostración remota o consultar requerimientos de tu comercio.
            </p>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="w-full bg-slate-50 dark:bg-[#0b0e14] border border-slate-300 dark:border-slate-800 rounded-md p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-slate-950 dark:focus:border-white resize-none font-sans"
            />

            <button
              onClick={handleSend}
              className="w-full py-2.5 rounded-md bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Enviar por WhatsApp</span>
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 border border-slate-800 dark:border-slate-300 shadow-lg transition-colors flex items-center justify-center cursor-pointer"
        aria-label="Contactar por WhatsApp"
        title="Contacto comercial WhatsApp"
      >
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </button>
    </div>
  );
};
