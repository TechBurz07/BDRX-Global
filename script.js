const data = window.BDRX_DATA;
const waOrderUrl = (message) => `https://wa.me/${data.phone}?text=${encodeURIComponent(message)}`;

function placeholder(label, image, className = "placeholder") {
  const el = document.createElement("div");
  el.className = className;
  el.setAttribute("aria-label", image ? label : `${label} placeholder`);
  if (image) {
    el.classList.add("has-image");
    const img = document.createElement("img");
    img.src = image;
    img.alt = label;
    img.loading = "lazy";
    el.appendChild(img);
  } else {
    const text = document.createElement("span");
    text.className = "placeholder-label";
    text.textContent = label;
    el.appendChild(text);
  }
  return el;
}

function applyDataImages() {
  document.querySelectorAll("[data-image-key]").forEach((el) => {
    const key = el.dataset.imageKey;
    const label = el.dataset.placeholder;
    const image = data.images[key];
    if (image) {
      el.classList.add("has-image");
      const img = document.createElement("img");
      img.src = image;
      img.alt = label;
      el.appendChild(img);
    } else {
      const text = document.createElement("span");
      text.className = "placeholder-label";
      text.textContent = label;
      el.appendChild(text);
    }
  });
  const logo = document.querySelector(".brand__logo");
  if (data.images.logo) {
    logo.classList.add("has-image");
    logo.innerHTML = "";
    const img = document.createElement("img");
    img.src = data.images.logo;
    img.alt = "Your Logo";
    logo.appendChild(img);
  }
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  data.categories.forEach((category) => {
    const card = document.createElement("article");
    card.className = "category-card reveal";
    card.appendChild(placeholder("Your Category Image", category.image));
    const title = document.createElement("h3");
    title.textContent = category.name;
    card.appendChild(title);
    grid.appendChild(card);
  });

  const filter = document.getElementById("categoryFilter");
  data.categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category.name;
    option.textContent = category.name;
    filter.appendChild(option);
  });
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  const search = document.getElementById("productSearch").value.toLowerCase().trim();
  const category = document.getElementById("categoryFilter").value;
  data.products
    .filter((product) => (category === "all" || product.category === category) &&
      `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(search))
    .forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card reveal";
      card.appendChild(placeholder("Your Product", product.image));
      const body = document.createElement("div");
      body.className = "product-card__body";
      body.innerHTML = `<h3>${product.name}</h3><div class="price">${product.price}</div><p class="description">${product.description}</p>`;
      const link = document.createElement("a");
      link.className = "button button--gold";
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Order on WhatsApp";
      link.href = waOrderUrl(`Hello BDRX Store, I am interested in: ${product.name}`);
      body.appendChild(link);
      card.appendChild(body);
      grid.appendChild(card);
    });
  observeReveal();
}

function renderReviews() {
  const grid = document.getElementById("reviewGrid");
  data.reviews.forEach((review) => {
    const card = document.createElement("article");
    card.className = "review-card reveal";
    card.appendChild(placeholder("Your Review Screenshot", review.image));
    const text = document.createElement("p");
    text.textContent = review.text;
    card.appendChild(text);
    grid.appendChild(card);
  });
}

function renderCourier() {
  const grid = document.getElementById("courierGrid");
  data.courierPhotos.forEach((image) => grid.appendChild(placeholder("Your Courier Photo", image)));
}

function observeReveal() {
  const elements = document.querySelectorAll(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }
  elements.forEach((el) => revealObserver.observe(el));
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.getElementById("headerWhatsApp").href = waOrderUrl("Hello BDRX Store, I would like to place an order.");
document.getElementById("floatingWhatsApp").href = waOrderUrl("Hello BDRX Store, I would like to place an order.");
document.getElementById("communityLink").href = data.whatsappCommunity;
document.getElementById("instagramLink").href = data.instagram;

renderCategories();
renderProducts();
renderReviews();
renderCourier();
applyDataImages();
observeReveal();

document.getElementById("productSearch").addEventListener("input", renderProducts);
document.getElementById("categoryFilter").addEventListener("change", renderProducts);

document.getElementById("wholesaleForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = `Hello BDRX Store, I have a bulk enquiry.\nName: ${form.get("name")}\nCity: ${form.get("city")}\nProduct: ${form.get("product")}\nQuantity: ${form.get("quantity")}`;
  window.open(waOrderUrl(message), "_blank", "noopener");
});

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});
