"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductAndIndustryHub } from "@/components/ProductAndIndustryHub";
import { TechAndSupportHub } from "@/components/TechAndSupportHub";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { FloatingAiRobot } from "@/components/FloatingAiRobot";
import { trackGoogleAdsEvent } from "@/lib/gtag";

const SecureCheckoutModal = dynamic(
  () => import("@/components/SecureCheckoutModal").then((m) => m.SecureCheckoutModal),
  { ssr: false }
);
const IsaacAiChat = dynamic(
  () => import("@/components/IsaacAiChat").then((m) => m.IsaacAiChat),
  { ssr: false }
);
const VideoDemoModal = dynamic(
  () => import("@/components/VideoDemoModal").then((m) => m.VideoDemoModal),
  { ssr: false }
);
const InteractivePosDemoModal = dynamic(
  () =>
    import("@/components/InteractivePosDemo").then(
      (m) => m.InteractivePosDemoModal
    ),
  { ssr: false }
);

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>("vitalicia_android");
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [videoDemoOpen, setVideoDemoOpen] = useState(false);
  const [terminalModalOpen, setTerminalModalOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("isaac_theme");
      if (saved === "dark") {
        setTheme("dark");
        document.documentElement.classList.add("dark");
      } else {
        setTheme("light");
        document.documentElement.classList.remove("dark");
      }
    } catch {
      // Fallback seguro a modo claro
    }
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem("isaac_theme", next);
      } catch {
        // Ignorar si almacenamiento está restringido
      }
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  };

  const handleOpenModal = (plan: string = "vitalicia_android") => {
    trackGoogleAdsEvent("open_checkout_modal", { plan });
    setSelectedPlan(plan);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleOpenAiChat = () => {
    trackGoogleAdsEvent("open_ai_chat");
    setAiChatOpen(true);
  };

  const handleCloseAiChat = () => {
    setAiChatOpen(false);
  };

  return (
    <div className="flex-1 flex flex-col relative min-h-screen">
      {/* Barra de Navegación Fija */}
      <Header
        onOpenModal={handleOpenModal}
        onOpenAiChat={handleOpenAiChat}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Flujo Principal Ejecutivo de 5 Secciones */}
      <main className="flex-1 relative z-10 w-full">
        {/* 1. Hero Unificado */}
        <Hero
          onOpenModal={handleOpenModal}
          onOpenAiChat={handleOpenAiChat}
          onOpenVideoDemo={() => setVideoDemoOpen(true)}
          onOpenTerminal={() => {
            trackGoogleAdsEvent("open_pos_simulator", { source: "hero" });
            setTerminalModalOpen(true);
          }}
        />

        {/* 2. Plataforma Operativa: Módulos, ERP & Rubros + Lanzador Terminal */}
        <ProductAndIndustryHub
          onOpenModal={handleOpenModal}
          onOpenTerminal={() => {
            trackGoogleAdsEvent("open_pos_simulator", { source: "hub" });
            setTerminalModalOpen(true);
          }}
        />

        {/* 3. Licenciamiento Corporativo */}
        <Pricing onOpenModal={handleOpenModal} />

        {/* 4. Ingeniería, Arqueo, Hardware, ROI y Soporte */}
        <TechAndSupportHub onOpenModal={handleOpenModal} />

        {/* 5. Clientes Verificados y Preguntas Frecuentes en paralelo */}
        <section className="bg-[#f0f7ff]/70 dark:bg-[#0b1120] border-b border-blue-100 dark:border-slate-800">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-12 grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-start">
            <div className="xl:col-span-5">
              <Testimonials />
            </div>
            <div className="xl:col-span-7">
              <Faq />
            </div>
          </div>
        </section>
      </main>

      {/* Pie de Página */}
      <Footer />

      {/* Botones Flotantes: Mini Robot Isaac POS + WhatsApp Oficial */}
      <div className="fixed bottom-5 sm:bottom-6 right-4 sm:right-6 z-40 flex items-end gap-2.5 sm:gap-3 pointer-events-none">
        <FloatingAiRobot onOpenAiChat={handleOpenAiChat} />
        <FloatingWhatsApp />
      </div>

      {/* Asistente Inteligente Gratuito de Isaac POS */}
      <IsaacAiChat
        isOpen={aiChatOpen}
        onClose={handleCloseAiChat}
        onOpenCheckoutModal={handleOpenModal}
      />

      {/* Modal de Checkout / Demo Seguro Multimoneda */}
      <SecureCheckoutModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        initialPlan={selectedPlan}
      />

      {/* Reproductor de Video Demostrativo Interactivo */}
      <VideoDemoModal
        isOpen={videoDemoOpen}
        onClose={() => setVideoDemoOpen(false)}
        onOpenCheckoutModal={handleOpenModal}
      />

      {/* Modal de Terminal Interactiva en Vivo */}
      <InteractivePosDemoModal
        isOpen={terminalModalOpen}
        onClose={() => setTerminalModalOpen(false)}
        onOpenCheckoutModal={handleOpenModal}
      />
    </div>
  );
}
