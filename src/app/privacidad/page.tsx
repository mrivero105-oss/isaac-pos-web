import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidad | Isaac Ventas (Isaac POS)",
  description:
    "Política de privacidad, tratamiento de datos personales y custodia local de información de Isaac Ventas (isaacventas.com) e Isaac POS V24.04 Ultra.",
  alternates: {
    canonical: "/privacidad",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f4f3ee] dark:bg-[#0b0d11] text-[#0e1014] dark:text-[#f4f3ee]">
      {/* Cabecera Institucional */}
      <header className="bg-[#0e1014] text-white border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/isaac-logo-horizontal-dark.webp"
              alt="Isaac POS"
              width={796}
              height={259}
              unoptimized
              className="h-8 w-auto object-contain"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al inicio</span>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-blue-300 mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Documentación Legal · Isaac Ventas</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Política de Privacidad
          </h1>
          <p className="text-sm text-slate-300 mt-2">
            Última actualización: Diciembre 2026 · Portal oficial{" "}
            <span className="font-mono text-blue-200">isaacventas.com</span>
          </p>
        </div>
      </header>

      {/* Contenido Legal */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white dark:bg-[#0b1426] border border-slate-200/90 dark:border-slate-800 rounded-xl p-6 sm:p-10 space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              1. Responsable del tratamiento
            </h2>
            <p>
              <strong>Isaac Ventas / Isaac POS</strong> (portal oficial{" "}
              <code>https://www.isaacventas.com</code>) es responsable de los datos personales
              proporcionados voluntariamente por los visitantes, prospectos y clientes a través de
              este sitio web. Para cualquier consulta relacionada con privacidad puedes escribir a{" "}
              <a
                href="mailto:isaacpospage@gmail.com"
                className="text-[#10439f] dark:text-blue-400 underline underline-offset-2"
              >
                isaacpospage@gmail.com
              </a>{" "}
              o vía WhatsApp oficial al{" "}
              <a
                href="https://wa.me/584248302226"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#10439f] dark:text-blue-400 underline underline-offset-2"
              >
                +58 424-8302226
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              2. Datos que recopilamos en este sitio web
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Solicitud de demostración:</strong> nombre completo, correo electrónico,
                teléfono/WhatsApp, nombre comercial, rubro, cantidad de cajas y mensaje opcional.
              </li>
              <li>
                <strong>Registro de órdenes de licenciamiento:</strong> nombre, teléfono/WhatsApp,
                correo electrónico opcional, plan seleccionado y método de pago de preferencia. No
                almacenamos números de tarjetas de crédito ni códigos CVV en nuestros servidores.
              </li>
              <li>
                <strong>Reseñas de clientes verificados:</strong> nombre, cargo, comercio, ciudad,
                rubro, valoración y un dato de contacto de licencia utilizado{" "}
                <strong>exclusivamente para verificación interna</strong> y nunca publicado en la
                web.
              </li>
              <li>
                <strong>Consultas al asistente Isaac AI:</strong> el texto de tus preguntas sobre
                Isaac POS para responder en tiempo real. No introduzcas contraseñas ni información
                bancaria confidencial en el chat.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              3. Finalidad del uso de la información
            </h2>
            <p>Utilizamos tus datos estrictamente para:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Coordinar demostraciones técnicas y responder consultas comerciales.</li>
              <li>Emitir órdenes de activación, generar licencias firmadas y prestar soporte técnico remoto.</li>
              <li>Verificar la autenticidad de las reseñas antes de su publicación.</li>
              <li>Prevenir abuso automatizado (control de tasa por dirección IP y verificación anti-bot).</li>
            </ul>
            <p>
              <strong>No vendemos, alquilamos ni cedemos bases de datos personales a terceros.</strong>
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              4. Custodia local de los datos en el software Isaac POS V24.04
            </h2>
            <p>
              Al instalar <strong>Isaac POS V24.04 Ultra</strong> en tu establecimiento, toda tu
              información operativa (ventas, inventario, costos, clientes, proveedores, nómina y
              contabilidad) se almacena localmente en tu servidor <strong>PostgreSQL 16</strong> (y
              en SQLite WAL en tus cajas Android locales). Los respaldos cifrados{" "}
              <strong>AES-256-GCM</strong> se sincronizan únicamente hacia la nube privada que tú
              configure (Google Drive, OneDrive, MEGA o Dropbox). Isaac Ventas no accede a tus bases
              de datos operativas salvo durante sesiones de soporte remoto autorizadas por ti vía
              AnyDesk.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              5. Analítica, cookies y servicios de terceros
            </h2>
            <p>
              Este portal utiliza <strong>Vercel Analytics</strong> para métricas agregadas de
              rendimiento y, cuando está habilitada la campaña publicitaria, etiquetas de{" "}
              <strong>Google Ads</strong> para medir conversiones de contacto (clics a WhatsApp,
              solicitudes de demo y generación de órdenes). Al utilizar los botones de WhatsApp o
              pagos con Stripe (cuando estén habilitados), la interacción posterior se rige por las
              políticas de privacidad de dichos proveedores.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              6. Derechos de acceso, rectificación y eliminación
            </h2>
            <p>
              Puedes solicitar en cualquier momento la actualización o eliminación definitiva de tus
              datos de contacto o de una reseña publicada escribiendo a{" "}
              <a
                href="mailto:isaacpospage@gmail.com"
                className="text-[#10439f] dark:text-blue-400 underline underline-offset-2"
              >
                isaacpospage@gmail.com
              </a>{" "}
              con el asunto <em>&ldquo;Solicitud de Privacidad&rdquo;</em>. Atenderemos tu solicitud
              en un plazo máximo de 5 días hábiles.
            </p>
          </section>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
            <Link
              href="/terminos"
              className="text-[#10439f] dark:text-blue-400 font-semibold hover:underline underline-offset-4"
            >
              Ver Términos y Condiciones y Garantía →
            </Link>
            <Link
              href="/"
              className="text-slate-500 hover:text-[#071226] dark:hover:text-white transition-colors"
            >
              Volver a isaacventas.com
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
