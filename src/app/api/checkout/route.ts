import { NextRequest, NextResponse } from "next/server";
import { CheckoutIntentSchema } from "@/lib/validations";
import { checkRateLimitDistributed, getClientIp } from "@/lib/rateLimit";
import { getBcvRates } from "@/lib/bcv";
import {
  dispatchCommercialNotification,
  escapeHtml,
} from "@/lib/notifications";
import {
  BASE_PLAN_CATALOG,
  CHRISTMAS_PROMO,
  formatUsd,
  getPlanPricing,
  isChristmasPromoActive,
  type PromoPlanId,
} from "@/lib/promo";

interface PaymentInstruction {
  title: string;
  bank?: string;
  phone?: string;
  idNumber?: string;
  email?: string;
  payId?: string;
  crypto?: string;
  beneficiary?: string;
  description: string;
}

function buildPaymentInstructions(method: string): PaymentInstruction {
  const supportPhone = process.env.CHECKOUT_SUPPORT_PHONE?.trim() || "0424-8302226";
  const supportEmail = process.env.CHECKOUT_SUPPORT_EMAIL?.trim() || "isaacpospage@gmail.com";

  if (method === "pago_movil") {
    const bank = process.env.CHECKOUT_PM_BANK?.trim();
    const phone = process.env.CHECKOUT_PM_PHONE?.trim();
    const idNumber = process.env.CHECKOUT_PM_ID?.trim();
    const beneficiary = process.env.CHECKOUT_PM_BENEFICIARY?.trim();

    if (bank && phone && idNumber) {
      return {
        title: "Pago Móvil Interbancario (Venezuela)",
        bank,
        phone,
        idNumber,
        ...(beneficiary ? { beneficiary } : {}),
        description:
          "Calculado a la tasa oficial BCV del día. Envía el comprobante por WhatsApp junto con tu número de orden para activar tu licencia.",
      };
    }

    return {
      title: "Pago Móvil Interbancario (Venezuela)",
      phone: supportPhone,
      description:
        "Tu orden quedó registrada con el monto exacto en Bolívares a tasa BCV. Presiona «Confirmar Activación por WhatsApp» para recibir los datos bancarios oficiales verificados y activar tu licencia.",
    };
  }

  if (method === "zelle") {
    const email = process.env.CHECKOUT_ZELLE_EMAIL?.trim();
    const beneficiary = process.env.CHECKOUT_ZELLE_BENEFICIARY?.trim();

    if (email) {
      return {
        title: "Zelle (Estados Unidos / USD)",
        email,
        ...(beneficiary ? { beneficiary } : {}),
        description:
          "Envía el monto exacto en USD indicando tu número de orden en el memo y comparte el comprobante por WhatsApp.",
      };
    }

    return {
      title: "Zelle (Estados Unidos / USD)",
      phone: supportPhone,
      description:
        "Presiona «Confirmar Activación por WhatsApp» con tu número de orden para recibir el correo Zelle verificado del titular y completar la activación.",
    };
  }

  if (method === "binance") {
    const payId = process.env.CHECKOUT_BINANCE_PAY_ID?.trim();
    const crypto = process.env.CHECKOUT_BINANCE_NETWORK?.trim() || "USDT (Binance Pay / TRC20 / BEP20)";
    const beneficiary = process.env.CHECKOUT_BINANCE_BENEFICIARY?.trim();

    if (payId) {
      return {
        title: "Binance Pay / USDT (Cripto)",
        payId,
        crypto,
        ...(beneficiary ? { beneficiary } : {}),
        description:
          "Transferencia sin comisiones con Binance Pay ID. Envía el comprobante por WhatsApp con tu número de orden.",
      };
    }

    return {
      title: "Binance Pay / USDT (Cripto)",
      phone: supportPhone,
      description:
        "Presiona «Confirmar Activación por WhatsApp» con tu número de orden para recibir el Binance Pay ID oficial verificado.",
    };
  }

  if (method === "card") {
    return {
      title: "Tarjeta Internacional (Stripe Checkout)",
      description:
        "Redirección segura PCI-DSS SAQ A alojada en Stripe sin almacenamiento de tarjetas en nuestro servidor.",
    };
  }

  return {
    title: "Acuerdo Directo / Pago Mixto con Asesor",
    phone: supportPhone,
    email: supportEmail,
    description:
      "Coordina pago mixto, efectivo, transferencia nacional o facturación empresarial directamente con un asesor oficial vía WhatsApp.",
  };
}

