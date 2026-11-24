"use client";

import React from "react";

interface InteractiveEngineeringBackgroundProps {
  variant?: "light" | "dark";
  isFixed?: boolean;
  className?: string;
}

/**
 * Lienzo arquitectónico sobrio de grado institucional.
 * Sin mallas, sin colores de neón ni brillos artificiales.
 */
export const InteractiveEngineeringBackground: React.FC<
  InteractiveEngineeringBackgroundProps
> = ({ isFixed = true, className = "" }) => {
  return (
    <div
      aria-hidden="true"
      className={`${
        isFixed ? "fixed inset-0" : "absolute inset-0"
      } pointer-events-none z-0 overflow-hidden select-none ${className}`}
    >
      <div className="absolute inset-0 bg-[#fafafa] dark:bg-[#090b10] transition-colors duration-200" />
      <div
        className="absolute top-0 inset-x-0 h-[520px] opacity-60 dark:opacity-35"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, rgba(15, 23, 42, 0.04) 0%, transparent 100%)",
        }}
      />
    </div>
  );
};
