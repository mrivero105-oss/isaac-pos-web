"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight, Sun, Moon, Clock } from "lucide-react";
import { useBcvRate } from "@/lib/useBcvRate";
import { trackGoogleAdsEvent } from "@/lib/gtag";
import { formatPromoCountdownCompact, formatUsd, getPlanPricing } from "@/lib/promo";
import { CHRISTMAS_PROMO, usePromoStatus } from "@/lib/usePromoStatus";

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
  const { isActive: promoActive, remaining: promoRemaining } = usePromoStatus();
  const pcPromo = getPlanPricing("vitalicia", promoActive ? 0 : Number.MAX_SAFE_INTEGER);
  const comboPromo = getPlanPricing("vitalicia_android", promoActive ? 0 : Number.MAX_SAFE_INTEGER);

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
    { id: "simulador", label: "Terminal", href: "#simulador" },
    { id: "precios", label: "Licencias", href: "#precios" },
    { id: "tecnologia", label: "Ingeniería", href: "#tecnologia" },
    { id: "testimonios", label: "Clientes", href: "#testimonios" },
    { id: "faq", label: "Preguntas", href: "#faq" },
  ];

  const isDark = theme === "dark";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 backdrop-blur-xl border-b transition-all duration-200 ${
        isDark
          ? scrolled
            ? "bg-[#0b1120]/95 border-slate-800 text-slate-100 shadow-lg"
            : "bg-[#0b1120]/85 border-slate-800/70 text-slate-100"
          : scrolled
          ? "bg-white/95 border-blue-100 text-[#0c1829] shadow-[0_8px_30px_-12px_rgba(12,24,41,0.08)]"
          : "bg-white/90 border-blue-100/80 text-[#0c1829]"
      }`}
    >
      {/* Banner Promocional Navideño hasta 37% OFF con fecha límite real */}
      {promoActive && (
        <div className="bg-gradient-to-r from-[#0c1829] via-[#991b1b] to-[#0c1829] text-white border-b border-amber-400/30">
          <div className="max-w-[1600px] mx-auto px-3 sm:px-8 lg:px-10 py-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-medium text-center">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-300 uppercase tracking-wider">
              <span>OFERTA NAVIDEÑA HASTA {CHRISTMAS_PROMO.maxDiscountPercent}% OFF</span>
            </span>
            <span className="text-white/95">
              Pago Único Sin Mensualidades ·{" "}
              <strong className="text-white">Versión PC ${formatUsd(pcPromo.priceUsd)}</strong>{" "}
              <span className="line-through text-red-200/80">${formatUsd(pcPromo.regularPriceUsd)}</span> ·{" "}
              <strong className="text-amber-300">PC + Android ${formatUsd(comboPromo.priceUsd)}</strong>{" "}
              <span className="line-through text-red-200/80">${formatUsd(comboPromo.regularPriceUsd)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/25 border border-amber-300/40 text-amber-200 font-mono text-[10px] sm:text-[11px] tabular-nums">
              <Clock className="w-3 h-3 shrink-0" />
              <span>Hasta el {CHRISTMAS_PROMO.deadlineShort}</span>
              {promoRemaining && !promoRemaining.expired && (
                <>
                  <span className="opacity-50">·</span>
                  <strong className="text-white font-bold">
                    {formatPromoCountdownCompact(promoRemaining)}
                  </strong>
                </>
              )}
            </span>
            <a
              href="#precios"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#0c1829] font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wide transition-colors"
            >
              Ver Oferta
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      <div className="max-w-[1600px] mx-auto h-16 px-4 sm:px-8 lg:px-10 flex items-center justify-between gap-4">
        {/* Marca + Navegación */}
        <div className="flex items-center gap-6 xl:gap-8 min-w-0">
          <a href="#" className="flex items-center gap-3 shrink-0">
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
            <span
              className={`hidden xl:inline-block font-mono text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${
                isDark
                  ? "bg-slate-900 border-slate-700 text-blue-300"
                  : "bg-[#f0f7ff] border-blue-200 text-[#1d4ed8]"
              }`}
            >
              V24.04 PRO
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? isDark
                        ? "bg-white/10 text-blue-400 font-semibold"
                        : "bg-[#f0f7ff] text-[#1d4ed8] font-semibold"
                      : isDark
                      ? "text-slate-400 hover:text-white hover:bg-white/5"
                      : "text-slate-600 hover:text-[#0c1829] hover:bg-slate-100/80"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Telemetría & Acciones */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            title="Paridad oficial BCV sincronizada en tiempo real"
            className={`hidden md:flex items-center gap-3.5 px-3.5 py-1.5 rounded-xl border text-[11px] font-mono tabular-nums shrink-0 ${
              isDark
                ? "bg-slate-900 border-slate-800 text-slate-300"
                : "bg-[#f0f7ff] border-blue-100 text-slate-600"
            }`}
          >
            <span className="hidden xl:inline">
              MOTOR:{" "}
              <strong className="text-[#0c1829] dark:text-white">
                PGSQL 16
              </strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isBcvLive ? "bg-[#059669] animate-pulse" : "bg-amber-500"
                }`}
              />
              <span>
                BCV:{" "}
                <strong className="text-[#1d4ed8] dark:text-blue-400">
                  Bs. {bcvRate.toFixed(2)}
                </strong>
              </span>
            </span>
            <span className="hidden xl:inline text-[#059669] dark:text-emerald-400 font-semibold">
              100% LOCAL
            </span>
          </div>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
              }
              title={isDark ? "Modo Claro" : "Modo Oscuro"}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? "border-slate-800 bg-slate-900 text-slate-300 hover:text-white"
                  : "border-blue-100 bg-white text-slate-600 hover:text-[#1d4ed8] hover:bg-[#f0f7ff]"
              }`}
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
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
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-bold uppercase tracking-wider shadow-sm shadow-blue-600/20 transition-all cursor-pointer whitespace-nowrap"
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
                ? "border-slate-800 bg-slate-900 text-slate-200"
                : "border-blue-100 bg-white text-[#0c1829]"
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
              ? "bg-[#0b1120] border-slate-800 text-slate-200"
              : "bg-white border-blue-100 text-[#0c1829]"
          }`}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-[#f0f7ff] dark:hover:bg-slate-800 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 flex items-center justify-between gap-3 border-t border-blue-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isBcvLive ? "bg-[#059669]" : "bg-amber-500"
                }`}
              />
              <span>
                BCV:{" "}
                <strong className="text-[#1d4ed8] dark:text-blue-400">
                  Bs. {bcvRate.toFixed(2)}
                </strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal("demo_gratis");
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#1d4ed8]"
            >
              Solicitar Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
