import { $, $$, wa } from "./utils.js";

const SV = [
  {
    n: "Landing pages",
    t: "Una página, un objetivo",
    i: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/>',
    d: "Una página enfocada en que quien llega te contacte o compre. Ideal para promocionar un producto, un servicio o una campaña.",
    l: [
      "Diseño a medida con tu marca",
      "Animaciones modernas",
      "Botón directo a WhatsApp",
      "Formulario de contacto",
      "Se ve bien en celular",
      "Rápida y optimizada para Google",
    ],
    p: ["Campañas", "Lanzamientos", "Profesionales", "Emprendedores"],
  },
  {
    n: "Tiendas online",
    t: "Vendé todos los días",
    i: '<path d="M5 8h14l-1.2 11H6.2zM9 8a3 3 0 016 0"/>',
    d: "Catálogo y carrito de compras. Al finalizar, el pedido te llega por WhatsApp con el detalle de lo que eligió el cliente.",
    l: [
      "Catálogo de productos",
      "Carrito de compras",
      "Pedido por WhatsApp con el detalle",
      "Carga fácil de productos",
      "Categorías y búsqueda",
      "Se adapta a cualquier pantalla",
    ],
    p: ["Comercios", "Emprendedores", "Marcas propias"],
  },
  {
    n: "Páginas informativas",
    t: "Tu empresa, bien explicada",
    i: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    d: "Mostrá quiénes son, qué ofrecen y cómo encontrarlos, con un sitio ordenado que transmite confianza.",
    l: [
      "Secciones a medida",
      "Catálogo o galería",
      "Mapa, redes y contacto",
      "Textos claros y ordenados",
      "Posicionamiento en Google",
      "Efectos y animaciones al scroll",
    ],
    p: ["Empresas", "Concesionarias", "Estudios y servicios"],
  },
  {
    n: "Presentaciones",
    t: "Ideas que se entienden",
    i: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 20l5-4 5 4M8 9h8"/>',
    d: "Diapositivas claras y con identidad para presentar una propuesta, un proyecto o tu empresa.",
    l: [
      "Diseño con tu marca",
      "Estructura clara de ideas",
      "Gráficos y datos legibles",
      "Formato PowerPoint o PDF",
    ],
    p: ["Reuniones", "Clientes", "Propuestas comerciales"],
  },
  {
    n: "Análisis de datos",
    t: "Decidí con números",
    i: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    d: "Ordenamos tus números en tableros e informes simples para que sepas qué funciona y qué mejorar.",
    l: [
      "Limpieza y orden de datos",
      "Tableros e informes",
      "Gráficos fáciles de leer",
      "Recomendaciones concretas",
    ],
    p: ["Ventas", "Stock", "Clientes"],
  },
];
(function () {
  const L = $("#svl"),
    P = $("#svp");
  let cur = 0,
    timer,
    vis = false;
  L.innerHTML = SV.map(
    (s, k) =>
      `<button class="sv-b" role="tab" data-k="${k}"><svg class="i" viewBox="0 0 24 24">${s.i}</svg><span><b>${s.n}</b><small>${s.t}</small></span></button>`,
  ).join("");
  function show(k) {
    cur = k;
    $$(".sv-b").forEach((b, j) => {
      b.classList.toggle("on", j === k);
      b.setAttribute("aria-selected", j === k);
    });
    const s = SV[k];
    P.innerHTML = `<div class="sv-in"><svg class="i" viewBox="0 0 24 24">${s.i}</svg><h3>${s.n}</h3><p>${s.d}</p><h4>Qué incluye</h4><ul>${s.l.map((x) => `<li>${x}</li>`).join("")}</ul><h4>Ideal para</h4><div class="id">${s.p.map((x) => `<span>${x}</span>`).join("")}</div><div class="row"><a class="btn" target="_blank" rel="noopener" href="${wa("Hola ZEVUX Tech, quiero cotizar: " + s.n + ".")}">Cotizar ${s.n.toLowerCase()}</a></div></div>`;
  }
  L.addEventListener("click", (e) => {
    const b = e.target.closest(".sv-b");
    if (b) {
      clearInterval(timer);
      timer = 0;
      show(+b.dataset.k);
    }
  });
  show(0);
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
    new IntersectionObserver((e) => (vis = e[0].isIntersecting)).observe(
      $(".sv"),
    );
    timer = setInterval(() => {
      if (vis) show((cur + 1) % SV.length);
    }, 6500);
  }
})();
