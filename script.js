/* Floxy Unisex Outfits marketplace catalogue */
const WHATSAPP_NUMBER = "2349128391588";
const SITE_URL = "https://shop.floxygroupcompanies.business";
const MIN_PRICE = 20000;
const products = Array.from({length:32}, (_, index) => {
  const id = String(index + 1).padStart(2, "0");
  return {
    id,
    name: "Floxy Collection " + id,
    image: "assets/product-" + id + ".webp",
    description: "Ask us about the fabric, finishing, fit and available sizes. Our team will confirm the exact product details before you order.",
    price: "From ₦20,000",
    priceNote: "Negotiable through WhatsApp"
  };
});
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const itemCount = document.getElementById("itemCount");
const emptyState = document.getElementById("emptyState");
let bag = [];

function imageUrl(product) {
  return new URL(product.image, SITE_URL + "/").href;
}
function whatsappUrl(product, extra = "") {
  const message = [
    "Hello Floxy Unisex Outfits, I am interested in " + product.name + " (item " + product.id + ").",
    "Product picture: " + imageUrl(product),
    "Please confirm the fabric quality, finishing, available sizes and current availability.",
    "My budget starts at ₦20,000. I understand the price is negotiable on WhatsApp."
  ];
  if (extra) message.push(extra);
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message.join("\n\n"));
}
function openDetails(product) {
  const modal = document.getElementById("productModal");
  modal.querySelector(".detail-image").src = product.image;
  modal.querySelector(".detail-image").alt = product.name;
  modal.querySelector(".detail-name").textContent = product.name;
  modal.querySelector(".detail-description").textContent = product.description;
  modal.querySelector(".detail-price").textContent = product.price + " · " + product.priceNote;
  modal.querySelector(".detail-whatsapp").href = whatsappUrl(product);
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeDetails() {
  document.getElementById("productModal").hidden = true;
  document.body.style.overflow = "";
}
const modal = document.createElement("div");
modal.id = "productModal";
modal.className = "product-modal";
modal.hidden = true;
modal.innerHTML = `
  <div class="detail-backdrop" data-close-details></div>
  <section class="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detailName">
    <button class="detail-close" type="button" aria-label="Close product details" data-close-details>×</button>
    <img class="detail-image" src="" alt="">
    <div class="detail-copy">
      <p class="eyebrow">FLOXY UNISEX OUTFITS</p>
      <h2 class="detail-name" id="detailName"></h2>
      <p class="detail-description"></p>
      <p class="detail-price"></p>
      <p class="detail-quality-note">Want to know more about the cloth? Chat with us for fabric, finishing, sizing and availability details.</p>
      <a class="gold-button detail-whatsapp" href="#" target="_blank" rel="noopener">Ask about this item on WhatsApp ↗</a>
    </div>
  </section>`;
document.body.appendChild(modal);
modal.addEventListener("click", event => {
  if (event.target.closest("[data-close-details]")) closeDetails();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) closeDetails();
});

