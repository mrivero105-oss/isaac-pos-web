import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, FileCheck2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Términos, Condiciones y Garantía | Isaac Ventas (Isaac POS)",
  description:
    "Términos de licenciamiento, requisitos técnicos, alcance de soporte y política de garantía comercial de 30 días para Isaac POS V24.04 Ultra.",
  alternates: {
    canonical: "/terminos",
  },
};

export default function TermsPage() {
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
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>Documentación Contractual · Isaac Ventas</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Términos, Condiciones y Política de Garantía
          </h1>
          <p className="text-sm text-slate-300 mt-2">
            Última actualización: Diciembre 2026 · Software{" "}
            <span className="font-mono text-blue-200">Isaac POS V24.04 Ultra</span>
          </p>
        </div>
      </header>

      {/* Contenido Contractual */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white dark:bg-[#0b1426] border border-slate-200/90 dark:border-slate-800 rounded-xl p-6 sm:p-10 space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              1. Licenciamiento del software
            </h2>
            <p>
              Al adquirir cualquier modalidad de <strong>Isaac POS V24.04 Ultra</strong>{" "}
              (Suscripción Mensual/Anual o Licencia Perpetua), recibes una licencia comercial de uso
              no exclusiva e intransferible emitida con firma criptográfica <strong>RSA-2048</strong>{" "}
              vinculada al identificador de hardware del equipo autorizado.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Suscripción:</strong> se renueva según el período contratado (mensual o
                anual) sin penalidad de cancelación anticipada.
              </li>
              <li>
                <strong>Licencia Perpetua:</strong> pago único definitivo para la versión contratada
                y el equipo/cajas especificados en la orden, sin rentas mensuales ni comisiones por
                venta. En caso de reemplazo de equipo por avería comprobada, nuestro equipo asiste
                en la migración y reemisión de la llave previa verificación.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              2. Requisitos técnicos y conectividad
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Servidor Principal PC:</strong> requiere Windows 10 u 11 de 64-bit para el
                motor local <strong>PostgreSQL 16</strong>.
              </li>
              <li>
                <strong>Cajas Cliente LAN y Móvil:</strong> operan en equipos Windows 7/8.1/10/11 o
                dispositivos Android 7.0+ conectados a la misma red local WiFi/Ethernet.
              </li>
              <li>
                <strong>Operación Offline vs. Módulos Opcionales con Internet:</strong> la
                facturación, caja, inventario e impresión funcionan 100% sin internet. Los módulos
                opcionales de inteligencia artificial (Importador de facturas PDF/foto, Bot Vendedor
                WhatsApp IA), la sincronización automática de tasa BCV y el espejo en nube requieren
                conexión a internet activa.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              3. Implementación, soporte técnico y horarios
            </h2>
            <p>
              La puesta en marcha remota (vía AnyDesk) y el soporte técnico se brindan en español de{" "}
              <strong>Lunes a Sábado de 8:00 AM a 8:00 PM (hora de Venezuela)</strong> a través de
              nuestro WhatsApp oficial{" "}
              <a
                href="https://wa.me/584248302226"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#10439f] dark:text-blue-400 underline underline-offset-2"
              >
                +58 424-8302226
              </a>{" "}
              y correo{" "}
              <a
                href="mailto:isaacpospage@gmail.com"
                className="text-[#10439f] dark:text-blue-400 underline underline-offset-2"
              >
                isaacpospage@gmail.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              4. Política de Garantía Comercial de 30 días
            </h2>
            <p>
              Todas las licencias adquiridas cuentan con <strong>30 días calendario de garantía</strong>{" "}
              a partir de la fecha de activación inicial:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Si el software no se adapta a tu operación o presenta una incompatibilidad técnica
                no resoluble por nuestra mesa de soporte en un equipo que cumpla los requisitos
                mínimos, puedes solicitar el reembolso íntegro del monto pagado.
              </li>
              <li>
                La solicitud debe realizarse por escrito indicando tu número de orden a{" "}
                <code>isaacpospage@gmail.com</code> o al WhatsApp oficial dentro de los 30 días
                calendario.
              </li>
              <li>
                Al procesarse el reembolso (en un plazo de 3 a 5 días hábiles mediante el mismo medio
                de pago o equivalente acordado), la licencia otorgada queda revocada y desactivada.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-[#071226] dark:text-white">
              5. Responsabilidad operativa, fiscal y respaldos
            </h2>
            <p>
              El comercio es propietario y custodio de su base de datos local. Recomendamos mantener
              activo el espejo automático de respaldos cifrados <strong>AES-256-GCM</strong> en la
              nube propia del comercio y proteger físicamente el equipo servidor con UPS.
            </p>
            <p>
              Aunque Isaac POS integra comunicación con impresoras fiscales homologadas (The Factory
              HKA, Bixolon, Custom, BMC, Dascom, Aclas), cálculo de IVA/Exentos/IGTF y módulos de
              contabilidad y nómina, la correcta configuración tributaria, la homologación de la
              máquina fiscal adquirida y la presentación de declaraciones ante el SENIAT u organismos
              laborales son responsabilidad exclusiva del contribuyente y su contador.
            </p>
          </section>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
            <Link
              href="/privacidad"
              className="text-[#10439f] dark:text-blue-400 font-semibold hover:underline underline-offset-4"
            >
              Ver Política de Privacidad →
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
