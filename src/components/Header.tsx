"use client";

import React, { useState, useEffect } from "react";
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
  const [activeSection, setActiveSection] = useState<string>("inicio");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { rate: bcvRate } = useBcvRate();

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

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 dark:bg-[#0b0e14]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 transition-colors duration-200">
      <div className="max-w-[1240px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Marca Institucional + Navegación Principal */}
        <div className="flex items-center gap-6 min-w-0">
          <a href="#" className="flex items-center shrink-0">
            <picture className="dark:hidden">
              <source srcSet="/isaac-logo-horizontal.webp" type="image/webp" />
              <img
                src="/isaac-logo-horizontal.png"
                alt="Isaac POS"
                width={796}
                height={259}
                className="h-8 sm:h-9 w-auto object-contain select-none"
              />
            </picture>
            <picture className="hidden dark:block">
              <source srcSet="/isaac-logo-horizontal-dark.webp" type="image/webp" />
              <img
                src="/isaac-logo-horizontal-dark.png"
                alt="Isaac POS"
                width={796}
                height={259}
                className="h-8 sm:h-9 w-auto object-contain select-none"
              />
            </picture>
          </a>

          <div className="hidden lg:block h-5 w-px bg-slate-200 dark:bg-slate-800 shrink-0" />

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-md text-xs transition-colors whitespace-nowrap ${
                    isActive
                      ? "font-semibold text-slate-950 dark:text-white bg-slate-100 dark:bg-slate-800/80"
                      : "font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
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
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-xs font-mono"
            title="Referencia cambiaria oficial Banco Central de Venezuela"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
            <span className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              BCV
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {bcvRate ? `Bs. ${bcvRate.toFixed(2)}` : "—"}
            </span>
          </div>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-8 h-8 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
              aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          )}

          <button
            onClick={() => onOpenModal("demo_gratis")}
            className="px-3.5 sm:px-4 py-2 rounded-md bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <span>Solicitar Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-md border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Menú Móvil Corporativo */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b0e14] px-4 py-4">
          <div className="flex flex-col gap-1 text-sm">
            {bcvRate && (
              <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono">
                <span className="text-slate-500 dark:text-slate-400">Referencia Oficial BCV</span>
                <span className="font-semibold text-slate-950 dark:text-white tabular-nums">
                  Bs. {bcvRate.toFixed(2)}
                </span>
              </div>
            )}

            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-md font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {item.label}
              </a>
            ))}

            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal("demo_gratis");
                }}
                className="py-2.5 px-3 rounded-md bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-semibold text-xs text-center cursor-pointer"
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
                className="py-2.5 px-3 rounded-md border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium text-xs text-center"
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
