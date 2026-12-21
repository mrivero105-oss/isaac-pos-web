/**
 * Fuente única de verdad para la vigencia y precios de la Oferta Navideña Isaac POS.
 * Fecha límite: 26 de diciembre de 2026 a las 23:59:59 hora de Venezuela (UTC-04:00).
 */

export const CHRISTMAS_PROMO = {
  id: "navidad_2026_37",
  label: "Oferta Navideña hasta 37% OFF",
  discountPercent: 37,
  maxDiscountPercent: 37,
  /** Fin del día 26 de diciembre de 2026 en horario oficial de Venezuela (VET / UTC-4). */
  endsAtIso: "2026-12-26T23:59:59-04:00",
  /** Fecha Schema.org (ISO date) para JSON-LD priceValidUntil. */
  priceValidUntil: "2026-12-26",
  deadlineShort: "26 dic 2026",
  deadlineLong: "26 de diciembre de 2026",
  deadlineWithTime: "26 de diciembre de 2026 (11:59 PM VET)",
} as const;

export const CHRISTMAS_PROMO_END_MS = new Date(CHRISTMAS_PROMO.endsAtIso).getTime();

export const BASE_PLAN_CATALOG = {
  vitalicia: {
    id: "vitalicia" as const,
    shortTitle: "Versión PC",
    regularPriceUsd: 250,
    promoPriceUsd: 164.99,
    savingsUsd: 85.01,
    discountPercent: 34,
    promoName: "Versión PC · Oferta Navideña 34% OFF (1 Admin + 1 Caja)",
    regularName: "Versión PC · Licencia Vitalicia (1 Admin + 1 Caja)",
    cycle: "USD pago único",
  },
  vitalicia_android: {
    id: "vitalicia_android" as const,
    shortTitle: "Pack PC + App Android",
    regularPriceUsd: 300,
    promoPriceUsd: 189.99,
    savingsUsd: 110.01,
    discountPercent: 37,
    promoName: "Pack PC + App Android · Oferta Navideña 37% OFF",
    regularName: "Pack PC + App Android · Licencia Vitalicia",
    cycle: "USD pago único",
  },
} as const;

export type PromoPlanId = keyof typeof BASE_PLAN_CATALOG;

export function formatUsd(amount: number): string {
  const rounded = Number(amount.toFixed(2));
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

export function isChristmasPromoActive(nowMs: number = Date.now()): boolean {
  return nowMs <= CHRISTMAS_PROMO_END_MS;
}

export function getPlanPricing(planId: PromoPlanId, nowMs: number = Date.now()) {
  const base = BASE_PLAN_CATALOG[planId];
  const promoActive = isChristmasPromoActive(nowMs);
  return {
    id: base.id,
    shortTitle: base.shortTitle,
    name: promoActive ? base.promoName : base.regularName,
    priceUsd: promoActive ? base.promoPriceUsd : base.regularPriceUsd,
    regularPriceUsd: base.regularPriceUsd,
    promoPriceUsd: base.promoPriceUsd,
    savingsUsd: promoActive ? base.savingsUsd : 0,
    discountPercent: promoActive ? base.discountPercent : 0,
    cycle: base.cycle,
    promoActive,
  };
}

export interface PromoTimeRemaining {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

export function getRemainingPromoTime(nowMs: number = Date.now()): PromoTimeRemaining {
  const diff = CHRISTMAS_PROMO_END_MS - nowMs;
  if (diff <= 0) {
    return {
      expired: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    expired: false,
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
  };
}

export function formatPromoCountdownCompact(t: PromoTimeRemaining): string {
  const hh = String(t.hours).padStart(2, "0");
  const mm = String(t.minutes).padStart(2, "0");
  const ss = String(t.seconds).padStart(2, "0");
  return t.days > 0 ? `${t.days}d ${hh}h ${mm}m ${ss}s` : `${hh}h ${mm}m ${ss}s`;
}
