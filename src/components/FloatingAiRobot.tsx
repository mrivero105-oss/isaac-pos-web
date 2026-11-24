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
        className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-800 dark:border-slate-700 text-white shadow-lg transition-colors cursor-pointer"
        aria-label="Consultar con Asesor Técnico de Isaac POS"
        title="Asistencia técnica inmediata"
      >
        <MessageSquare className="w-3.5 h-3.5 text-slate-300 shrink-0" />
        <span className="hidden sm:inline text-xs font-medium tracking-tight">
          Asistencia
        </span>
      </button>
    </div>
  );
};
