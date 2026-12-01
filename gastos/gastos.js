// ─────────────────────────────────────────────────────────────
// Calculadora de gastos de escrituración y registro (compraventa en Cali, Valle del Cauca)
// Tarifas 2026. ACTUALIZAR cada enero (resoluciones de la Superintendencia de Notariado y Registro).
//
// Fuentes:
//  · Derechos notariales: Res. SNR 2026-000964-6 (rige desde el 1 de feb. 2026). La compraventa se
//    estima en 0,54 % del valor (con IVA y recaudos), repartido por mitades entre comprador y vendedor.
//  · Derechos de registro: Res. SNR 2026-001726-6 (UVB 2026 = $12.110), más 2 % de sistematización.
//  · Impuesto de registro (boleta fiscal): Estatuto Tributario del Valle, Ordenanza 692 de 2025
//    (actos entre vivos 1 %, actos sin cuantía 4 UVT; UVT 2026 = $52.374).
// ─────────────────────────────────────────────────────────────
const TARIFAS = {
  uvb: 12110,
  uvt: 52374,

  notarialCompraventa: 0.0054,           // 0,54 % del valor, se reparte 50/50
  impuestoRegistro: 0.01,                // boleta fiscal: 1 % (comprador)
  sistematizacion: 0.02,                 // 2 % sobre los derechos de registro

  // Derechos de registro, actos con cuantía: [hasta UVB, tarifa por mil]. Debajo del primer tope: valor fijo.
  registroFijoMinimo: 53100,
  registroTope1UVB: 1061.28,
  registroRangos: [[15918.96, 9.11], [27592.87, 11.31], [40858.70, 12.60], [Infinity, 13.33]],

  // Hipoteca de vivienda (Ley 546/1999, art. 20): 70 % de la tarifa ordinaria (notarial y registro)
  hipotecaFactor: 0.70,
  hipotecaImpuestoRegistro: 0.01,        // SUPUESTO: se toma igual a los actos entre vivos del Valle; confirmar con la notaría
  creditoPorDefecto: 0.70,               // si no escriben el valor del crédito: 70 % del inmueble

  // Actos sin cuantía
  afectacionNotarial: 107814,            // afectación a vivienda familiar (con IVA, tarifa notarial 2026)
  patrimonioNotarial: 108052,            // constitución de patrimonio de familia (con IVA)
  sinCuantiaRegistro: 29500,             // derechos de registro por acto sin cuantía
  sinCuantiaImpuestoUVT: 4,              // impuesto de registro de actos sin cuantía (4 UVT)

  // Otros costos pequeños (aprox.)
  otrosCopias: 70000,                    // copias de la escritura (promedio de mercado)
  otrosCertificado: 24300,               // certificado de tradición y libertad
};

function derechosRegistro(valor) {
  if (!(valor > 0)) return 0;
  const uvb = valor / TARIFAS.uvb;
  let d;
  if (uvb <= TARIFAS.registroTope1UVB) d = TARIFAS.registroFijoMinimo;
  else {
    const r = TARIFAS.registroRangos.find((x) => uvb <= x[0]);
    d = valor * r[1] / 1000;
  }
  return d * (1 + TARIFAS.sistematizacion);
}

/**
 * @param {{valor:number, avaluo?:number, hipoteca?:boolean, credito?:number, afectacion?:boolean, patrimonio?:boolean}} d
 * @return {{lineas:Array, total:number, vendedor:number}}  lineas: {grupo, concepto, detalle, valor}
 */
