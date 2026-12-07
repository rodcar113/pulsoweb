// Menú móvil
const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
if (toggle && navLinks) {
  toggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Scroll reveal ligero
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Simulador ligero de pulso predictivo en vivo (Hero)
const latEl = document.getElementById("live-latency");
const predEl = document.getElementById("live-pred");
if (latEl && predEl) {
  let prev = 118;
  let curr = 122;
  setInterval(() => {
    const next = Math.round(115 + Math.random() * 24);
    const pred = Math.round(curr + 0.5 * (curr - prev));
    prev = curr;
    curr = next;
    latEl.textContent = `${next} ms`;
    predEl.textContent = `${pred} ms`;
  }, 2200);
}

// Formulario -> envía directo a WhatsApp con datos estructurados
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("f-nombre").value.trim();
    const sitio = document.getElementById("f-sitio").value.trim();
    const plan = document.getElementById("f-plan").value;
    const msg = document.getElementById("f-msg").value.trim();
    const waText = encodeURIComponent(
      `Hola PulsoWeb, soy ${nombre}. Mi sitio/negocio es: ${sitio}. Me interesa el plan: ${plan}. Detalle: ${msg}`
    );
    window.open(`https://wa.me/5218110000000?text=${waText}`, "_blank");
  });
}

// Modal Aviso de Privacidad
const modal = document.getElementById("privacy-modal");
const openPriv = document.getElementById("open-privacy");
const closePriv = document.getElementById("close-privacy");
if (modal && openPriv && closePriv) {
  openPriv.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "grid";
  });
  closePriv.addEventListener("click", () => {
    modal.style.display = "none";
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
}
