// Troque pelo número da sua mãe com DDI + DDD (ex: 5541999999999)
const WHATSAPP_NUMBER = "5541999999999";

const PRODUCTS = [
  {
    id: "kit-jeans",
    categories: ["utilitarios", "viagem"],
    tag: "Mais pedida",
    title: "Kit Nécessaire Jeans",
    subtitle: "Espaçosa e estruturada.",
    theme: "dark",
    customizable: true,
    images: [
      "kit-valentina.jpg",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      "Medidas: 22 × 12 × 10 cm",
      "Material: Tecido jeans estruturado com forro interno",
      "Personalização: Opção com nome sob consulta"
    ]
  },
  {
    id: "clutch-minimal",
    categories: ["bolsas"],
    tag: "Novo",
    title: "Clutch Minimal",
    subtitle: "Leve para o dia a dia.",
    theme: "light",
    customizable: false,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      "Medidas: 20 × 14 cm",
      "Material: Algodão cru estruturado",
      "Acabamento: Costura reforçada"
    ]
  },
  {
    id: "estojo-slim",
    categories: ["utilitarios"],
    tag: "Edição artesanal",
    title: "Estojo Slim",
    subtitle: "Compacto e funcional.",
    theme: "dark",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      "Medidas: 21 × 7 × 6 cm",
      "Material: Zíper reforçado e costura dupla",
      "Personalização: Opção com nome sob consulta"
    ]
  },
  {
    id: "kit-viagem",
    categories: ["viagem", "utilitarios"],
    tag: "Sob encomenda",
    title: "Kit Viagem",
    subtitle: "Tudo organizado na mala.",
    theme: "light",
    customizable: true,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      "Contém: 2 nécessaires (G + P)",
      "Material: Impermeável de fácil limpeza",
      "Personalização: Opção com nome sob consulta"
    ]
  }
];


const track = document.getElementById("carouselTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const modal = document.getElementById("productModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalImage = document.getElementById("modalImage");
const galleryPrevBtn = document.getElementById("galleryPrevBtn");
const galleryNextBtn = document.getElementById("galleryNextBtn");
const galleryDots = document.getElementById("galleryDots");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const customBadge = document.getElementById("customBadge");
const modalSpecs = document.getElementById("modalSpecs");
const whatsappBtn = document.getElementById("whatsappBtn");

let activeImages = [];
let activeImageIndex = 0;

const collectionSection = document.getElementById("colecao");
const collectionHeading = document.getElementById("collectionHeading");

const CATEGORY_TITLES = {
  todos: 'As novidades. <span>Feitas à mão para você.</span>',
  utilitarios: 'Utilitários. <span>Organização para o dia a dia.</span>',
  bolsas: 'Bolsas. <span>Minimalistas e versáteis.</span>',
  viagem: 'Para viagem. <span>Tudo no lugar na mala.</span>'
};

function animateCardsWave() {
  const cards = document.querySelectorAll(".product-card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("visible");
    }, index * 120); // 120ms de atraso entre cada card (esquerda -> direita)
  });
}

function renderCards(category = "todos", animateImmediately = false) {
  const filtered =
    category === "todos"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.categories && item.categories.includes(category));

  collectionHeading.innerHTML = CATEGORY_TITLES[category] || CATEGORY_TITLES.todos;

  // Agora os cards nascem SEM a classe "visible" para poderem subir em onda
  track.innerHTML = filtered
    .map(
      (item) => `
      <article class="product-card ${item.theme}" data-id="${item.id}">
        <div class="card-header">
          <div class="card-tag-row">
            <span class="card-tag">${item.tag}</span>
            ${
              item.customizable
                ? `<span class="card-custom-pill">&#9733; Customizável</span>`
                : ""
            }
          </div>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-subtitle">${item.subtitle}</p>
        </div>
        <div class="card-image-wrap">
          <img src="${item.images[0]}" alt="${item.title}" loading="lazy" />
        </div>
        <span class="card-arrow" aria-hidden="true">&#8250;</span>
      </article>
    `
    )
    .join("");

  track.scrollTo({ left: 0, behavior: "smooth" });

  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.id));
  });

  if (animateImmediately) {
    // Pequeno tick pro navegador registrar o estado inicial (opacity: 0) antes de animar
    requestAnimationFrame(() => animateCardsWave());
  }
}


// Clique nas guias do header
document.querySelectorAll(".nav-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;
    renderCards(category,true);
    collectionSection.scrollIntoView({ behavior: "smooth" });
  });
});


// Animação de fade-in + slide-up ao rolar a página
function setupScrollReveal() {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const cardObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCardsWave();
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);


  cardObserver.observe(track);
}

function updateGallery() {
  modalImage.src = activeImages[activeImageIndex];

  const hasMultiple = activeImages.length > 1;
  galleryPrevBtn.classList.toggle("hidden", !hasMultiple);
  galleryNextBtn.classList.toggle("hidden", !hasMultiple);
  galleryDots.classList.toggle("hidden", !hasMultiple);

  galleryDots.innerHTML = activeImages
    .map(
      (_, index) => `
        <button
          type="button"
          class="gallery-dot ${index === activeImageIndex ? "active" : ""}"
          aria-label="Ver foto ${index + 1}"
          data-index="${index}"
        ></button>
      `
    )
    .join("");

  galleryDots.querySelectorAll(".gallery-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      activeImageIndex = Number(dot.dataset.index);
      updateGallery();
    });
  });
}

function openModal(productId) {
  const item = PRODUCTS.find((p) => p.id === productId);
  if (!item) return;

  activeImages = item.images;
  activeImageIndex = 0;
  updateGallery();

  modalTag.textContent = item.tag;
  modalTitle.textContent = item.title;
  modalSubtitle.textContent = item.subtitle;
  modalImage.alt = item.title;
  customBadge.classList.toggle("hidden", !item.customizable);
  modalSpecs.innerHTML = item.specs.map((spec) => `<li>${spec}</li>`).join("");

  const customText = item.customizable
    ? " Queria consultar também as opções de customização."
    : "";
  const message = encodeURIComponent(
    `Oi! Vi o modelo "${item.title}" no site da Santa Paula e queria saber o valor.${customText}`
  );
  whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

galleryPrevBtn.addEventListener("click", () => {
  activeImageIndex = (activeImageIndex - 1 + activeImages.length) % activeImages.length;
  updateGallery();
});

galleryNextBtn.addEventListener("click", () => {
  activeImageIndex = (activeImageIndex + 1) % activeImages.length;
  updateGallery();
});

prevBtn.addEventListener("click", () => {
  track.scrollBy({ left: -380, behavior: "smooth" });
});

nextBtn.addEventListener("click", () => {
  track.scrollBy({ left: 380, behavior: "smooth" });
});

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

renderCards();
setupScrollReveal();
