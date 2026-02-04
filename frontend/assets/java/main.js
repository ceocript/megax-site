// ====== CONFIG ======
const WHATSAPP_NUMBER = "5527996888240";

// Mensagem base profissional (contratos)
const baseMsg = `Olá! Vim pelo site da MegaX Transportes.

Quero informações sobre *CONTRATO DE FRETE B2B*.

• Segmento: E-commerce / Medicamentos
• Cobertura: Brasil (interestadual)
• Preciso: valores, prazos e condições contratuais

*Retorno em até 5 minutos, por favor.*`;

function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function setHref(id, href) {
  const el = document.getElementById(id);
  if (el) el.href = href;
}

// WhatsApp em todos os CTAs
const waBase = waLink(baseMsg);
[
  "ctaTop",
  "ctaTopMobile",
  "ctaHero",
  "ctaExpress",
  "ctaEmpresarial",
  "ctaSensivel",
  "ctaFinal",
  "waFloat"
].forEach(id => setHref(id, waBase));

// Ano no footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Menu mobile
const burgerBtn = document.getElementById("burgerBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (burgerBtn && mobileMenu) {
  burgerBtn.addEventListener("click", () => {
    mobileMenu.style.display = mobileMenu.style.display === "block" ? "none" : "block";
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    window.scrollTo({
      top: target.offsetTop - 80,
      behavior: "smooth"
    });

    // fecha menu mobile ao clicar
    if (mobileMenu && window.innerWidth < 980) mobileMenu.style.display = "none";
  });
});

// Formulário -> WhatsApp
const leadForm = document.getElementById("leadForm");
if (leadForm) {
  leadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(leadForm);
    const d = Object.fromEntries(fd);

    const msg =
      `*COTAÇÃO / CONTRATO • MEGAX TRANSPORTES*
--------------------------------
*Empresa/Nome:* ${d.nome || "-"}
*WhatsApp:* ${d.whats || "-"}

*ORIGEM:* ${d.origem || "-"}
*DESTINO:* ${d.destino || "-"}
*TIPO:* ${d.categoria || "-"}

*DETALHES:*
${d.detalhes || "-"}

--------------------------------
*Retorno em até 5 minutos, por favor.*`;

    window.open(waLink(msg), "_blank");
    leadForm.reset();
  });
}
