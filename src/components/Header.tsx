"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useBcvRate } from "@/lib/useBcvRate";
import { trackGoogleAdsEvent } from "@/lib/gtag";

interface HeaderProps {
  onOpenModal: (plan?: string) => void;
  onOpenAiChat?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenModal }) => {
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

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b transition-all duration-200 ${
        scrolled
          ? "bg-[#111214]/95 border-white/10 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.8)]"
          : "bg-[#111214]/85 border-white/10"
      } text-[#f4f4f5]`}
    >
      <div className="max-w-[1240px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Marca + Navegación */}
        <div className="flex items-center gap-5 min-w-0">
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <span className="hidden sm:block w-6 h-1 bg-[#ea580c] rounded-full" />
            <Image
              src="/isaac-logo-horizontal-dark.png"
              alt="Isaac POS"
              width={787}
              height={256}
              priority
              unoptimized
              className="h-8 w-auto object-contain"
            />
            <span className="hidden xl:inline-block font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">
              V24.04 CARBON
            </span>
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
                      ? "bg-white/10 text-[#ea580c] font-semibold"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Telemetría & Acción Derecha */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            title="Paridad oficial BCV sincronizada en tiempo real"
            className="hidden md:flex items-center gap-4 px-3 py-1.5 rounded-lg bg-[#1c1e22] border border-white/10 text-[11px] font-mono text-zinc-400 tabular-nums"
          >
            <span className="hidden xl:inline">
              MOTOR: <strong className="text-white">PGSQL 16</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isBcvLive ? "bg-emerald-400 animate-pulse" : "bg-[#ea580c]"
                }`}
              />
              <span>
                BCV:{" "}
                <strong className="text-[#ea580c]">
                  Bs. {bcvRate.toFixed(2)}
                </strong>
              </span>
            </span>
            <span className="hidden xl:inline text-emerald-400 font-semibold">
              100% LOCAL
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              trackGoogleAdsEvent("conversion_demo_request", {
                source: "header_cta",
              });
              onOpenModal("demo_gratis");
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-orange-950/40 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Solicitar Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Abrir menú"
            className="lg:hidden w-9 h-9 rounded-lg border border-white/10 bg-[#1c1e22] text-zinc-200 flex items-center justify-center"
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
        <div className="lg:hidden border-t border-white/10 bg-[#111214] px-4 py-4 space-y-1.5 text-zinc-200">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-white/5 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 flex items-center justify-between gap-3 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isBcvLive ? "bg-emerald-400" : "bg-[#ea580c]"
                }`}
              />
              <span>
                BCV:{" "}
                <strong className="text-[#ea580c]">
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
              className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#ea580c]"
            >
              Solicitar Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
