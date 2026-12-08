"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { useBcvRate } from "@/lib/useBcvRate";
import { trackGoogleAdsEvent } from "@/lib/gtag";

interface HeaderProps {
  onOpenModal: (plan?: string) => void;
  onOpenAiChat?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenModal,
  theme = "light",
  onToggleTheme,
}) => {
  const [pastHero, setPastHero] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("inicio");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { rate: bcvRate, isLive: isBcvLive } = useBcvRate();

  useEffect(() => {
    const sectionIds = [
      "sistema-real",
      "simulador",
      "precios",
      "tecnologia",
      "testimonios",
      "faq",
    ];

    const handleScroll = () => {
      const y = window.scrollY;
      setPastHero(y > 520);

      if (y < 280) {
        setActiveSection("inicio");
        return;
      }

      let current = "inicio";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "sistema-real", label: "Plataforma", href: "#sistema-real" },
    { id: "simulador", label: "Terminal en Vivo", href: "#simulador" },
    { id: "precios", label: "Licenciamiento", href: "#precios" },
    { id: "tecnologia", label: "Infraestructura", href: "#tecnologia" },
    { id: "testimonios", label: "Clientes", href: "#testimonios" },
    { id: "faq", label: "Preguntas", href: "#faq" },
  ];

  const isDark = theme === "dark";
  const onDarkSurface = !pastHero || isDark;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
        onDarkSurface
          ? "bg-[#071226]/92 border-white/10 text-white"
          : "bg-white/95 border-slate-200/90 text-slate-900 shadow-[0_1px_12px_rgba(7,18,38,0.04)]"
      }`}
    >
      <div className="max-w-[1240px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Marca Institucional + Navegación */}
        <div className="flex items-center gap-6 min-w-0">
          <a href="#" className="flex items-center shrink-0">
            <Image
              src={
                onDarkSurface
                  ? "/isaac-logo-horizontal-dark.webp"
                  : "/isaac-logo-horizontal.webp"
              }
              alt="Isaac POS"
              width={796}
              height={259}
              priority
              unoptimized
              className="h-8 sm:h-9 w-auto object-contain select-none"
            />
          </a>

          <div
            className={`hidden lg:block h-5 w-px shrink-0 ${
              onDarkSurface ? "bg-white/15" : "bg-slate-200"
            }`}
          />

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-md text-xs transition-colors whitespace-nowrap ${
                    onDarkSurface
                      ? isActive
                        ? "font-semibold text-white bg-white/10"
                        : "font-medium text-slate-300 hover:text-white"
                      : isActive
                      ? "font-semibold text-[#10439f] bg-[#eff5ff]"
                      : "font-medium text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Telemetría BCV + Tema + Acción Corporativa */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-mono ${
              onDarkSurface
                ? "bg-white/[0.04] border-white/15 text-slate-200"
                : "bg-slate-50 border-slate-200/90 text-slate-800"
            }`}
            title={
              isBcvLive
                ? "Referencia cambiaria oficial Banco Central de Venezuela (en vivo)"
                : "Referencia BCV estimada (respaldo temporal sin conexión con el proveedor)"
            }
          >
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                isBcvLive ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            <span
              className={`text-[11px] uppercase tracking-wider ${
                onDarkSurface ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {isBcvLive ? "BCV" : "BCV Ref."}
            </span>
            <span className={onDarkSurface ? "text-white/20" : "text-slate-300"}>|</span>
            <span className="font-semibold tabular-nums">
              {bcvRate ? `Bs. ${bcvRate.toFixed(2)}` : "—"}
            </span>
          </div>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className={`w-8 h-8 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                onDarkSurface
                  ? "border-white/15 bg-white/[0.04] hover:bg-white/10 text-slate-200"
                  : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
              }`}
              title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
              aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          )}

          <button
            onClick={() => onOpenModal("demo_gratis")}
            className={`px-3.5 sm:px-4 py-2 rounded-md font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              onDarkSurface
                ? "bg-white hover:bg-slate-100 text-[#071226]"
                : "bg-[#10439f] hover:bg-[#0c3582] text-white"
            }`}
          >
            <span>Solicitar Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-1.5 rounded-md border transition-colors cursor-pointer ${
              onDarkSurface
                ? "border-white/15 text-slate-200 hover:bg-white/10"
                : "border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Menú Móvil Corporativo */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-t px-4 py-4 ${
            onDarkSurface
              ? "bg-[#071226] border-white/10 text-white"
              : "bg-white border-slate-200 text-slate-900"
          }`}
        >
          <div className="flex flex-col gap-1 text-sm">
            {bcvRate && (
              <div
                className={`flex items-center justify-between px-3 py-2 mb-2 rounded-md border text-xs font-mono ${
                  onDarkSurface
                    ? "bg-white/5 border-white/10 text-slate-200"
                    : "bg-slate-50 border-slate-200 text-slate-800"
                }`}
              >
                <span className={onDarkSurface ? "text-slate-400" : "text-slate-500"}>
                  Referencia Oficial BCV
                </span>
                <span className="font-semibold tabular-nums">Bs. {bcvRate.toFixed(2)}</span>
              </div>
            )}

            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 px-3 rounded-md font-medium transition-colors ${
                  onDarkSurface
                    ? "text-slate-200 hover:bg-white/10"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </a>
            ))}

            <div
              className={`pt-3 mt-2 border-t grid grid-cols-2 gap-2 ${
                onDarkSurface ? "border-white/10" : "border-slate-200"
              }`}
            >
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal("demo_gratis");
                }}
                className={`py-2.5 px-3 rounded-md font-semibold text-xs text-center cursor-pointer ${
                  onDarkSurface
                    ? "bg-white text-[#071226]"
                    : "bg-[#10439f] text-white"
                }`}
              >
                Solicitar Demo
              </button>
              <a
                href="https://wa.me/584248302226?text=Hola%2C%20solicito%20informaci%C3%B3n%20corporativa%20sobre%20Isaac%20POS."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackGoogleAdsEvent("click_whatsapp", { location: "header_mobile" });
                }}
                className={`py-2.5 px-3 rounded-md border font-medium text-xs text-center ${
                  onDarkSurface
                    ? "border-white/20 text-slate-200"
                    : "border-slate-300 text-slate-800"
                }`}
              >
                Contacto Directo
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
