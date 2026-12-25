/* Floxy Unisex Outfits — storefront interactions */
const WHATSAPP_NUMBER = "2349128391588";
// Add confirmed products and image paths here as the catalogue is supplied.
// Example: {name:"Classic Kaftan",category:"Clothing",description:"Available sizes on request",image:"assets/products/kaftan.jpg"}
const products = [];
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const itemCount = document.getElementById("itemCount");
const emptyState = document.getElementById("emptyState");
let activeFilter = "All";

function orderLink(product) {
  const message = `Hello Floxy Unisex Outfits, I would like to enquire about: ${product.name}. Please share the price and availability.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function renderProducts() {
  if (!grid) return;
  const term = (searchInput?.value || "").trim().toLowerCase();
  const filtered = products.filter(product =>
    (activeFilter === "All" || product.category === activeFilter) &&
    `${product.name} ${product.category} ${product.description || ""}`.toLowerCase().includes(term)
  );

  itemCount.textContent = String(filtered.length);
  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">${product.image ? `<img src="${product.image}" alt="${product.name}" loading="lazy">` : "FLOXY COLLECTION"}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description || product.category}</p>
        <a class="product-order" href="${orderLink(product)}" target="_blank" rel="noopener">Enquire on WhatsApp ↗</a>
      </div>
    </article>
  `).join("");

  if (emptyState) {
    emptyState.hidden = filtered.length > 0;
    emptyState.textContent = products.length
      ? "No items match your search. Try another word or category."
      : "Our collection is being updated. Please contact us on WhatsApp to ask about available outfits and accessories.";
  }
}

document.getElementById("filters")?.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
});

searchInput?.addEventListener("input", renderProducts);

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav?.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  })
);

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
renderProducts();