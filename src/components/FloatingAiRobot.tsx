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
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0c1829] hover:bg-[#f0f7ff] dark:hover:bg-slate-800 border border-blue-200 dark:border-slate-700 text-[#0c1829] dark:text-white shadow-lg transition-colors cursor-pointer"
        aria-label="Consultar con Asesor Técnico de Isaac POS"
        title="Asistencia técnica inmediata"
      >
        <MessageSquare className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-blue-400 shrink-0" />
        <span className="hidden sm:inline text-xs font-medium tracking-tight">
          Asistencia
        </span>
      </button>
    </div>
  );
};