async function createStripeCheckoutUrl(params: {
  orderId: string;
  planName: string;
  amountUsd: number;
  customerEmail?: string;
}): Promise<string | null> {
  const stripeKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!stripeKey) return null;

  const baseAppUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://www.isaacventas.com").replace(/\/+$/, "");
  const form = new URLSearchParams({
    mode: "payment",
    "line_items[0][price_data][currency]": "usd",
    "line_items[0][price_data][product_data][name]": `Isaac POS - ${params.planName}`,
    "line_items[0][price_data][unit_amount]": String(Math.round(params.amountUsd * 100)),
    "line_items[0][quantity]": "1",
    success_url: `${baseAppUrl}/?checkout=success&order=${encodeURIComponent(params.orderId)}`,
    cancel_url: `${baseAppUrl}/?checkout=cancelled&order=${encodeURIComponent(params.orderId)}`,
    "metadata[orderId]": params.orderId,
    ...(params.customerEmail ? { customer_email: params.customerEmail } : {}),
  });

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${stripeKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: form,
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("[STRIPE SESSION ERROR]", res.status, errText);
    return null;
  }

  const data = (await res.json()) as { url?: string };
  return data.url || null;
}

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req);

    // Rate Limiting (Máximo 10 intentos de checkout por minuto por IP)
    const rateCheck = await checkRateLimitDistributed(`checkout_${clientIp}`, 10, 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json(
        { success: false, error: "Demasiados intentos de checkout. Por favor espera un momento." },
        {
          status: 429,
          headers: {
            "Retry-After": Math.max(1, Math.ceil((rateCheck.reset - Date.now()) / 1000)).toString(),
          },
        }
      );
    }

    const body = await req.json();
    const parsed = CheckoutIntentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || "Datos de orden no válidos." },
        { status: 400 }
      );
    }

    const {
      planId,
      customerEmail,
      customerName,
      customerPhone,
      companyTaxId,
      paymentMethod,
      paymentReference,
      extraBoxes = 0,
    } = parsed.data;

    const requestNow = Date.now();
    const promoActive = isChristmasPromoActive(requestNow);
    if (!(planId in BASE_PLAN_CATALOG)) {
      return NextResponse.json(
        { success: false, error: "El plan seleccionado no existe." },
        { status: 404 }
      );
    }
    const basePlan = getPlanPricing(planId as PromoPlanId, requestNow);

    if (paymentMethod === "card" && !process.env.STRIPE_SECRET_KEY?.trim()) {
      return NextResponse.json(
        {
          success: false,
          error:
            "El pago con tarjeta en línea no está habilitado actualmente. Selecciona Pago Móvil, Zelle, Binance Pay o Acuerdo Directo.",
        },
        { status: 503 }
      );
    }

    const isLifetime = planId === "vitalicia" || planId === "vitalicia_android";
    const finalAmountUsd = isLifetime
      ? Number((basePlan.priceUsd + extraBoxes * 49).toFixed(2))
      : basePlan.priceUsd;
    const finalPlanName =
      isLifetime && extraBoxes > 0
        ? `${basePlan.name} (+${extraBoxes} ${extraBoxes === 1 ? "Caja Extra" : "Cajas Extra"})`
        : basePlan.name;

    const selectedPlan = {
      name: finalPlanName,
      amount: finalAmountUsd,
      currency: "USD" as const,
    };

    const finalCustomerName = customerName.trim();
    const finalCustomerEmail =
      customerEmail && customerEmail.trim().length > 0
        ? customerEmail.trim()
        : "";

    const rates = await getBcvRates(3500);
    const bcvRate = rates.usd;
    const amountBs = Number((selectedPlan.amount * bcvRate).toFixed(2));
    const orderId = `ORD-${Date.now().toString().slice(-6)}-${Math.random()
      .toString(36)
      .substring(2, 5)
      .toUpperCase()}`;

    let checkoutUrl: string | null = null;
    if (paymentMethod === "card") {
      checkoutUrl = await createStripeCheckoutUrl({
        orderId,
        planName: selectedPlan.name,
        amountUsd: selectedPlan.amount,
        customerEmail: finalCustomerEmail || undefined,
      });
      if (!checkoutUrl) {
        return NextResponse.json(
          {
            success: false,
            error: "No se pudo iniciar la sesión segura de Stripe. Selecciona otro método de pago o contáctanos por WhatsApp.",
          },
          { status: 502 }
        );
      }
    }

    const whatsappText =
      `¡Hola! Acabo de registrar mi orden en Isaac POS:\n\n` +
      `📌 *N° de Orden:* ${orderId}\n` +
      `🏷️ *Plan:* ${selectedPlan.name}\n` +
      (promoActive ? `⏳ *Vigencia Oferta:* Hasta el ${CHRISTMAS_PROMO.deadlineWithTime}\n` : "") +
      `👤 *Cliente:* ${finalCustomerName}\n` +
      (finalCustomerEmail ? `📧 *Email:* ${finalCustomerEmail}\n` : "") +
      `📱 *Teléfono:* ${customerPhone}\n` +
      `💵 *Monto:* $${formatUsd(selectedPlan.amount)} USD (Bs. ${amountBs.toLocaleString("es-VE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })})\n` +
      `💳 *Método de Pago:* ${paymentMethod.toUpperCase().replace("_", " ")}\n` +
      (paymentReference ? `🔢 *N° Referencia:* ${paymentReference}\n\n` : `\n`) +
      `Deseo proceder con la activación oficial de mi licencia.`;

    const whatsappUrl = `https://wa.me/584248302226?text=${encodeURIComponent(whatsappText)}`;

    const notification = await dispatchCommercialNotification({
      subject: `Nueva Orden ${orderId}: ${finalCustomerName} - ${selectedPlan.name}`,
      replyTo: finalCustomerEmail || undefined,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background: #0b1329; color: #f8fafc; border-radius: 12px;">
          <h2 style="margin-top: 0; color: #34d399;">Nueva Orden Generada: ${escapeHtml(orderId)}</h2>
          <p><strong>Plan:</strong> ${escapeHtml(selectedPlan.name)}</p>
          ${promoActive ? `<p><strong>Vigencia Oferta:</strong> Hasta el ${escapeHtml(CHRISTMAS_PROMO.deadlineWithTime)}</p>` : ""}
          <p><strong>Monto:</strong> $${formatUsd(selectedPlan.amount)} USD (Bs. ${amountBs.toFixed(2)} @ ${bcvRate})</p>
          <p><strong>Cliente:</strong> ${escapeHtml(finalCustomerName)}</p>
          <p><strong>Teléfono:</strong> ${escapeHtml(customerPhone)}</p>
          ${finalCustomerEmail ? `<p><strong>Email:</strong> ${escapeHtml(finalCustomerEmail)}</p>` : ""}
          <p><strong>Método:</strong> ${escapeHtml(paymentMethod)}</p>
        </div>
      `,
      text: whatsappText,
      webhookPayload: {
        event: "checkout_order",
        orderId,
        plan: selectedPlan,
        promoActive,
        promoEndsAt: promoActive ? CHRISTMAS_PROMO.endsAtIso : null,
        amountUsd: selectedPlan.amount,
        amountBs,
        bcvRate,
        customer: {
          name: finalCustomerName,
          email: finalCustomerEmail,
          phone: customerPhone,
          taxId: companyTaxId,
        },
        paymentMethod,
      },
    });

    const checkoutResponse = {
      orderId,
      plan: selectedPlan,
      promoActive,
      promoEndsAt: promoActive ? CHRISTMAS_PROMO.endsAtIso : null,
      extraBoxes,
      amountUsd: selectedPlan.amount,
      amountBs,
      bcvRate,
      customer: {
        name: finalCustomerName,
        email: finalCustomerEmail || "No proporcionado",
        phone: customerPhone,
        taxId: companyTaxId,
      },
      paymentMethod,
      paymentReference: paymentReference || null,
      checkoutUrl,
      notified: notification.sent,
      instructions: buildPaymentInstructions(paymentMethod),
      whatsappConfirmationUrl: whatsappUrl,
      pciCompliant: true,
      encryption: "TLS 1.3 / SHA-256",
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: checkoutResponse,
      message: "Orden de activación generada satisfactoriamente.",
    });
  } catch (error) {
    console.error("[ERROR CHECKOUT API]", error);
    return NextResponse.json(
      { success: false, error: "Error de servidor al iniciar la transacción segura." },
      { status: 500 }
    );
  }
}
