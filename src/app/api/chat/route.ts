import { NextRequest, NextResponse } from "next/server";
import { checkRateLimitDistributed, getClientIp } from "@/lib/rateLimit";
import { ChatMessageSchema } from "@/lib/validations";
import {
  CHRISTMAS_PROMO,
  formatUsd,
  getPlanPricing,
  isChristmasPromoActive,
} from "@/lib/promo";

function buildPricingContext(nowMs: number = Date.now()) {
  const promoActive = isChristmasPromoActive(nowMs);
  const pc = getPlanPricing("vitalicia", nowMs);
  const combo = getPlanPricing("vitalicia_android", nowMs);
  const pcPrice = formatUsd(pc.priceUsd);
  const comboPrice = formatUsd(combo.priceUsd);
  const pcSavings = formatUsd(pc.savingsUsd);
  const comboSavings = formatUsd(combo.savingsUsd);

  const offerChipLabel = promoActive
    ? `Ver Oferta Navideña hasta ${CHRISTMAS_PROMO.maxDiscountPercent}% OFF ($${pcPrice} / $${comboPrice} · Hasta ${CHRISTMAS_PROMO.deadlineShort})`
    : `Ver precios y planes ($${pcPrice} / $${comboPrice})`;

  return {
    promoActive,
    pc,
    combo,
    offerChipLabel,
    buyComboChip: `Comprar Pack PC + Android ($${comboPrice})`,
    buyPcChip: `Comprar Versión PC ($${pcPrice})`,
    pricingTitle: promoActive
      ? `Oferta Navideña hasta ${CHRISTMAS_PROMO.maxDiscountPercent}% OFF (Hasta el ${CHRISTMAS_PROMO.deadlineShort}) · Pago Único Sin Mensualidades`
      : "Precios y Planes · Pago Único Sin Mensualidades",
    pricingReply: promoActive
      ? `**Oferta Navideña Isaac POS · HASTA ${CHRISTMAS_PROMO.maxDiscountPercent}% DE DESCUENTO (válida hasta el ${CHRISTMAS_PROMO.deadlineWithTime}):** 🎄💰

1. **Versión PC (1 Admin + 1 Caja PC):**
   * Antes ~~$${pc.regularPriceUsd}~~ → **$${pcPrice} USD pago único** *(Ahorras $${pcSavings} · ${pc.discountPercent}% OFF)*.
   * Suite POS + ERP completa en Windows, 100% offline sobre PostgreSQL 16, tasa BCV automática, impresoras fiscales SENIAT y térmicas, Visor Cliente QR, Arqueo Ciego y migración desde Excel.

2. **Pack PC + App Android (MÁS POPULAR):**
   * Antes ~~$${combo.regularPriceUsd}~~ → **$${comboPrice} USD pago único** *(Ahorras $${comboSavings} · ${combo.discountPercent}% OFF)*.
   * Incluye el 100% de la Versión PC más la **App Móvil Android nativa (APK)** por Wi-Fi local para preventa de pasillo, comandera, escáner de precios y control de ventas en vivo.

*Cajas adicionales: +$49 USD pago único cada una. Sin rentas mensuales ni comisiones por venta.*`
      : `**Planes Oficiales Isaac POS (Pago único de por vida, sin mensualidades):** 💰

1. **Versión PC (1 Admin + 1 Caja PC):**
   * **$${pcPrice} USD pago único**.
   * Suite POS + ERP completa en Windows, 100% offline sobre PostgreSQL 16, tasa BCV automática, impresoras fiscales SENIAT y térmicas, Visor Cliente QR, Arqueo Ciego y migración desde Excel.

2. **Pack PC + App Android (MÁS POPULAR):**
   * **$${comboPrice} USD pago único**.
   * Incluye el 100% de la Versión PC más la **App Móvil Android nativa (APK)** por Wi-Fi local para preventa de pasillo, comandera, escáner de precios y control de ventas en vivo.

*Cajas adicionales: +$49 USD pago único cada una. Sin rentas mensuales ni comisiones por venta.*`,
    defaultPriceBullet: promoActive
      ? `* 💰 **Oferta Navideña hasta ${CHRISTMAS_PROMO.maxDiscountPercent}% OFF (hasta el ${CHRISTMAS_PROMO.deadlineShort}):** **Versión PC $${pcPrice} USD** *(antes $${pc.regularPriceUsd})* o **Pack PC + App Android $${comboPrice} USD** *(antes $${combo.regularPriceUsd})*. Pago único sin mensualidades.`
      : `* 💰 **Licencia Vitalicia (Pago Único sin mensualidades):** **Versión PC $${pcPrice} USD** o **Pack PC + App Android $${comboPrice} USD**.`,
    systemPriceLine: promoActive
      ? `- Precios Oferta Navideña hasta ${CHRISTMAS_PROMO.maxDiscountPercent}% OFF válida hasta el ${CHRISTMAS_PROMO.deadlineWithTime} (pago único definitivo, SIN mensualidades ni comisiones): Versión PC $${pcPrice} USD (antes $${pc.regularPriceUsd}, ${pc.discountPercent}% OFF; 1 Admin + 1 Caja PC) y Pack PC + App Android $${comboPrice} USD (antes $${combo.regularPriceUsd}, ${combo.discountPercent}% OFF, ahorras $${comboSavings}; incluye PC + App Móvil Android LAN). Cajas extra +$49 pago único.`
      : `- Precios regulares (pago único definitivo, SIN mensualidades ni comisiones): Versión PC $${pcPrice} USD (1 Admin + 1 Caja PC) y Pack PC + App Android $${comboPrice} USD (incluye PC + App Móvil Android LAN). Cajas extra +$49 pago único.`,
    generalPriceBullet: promoActive
      ? `* ¿Deseas aprovechar la **Oferta Navideña hasta ${CHRISTMAS_PROMO.maxDiscountPercent}% OFF** (válida hasta el **${CHRISTMAS_PROMO.deadlineLong}**): **Versión PC ($${pcPrice})** o **Pack PC + App Android ($${comboPrice})**, ambos de pago único sin mensualidades?`
      : `* ¿Deseas conocer nuestros planes de **pago único sin mensualidades**: **Versión PC ($${pcPrice})** o **Pack PC + App Android ($${comboPrice})**?`,
  };
}

