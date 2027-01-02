/* Floxy Unisex Outfits marketplace catalogue */
const WHATSAPP_NUMBER = "2349128391588";
const products = Array.from({length:32}, (_, index) => {
  const id = String(index + 1).padStart(2, "0");
  return {
    id,
    name: "Floxy Collection " + id,
    image: "assets/product-" + id + ".webp",
    description: "Quality-led pricing from ₦20,000. Negotiable through WhatsApp."
  };
});
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const itemCount = document.getElementById("itemCount");
const emptyState = document.getElementById("emptyState");
let activeFilter = "All";
let bag = [];

const filterBar = document.getElementById("filters");
if (filterBar) filterBar.innerHTML = '<button class="filter active" data-filter="All">All 32 items</button>';

function renderProducts() {
  const term = (searchInput?.value || "").trim().toLowerCase();
  const filtered = products.filter(product => (product.name + " " + product.id).toLowerCase().includes(term));
  itemCount.textContent = String(filtered.length);
  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" decoding="async">
        <span class="product-tag">FLOXY · ${product.id}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>From ₦20,000 · Negotiable on WhatsApp</p>
        <div class="product-actions">
          <a class="product-order" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Floxy Unisex Outfits, I am interested in " + product.name + ". Please share the quality details and your best negotiable price. I understand prices start from ₦20,000.")}" target="_blank" rel="noopener">Enquire ↗</a>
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
    <div class="bag-footer" id="bagFooter" hidden><p>Prices and availability will be confirmed by our team.</p><button class="button-gold checkout-button" id="sendEnquiry">Send enquiry on WhatsApp ↗</button><button class="clear-bag" id="clearBag">Clear bag</button></div>
  </aside>`;
document.body.appendChild(bagUI);
const bagPanel = document.getElementById("bagPanel");
const bagBackdrop = document.getElementById("bagBackdrop");
const bagItems = document.getElementById("bagItems");
const bagEmpty = document.getElementById("bagEmpty");
const bagFooter = document.getElementById("bagFooter");
const headerOrder = document.querySelector(".header-order");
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
  const count = bag.reduce((sum, item) => sum + item.quantity, 0);
  bagCount.textContent = String(count);
  bagEmpty.hidden = bag.length > 0;
  bagFooter.hidden = bag.length === 0;
  bagItems.innerHTML = bag.map(item => `
    <div class="bag-line"><img src="${item.image}" alt="">
      <div><h3>${item.name}</h3><p>Quantity: ${item.quantity}</p>
      <button type="button" data-remove="${item.id}">Remove</button></div>
    </div>`).join("");
}
grid.addEventListener("click", event => {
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
  const lines = bag.map(item => item.name + " (item " + item.id + ") x " + item.quantity);
  const message = "Hello Floxy Unisex Outfits, I would like to enquire about:\n\n" + lines.join("\n") + "\n\nPlease share the quality details, current availability and your best negotiable price. I understand each item is priced according to its quality, with a minimum of ₦20,000. Thank you.";
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener");
});
document.getElementById("filters")?.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  renderProducts();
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
