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
  const [scrolled, setScrolled] = useState(false);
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
      setScrolled(y > 24);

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
    { id: "sistema-real", label: "Capítulos", href: "#sistema-real" },
    { id: "simulador", label: "Terminal en Vivo", href: "#simulador" },
    { id: "precios", label: "Licencias", href: "#precios" },
    { id: "tecnologia", label: "Ingeniería", href: "#tecnologia" },
    { id: "testimonios", label: "Clientes", href: "#testimonios" },
    { id: "faq", label: "FAQ", href: "#faq" },
  ];

  const isDark = theme === "dark";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b transition-colors duration-200 ${
        isDark
          ? scrolled
            ? "bg-[#0b0d11]/95 border-white/15 text-[#f4f3ee]"
            : "bg-[#0b0d11]/85 border-white/10 text-[#f4f3ee]"
          : scrolled
          ? "bg-[#f4f3ee]/95 border-[#dcdad0] text-[#0e1014]"
          : "bg-[#f4f3ee]/85 border-[#dcdad0]/80 text-[#0e1014]"
      }`}
    >
      <div className="max-w-[1280px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Marca Institucional + Navegación Editorial */}
        <div className="flex items-center gap-6 min-w-0">
          <a href="#" className="flex items-center shrink-0">
            <Image
              src={
                isDark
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
              isDark ? "bg-white/15" : "bg-[#dcdad0]"
            }`}
          />

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-sm text-xs transition-colors whitespace-nowrap ${
                    isDark
                      ? isActive
                        ? "font-semibold text-white bg-white/10"
                        : "font-medium text-slate-400 hover:text-white"
                      : isActive
                      ? "font-semibold text-[#10439f] bg-[#ffffff] border border-[#dcdad0]"
                      : "font-medium text-[#52555e] hover:text-[#0e1014]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Instrumento BCV + Tema + Acción Zafiro */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-sm border text-xs font-mono ${
              isDark
                ? "bg-[#12151c] border-white/15 text-slate-200"
                : "bg-white border-[#dcdad0] text-[#0e1014]"
            }`}
            title={
              isBcvLive
                ? "Referencia cambiaria oficial Banco Central de Venezuela (en vivo)"
                : "Referencia BCV estimada (respaldo temporal sin conexión con el proveedor)"
            }
          >
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                isBcvLive ? "bg-emerald-500" : "bg-amber-400"
              }`}
            />
            <span
              className={`text-[10px] uppercase tracking-widest ${
                isDark ? "text-slate-400" : "text-[#52555e]"
              }`}
            >
              {isBcvLive ? "BCV" : "BCV Ref."}
            </span>
            <span className={isDark ? "text-white/20" : "text-[#dcdad0]"}>|</span>
            <span className="font-semibold tabular-nums">
              {bcvRate ? `Bs. ${bcvRate.toFixed(2)}` : "—"}
            </span>
          </div>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className={`w-8 h-8 rounded-sm border flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? "border-white/15 bg-[#12151c] hover:bg-white/10 text-slate-200"
                  : "border-[#dcdad0] bg-white hover:bg-[#eae8e0] text-[#0e1014]"
              }`}
              title={isDark ? "Cambiar a edición Marfil" : "Cambiar a edición Carbón"}
              aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenModal("demo_gratis")}
            className="px-3.5 sm:px-4 py-2 rounded-sm bg-[#10439f] hover:bg-[#0c3582] text-white font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <span>Solicitar Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-1.5 rounded-sm border transition-colors cursor-pointer ${
              isDark
                ? "border-white/15 text-slate-200 hover:bg-white/10"
                : "border-[#dcdad0] bg-white text-[#0e1014] hover:bg-[#eae8e0]"
            }`}
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Menú Móvil */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-t px-4 py-4 ${
            isDark
              ? "bg-[#0b0d11] border-white/15 text-[#f4f3ee]"
              : "bg-[#f4f3ee] border-[#dcdad0] text-[#0e1014]"
          }`}
        >
          <div className="flex flex-col gap-1 text-sm">
            {bcvRate && (
              <div
                className={`flex items-center justify-between px-3 py-2 mb-2 rounded-sm border text-xs font-mono ${
                  isDark
                    ? "bg-[#12151c] border-white/15 text-slate-200"
                    : "bg-white border-[#dcdad0] text-[#0e1014]"
                }`}
              >
                <span className={isDark ? "text-slate-400" : "text-[#52555e]"}>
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
                className={`py-2 px-3 rounded-sm font-medium transition-colors ${
                  isDark
                    ? "text-slate-200 hover:bg-white/10"
                    : "text-[#0e1014] hover:bg-white"
                }`}
              >
                {item.label}
              </a>
            ))}

            <div
              className={`pt-3 mt-2 border-t grid grid-cols-2 gap-2 ${
                isDark ? "border-white/10" : "border-[#dcdad0]"
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal("demo_gratis");
                }}
                className="py-2.5 px-3 rounded-sm bg-[#10439f] text-white font-semibold text-xs text-center cursor-pointer"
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
                className={`py-2.5 px-3 rounded-sm border font-medium text-xs text-center ${
                  isDark
                    ? "border-white/20 text-slate-200"
                    : "border-[#dcdad0] bg-white text-[#0e1014]"
                }`}
              >
                WhatsApp Directo
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