type PricingContext = ReturnType<typeof buildPricingContext>;

// Base de conocimiento experta 100% gratuita de Isaac POS
function buildKnowledge(ctx: PricingContext) {
  return [
  {
    triggers: ["offline", "internet", "sin señal", "conexion", "wifi", "luz", "corta", "cae", "postgresql", "base de datos", "respaldo", "backup"],
    title: "Operatividad 100% Offline sobre PostgreSQL 16 y Respaldos AES-256",
    reply: `**La operación de mostrador de Isaac POS funciona 100% sin internet.** 🛡️⚡

* **Servidor PostgreSQL 16 Local (ACID):** El equipo principal (Windows 10/11 64-bit) aloja tu base de datos PostgreSQL 16 para soportar múltiples cajas concurrentes en red LAN sin bloqueos.
* **Cajas LAN y App Android (SQLite WAL):** Conecta cajas Windows 7/8.1/10/11 y tablets Android 7+ por el WiFi local del negocio **sin requerir internet externo**.
* **Respaldos Cifrados AES-256-GCM:** Espejo automático hacia Google Drive, OneDrive, MEGA o Dropbox cuando hay conexión. Los módulos opcionales de IA (importador PDF/foto y Bot WhatsApp) operan al contar con internet.`,
    suggestions: [
      "¿Funciona con impresoras fiscales SENIAT?",
      "¿Cómo funciona el Bot de WhatsApp con IA?",
      "Ver precios y planes",
    ],
  },
  {
    triggers: ["precio", "costo", "planes", "licencia", "vitalicia", "cuanto vale", "mensual", "anual", "promocion", "navidad", "oferta", "descuento", "comprar"],
    title: ctx.pricingTitle,
    reply: ctx.pricingReply,
    suggestions: [
      ctx.buyComboChip,
      ctx.buyPcChip,
      "¿Cómo comprar con Pago Móvil o Zelle?",
    ],
  },
  {
    triggers: ["bcv", "dolar", "tasa", "bolivar", "multimoneda", "cambio", "divisa", "moneda"],
    title: "Sincronización Multimoneda con Tasa Oficial BCV",
    reply: `**Cobros Duales y Tasa BCV Oficial en Tiempo Real:** 💵🇻🇪

* **Bimonetario Nativo:** Cada producto almacena su precio de referencia en dólares ($) y el sistema calcula automáticamente el monto en Bolívares (Bs.S) según la tasa oficial del Banco Central de Venezuela.
* **Actualización en 1 Clic:** La tasa oficial se sincroniza en vivo en la pantalla de cobro. Si necesitas ajustarla manualmente, puedes hacerlo en segundos.
* **Pagos Mixtos Flexibles:** Puedes cobrar una parte en dólares efectivo, otra parte en Pago Móvil y el restante en tarjeta de débito en un mismo ticket, con cálculo de cambio o vuelto exacto.`,
    suggestions: [
      "¿Qué métodos de pago acepta el checkout?",
      "¿Cómo funciona con el SENIAT y el IGTF?",
      "Probar el simulador de cobro",
    ],
  },
  {
    triggers: ["hardware", "impresora", "termica", "bluetooth", "lector", "codigo", "gaveta", "balanza", "sunmi", "tablet", "requisito", "windows", "pc"],
    title: "Hardware, Equipos y Periféricos Compatibles",
    reply: `**Isaac POS es compatible con equipamiento estándar abierto y máquinas fiscales:** 🖨️📱

* **Servidor Principal PC:** Computadora o laptop con **Windows 10 u 11 de 64-bit** (donde corre PostgreSQL 16).
* **Cajas Adicionales y Móvil:** Estaciones cliente en **Windows 7/8.1/10/11** o tablets/teléfonos **Android 7.0+** (SUNMI, Samsung, Lenovo, etc.) en la misma red LAN/WiFi.
* **Impresoras Térmicas y Fiscales:** Térmicas ESC/POS de **58mm y 80mm** (USB, Red, Bluetooth) y **máquinas fiscales SENIAT** (The Factory HKA, Bixolon, Custom, BMC, Dascom, Aclas).
* **Balanzas, Escáneres y Gavetas:** Balanzas por puerto COM/USB en Windows (Torrey, CAS, Dibal, Toledo), lectores 1D/2D y gavetas RJ11.`,
    suggestions: [
      "¿Cómo funciona con impresoras fiscales SENIAT?",
      "¿Funciona sin internet?",
      "Ver precios y planes",
    ],
  },
  {
    triggers: ["factura", "ticket", "recibo", "comprobante", "nota", "entrega"],
    title: "Emisión de Tickets y Comprobantes de Venta",
    reply: `**Emisión Ágil de Tickets y Comprobantes:** 🧾⚡

* **Tickets Térmicos:** Impresión instantánea en formato 58mm y 80mm con desglose bimonetario en dólares ($) y bolívares (Bs) a tasa oficial BCV.
* **Apertura de Gaveta:** Disparo automático por pulso eléctrico RJ11 al momento de confirmar cobros en efectivo.
* **Control Correlativo:** Registro consecutivo inalterable de cada operación para auditoría de caja y arqueo ciego.
* **Envío a WhatsApp:** Opción de enviar el comprobante de venta digital directamente al celular del comprador.`,
    suggestions: [
      "¿Genera tickets térmicos válidos?",
      "Ver precios y planes",
      "Probar el simulador",
    ],
  },
  {
    triggers: ["arqueo", "robo", "seguridad", "caja", "ciego", "faltante", "sobrante", "cajero", "turno"],
    title: "Arqueo Ciego Anti-Robo Hormiga",
    reply: `**El Arqueo Ciego es el mayor blindaje contra pérdidas de dinero:** 🛡️🔒

* **¿Cómo funciona?** Al terminar el turno, el cajero debe ingresar físicamente la cantidad de billetes contados en divisas y bolívares **sin que el sistema le revele cuánto dinero debería haber**.
* **Detección Instantánea:** Si falta o sobra dinero, el sistema genera una alerta inmediata al supervisor o dueño del negocio.
* **Cero Manipulación:** El empleado no puede "ajustar" los números ni ocultar diferencias.
* **Roles por PIN:** Permisos protegidos para que los cajeros no puedan borrar ventas ni alterar precios sin autorización.`,
    suggestions: [
      "¿Qué incluye el Plan Profesional?",
      "¿Cómo funciona el importador con IA?",
      "Agendar demo guiada",
    ],
  },
  {
    triggers: ["importador", "ia", "pdf", "factura proveedor", "polar", "nestle", "costos", "escaner", "ocr"],
    title: "Importador Inteligente de Facturas con IA (PDF/Foto)",
    reply: `**Actualiza Cientos de Costos en Minutos con Visión Multimodal por IA:** 🤖📄

* **Facturas SENIAT, Notas de Entrega y Catálogos:** Sube una factura de proveedor o ticket en **PDF o imagen** (este módulo de IA requiere conexión a internet).
* **Lectura Contable Precisa:** Reconoce proveedor, RIF, tasa BCV impresa, precios por unidad frente a bultos cerrados y códigos de producto.
* **Actualización Protegiendo Márgenes:** Vincula los artículos a tu inventario y actualiza tus costos y PVP sin transcribir a mano.`,
    suggestions: [
      "¿Cómo funciona el Bot de WhatsApp con IA?",
      "¿Cuánto cuesta el sistema?",
      "Probar simulador interactivo",
    ],
  },
  {
    triggers: ["pago", "pago movil", "zelle", "binance", "tarjeta", "stripe", "transferencia", "banco"],
    title: "Métodos de Pago Aceptados para Comprar Isaac POS",
    reply: `**Aceptamos métodos de pago locales e internacionales:** 💳🌐

* 🇻🇪 **Pago Móvil (Bolívares):** A tasa oficial BCV del día (Bancos Mercantil y Banesco).
* 🇺🇸 **Zelle (Dólares USD):** Transferencia directa a cuenta oficial.
* 🟡 **Binance Pay / USDT (Cripto):** Sin comisiones, acreditación inmediata 24/7.
* 💳 **Tarjetas Internacionales:** Procesamiento seguro con cifrado TLS 1.3 de grado bancario.

Al generar tu orden en la web, recibes tu número de orden y puedes confirmarla de inmediato por WhatsApp con nuestro equipo.`,
    suggestions: [
      ctx.buyComboChip,
      ctx.buyPcChip,
      "Hablar con un asesor por WhatsApp",
    ],
  },
  {
    triggers: ["whatsapp", "contacto", "soporte", "telefono", "asesor", "humano", "atencion", "ayuda"],
    title: "Atención y Soporte Técnico Directo",
    reply: `**Estamos a tu disposición para ayudarte:** 👨‍💻📞

* **WhatsApp Oficial:** [Contactar Asesor por WhatsApp](https://wa.me/584248302226)
* **Correo Electrónico:** isaacpospage@gmail.com
* **Horario de Soporte:** Lunes a Sábado, de 8:00 AM a 8:00 PM (hora Venezuela) en español.
* **Instalación:** Te acompañamos paso a paso por llamada o acceso remoto para dejar tu punto de venta 100% operativo en menos de 15 minutos.`,
    suggestions: [
      "Agendar demostración en vivo",
      "Ver precios y planes",
      "Probar el simulador de cobro",
    ],
  },
  {
    triggers: ["excel", "cargar", "migrar", "migracion", "catalogo", "inventario", "productos", "instalar", "instalacion", "anydesk", "remoto"],
    title: "Migración desde Excel e Instalación Remota Asistida",
    reply: `**¡Sí! Te ayudamos a cargar tu catálogo desde Excel y dejamos todo listo por AnyDesk:** 🤝📊

* **Migración Masiva desde Excel / CSV:** Si ya tienes tu lista de productos, códigos de barras, costos y precios en Excel o de otro sistema anterior, la importamos en minutos sin que tengas que tipear uno por uno.
* **Instalación Remota 1 a 1 (AnyDesk):** Nuestro equipo técnico se conecta a tu PC o laptop, instala la versión **V24.04 Ultra**, configura tu impresora térmica, lector de barras, balanza y 2da pantalla de cliente.
* **Capacitación Incluida:** Entrenamos a tus cajeros y encargados en vivo para que dominen la facturación bimonetaria y el arqueo ciego desde el primer día.`,
    suggestions: [
      "Agendar instalación asistida",
      ctx.offerChipLabel,
      "Hablar con un asesor por WhatsApp",
    ],
  },
  {
    triggers: ["ultra", "v24.04", "novedades", "actualizacion", "version", "nuevo", "erp"],
    title: "Novedades de la Edición POS + ERP Isaac POS V24.04 Ultra",
    reply: `**Isaac POS V24.04 Ultra es una plataforma POS + ERP completa:** 🚀⚡

* 🗄️ **PostgreSQL 16 Local + Android SQLite WAL:** Operación 100% offline en red LAN con respaldos cifrados AES-256-GCM hacia Google Drive, OneDrive, MEGA o Dropbox.
* 🧾 **Impresoras Fiscales SENIAT:** Driver directo para The Factory HKA, Bixolon, Custom, BMC, Dascom y Aclas con Reportes X/Z e IGTF 3%.
* 🤖 **Bot Vendedor WhatsApp IA 24/7:** Responde precios en Bs/USD, entiende audios/fotos, arma presupuestos y entrega datos de Pago Móvil.
* 📊 **Contabilidad NIIF y Nómina Venezuela:** Asientos automáticos PUC, comisiones y deducciones legales (IVSS 4%, FAOV 1%, RPE 0.5%).
* 🖥️ **Visor Cliente QR & Arqueo Ciego:** 2da pantalla con QR Pago Móvil/Binance y cierre ciego por denominación de billetes.`,
    suggestions: [
      "¿Funciona con impresoras fiscales SENIAT?",
      "¿Cómo funciona el Bot de WhatsApp con IA?",
      "Ver precios y planes",
    ],
  },
  {
    triggers: ["visor", "display", "segunda pantalla", "pantalla cliente", "monitor cliente", "2da pantalla", "qr"],
    title: "Visor de Cliente Secundario con QR de Pago Móvil",
    reply: `**Visor de Cliente en 2da Pantalla + QR de Pago Móvil Automático:** 🖥️📲

* **Transparencia en el mostrador:** Conecta un segundo monitor HDMI/VGA o una tablet de cara al comprador.
* **Sincronización en vivo:** Mientras el cajero escanea cada producto, el cliente ve su descripción, cantidad, precio en dólares ($) y conversión en bolívares (Bs.) a tasa oficial BCV.
* **QR de Pago Móvil Dinámico:** Al seleccionar Pago Móvil, la 2da pantalla proyecta un **código QR bancario** con tu RIF/Cédula, teléfono, banco y el **monto exacto en Bolívares** para que el cliente pague en segundos sin errores de tipeo.`,
    suggestions: [
      "¿Requiere un monitor especial?",
      "Probar el Visor en el simulador",
      "Ver precios y planes",
    ],
  },
  {
    triggers: ["produccion", "receta", "recetas", "bom", "materia prima", "ingredientes", "panaderia", "merma", "costeo"],
    title: "Módulo de Producción BOM (Bill of Materials) y Costeo",
    reply: `**Control de Producción y Recetas para Fabricación y Cocina:** 🥖🍕🏭

* **Fórmulas y Recetas:** Define productos compuestos (panes, pizzas, combos, embutidos, platos preparados).
* **Descuento Automático de Stock:** Cada vez que registras una producción o venta, el sistema rebaja automáticamente los gramos, kilos o mililitros de materia prima (harina, levadura, carne, queso, empaques).
* **Costo Real por Unidad:** Calcula el costo unitario exacto sumando materias primas e insumos para proteger tu margen de ganancia.
* **Control de Mermas:** Registro de desperdicios y sobrantes de producción para evitar fugas de insumos.`,
    suggestions: [
      "¿Cómo maneja el inventario multialmacén?",
      "¿Qué hardware es compatible?",
      "Solicitar demo guiada",
    ],
  },
  {
    triggers: ["bancos", "tesoreria", "cuentas bancarias", "conciliacion", "conciliar", "lotes"],
    title: "Bancos y Conciliación de Tesorería Bimonetaria",
    reply: `**Tesorería y Conciliación de Cuentas:** 🏦💰

* **Multi-Bancos:** Administra saldos en bancos nacionales (Banesco, Mercantil, BDV, etc.) y cuentas internacionales en divisas (Zelle, cuentas en Panamá, BofA, Binance USDT).
* **Conciliación de Pago Móvil:** Cruza los reportes de ventas con tus movimientos bancarios reales para confirmar que ningún comprobante falso haya pasado en caja.
* **Control de Bóveda y Gaveta:** Cuadre de efectivo físico en caja y transferencias a custodia de gerencia.`,
    suggestions: [
      "¿Cómo funciona el Arqueo Ciego?",
      "Conocer la Edición Ultra",
      "Hablar por WhatsApp",
    ],
  },
  {
    triggers: ["farmacia", "drogueria", "medicamento", "medicina", "vencimiento", "lote", "psicotropico", "receta medica", "principio activo"],
    title: "Módulo Especializado para Farmacias y Droguerías",
    reply: `**Isaac POS V24.04 cuenta con un Módulo Especializado de Farmacia:** 💊🏥

* **Control de Lotes y Vencimientos:** Semáforo automático que alerta 30, 60 y 90 días antes de que caduque un medicamento.
* **Búsqueda por Principio Activo:** Encuentra al instante equivalentes genéricos cuando un cliente busca una marca agotada.
* **Libro de Psicotrópicos y Récipes:** Registro auditable de medicamentos controlados con datos del paciente y médico.
* **Sugerencias de Reposición:** Calcula qué medicamentos rotan más rápido y envía el pedido a droguerías por WhatsApp.`,
    suggestions: [
      "¿Me ayudan a cargar mis productos desde Excel?",
      "Ver precios y planes",
      "Solicitar demostración guiada",
    ],
  },
  {
    triggers: ["carniceria", "charcuteria", "fruteria", "pescaderia", "kilo", "gramo", "peso", "pesaje"],
    title: "Solución para Carnicerías, Charcuterías y Fruterías",
    reply: `**Pesaje Fraccionado y Control de Mermas para Carnicerías y Charcuterías:** 🥩⚖️

* **Cálculo Exacto por Peso:** Cobra al instante por gramos o kilos (ej. \`0.385 kg\` de queso o corte de res) con conversión automática en USD y Bolívares a tasa BCV.
* **Desposte y Recetas (BOM):** Registra medias reses o piezas enteras y controla el rendimiento por cortes y mermas.
* **Visor 2da Pantalla con QR:** El cliente ve en vivo el peso, precio por kilo y el QR de Pago Móvil con el monto exacto en Bs.`,
    suggestions: [
      "¿Qué balanzas e impresoras soporta?",
      "Ver precios y planes",
      "Agendar demostración en vivo",
    ],
  },
  {
    triggers: ["minimarket", "bodega", "abasto", "supermercado", "licoreria", "ferreteria", "repuesto", "tienda", "negocio", "comercio"],
    title: "Adaptación a Minimarkets, Bodegas, Ferreterías y Comercios",
    reply: `**Isaac POS V24.04 se adapta al flujo real de tu comercio:** 🏪🛒

* **Minimarkets, Bodegas y Licorerías:** Escaneo en menos de 2 segundos, venta por unidad o bulto/caja, cobros mixtos (Efectivo + Pago Móvil + Punto) y arqueo ciego de cajeros.
* **Ferreterías y Casas de Repuestos:** Búsqueda instantánea entre más de 50,000 referencias por código OEM, marca o medida, y actualización masiva de listas de precios desde Excel.
* **Cadenas y Multisucursales:** Monitoreo remoto de cajas en vivo y traslados de mercancía entre tiendas.`,
    suggestions: [
      "¿Cómo funciona sin internet?",
      ctx.offerChipLabel,
      "Agendar instalación asistida",
    ],
  },
  {
    triggers: ["aprender", "empleado", "capacitacion", "facil", "usar", "entrenamiento", "dificil", "curso"],
    title: "Curva de Aprendizaje de 15 Minutos y Capacitación",
    reply: `**Tus cajeros y empleados aprenden a usar Isaac POS en menos de 15 minutos:** ⚡👩‍💻

* **Interfaz Intuitiva de Mostrador:** Botones claros con fotos de productos, atajos de teclado (\`F1\`–\`F12\`) y conversión BCV automática para que el cajero no tenga que sacar cuentas con calculadora.
* **Capacitación 1 a 1 Incluida:** Durante la instalación remota por AnyDesk, entrenamos en vivo a tu personal en cobros mixtos, uso del Visor QR y cierre de turno con arqueo ciego.`,
    suggestions: [
      "Probar el simulador de cobro",
      "¿Me ayudan a cargar mis productos desde Excel?",
      "Agendar demostración guiada",
    ],
  },
  {
    triggers: ["seniat", "igtf", "iva", "impuesto", "fiscal", "exento", "alicuota", "hka", "bixolon", "aclas", "maquina fiscal"],
    title: "Impresoras Fiscales SENIAT, IVA 16%, Exentos e IGTF 3%",
    reply: `**Soporte Real de Máquinas Fiscales Homologadas SENIAT e Impuestos:** 🧾⚖️

* **Driver Fiscal Integrado:** Comunicación por puerto COM, WinSpool o archivo Spooler con **The Factory HKA, Bixolon (SRP-350/812), Custom, BMC, Dascom y Aclas**.
* **Operaciones Fiscales Completas:** Emisión de facturas fiscales, Reporte X, Reporte Z diario, cancelación de documento fiscal, libros fiscales y retenciones.
* **IVA 16%, Exentos e IGTF 3%:** Clasificación por artículo y cálculo fiscal automático del **IGTF 3%** en divisas conforme a la Providencia SENIAT SNAT/2022/000013.`,
    suggestions: [
      "¿Qué hardware y PC necesito?",
      "¿Incluye contabilidad y nómina?",
      "Ver precios y planes",
    ],
  },
  {
    triggers: ["bot", "whatsapp bot", "vendedor ia", "automatico whatsapp", "pedidos whatsapp", "audio"],
    title: "Bot Vendedor de WhatsApp con IA 24/7",
    reply: `**Bot Vendedor de WhatsApp Conectado a tu Inventario Real:** 🤖💬

* **Atención 24/7 con Stock y Tasa BCV en Vivo:** Responde consultas de precios en Bolívares y Dólares directamente desde tu base de datos PostgreSQL 16 (requiere conexión a internet).
* **Entiende Texto, Audios y Fotos:** Interpreta pedidos en español venezolano (pesos en gramos/kilos, cartones de huevos, medidas y errores ortográficos).
* **Presupuestos y Cobro Ágil:** Arma el cálculo del pedido automáticamente y entrega tus datos bancarios de Pago Móvil con monto exacto.`,
    suggestions: [
      "¿Qué incluye la suite ERP (Contabilidad y Nómina)?",
      "¿Cómo funciona el Visor con QR?",
      "Ver precios y planes",
    ],
  },
  {
    triggers: ["demo", "demostracion", "probar", "prueba", "gratis", "7 dias", "siete dias", "evaluar", "evaluacion", "trial"],
    title: "Demostración Gratuita de 7 Días (Sin Compromiso)",
    reply: `**¡Sí! Puedes probar Isaac POS gratis durante 7 días antes de comprar:** 🧪✨

* **Sin tarjeta ni compromiso:** Evalúa el sistema real durante **7 días calendario** sin pagar nada por adelantado.
* **Puesta en marcha guiada 1 a 1:** Te acompañamos por AnyDesk para que pruebes facturación USD/Bs. a tasa BCV, inventario, Visor Cliente QR y Arqueo Ciego en tu flujo real.
* **Transición limpia:** Al terminar los 7 días, decides si activas tu licencia de pago único sin perder lo configurado.`,
    suggestions: [
      ctx.offerChipLabel,
      "¿Cómo funciona sin internet?",
      "Hablar con un asesor por WhatsApp",
    ],
  },
  {
    triggers: ["contabilidad", "niif", "puc", "asiento", "nomina", "ivss", "faov", "rpe", "cestaticket", "empleado", "comision"],
    title: "Contabilidad Automática (PUC/NIIF) y Nómina Venezuela",
    reply: `**Módulos ERP de Contabilidad General y Nómina Integrados:** 📊💼

* **Contabilidad Automática PUC / NIIF:** Plan de cuentas estándar Venezuela con asientos automáticos por ventas, compras, caja y bancos, períodos contables y diferencial cambiario.
* **Nómina Venezuela Completa:** Períodos semanales, quincenales o mensuales en USD/VES, bono de alimentación (Cestaticket) y comisiones vinculadas a ventas reales.
* **Deducciones de Ley:** Cálculo automático de **IVSS (4%), FAOV (1%) y RPE (0.5%)** con recibos listos por empleado.`,
    suggestions: [
      "¿Funciona con impresoras fiscales SENIAT?",
      "¿Cómo protege mis respaldos?",
      "Ver precios y planes",
    ],
  },
  ];
}

