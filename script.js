const whatsappNumber = "9779851453789";

const products = [
  { name: "LeveLuk K8", tag: "Flagship", spec: "8 platinum-coated plates", category: "premium", image: "images/Leveluk K8.jpg", fit: "cover", description: "The flagship home system with a full-colour touch panel, voice guidance and eight-language operation." },
  { name: "LeveLuk K8", tag: "Flagship system", spec: "Full-colour touch display", category: "premium", image: "images/MISS 8.png", fit: "contain", description: "A closer product view of Enagic's flagship K8, designed for intuitive everyday operation at home." },
  { name: "LeveLuk SD501DX", tag: "New generation", spec: "7 electrode plates", category: "premium", image: "images/Leveluk SD501DX.jpg", fit: "contain", description: "A refined multi-voltage ionizer with a large LCD, voice prompts and a built-in enhancer tank." },
  { name: "LeveLuk SD501DX", tag: "Product showcase", spec: "Multi-voltage ionizer", category: "premium", image: "images/SD501DX.png", fit: "contain", description: "A detailed product view of the SD501DX, combining modern controls with the proven seven-plate platform." },
  { name: "SD501 Platinum", tag: "Premium finish", spec: "7 electrode plates", category: "premium", image: "images/Leveluk SD501 Platinum.jpg", fit: "cover", description: "The proven SD501 platform in an elevated platinum finish, with one-touch operation and voice guidance." },
  { name: "SD501 Platinum", tag: "Product showcase", spec: "Refined platinum finish", category: "premium", image: "images/SD501 Platinum.png", fit: "contain", description: "A clean product view of the premium SD501 Platinum and its elegant, familiar control interface." },
  { name: "LeveLuk SD501U", tag: "Under-counter", spec: "Discreet installation", category: "premium", image: "images/Leveluk SD501U.jpg", fit: "cover", description: "An elegant under-counter configuration created for a clean worktop and a more integrated kitchen finish." },
  { name: "LeveLuk SD501", tag: "Product showcase", spec: "Classic home ionizer", category: "home", image: "images/SD501.png", fit: "contain", description: "A detailed view of the classic SD501, with clearly marked controls for its selectable water settings." },
  { name: "LeveLuk Super501", tag: "High output", spec: "Twin electrolysis system", category: "business", image: "images/Leveluk Super501.jpg", fit: "cover", description: "A powerful twin system designed for restaurants, salons and other higher-demand environments." },
  { name: "LeveLuk Super501", tag: "Product showcase", spec: "Commercial-grade output", category: "business", image: "images/Super501.png", fit: "contain", description: "A full product view of the Super501, Enagic's higher-output solution for demanding daily use." },
  { name: "LeveLuk Jr IV", tag: "Compact", spec: "4 electrode plates", category: "home", image: "images/Leveluk Jr IV.jpg", fit: "cover", description: "An energy-conscious compact model with a large LCD, one-touch panel and built-in enhancer tank." },
  { name: "LeveLuk Jr IV", tag: "Product showcase", spec: "Compact 4-plate system", category: "home", image: "images/JrIV.png", fit: "contain", description: "A detailed product view of the space-conscious Jr IV, ideal for lighter household use." },
  { name: "emGuarde", tag: "Home protection", spec: "Electrolyzed water system", category: "business", image: "images/emGuarde.png", fit: "contain", description: "A sleek Enagic system designed to support practical electrolyzed-water use throughout the home." },
  { name: "Anespa DX", tag: "Home spa", spec: "Mineral-ion bath system", category: "business", image: "images/Anespa DX.png", fit: "contain", description: "A bathing system combining active charcoal, ceramic filtration and hot-spring mineral ingredients." }
];

const whatsappUrl = (subject = "a Kangen Water consultation") => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello, I am interested in ${subject}. Please send me the price, availability and details.`)}`;