function renderProducts() {
  const term = (searchInput?.value || "").trim().toLowerCase();
  const filtered = products.filter(product => (product.name + " " + product.id).toLowerCase().includes(term));
  itemCount.textContent = String(filtered.length);
  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <button class="product-image product-image-button" type="button" data-details="${product.id}" aria-label="View details for ${product.name}">
        <img src="${product.image}" alt="${product.name}" loading="lazy" decoding="async">
        <span class="product-tag">FLOXY · ${product.id}</span>
        <span class="image-view-hint">VIEW DETAILS ↗</span>
      </button>
      <div class="product-info">
        <button class="product-title-button" type="button" data-details="${product.id}"><h3>${product.name}</h3></button>
        <p class="product-price">From ₦20,000 <span>· Negotiable</span></p>
        <div class="product-actions">
          <button class="product-order" type="button" data-whatsapp="${product.id}">Ask on WhatsApp ↗</button>
          <button class="add-to-bag" type="button" data-add="${product.id}">＋ Add to bag</button>
        </div>
      </div>
    </article>`).join("");
  emptyState.hidden = filtered.length > 0;
  if (!filtered.length) emptyState.textContent = "No items match your search. Try another item number.";
}
const bagUI = document.createElement("div");
bagUI.innerHTML = `
  <div class="bag-backdrop" id="bagBackdrop" hidden></div>
  <aside class="bag-panel" id="bagPanel" aria-label="Enquiry bag" aria-hidden="true">
    <div class="bag-heading"><div><p class="eyebrow">YOUR SELECTION</p><h2>Enquiry bag</h2></div><button class="close-bag" id="closeBag" aria-label="Close bag">×</button></div>
    <div class="bag-items" id="bagItems"></div>
    <div class="bag-empty" id="bagEmpty"><b>Your bag is empty</b><p>Add items from the collection to enquire about them.</p></div>
    <div class="bag-footer" id="bagFooter" hidden><p>Each item starts at ₦20,000. Prices are negotiable on WhatsApp and confirmed based on the product.</p><button class="button-gold checkout-button" id="sendEnquiry">Send enquiry on WhatsApp ↗</button><button class="clear-bag" id="clearBag">Clear bag</button></div>
  </aside>`;
document.body.appendChild(bagUI);
const bagPanel = document.getElementById("bagPanel");
const bagBackdrop = document.getElementById("bagBackdrop");
const bagItems = document.getElementById("bagItems");
const bagEmpty = document.getElementById("bagEmpty");
const bagFooter = document.getElementById("bagFooter");
const header = document.querySelector(".site-header");
const bagButton = document.createElement("button");
bagButton.className = "header-order bag-open-button";
bagButton.type = "button";
bagButton.id = "openBag";
bagButton.innerHTML = 'My Bag <b id="bagCount">0</b>';
if (header) header.appendChild(bagButton);
const bagCount = document.getElementById("bagCount");
function openBag() {
  bagPanel.classList.add("open");
  bagPanel.setAttribute("aria-hidden", "false");
  bagBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeBag() {
  bagPanel.classList.remove("open");
  bagPanel.setAttribute("aria-hidden", "true");
  bagBackdrop.hidden = true;
  document.body.style.overflow = "";
}
function renderBag() {
  bagCount.textContent = String(bag.reduce((sum, item) => sum + item.quantity, 0));
  bagEmpty.hidden = bag.length > 0;
  bagFooter.hidden = bag.length === 0;
  bagItems.innerHTML = bag.map(item => `
    <div class="bag-line"><img src="${item.image}" alt="${item.name}">
      <div><h3>${item.name}</h3><p>From ₦20,000 · Negotiable</p><p>Quantity: ${item.quantity}</p>
      <button type="button" data-remove="${item.id}">Remove</button></div>
    </div>`).join("");
}
grid.addEventListener("click", event => {
  const detailsButton = event.target.closest("[data-details]");
  if (detailsButton) {
    const product = products.find(item => item.id === detailsButton.dataset.details);
    if (product) openDetails(product);
    return;
  }
  const whatsappButton = event.target.closest("[data-whatsapp]");
  if (whatsappButton) {
    const product = products.find(item => item.id === whatsappButton.dataset.whatsapp);
    if (product) window.open(whatsappUrl(product), "_blank", "noopener");
    return;
  }
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find(item => item.id === button.dataset.add);
  const existing = bag.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else bag.push({...product, quantity:1});
  renderBag();
  button.textContent = "✓ Added";
  window.setTimeout(() => button.textContent = "＋ Add to bag", 900);
});
bagItems.addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  bag = bag.filter(item => item.id !== button.dataset.remove);
  renderBag();
});
bagButton.addEventListener("click", openBag);
document.getElementById("closeBag").addEventListener("click", closeBag);
bagBackdrop.addEventListener("click", closeBag);
document.getElementById("clearBag").addEventListener("click", () => { bag = []; renderBag(); });
document.getElementById("sendEnquiry").addEventListener("click", () => {
  if (!bag.length) return;
  const lines = bag.map(item => item.name + " (item " + item.id + ") x " + item.quantity + "\nPicture: " + imageUrl(item));
  const message = "Hello Floxy Unisex Outfits, I would like to enquire about these items:\n\n" + lines.join("\n\n") + "\n\nPlease confirm the fabric quality, finishing, sizes and availability. My budget starts at ₦20,000 per item and the price is negotiable. Thank you.";
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener");
});
document.getElementById("filters")?.addEventListener("click", event => {
  if (event.target.closest("[data-filter]")) renderProducts();
});
searchInput?.addEventListener("input", renderProducts);
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mainNav.classList.remove("open")));
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
renderProducts();
renderBag();