// Respuesta por defecto con resumen inteligente
function buildDefaultReply(ctx: PricingContext) {
  return {
    reply: `¡Hola! Soy **Isaac AI**, el consultor técnico y comercial oficial de **Isaac POS V24.04 Ultra**. 🤖✨

Puedo responderte con precisión sobre toda nuestra plataforma POS + ERP:
* 🗄️ **Arquitectura PostgreSQL 16 Offline:** Servidor local en Windows 10/11 64-bit, cajas LAN (Win 7+ y Android SQLite WAL) y respaldos cifrados AES-256-GCM en Drive/OneDrive/MEGA/Dropbox.
* 🧾 **Impresoras Fiscales SENIAT & Térmicas:** Soporte para The Factory HKA, Bixolon, Custom, BMC, Dascom y Aclas (Reportes X/Z e IGTF 3%) además de ESC/POS 58/80mm.
* 🤖 **Bot WhatsApp IA, Contabilidad & Nómina:** Vendedor automático por WhatsApp, contabilidad PUC/NIIF y nómina Venezuela (IVSS, FAOV, RPE).
* 🖥️ **Visor Cliente QR & Arqueo Ciego:** 2da pantalla con QR Pago Móvil/Binance, Farmacia/Lotes, Producción BOM y cierre ciego anti-faltantes.
* 🧪 **Demo Gratis de 7 Días:** Pruébalo sin tarjeta ni compromiso antes de adquirir tu licencia.
${ctx.defaultPriceBullet}

¿Sobre qué módulo o especificación te gustaría profundizar?`,
    suggestions: [
      "¿Funciona con impresoras fiscales SENIAT?",
      "¿Cómo funciona el Bot de WhatsApp con IA?",
      "¿Qué requisitos tiene y funciona sin internet?",
      "Ver precios y planes",
    ],
  };
}

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buildSystemPrompt(ctx: PricingContext) {
  return `Eres Isaac AI, asesor técnico y comercial exclusivo de Isaac POS V24.04 Ultra (Venezuela y Latinoamérica).
REGLA INQUEBRANTABLE DE ALCANCE: SOLO respondes consultas relacionadas con el sistema Isaac POS, facturación, fiscalidad SENIAT, inventario, ERP, precios, hardware de punto de venta, soporte o gestión comercial. Si el usuario pregunta cualquier tema ajeno (tareas, código general, historia, deportes, recetas caseras, política, chistes, etc.), rechaza cortésmente en 1 línea indicando que eres el asistente exclusivo de Isaac POS e invítalo a consultar sobre el sistema.
Datos técnicos oficiales (100% veraces):
- Arquitectura: Servidor principal en Windows 10/11 64-bit con PostgreSQL 16 local 100% offline-first; cajas cliente LAN en Windows 7/8.1/10/11 y app nativa Android 7+ (SQLite WAL). Respaldos cifrados AES-256-GCM en Google Drive, OneDrive, MEGA o Dropbox y licencias RSA-2048.
- Bimonetario USD/Bs con tasa oficial BCV en vivo, pagos mixtos e impresoras térmicas ESC/POS 58/80mm + máquinas fiscales SENIAT (The Factory HKA, Bixolon, Custom, BMC, Dascom, Aclas) con Reportes X/Z e IGTF 3%.
- Visor Cliente 2da Pantalla: Productos en USD/Bs y QR dinámico de Pago Móvil y Binance Pay.
- Suite POS + ERP: Arqueo Ciego Anti-Faltantes, Monitoreo de Cajas, Kardex, Reposición Predictiva, Producción/Recetas BOM, Farmacias (lotes/FEFO/psicotrópicos), Contabilidad automática PUC/NIIF, Nómina Venezuela (IVSS/FAOV/RPE), Cuentas por Cobrar, Tienda Web Pública y balanzas por puerto COM en Windows.
- Módulos IA opcionales (requieren internet): Bot Vendedor WhatsApp IA 24/7 (entiende texto, audios y fotos), Importador de facturas SENIAT PDF/foto con visión IA y búsqueda semántica pgvector.
${ctx.systemPriceLine}
- Demostración gratuita: 7 días gratis de prueba sin tarjeta ni compromiso, con acompañamiento remoto 1 a 1 por AnyDesk.
- Incluye migración desde Excel e instalación remota 1 a 1 por AnyDesk. WhatsApp: +58 424-8302226.
Responde en español en máximo 95 palabras usando **negritas** y viñetas (* ).`;
}

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  const pricingCtx = buildPricingContext(Date.now());
  const defaultReply = buildDefaultReply(pricingCtx);
  const knowledgeBase = buildKnowledge(pricingCtx);
  const systemPrompt = buildSystemPrompt(pricingCtx);

  try {
    const clientIp = getClientIp(req);

    // Protección anti-abuso / Denial-of-Wallet (máx. 20 consultas por minuto por IP)
    const rateCheck = await checkRateLimitDistributed(`chat_${clientIp}`, 20, 60 * 1000);
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          reply: "Has enviado muchas consultas seguidas. Por favor espera unos segundos o escríbenos directo por [WhatsApp Oficial](https://wa.me/584248302226).",
          suggestions: ["Hablar con un asesor por WhatsApp"],
        },
        {
          status: 429,
          headers: {
            "Retry-After": Math.max(1, Math.ceil((rateCheck.reset - Date.now()) / 1000)).toString(),
          },
        }
      );
    }

    const body = await req.json();
    const parsed = ChatMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          reply: parsed.error.issues[0]?.message || "Consulta demasiado extensa.",
          suggestions: defaultReply.suggestions,
        },
        { status: 400 }
      );
    }

    const rawMessage: string = parsed.data.message;
    const history = parsed.data.history || [];
    const userMessage = normalizeText(rawMessage);

    if (!userMessage) {
      return NextResponse.json({
        success: true,
        reply: defaultReply.reply,
        suggestions: defaultReply.suggestions,
      });
    }

    // Evaluar coincidencias en la base de conocimiento verificada (0ms latencia)
    const scoredItems = knowledgeBase.map((item) => {
      let matches = 0;
      for (const trigger of item.triggers) {
        const normTrigger = normalizeText(trigger);
        if (userMessage.includes(normTrigger)) {
          matches += normTrigger.includes(" ") ? 2 : 1;
        }
      }
      return { item, matches };
    })
      .filter((entry) => entry.matches > 0)
      .sort((a, b) => b.matches - a.matches);

    const hasConversationHistory = history.length > 0;

    // 1. Si es consulta inicial directa de un módulo o botón rápido (latencia instantánea <50ms)
    if (
      !hasConversationHistory &&
      (scoredItems.length === 1 || (scoredItems.length > 1 && rawMessage.length < 65))
    ) {
      const primary = scoredItems[0].item;
      return NextResponse.json({
        success: true,
        reply: primary.reply,
        suggestions: primary.suggestions,
        source: "local_expert_engine",
      });
    }

    // 2. Para consultas abiertas, complejas o con historial previo: Google Gemini Flash
    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    if (geminiKey) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 7000);

        const geminiContents = [
          ...history.map((item) => ({
            role: item.sender === "user" ? "user" : "model",
            parts: [{ text: item.text }],
          })),
          {
            role: "user",
            parts: [{ text: rawMessage }],
          },
        ];

        const geminiRes = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": geminiKey,
            },
            signal: controller.signal,
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: systemPrompt }],
              },
              contents: geminiContents,
              generationConfig: {
                temperature: 0.35,
                maxOutputTokens: 350,
              },
            }),
          }
        );
        clearTimeout(timeoutId);

        if (geminiRes.ok) {
          const geminiData = await geminiRes.json();
          const parts: Array<{ text?: string; thought?: boolean }> =
            geminiData?.candidates?.[0]?.content?.parts || [];
          const aiText =
            parts.find((p) => p.text && !p.thought)?.text ||
            parts[parts.length - 1]?.text;
          if (aiText) {
            return NextResponse.json({
              success: true,
              reply: aiText,
              suggestions: [
                pricingCtx.offerChipLabel,
                "¿Me ayudan a cargar mis productos desde Excel?",
                "Hablar por WhatsApp directo",
              ],
              source: "gemini_flash_live",
            });
          }
        } else {
          const errText = await geminiRes.text();
          console.warn("[GEMINI HTTP NOTICE]", geminiRes.status, errText);
        }
      } catch (geminiErr) {
        console.warn("[GEMINI TIMEOUT/FETCH NOTICE]", geminiErr);
      }
    }

    // 3. Nivel Gratuito Oficial Groq (Llama 3.3 70B) si GROQ_API_KEY está configurada
    const groqKey = process.env.GROQ_API_KEY?.trim();
    if (groqKey) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);

        const groqMessages = [
          { role: "system", content: systemPrompt },
          ...history.map((item) => ({
            role: item.sender === "user" ? "user" : "assistant",
            content: item.text,
          })),
          { role: "user", content: rawMessage },
        ];

        const groqRes = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${groqKey}`,
            },
            signal: controller.signal,
            body: JSON.stringify({
              model: "llama-3.3-70b-versatile",
              temperature: 0.35,
              max_tokens: 380,
              messages: groqMessages,
            }),
          }
        );
        clearTimeout(timeoutId);

        if (groqRes.ok) {
          const groqData = await groqRes.json();
          const aiText = groqData?.choices?.[0]?.message?.content;
          if (aiText) {
            return NextResponse.json({
              success: true,
              reply: aiText,
              suggestions: [
                pricingCtx.offerChipLabel,
                "¿Me ayudan a cargar mis productos desde Excel?",
                "Hablar por WhatsApp directo",
              ],
              source: "groq_llama3_free",
            });
          }
        }
      } catch {
        // Fallback silencioso al motor semántico local
      }
    }

    // 4. Si había coincidencias en el motor experto local y Gemini no respondió a tiempo
    if (scoredItems.length > 0) {
      const primary = scoredItems[0].item;
      return NextResponse.json({
        success: true,
        reply: primary.reply,
        suggestions: primary.suggestions,
        source: "local_expert_engine",
      });
    }

    // Respuesta inteligente general si no hubo coincidencia específica
    return NextResponse.json({
      success: true,
      reply: `Comprendo tu consulta. **Isaac POS** está diseñado específicamente para resolver los retos operativos de comercios de alto volumen en Venezuela y Latinoamérica.

Para brindarte la mejor respuesta sobre tu negocio:
* ¿Quieres saber cómo **operar sin internet** y conectar varias tablets por WiFi?
* ¿Te gustaría conocer la **compatibilidad con tus impresoras térmicas** o lectores?
* ¿Te gustaría activar la **demostración gratuita de 7 días** sin compromiso?
${pricingCtx.generalPriceBullet}

O si lo prefieres, puedo conectarte de inmediato con un asesor humano en WhatsApp.`,
      suggestions: [
        "¿Cómo funciona sin internet?",
        "¿Qué hardware es compatible?",
        "Ver precios y planes",
        "Hablar por WhatsApp con un asesor",
      ],
      source: "local_expert_engine",
    });
  } catch (error) {
    console.error("[ERROR CHAT AI API]", error);
    return NextResponse.json(
      {
        success: true,
        reply: defaultReply.reply,
        suggestions: defaultReply.suggestions,
      },
      { status: 200 }
    );
  }
}
