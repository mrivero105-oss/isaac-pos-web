"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { trackGoogleAdsEvent } from "@/lib/gtag";

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-[#070a10] border-t border-slate-800 text-slate-400 text-xs">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Columna Institucional (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Image
              src="/isaac-logo-horizontal-dark.png"
              alt="Isaac POS • Sistema de Facturación y Ventas"
              width={787}
              height={256}
              unoptimized
              className="w-[185px] sm:w-[205px] h-auto object-contain"
            />
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Sistema empresarial de punto de venta, fiscalidad SENIAT,
              inventario y ERP sobre PostgreSQL 16 local para comercios en
              Venezuela y Latinoamérica.
            </p>
            <div className="text-[11px] font-mono text-slate-500">
              Edición Oficial V24.04 · PostgreSQL 16 ACID · AES-256-GCM
            </div>
          </div>

          {/* Navegación Plataforma (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-xs uppercase font-mono tracking-wider mb-4">
              Plataforma
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#sistema-real"
                  className="hover:text-white transition-colors"
                >
                  Visor QR &amp; Módulos
                </a>
              </li>
              <li>
                <a
                  href="#rubros"
                  className="hover:text-white transition-colors"
                >
                  Soluciones por Sector
                </a>
              </li>
              <li>
                <a
                  href="#simulador"
                  className="hover:text-white transition-colors"
                >
                  Terminal Interactiva
                </a>
              </li>
              <li>
                <a
                  href="#precios"
                  className="hover:text-white transition-colors"
                >
                  Licenciamiento y Planes
                </a>
              </li>
              <li>
                <a
                  href="#testimonios"
                  className="hover:text-white transition-colors"
                >
                  Clientes Verificados
                </a>
              </li>
            </ul>
          </div>

          {/* Infraestructura (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-xs uppercase font-mono tracking-wider mb-4">
              Ingeniería
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#seguridad"
                  className="hover:text-white transition-colors"
                >
                  Arqueo Ciego
                </a>
              </li>
              <li>
                <a
                  href="#edicion-ultra"
                  className="hover:text-white transition-colors"
                >
                  PostgreSQL 16
                </a>
              </li>
              <li>
                <a
                  href="#hardware"
                  className="hover:text-white transition-colors"
                >
                  Fiscales &amp; Balanzas
                </a>
              </li>
              <li>
                <a
                  href="#soporte-humano"
                  className="hover:text-white transition-colors"
                >
                  Despliegue AnyDesk
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto Comercial (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-xs uppercase font-mono tracking-wider mb-4">
              Contacto
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://wa.me/584248302226"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackGoogleAdsEvent("click_whatsapp", {
                      location: "footer",
                    })
                  }
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  <span>+58 424-8302226</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:isaacpospage@gmail.com"
                  className="text-slate-300 hover:text-white transition-colors break-all"
                >
                  isaacpospage@gmail.com
                </a>
              </li>
              <li className="text-slate-500 pt-1">
                Lun – Sáb · 8:00 AM a 8:00 PM
              </li>
            </ul>
          </div>
        </div>

        {/* Pie Legal */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-slate-500">
          <div suppressHydrationWarning>
            © {new Date().getFullYear()} Isaac Ventas · isaacventas.com
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link
              href="/privacidad"
              className="hover:text-white transition-colors"
            >
              Política de Privacidad
            </Link>
            <span>·</span>
            <Link
              href="/terminos"
              className="hover:text-white transition-colors"
            >
              Términos y Garantía
            </Link>
            <span>·</span>
            <span>PostgreSQL 16</span>
            <span>·</span>
            <span>Venezuela</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
