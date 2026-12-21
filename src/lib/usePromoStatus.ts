"use client";

import { useEffect, useState } from "react";
import {
  CHRISTMAS_PROMO,
  getRemainingPromoTime,
  isChristmasPromoActive,
  type PromoTimeRemaining,
} from "@/lib/promo";

interface PromoStatusState {
  isActive: boolean;
  mounted: boolean;
  remaining: PromoTimeRemaining | null;
}

/**
 * Hook cliente para leer la vigencia y cuenta regresiva de la Oferta Navideña
 * sin errores de hidratación entre SSR y navegador.
 */
export function usePromoStatus(): PromoStatusState {
  const [state, setState] = useState<PromoStatusState>({
    isActive: true,
    mounted: false,
    remaining: null,
  });

  useEffect(() => {
    const sync = () => {
      const now = Date.now();
      const active = isChristmasPromoActive(now);
      setState({
        isActive: active,
        mounted: true,
        remaining: getRemainingPromoTime(now),
      });
      return active;
    };

    if (!sync()) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!sync()) {
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return state;
}

export { CHRISTMAS_PROMO };