function calcularGastos(d) {
  const valor = Number(d.valor) || 0;
  const base = Math.max(valor, Number(d.avaluo) || 0);   // el registro se liquida sobre el mayor entre precio y avalúo
  const L = [];
  const add = (grupo, concepto, detalle, v) => L.push({ grupo, concepto, detalle, valor: Math.round(v) });

  // Compraventa
  const notarialTotal = valor * TARIFAS.notarialCompraventa;
  add("Compraventa", "Derechos notariales", "Tu mitad (0,27 % del valor). El vendedor paga la otra mitad.", notarialTotal / 2);
  add("Compraventa", "Impuesto de registro (boleta fiscal)", "1 % — Gobernación del Valle", base * TARIFAS.impuestoRegistro);
  add("Compraventa", "Derechos de registro", "Superintendencia de Notariado y Registro, según el rango de valor (incluye 2 % de sistematización)", derechosRegistro(base));

  // Hipoteca
  if (d.hipoteca) {
    const cred = Number(d.credito) > 0 ? Number(d.credito) : valor * TARIFAS.creditoPorDefecto;
    add("Hipoteca", "Derechos notariales de la hipoteca", "0,54 % del crédito con el descuento de vivienda (70 %)", cred * TARIFAS.notarialCompraventa * TARIFAS.hipotecaFactor);
    add("Hipoteca", "Impuesto de registro de la hipoteca", "1 % del crédito (estimado, confirmar con la notaría)", cred * TARIFAS.hipotecaImpuestoRegistro);
    add("Hipoteca", "Derechos de registro de la hipoteca", "Sobre el valor del crédito, con el descuento de vivienda (70 %)", derechosRegistro(cred) * TARIFAS.hipotecaFactor);
  }

  // Gravámenes sin cuantía
  const sinCuantia = (concepto, notarial) => {
    add("Gravámenes", concepto + " — notaría", "Acto sin cuantía (con IVA)", notarial);
    add("Gravámenes", concepto + " — registro e impuesto", "Derechos de registro e impuesto de registro de acto sin cuantía (4 UVT)",
      TARIFAS.sinCuantiaRegistro * (1 + TARIFAS.sistematizacion) + TARIFAS.sinCuantiaImpuestoUVT * TARIFAS.uvt);
  };
  if (d.afectacion) sinCuantia("Afectación a vivienda familiar", TARIFAS.afectacionNotarial);
  if (d.patrimonio) sinCuantia("Patrimonio de familia", TARIFAS.patrimonioNotarial);

  add("Otros", "Copias y certificado de tradición", "Aproximado; varía con las hojas de la escritura", TARIFAS.otrosCopias + TARIFAS.otrosCertificado);

  const total = L.reduce((s, x) => s + x.valor, 0);
  return { lineas: L, total, vendedor: Math.round(notarialTotal / 2) };
}

if (typeof module !== "undefined") module.exports = { calcularGastos, derechosRegistro, TARIFAS };

// ─── Interfaz ────────────────────────────────────────────────
if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const formatCOP = (v) => "$" + Math.round(v || 0).toLocaleString("es-CO");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (id) => Number($(id).value.replace(/\D/g, "")) || 0;

  function formatearNumeroInput(el) {
    el.addEventListener("input", () => {
      const d = el.value.replace(/\D/g, "");
      el.value = d ? Number(d).toLocaleString("es-CO") : "";
    });
  }

  function actualizar() {
    const valor = num("g-valor");
    const hip = $("g-hipoteca").checked;
    $("g-credito-wrap").hidden = !hip;
    if (hip) $("g-credito").placeholder = valor ? "Por defecto 70 % = " + formatCOP(valor * TARIFAS.creditoPorDefecto).replace("$", "") : "Por defecto, 70 % del valor";

    const vacio = $("g-vacio"), contenido = $("g-resultado");
    if (!valor) { vacio.hidden = false; contenido.hidden = true; return; }
    vacio.hidden = true; contenido.hidden = false;

    const r = calcularGastos({ valor, avaluo: num("g-avaluo"), hipoteca: hip, credito: num("g-credito"), afectacion: $("g-afectacion").checked, patrimonio: $("g-patrimonio").checked });
    $("g-total").textContent = formatCOP(r.total);
    $("g-total-pct").textContent = (r.total / valor * 100).toFixed(1).replace(".", ",") + " % del valor del inmueble";

    let html = "", grupo = "";
    r.lineas.forEach((x) => {
      if (x.grupo !== grupo) { grupo = x.grupo; html += `<li class="gx-grupo">${esc(grupo)}</li>`; }
      html += `<li class="gx-linea"><span class="gx-concepto"><b>${esc(x.concepto)}</b><small>${esc(x.detalle)}</small></span><span class="gx-valor">${formatCOP(x.valor)}</span></li>`;
    });
    $("g-lineas").innerHTML = html;
    $("g-vendedor").textContent = formatCOP(r.vendedor);

    const wa = $("g-whatsapp");
    if (typeof CONFIG !== "undefined" && CONFIG.WHATSAPP_NUMBER && CONFIG.WHATSAPP_NUMBER !== "PEGA_AQUI_TU_NUMERO") {
      const extras = [hip ? "con hipoteca" : "", $("g-afectacion").checked ? "afectación a vivienda familiar" : "", $("g-patrimonio").checked ? "patrimonio de familia" : ""].filter(Boolean).join(", ");
      const msg = `Hola, hice la estimación de gastos de escrituración: inmueble de ${formatCOP(valor)}${extras ? " (" + extras + ")" : ""}, gastos aproximados del comprador ${formatCOP(r.total)}. Quiero que me ayudes a validarlo.`;
      wa.href = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
      wa.hidden = false;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    ["g-valor", "g-avaluo", "g-credito"].forEach((id) => formatearNumeroInput($(id)));
    $("gastos-form").addEventListener("input", actualizar);
    $("gastos-form").addEventListener("change", actualizar);
    $("gastos-form").addEventListener("submit", (e) => e.preventDefault());
    // Valor del inmueble desde la ficha: /gastos/?valor=300000000
    const v = Number(new URLSearchParams(location.search).get("valor"));
    if (v > 0) { $("g-valor").value = Math.round(v).toLocaleString("es-CO"); }
    actualizar();
  });
}