const productDetails = {
  "LeveLuk K8": { bestFor: "Households wanting Enagic's flagship countertop system and an easy touch-screen experience.", highlights: ["8 platinum-coated electrode plates", "Full-colour touch panel", "Voice guidance and multilingual operation"], guidance: "A strong choice for frequent household use. Confirm your tap connection, available counter space and local water conditions before installation." },
  "LeveLuk SD501DX": { bestFor: "Homes wanting the familiar seven-plate platform with a newer display and convenient guided operation.", highlights: ["7 electrode plates", "Large LCD interface", "Voice prompts and built-in enhancer tank"], guidance: "Ask us to compare its controls, installation needs and output with the K8 and classic SD501 for your household." },
  "SD501 Platinum": { bestFor: "Homes that want the proven SD501 format with a more premium exterior finish.", highlights: ["7 electrode plates", "One-touch operation", "Voice guidance on the familiar SD501 platform"], guidance: "This model is especially worth comparing with the standard SD501 if appearance and interface style matter to you." },
  "LeveLuk SD501U": { bestFor: "Design-conscious kitchens where keeping the main machine below the counter is a priority.", highlights: ["Under-counter configuration", "Cleaner worktop appearance", "Dedicated countertop control and dispensing setup"], guidance: "Cabinet space, sink layout and installation access should be checked before choosing this configuration." },
  "LeveLuk SD501": { bestFor: "Households seeking Enagic's established, versatile home ionizer platform.", highlights: ["7-plate electrolysis system", "Clearly marked selectable settings", "Countertop format for everyday use"], guidance: "A practical model to compare against the compact Jr IV and the more interface-focused K8 or SD501DX." },
  "LeveLuk Super501": { bestFor: "Restaurants, salons, larger families and other settings with higher daily water demand.", highlights: ["Twin electrolysis system", "Commercial-grade output", "Designed for demanding, frequent use"], guidance: "Your expected daily volume, water supply and installation space should be reviewed before selecting this higher-output model." },
  "LeveLuk Jr IV": { bestFor: "Singles, couples and smaller households with lighter daily usage and limited counter space.", highlights: ["Compact 4-plate system", "Large LCD and one-touch panel", "Built-in enhancer tank"], guidance: "Its compact size is appealing, but household size and expected output should be checked against the SD501 range." },
  "emGuarde": { bestFor: "Homes exploring a dedicated electrolyzed-water system for practical household applications.", highlights: ["Purpose-built home system", "Clean, compact enclosure", "Designed for convenient household operation"], guidance: "This is a different use case from the drinking-water ionizers, so discuss your intended application with us first." },
  "Anespa DX": { bestFor: "Homes wanting a dedicated bathing and home-spa experience rather than a countertop drinking-water ionizer.", highlights: ["Mineral-ion bath system", "Active-charcoal and ceramic filtration", "Hot-spring mineral ingredients"], guidance: "Bathroom compatibility, placement and replacement-care needs should be reviewed before ordering." }
};

const grid = document.querySelector("#product-grid");
grid.innerHTML = products.map((product, index) => {
  const details = productDetails[product.name];
  return `
  <article class="product-card reveal" data-category="${product.category}">
    <div class="product-image ${product.fit === "contain" ? "contain" : ""}"><img src="${product.image}" alt="${product.name} water system" loading="lazy"></div>
    <span class="product-tag">${product.tag}</span>
    <div class="product-info">
      <h3>${product.name}</h3><span class="product-spec">${product.spec}</span>
      <p>${product.description}</p>
      <div class="product-actions"><a href="${whatsappUrl(product.name)}" target="_blank" rel="noopener">Ask price ↗</a><button class="details-toggle" type="button" aria-expanded="false" aria-controls="product-details-${index}">More details <span aria-hidden="true">+</span></button></div>
      <div class="product-details" id="product-details-${index}" hidden>
        <div><strong>Best for</strong><p>${details.bestFor}</p></div>
        <div><strong>Key highlights</strong><ul>${details.highlights.map((item) => `<li>${item}</li>`).join("")}</ul></div>
        <div><strong>Before you choose</strong><p>${details.guidance}</p></div>
      </div>
    </div>
  </article>`;
}).join("");

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".details-toggle");
  if (!button) return;
  const details = document.getElementById(button.getAttribute("aria-controls"));
  const isOpen = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isOpen));
  button.querySelector("span").textContent = isOpen ? "+" : "−";
  details.hidden = isOpen;
});

document.querySelectorAll(".whatsapp-link").forEach((link) => { link.href = whatsappUrl(); link.target = "_blank"; link.rel = "noopener"; });

document.querySelectorAll(".filter").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  document.querySelectorAll(".product-card").forEach((card) => card.classList.toggle("hide", button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter));
}));

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  nav.classList.toggle("open");
  document.body.classList.toggle("menu-open");
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open"); document.body.classList.remove("menu-open"); menuButton.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
}), { threshold: 0.1, rootMargin: "0px 0px -30px" });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
