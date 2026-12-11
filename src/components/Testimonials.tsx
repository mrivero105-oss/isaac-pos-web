"use client";

import React, { useState, useEffect } from "react";
import {
  Star,
  CheckCircle2,
  Send,
  Lock,
  AlertCircle,
  Plus,
  Minus,
} from "lucide-react";
import { trackGoogleAdsEvent } from "@/lib/gtag";
import type { PublicCustomerReview } from "@/lib/reviewsStore";

const BUSINESS_CATEGORIES = [
  "Minimarket y Víveres",
  "Farmacia y Salud",
  "Carnicería y Charcutería",
  "Panadería y Alimentos",
  "Ferretería y Repuestos",
  "Licorería y Bebidas",
  "Mayorista / Distribuidora",
  "Otro Comercio",
];

export const Testimonials: React.FC = () => {
  const [approvedReviews, setApprovedReviews] = useState<PublicCustomerReview[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Propietario");
  const [business, setBusiness] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState(BUSINESS_CATEGORIES[0]);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [contactInfo, setContactInfo] = useState("");
  const [comment, setComment] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedState, setSubmittedState] = useState<{
    notified: boolean;
    whatsappUrl: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/api/reviews", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (mounted && json?.success && Array.isArray(json.reviews)) {
          setApprovedReviews(json.reviews);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setIsLoadingReviews(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (comment.trim().length < 15) {
      setErrorMsg("Por favor escribe al menos 15 caracteres detallando tu experiencia.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          role,
          business,
          city,
          category,
          rating,
          comment,
          contactInfo,
          website_url_hp: honeypot,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        setErrorMsg(json.error || "Revisa los campos ingresados e intenta nuevamente.");
        return;
      }

      trackGoogleAdsEvent("submit_customer_review", {
        rating,
        category,
      });

      setSubmittedState({
        notified: Boolean(json.notified),
        whatsappUrl: json.whatsappUrl || "https://wa.me/584248302226",
        message: json.message,
      });
    } catch {
      setErrorMsg("Error de conexión al enviar tu reseña. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName("");
    setRole("Propietario");
    setBusiness("");
    setCity("");
    setComment("");
    setContactInfo("");
    setRating(5);
    setSubmittedState(null);
    setErrorMsg(null);
  };

  const activeStars = hoverRating ?? rating;

  return (
    <section
      id="testimonios"
      className="relative border-b border-slate-200/80 dark:border-slate-800/80 bg-[#f8fafc] dark:bg-[#0b0f17] transition-colors duration-200"
    >
      {/* Cabecera Moderna de Clientes Verificados */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase tracking-[0.16em] text-[#10439f] dark:text-blue-400 font-semibold mb-3">
            Capítulo 08 · Clientes Verificados
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0b0f17] dark:text-white">
            Establecimientos en operación con licencia auditada.
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            Cada testimonio publicado corresponde a un comercio real validado contra nuestro registro de licencias.
          </p>
        </div>

        <div className="flex items-center self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="px-4 py-2.5 rounded-xl bg-[#10439f] hover:bg-[#0d3784] dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-xs inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            {showForm ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{showForm ? "Cerrar formulario" : "Registrar experiencia"}</span>
          </button>
        </div>
      </div>

      {/* Grilla de Reseñas Reales */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {isLoadingReviews ? (
          <div className="py-8 text-center text-xs text-slate-500 font-mono">
            Cargando reseñas verificadas del registro oficial...
          </div>
        ) : approvedReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {approvedReviews.map((rev) => (
              <article
                key={rev.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 text-[#10439f] dark:text-blue-400 fill-[#10439f] dark:fill-blue-400"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Licencia Verificada · {rev.verifiedDate}
                    </span>
                  </div>
                  <p className="text-[#0b0f17] dark:text-slate-100 text-sm sm:text-base leading-relaxed mb-6">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-semibold text-[#0b0f17] dark:text-white">
                      {rev.name}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400">
                      {rev.role} — {rev.business}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-[#10439f] dark:text-blue-400 shrink-0">
                    {rev.city}, VE
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs">
            <div className="max-w-xl space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#10439f] dark:text-blue-400 font-semibold">
                Registro de Licencias Auditadas
              </div>
              <h3 className="font-display text-lg font-bold text-[#0b0f17] dark:text-white">
                Publicamos únicamente valoraciones verificadas contra licencia activa.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Cada testimonio pasa por auditoría manual antes de hacerse público. Si tu comercio ya opera con Isaac POS, comparte tu evaluación operativa.
              </p>
            </div>
            {!showForm && (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="shrink-0 self-start sm:self-center px-4 py-2.5 rounded-xl border border-[#10439f]/30 dark:border-blue-400/30 bg-[#f8fafc] dark:bg-[#070a10] hover:border-[#10439f] text-[#10439f] dark:text-blue-300 font-semibold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Enviar primera valoración</span>
              </button>
            )}
          </div>
        )}

        {/* Formulario Desplegable Sobrio */}
        {showForm && (
          <div className="mt-8 max-w-3xl bg-white dark:bg-[#0d1118] border border-slate-300 dark:border-slate-800 rounded-lg p-6 sm:p-8 animate-fadeIn">
            {submittedState ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-10 h-10 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center mx-auto text-slate-900 dark:text-white">
                  <CheckCircle2 className="w-5 h-5" />
                </div>

                <div className="space-y-1.5 max-w-md mx-auto">
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                    Reseña recibida para verificación
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {submittedState.message}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={submittedState.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackGoogleAdsEvent("click_whatsapp", {
                        location: "review_confirmation",
                      })
                    }
                    className="w-full sm:w-auto px-5 py-2.5 rounded-md bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Confirmar vía WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium text-xs cursor-pointer"
                  >
                    Registrar otra opinión
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                      Enviar valoración de establecimiento
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Sujeta a validación de licencia activa antes de su publicación.
                    </p>
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-mono uppercase text-slate-500 mb-1">
                      Calificación: {activeStars}/5
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          aria-label={`Calificar con ${star} estrellas`}
                          className="p-0.5 cursor-pointer"
                        >
                          <Star
                            className={`w-5 h-5 transition-colors ${
                              star <= activeStars
                                ? "text-slate-950 dark:text-white fill-slate-950 dark:fill-white"
                                : "text-slate-300 dark:text-slate-700"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <input
                  type="text"
                  name="website_url_hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                {errorMsg && (
                  <div className="p-3 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Nombre y Apellido *
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. José Gregorio Pérez"
                      className="w-full px-3 py-2 rounded-md bg-slate-50 dark:bg-[#0b0e14] border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-slate-950 dark:focus:border-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Cargo en el comercio
                    </label>
                    <input
                      type="text"
                      maxLength={60}
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="Ej. Propietario / Gerente"
                      className="w-full px-3 py-2 rounded-md bg-slate-50 dark:bg-[#0b0e14] border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-slate-950 dark:focus:border-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Nombre del comercio *
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Ej. Inversiones Mi Abasto"
                      className="w-full px-3 py-2 rounded-md bg-slate-50 dark:bg-[#0b0e14] border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-slate-950 dark:focus:border-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Ciudad *
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={60}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Ej. Barquisimeto"
                      className="w-full px-3 py-2 rounded-md bg-slate-50 dark:bg-[#0b0e14] border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-slate-950 dark:focus:border-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Sector comercial *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-md bg-slate-50 dark:bg-[#0b0e14] border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-slate-950 dark:focus:border-white"
                    >
                      {BUSINESS_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    WhatsApp o correo de licencia *{" "}
                    <span className="font-normal text-slate-500">
                      (Uso interno exclusivo de verificación)
                    </span>
                  </label>
                  <input
                    type="text"
                    required
                    minLength={5}
                    maxLength={120}
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="Ej. 0414-1234567 o correo@empresa.com"
                    className="w-full px-3 py-2 rounded-md bg-slate-50 dark:bg-[#0b0e14] border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-slate-950 dark:focus:border-white"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Experiencia operativa con Isaac POS *
                    </label>
                    <span className="text-[11px] font-mono text-slate-400">
                      {comment.length}/600
                    </span>
                  </div>
                  <textarea
                    required
                    minLength={15}
                    maxLength={600}
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Describe cómo ha impactado el sistema en tu facturación, inventario o control de caja..."
                    className="w-full px-3 py-2 rounded-md bg-slate-50 dark:bg-[#0b0e14] border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-slate-950 dark:focus:border-white resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>Validación manual antes de publicación.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2.5 rounded-md bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 disabled:opacity-50 text-white dark:text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? "Enviando..." : "Enviar reseña"}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
