"use client";

import React from "react";
import { MessageSquare } from "lucide-react";

interface FloatingAiRobotProps {
  onOpenAiChat: () => void;
}

export const FloatingAiRobot: React.FC<FloatingAiRobotProps> = ({ onOpenAiChat }) => {
  return (
    <div className="flex flex-col items-end pointer-events-auto">
      <button
        onClick={onOpenAiChat}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1c1e22] hover:bg-zinc-800 border border-white/15 text-white shadow-xl transition-colors cursor-pointer"
        aria-label="Consultar con Asesor Técnico de Isaac POS"
        title="Asistencia técnica inmediata"
      >
        <MessageSquare className="w-3.5 h-3.5 text-[#ea580c] shrink-0" />
        <span className="hidden sm:inline text-xs font-medium tracking-tight">
          Asistencia
        </span>
      </button>
    </div>
  );
};
