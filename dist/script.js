const MAROLLI_CONFIG = {
  whatsapp: "",
  companyName: "Marolli",
};

const galleries = {
  featured: {
    kicker: "Serviço 1 · evolução da obra",
    title: "Estrutura residencial com fechamento em vidro",
    description: "Uma sequência visual do início da montagem ao resultado final.",
    images: [
      ["assets/service-1-1.jpeg", "Início da estrutura sobre a piscina"],
      ["assets/service-1-4.jpeg", "Estrutura metálica em desenvolvimento"],
      ["assets/service-1-6.jpeg", "Escada e estrutura em montagem"],
      ["assets/service-1-8.jpeg", "Cobertura e fechamento em vidro"],
      ["assets/service-1-10.jpeg", "Resultado final da estrutura concluída"],
    ],
  },
  service2: {
    kicker: "Serviço 2 · cobertura metálica",
    title: "Cobertura e estrutura metálica",
    description: "Registro de diferentes etapas da montagem de uma cobertura metálica.",
    images: [
      ["assets/service-2-1.jpeg", "Início da estrutura"],
      ["assets/service-2-3.jpeg", "Montagem dos perfis"],
      ["assets/service-2-5.jpeg", "Estrutura em execução"],
      ["assets/service-2-9.jpeg", "Cobertura concluída"],
    ],
  },
  service3: {
    kicker: "Serviço 3 · área comercial",
    title: "Estrutura para área comercial",
    description: "Cobertura e fechamento metálico executados em uma área comercial.",
    images: [
      ["assets/service-3-1.jpeg", "Estrutura em montagem"],
      ["assets/service-3-2.jpeg", "Cobertura em execução"],
      ["assets/service-3-3.jpeg", "Resultado final"],
    ],
  },
  service4: {
    kicker: "Serviço 4 · fachada comercial",
    title: "Cobertura e fachada comercial",
    description: "Solução metálica aplicada à fachada e à proteção da área de atendimento.",
    images: [
      ["assets/service-4-1.jpeg", "Início da montagem"],
      ["assets/service-4-2.jpeg", "Instalação dos elementos de fachada"],
      ["assets/service-4-3.jpeg", "Acabamento em execução"],
      ["assets/service-4-4.jpeg", "Resultado final"],
    ],
  },
};

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");
const dialog = document.querySelector("[data-gallery-dialog]");
let activeGallery = null;
let activeIndex = 0;

const setContactLink = () => {
  const links = document.querySelectorAll("[data-whatsapp]");
  const note = document.querySelector("[data-contact-note]");
  if (MAROLLI_CONFIG.whatsapp) {
    const cleanNumber = MAROLLI_CONFIG.whatsapp.replace(/\D/g, "");
    links.forEach((link) => {
      link.href = `https://wa.me/${cleanNumber}`;
      link.target = "_blank";
      link.rel = "noreferrer";
    });
    note.hidden = true;
  }
};

const toggleMenu = () => {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
};

const updateGallery = () => {
  const current = activeGallery.images[activeIndex];
  document.querySelector("[data-gallery-image]").src = current[0];
  document.querySelector("[data-gallery-image]").alt = current[1];
  document.querySelector("[data-gallery-count]").textContent = `${activeIndex + 1} / ${activeGallery.images.length}`;
  document.querySelector("[data-gallery-kicker]").textContent = activeGallery.kicker;
  document.querySelector("[data-gallery-title]").textContent = activeGallery.title;
  document.querySelector("[data-gallery-description]").textContent = `${current[1]}. ${activeGallery.description}`;
};

document.querySelectorAll("[data-open-gallery]").forEach((button) => {
  button.addEventListener("click", () => {
    activeGallery = galleries[button.dataset.openGallery];
    activeIndex = 0;
    updateGallery();
    dialog.showModal();
  });
});

document.querySelector("[data-close-gallery]").addEventListener("click", () => dialog.close());
document.querySelector("[data-gallery-prev]").addEventListener("click", () => {
  activeIndex = (activeIndex - 1 + activeGallery.images.length) % activeGallery.images.length;
  updateGallery();
});
document.querySelector("[data-gallery-next]").addEventListener("click", () => {
  activeIndex = (activeIndex + 1) % activeGallery.images.length;
  updateGallery();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

menuToggle.addEventListener("click", toggleMenu);
document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => nav.classList.remove("is-open")));
window.addEventListener("scroll", () => header.classList.toggle("is-scrolled", window.scrollY > 40), { passive: true });

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: .12 });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.querySelector("[data-year]").textContent = new Date().getFullYear();
setContactLink();

document.querySelector("[data-quote-form]").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = form.querySelector(".form-feedback");
  if (!form.checkValidity()) {
    feedback.textContent = "Confira os campos obrigatórios antes de continuar.";
    form.reportValidity();
    return;
  }
  if (!MAROLLI_CONFIG.whatsapp) {
    feedback.textContent = "Configure o número de WhatsApp em script.js para ativar o envio.";
    return;
  }
  const data = new FormData(form);
  const message = [`Olá, Marolli! Meu nome é ${data.get("name")}.`, `Telefone: ${data.get("phone")}.`, `Serviço: ${data.get("service")}.`, `Projeto: ${data.get("message") || "Gostaria de conversar sobre um orçamento."}`].join("\n");
  window.open(`https://wa.me/${MAROLLI_CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  feedback.textContent = "Abrindo uma conversa no WhatsApp…";
});
