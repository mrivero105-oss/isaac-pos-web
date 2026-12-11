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
    { id: "sistema-real", label: "Plataforma", href: "#sistema-real" },
    { id: "simulador", label: "Terminal en Vivo", href: "#simulador" },
    { id: "precios", label: "Licencias", href: "#precios" },
    { id: "tecnologia", label: "Infraestructura", href: "#tecnologia" },
    { id: "testimonios", label: "Clientes", href: "#testimonios" },
    { id: "faq", label: "Preguntas", href: "#faq" },
  ];

  const isDark = theme === "dark";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 backdrop-blur-xl border-b transition-all duration-200 ${
        isDark
          ? scrolled
            ? "bg-[#070a10]/92 border-slate-800/90 text-slate-100 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
            : "bg-[#070a10]/80 border-slate-800/60 text-slate-100"
          : scrolled
          ? "bg-white/92 border-slate-200/90 text-[#0b0f17] shadow-[0_8px_30px_-12px_rgba(11,15,23,0.08)]"
          : "bg-white/85 border-slate-200/70 text-[#0b0f17]"
      }`}
    >
      <div className="max-w-[1280px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Marca + Navegación Principal */}
        <div className="flex items-center gap-6 min-w-0">
          <a href="#" className="flex items-center shrink-0">
            <Image
              src={
                isDark
                  ? "/isaac-logo-horizontal-dark.png"
                  : "/isaac-logo-horizontal.png"
              }
              alt="Isaac POS"
              width={787}
              height={256}
              priority
              unoptimized
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? isDark
                        ? "bg-white/10 text-white"
                        : "bg-slate-100 text-[#10439f] font-semibold"
                      : isDark
                      ? "text-slate-400 hover:text-white hover:bg-white/5"
                      : "text-slate-600 hover:text-[#0b0f17] hover:bg-slate-100/70"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Acciones Derecha */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            title="Paridad oficial BCV sincronizada en tiempo real"
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-mono tracking-wider tabular-nums ${
              isDark
                ? "border-slate-800 bg-slate-900/80 text-slate-300"
                : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isBcvLive ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
              }`}
            />
            <span className="uppercase opacity-70">BCV</span>
            <span className="font-semibold text-[#0b0f17] dark:text-white">
              Bs. {bcvRate.toFixed(2)}
            </span>
          </div>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
                isDark
                  ? "border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white hover:border-slate-700"
                  : "border-slate-200 bg-white text-slate-600 hover:text-[#0b0f17] hover:bg-slate-50"
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              trackGoogleAdsEvent("conversion_demo_request", {
                source: "header_cta",
              });
              onOpenModal("demo_gratis");
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-semibold text-white bg-[#10439f] hover:bg-[#0d3784] dark:bg-blue-600 dark:hover:bg-blue-500 shadow-sm shadow-[#10439f]/20 transition-all whitespace-nowrap"
          >
            <span>Solicitar Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Abrir menú"
            className={`lg:hidden w-9 h-9 rounded-xl border flex items-center justify-center ${
              isDark
                ? "border-slate-800 text-slate-200 bg-slate-900/70"
                : "border-slate-200 text-[#0b0f17] bg-white"
            }`}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Menú Móvil */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-t px-4 py-4 space-y-1.5 ${
            isDark
              ? "bg-[#070a10] border-slate-800 text-slate-100"
              : "bg-white border-slate-200 text-[#0b0f17]"
          }`}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 flex items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isBcvLive ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              <span>BCV: Bs. {bcvRate.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal("demo_gratis");
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#10439f] dark:bg-blue-600"
            >
              Solicitar Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
