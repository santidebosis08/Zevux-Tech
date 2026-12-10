import { EMAIL, PROYECTOS } from "./data.js";
import { $, $$, wa } from "./utils.js";
import "./services.js";
import "./notebook.js";

/* ---------- Menú móvil hamburguesa ---------- */
(function mobileMenu() {
  const nav = $("#nav");
  const btn = $("#burger");
  if (!nav || !btn) return;

  function setMenu(open) {
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }

  btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));

  $$("#menu a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("click", (e) => {
    if (nav.classList.contains("open") && !nav.contains(e.target)) {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      btn.focus();
    }
  });

  addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 900 && nav.classList.contains("open")) {
        setMenu(false);
      }
    },
    { passive: true },
  );
})();

/* ---------- Botones de WhatsApp (todos los [data-wa]) ---------- */
$$("[data-wa]").forEach((a) => {
  a.href = wa("Hola ZEVUX Tech, quiero cotizar un proyecto.");
  a.target = "_blank";
  a.rel = "noopener";
});

/* ---------- Email (contacto y footer) ---------- */
["#mail", "#fmail"].forEach((id) => {
  $(id).href = "mailto:" + EMAIL;
});
$("#mailtxt").textContent = EMAIL;
$("#fmail").textContent = EMAIL;

/* ---------- Proyectos (se arman desde data.js) ---------- */
$("#proj").innerHTML = PROYECTOS.map((p) => {
  const tag = p.link ? "a" : "div";
  const attrs = p.link ? `href="${p.link}" target="_blank" rel="noopener"` : "";
  const bgImg = p.img ? `background-image:url('${p.img}')` : "";
  return `
    <${tag} class="card cut rv u" ${attrs}>
      <div class="bg ${p.img ? "" : "g"}" style="--c1:${p.c1 || "#0a7cff"};${bgImg}"></div>
      <small>${p.rubro}</small>
      <h3>${p.titulo}</h3>
      <p>${p.desc || ""}</p>
    </${tag}>`;
}).join("");

/* ---------- Formularios: abren WhatsApp con el mensaje armado ---------- */
$("#f").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  window.open(
    wa(`Hola, soy ${d.get("n")}. Me interesa: ${d.get("s")}. ${d.get("m")}`),
    "_blank",
  );
  $("#msg").textContent = "Listo, se abrió WhatsApp para enviar tu mensaje.";
});

$("#qf").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  window.open(
    wa(`Hola, soy ${d.get("n")}. Quiero cotizar: ${d.get("s")}.`),
    "_blank",
  );
});

/* ---------- Animaciones de aparición al hacer scroll ---------- */
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
$$(".rv").forEach((el) => io.observe(el));

/* ---------- Líneas de tiempo que se completan con el scroll ---------- */
function timelines() {
  const vh = window.innerHeight;
  $$("[data-tl]").forEach((t) => {
    const r = t.getBoundingClientRect();
    const h = Math.max(0, Math.min(r.height, vh * 0.6 - r.top));
    t.style.setProperty("--h", h + "px");
    t.querySelectorAll(".step").forEach((s) =>
      s.classList.toggle("on", s.getBoundingClientRect().top < vh * 0.65),
    );
  });
}

addEventListener("scroll", timelines, { passive: true });
addEventListener("resize", timelines, { passive: true });
addEventListener("orientationchange", () => setTimeout(timelines, 120), {
  passive: true,
});
timelines();

/* ---------- Pantalla de carga ---------- */
(function loader() {
  const el = $("#loader");
  let progress = 0;
  const timer = setInterval(() => {
    progress = Math.min(100, progress + Math.random() * 14 + 4);
    el.style.setProperty("--p", progress + "%");
    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        el.classList.add("off");
        document.body.classList.add("ready");
        window.__open = performance.now();
        timelines();
      }, 350);
    }
  }, 90);
})();
