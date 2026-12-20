// ─────────────────────────────────────────────────────────────
// CONFIGURACIÓN — Alejandro Cadena Finanzas & Bienes Raíces
// Este es el único archivo que se edita para ajustar el sitio.
// Los valores "PENDIENTE_..." se llenan al terminar la instalación
// (ver INSTALAR-ALEJANDRO.md, pasos 5 y 6).
// ─────────────────────────────────────────────────────────────
const CONFIG = {
  // ID de la hoja ESPEJO PÚBLICA (la que crea el backend), NO el de la Maestra.
  // Sale en el correo de salud y al ejecutar LC_diagnostico en Apps Script.
  SPREADSHEET_ID: "16dhZvXy39lnawDOWsDUB7cIHWPk20zlCrNuUjIUv1fI",

  // API key de Google Cloud, creada en el proyecto de Google Cloud de
  // ALEJANDRO (Sheets API habilitada, restringida al dominio del sitio).
  API_KEY: "AIzaSyDQlU9leSPXotW9GiUPT5qYuSy3Wf0xoQI",

  // Pestaña del espejo que se lee. El backend la deja siempre como la primera.
  RANGE: "Portafolio",

  // Cada cuánto se refresca el inventario con la página abierta (milisegundos).
  // 120000 = 2 minutos. Subirlo reduce el consumo de la cuota de la API de Sheets.
  REFRESH_INTERVAL_MS: 120000,

  // Meta Pixel. Vacío = el sitio funciona igual, sin tracking.
  META_PIXEL_ID: "",

  // WhatsApp de la inmobiliaria: código de país + número, sin "+" ni espacios.
  WHATSAPP_NUMBER: "573168332724",
  WHATSAPP_MESSAGE: "Hola, quiero más información sobre los inmuebles disponibles.",

  // URL del despliegue (Web App) de Apps Script de la cuenta de Alejandro.
  // Recibe los leads. Termina en /exec.
  LEADS_WEBAPP_URL: "https://script.google.com/macros/s/AKfycbxyrKs3Ef-zgHopcs7TVQcYG2lQKBKMEwV35Ro3txqmDr74np16fTNSm8b0aA1h6BI4/exec",

  // Dirección pública del sitio, con "/" al final. Se usa en los mensajes que
  // se comparten (por ejemplo "Copiar para WhatsApp" en Solicitudes).
  BASE_URL: "https://alejandrocadenabienesraices.com/",

  // Marca
  MARCA_NOMBRE: "Alejandro Cadena Finanzas & Bienes Raíces",
  MARCA_FRASE: "Tu inversión, nuestra prioridad",
  LOGO_URL: "img/logo-icono.png",          // icono de la marca (encabezado)
  LOGO_FOOTER_URL: "img/logo-blanco.png",  // logo completo en blanco (pie de página, fondo oscuro)
  FOTO_AGENTE_URL: "",   // foto grande en la portada (hoy la portada usa el banner)
  FOTO_SOBRE_MI_URL: "img/alejandro.webp",   // foto de la sección "Sobre mí" en la portada (vacío = se oculta)

  // Datos del asesor para portada y ficha (déjalos vacíos para ocultarlos).
  AGENTE_CARGO: "Profesional inmobiliario y financiero",
  AGENTE_ANIOS: 12,
  AGENTE_COLEGAS: 0,
  AGENTE_TRANSACCIONES: 0,
  AGENTE_FAMILIAS: 250,   // "+250 familias acompañadas"
  AGENTE_ANIO_REFERENCIA: 2026,
  // Zonas de la portada ("Explora por zona"): se buscan en el catálogo.
  CIUDADES_DESTACADAS: ["Cali", "Yumbo", "Jamundí"],   // tarjetas de "Explora por ciudad" en la portada (el resto va en "Otras ciudades")
  ZONAS_DESTACADAS: ["Ciudad Melendez", "Ciudad Pacifica", "El Ingenio"],

  // Colores (opcionales). Vacío = los colores originales del catálogo.
  COLOR_PRIMARIO: "#14262e",
  COLOR_PRIMARIO_OSCURO: "#0b1519",
};
