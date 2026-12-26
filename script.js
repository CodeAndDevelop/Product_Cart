// TechCart: simple shopping cart using JavaScript and arrow functions

const products = [
    { id: 1, name: 'iPhone 18 Pro', cat: 'mobile', price: 252500, old: 259900, icon: '📱', img: 'images/mobile-01-iphone-18-pro.png', bg: 'linear-gradient(135deg,#1e3a8a,#3b82f6)', specs: 'Apple\'s latest Pro iPhone with a triple camera system and the A19 Pro chip.', rating: 4.8, tag: 'Sale' },
    { id: 2, name: 'Samsung Galaxy S26 Ultra', cat: 'mobile', price: 244999, old: 254999, icon: '📱', img: 'images/mobile-02-samsung-galaxy-s26-ultra.png', bg: 'linear-gradient(135deg,#0f766e,#2dd4bf)', specs: 'Samsung Galaxy S26 Ultra is Samsung\'s flagship Ultra offering for 2026.', rating: 4.9, tag: 'Sale' },
    { id: 3, name: 'Xiaomi 17 Ultra', cat: 'mobile', price: 179999, old: 199999, icon: '📱', img: 'images/mobile-03-xiaomi-17-ultra.jpg', bg: 'linear-gradient(135deg,#4c1d95,#a855f7)', specs: 'Flagship performance with the Snapdragon 8 Elite Gen 5 chipset and Leica-tuned cameras.', rating: 4.7, tag: 'Sale' },
    { id: 4, name: 'Redmi Note 17 5G', cat: 'mobile', price: 47999, old: null, icon: '📱', img: 'images/mobile-04-redmi-note-17-5g.png', bg: 'linear-gradient(135deg,#7c2d12,#fb923c)', specs: 'The Redmi Note 17 5G is the latest midrange offering in Xiaomi\'s Redmi Note series.', rating: 3.8, tag: '' },
    { id: 5, name: 'Poco X8 Pro', cat: 'mobile', price: 69999, old: null, icon: '📱', img: 'images/mobile-05-poco-x8-pro.png', bg: 'linear-gradient(135deg,#1e3a8a,#3b82f6)', specs: 'Dimensity 8500 Ultra chip, 120Hz AMOLED display and a big battery.', rating: 4.3, tag: '' },
    { id: 6, name: 'Vivo V80', cat: 'mobile', price: 108999, old: null, icon: '📱', img: 'images/mobile-06-vivo-v80.png', bg: 'linear-gradient(135deg,#0f766e,#2dd4bf)', specs: 'IP68/IP69 water resistance with a 6.59-inch AMOLED display.', rating: 4.4, tag: '' },
    { id: 7, name: 'OPPO Reno 16', cat: 'mobile', price: 109999, old: null, icon: '📱', img: 'images/mobile-07-oppo-reno-16.png', bg: 'linear-gradient(135deg,#4c1d95,#a855f7)', specs: 'The Oppo Reno16 is a premium smartphone powered by the Qualcomm Snapdragon 7 Gen 4 chipset.', rating: 4.6, tag: '' },
    { id: 8, name: 'OnePlus Nord CE5', cat: 'mobile', price: 64999, old: null, icon: '📱', img: 'images/mobile-08-oneplus-nord-ce5.jpg', bg: 'linear-gradient(135deg,#7c2d12,#fb923c)', specs: '7,100mAh battery, Dimensity 8350 Apex processor and fast charging.', rating: 4.5, tag: '' },
    { id: 9, name: 'Realme P4 4G', cat: 'mobile', price: 45999, old: null, icon: '📱', img: 'images/mobile-09-realme-p4-4g.png', bg: 'linear-gradient(135deg,#1e3a8a,#3b82f6)', specs: 'Qualcomm Snapdragon 685 platform with 8GB RAM and a 120Hz display.', rating: 4.1, tag: '' },
    { id: 10, name: 'Google Pixel 9a', cat: 'mobile', price: 69999, old: null, icon: '📱', img: 'images/mobile-10-google-pixel-9a.jpg', bg: 'linear-gradient(135deg,#0f766e,#2dd4bf)', specs: 'Tensor G4 chip, 6.3-inch Actua display and 7 years of OS updates.', rating: 4.6, tag: '' },
    { id: 11, name: 'Motorola Edge 70 Fusion', cat: 'mobile', price: 79999, old: null, icon: '📱', img: 'images/mobile-11-motorola-edge-70-fusion.png', bg: 'linear-gradient(135deg,#4c1d95,#a855f7)', specs: 'A solid mid-range phone for the money, with a clean Android experience.', rating: 4.1, tag: '' },
    { id: 12, name: 'Honor X9d', cat: 'mobile', price: 74999, old: null, icon: '📱', img: 'images/mobile-12-honor-x9d.png', bg: 'linear-gradient(135deg,#7c2d12,#fb923c)', specs: 'Honor X9d is the update to last year\'s Honor X9c.', rating: 4.4, tag: '' },
    { id: 13, name: 'Nothing Phone 4a', cat: 'mobile', price: 81999, old: null, icon: '📱', img: 'images/mobile-13-nothing-phone-4a.png', bg: 'linear-gradient(135deg,#1e3a8a,#3b82f6)', specs: 'Transparent design with the new Glyph Interface and a bright OLED display.', rating: 4.5, tag: '' },
    { id: 14, name: 'Tecno Pova 8', cat: 'mobile', price: 59999, old: null, icon: '📱', img: 'images/mobile-14-tecno-pova-8.png', bg: 'linear-gradient(135deg,#0f766e,#2dd4bf)', specs: 'Gaming-focused design with a unique rear display and a smooth 120Hz screen.', rating: 3.8, tag: '' },
    { id: 15, name: 'Infinix Note 60 Pro', cat: 'mobile', price: 62999, old: null, icon: '📱', img: 'images/mobile-15-infinix-note-60-pro.png', bg: 'linear-gradient(135deg,#4c1d95,#a855f7)', specs: '6.78-inch AMOLED panel with a 144Hz refresh rate for smooth scrolling.', rating: 4.1, tag: '' },
    { id: 16, name: 'Dell 15 DC15250 2025', cat: 'laptop', price: 96999, old: null, icon: '💻', img: 'images/laptop-16-dell-15-dc15250-2025.png', bg: 'linear-gradient(135deg,#581c87,#c084fc)', specs: '15.6-inch FHD IPS display with a 120Hz refresh rate.', rating: 4.3, tag: '' },
    { id: 17, name: 'HP Victus 15 2023', cat: 'laptop', price: 164999, old: null, icon: '💻', img: 'images/laptop-17-hp-victus-15-2023.jpg', bg: 'linear-gradient(135deg,#1e40af,#60a5fa)', specs: 'Entry-level gaming laptop with i5-13420H and RTX 4050 graphics.', rating: 3.8, tag: '' },
    { id: 18, name: 'Lenovo IdeaPad Slim 3 15IRH10 2025', cat: 'laptop', price: 99999, old: null, icon: '💻', img: 'images/laptop-18-lenovo-ideapad-slim-3-15irh10-2025.png', bg: 'linear-gradient(135deg,#7f1d1d,#f87171)', specs: 'Intel Core i5-13420H processor in a thin-and-light IdeaPad chassis.', rating: 4.2, tag: '' },
    { id: 19, name: 'Apple MacBook Air 13 2026', cat: 'laptop', price: 219900, old: 248500, icon: '💻', img: 'images/laptop-19-apple-macbook-air-13-2026.png', bg: 'linear-gradient(135deg,#075985,#38bdf8)', specs: 'Apple MacBook Air M5 comes with slight tweaks over its predecessor.', rating: 4.8, tag: 'Sale' },
    { id: 20, name: 'Asus Zenbook 14 OLED UM3405GA 2026', cat: 'laptop', price: 189999, old: null, icon: '💻', img: 'images/laptop-20-asus-zenbook-14-oled-um3405ga-2026.png', bg: 'linear-gradient(135deg,#581c87,#c084fc)', specs: 'One of the best premium ultrabooks in Nepal, with a Ryzen AI chip and OLED screen.', rating: 4, tag: '' },
    { id: 21, name: 'Acer Aspire 14 AI A14-52M-51S1 2025', cat: 'laptop', price: 121999, old: null, icon: '💻', img: 'images/laptop-21-acer-aspire-14-ai-a14-52m-51s1-2025.webp', bg: 'linear-gradient(135deg,#1e40af,#60a5fa)', specs: 'Acer Aspire 14 AI A14-52M-51S1 comes with the powerful Intel Core Ultra 5 226V processor.', rating: 4, tag: '' },
    { id: 22, name: 'MSI Modern 14 F1MG 2024', cat: 'laptop', price: 93000, old: null, icon: '💻', img: 'images/laptop-22-msi-modern-14-f1mg-2024.jpg', bg: 'linear-gradient(135deg,#7f1d1d,#f87171)', specs: 'Ultrabook with an Intel Core 5 120U and integrated graphics.', rating: 3.2, tag: '' },
    { id: 23, name: 'Razer Blade 14 RZ09-05306ES3-R3U1 2025', cat: 'laptop', price: 369999, old: null, icon: '💻', img: 'images/laptop-23-razer-blade-14-rz09-05306es3-r3u1-2025.png', bg: 'linear-gradient(135deg,#075985,#38bdf8)', specs: 'The Razer Blade 14 (2025) is a compact premium laptop built for gaming and content creation.', rating: 4.5, tag: '' },
    { id: 24, name: 'Acer Predator Helios Neo 16 AI PHN16-73 2025', cat: 'laptop', price: 289999, old: null, icon: '💻', img: 'images/laptop-24-acer-predator-helios-neo-16-ai-phn16-73-.png', bg: 'linear-gradient(135deg,#581c87,#c084fc)', specs: 'Gaming machine with an Intel Core Ultra 7 255HX and RTX 5060 graphics.', rating: 4.5, tag: '' },
    { id: 25, name: 'Asus ROG Zephyrus G16 GU605CM 2025', cat: 'laptop', price: 505900, old: null, icon: '💻', img: 'images/laptop-25-asus-rog-zephyrus-g16-gu605cm-2025.png', bg: 'linear-gradient(135deg,#1e40af,#60a5fa)', specs: '16-inch OLED display with RTX 5060 graphics in a slim chassis.', rating: 4, tag: '' },
    { id: 26, name: 'HP Omen 16 AM0239TX 2025', cat: 'laptop', price: 259999, old: null, icon: '💻', img: 'images/laptop-26-hp-omen-16-am0239tx-2025.jpg', bg: 'linear-gradient(135deg,#7f1d1d,#f87171)', specs: 'Mid-range gaming laptop pairing strong specs with a high-refresh display.', rating: 4, tag: '' },
    { id: 27, name: 'Lenovo IdeaPad Slim 5 16IMH10 2026', cat: 'laptop', price: 139999, old: null, icon: '💻', img: 'images/laptop-27-lenovo-ideapad-slim-5-16imh10-2026.png', bg: 'linear-gradient(135deg,#075985,#38bdf8)', specs: 'All-new 2026 IdeaPad Slim 5 powered by Intel Core Ultra processors.', rating: 3.9, tag: '' },
    { id: 28, name: 'Apple Mac Mini M6', cat: 'pc', price: 159999, old: 174999, icon: '🖥️', img: 'images/pc-28-apple-mac-mini-m6.png', bg: 'linear-gradient(135deg,#3f3f46,#a1a1aa)', specs: '12-core CPU and 12-core GPU with hardware-accelerated media in a compact box.', rating: 4.6, tag: 'Sale' },
    { id: 29, name: 'Apple Mac Studio M5 Max', cat: 'pc', price: 488999, old: null, icon: '🖥️', img: 'images/pc-29-apple-mac-studio-m5-max.png', bg: 'linear-gradient(135deg,#111827,#4b5563)', specs: 'M5 Max chip delivers professional performance in a compact desktop.', rating: 4.7, tag: '' },
    { id: 30, name: 'Apple Mac Mini M5 Pro', cat: 'pc', price: 329999, old: null, icon: '🖥️', img: 'images/pc-30-apple-mac-mini-m5-pro.png', bg: 'linear-gradient(135deg,#065f46,#34d399)', specs: '15-core CPU and 16-core GPU with hardware-accelerated media.', rating: 4.5, tag: '' },
    { id: 31, name: 'PC Build Under Rs. 50,000', cat: 'pc', price: 49999, old: null, icon: '🖥️', img: 'images/pc-31-pc-build-under-rs-50-000.png', bg: 'linear-gradient(135deg,#312e81,#818cf8)', specs: 'AMD budget build: Ryzen 3 3200G, integrated Radeon graphics, 8GB DDR4 RAM.', rating: 4.5, tag: '' },
    { id: 32, name: 'PC Build Under 1 Lakh', cat: 'pc', price: 99999, old: null, icon: '🖥️', img: 'images/pc-32-pc-build-under-1-lakh.png', bg: 'linear-gradient(135deg,#3f3f46,#a1a1aa)', specs: 'AMD-based gaming PC build (Ryzen 5 + discrete GPU) for under Rs. 1 lakh.', rating: 4.5, tag: '' },
    { id: 33, name: 'PC Build Under 1.5 Lakh', cat: 'pc', price: 149999, old: null, icon: '🖥️', img: 'images/pc-33-pc-build-under-1-5-lakh.png', bg: 'linear-gradient(135deg,#111827,#4b5563)', specs: 'If you are looking for a PC Build for Rs 1.5 lakh in Nepal, we have one for you.', rating: 4.6, tag: '' },
    { id: 34, name: 'PC Build Under 2 Lakh', cat: 'pc', price: 199999, old: null, icon: '🖥️', img: 'images/pc-34-pc-build-under-2-lakh.png', bg: 'linear-gradient(135deg,#065f46,#34d399)', specs: 'Modern AMD-based gaming PC with excellent upgradeability (Ryzen 7).', rating: 4.5, tag: '' },
    { id: 35, name: 'PC Build Under 3 Lakh', cat: 'pc', price: 299999, old: null, icon: '🖥️', img: 'images/pc-35-pc-build-under-3-lakh.png', bg: 'linear-gradient(135deg,#312e81,#818cf8)', specs: 'Intel Core i7-14700K paired with NVIDIA RTX 5070 12GB for gaming.', rating: 4.5, tag: '' },
    { id: 36, name: 'PC Build Under 5 Lakh', cat: 'pc', price: 499999, old: null, icon: '🖥️', img: 'images/pc-36-pc-build-under-5-lakh.png', bg: 'linear-gradient(135deg,#3f3f46,#a1a1aa)', specs: 'AMD configuration PC build guide for under Rs. 5 lakh.', rating: 4.5, tag: '' },
    { id: 37, name: 'PC Build Under 8 Lakh', cat: 'pc', price: 799999, old: null, icon: '🖥️', img: 'images/pc-37-pc-build-under-8-lakh.png', bg: 'linear-gradient(135deg,#111827,#4b5563)', specs: 'High-performance Intel build: Core Ultra 9 285K with RTX 5080 graphics.', rating: 4.5, tag: '' }
  ];

const cartKey = "techcart-cart";
const categoryKey = "techcart-category";

let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
let activeCategory = sessionStorage.getItem(categoryKey) || "all";

const $ = (selector) => document.querySelector(selector);
const money = (amount) => "Rs. " + amount.toLocaleString("en-IN");
const findProduct = (id) => products.find((product) => product.id === Number(id));

const saveCart = () => localStorage.setItem(cartKey, JSON.stringify(cart));
const saveCategory = () => sessionStorage.setItem(categoryKey, activeCategory);

const showToast = (message) => {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  setTimeout(() => $("#toast").classList.remove("show"), 2000);
};

const openMenu = () => {
  $("#drawerMenu").classList.add("is-open");
  $("#navOverlay").classList.add("is-open");
  $("#hamburgerBtn").classList.add("is-open");
};
const closeMenu = () => {
  $("#drawerMenu").classList.remove("is-open");
  $("#navOverlay").classList.remove("is-open");
  $("#hamburgerBtn").classList.remove("is-open");
};
const openCart = () => {
  closeMenu();
  $("#cartDrawer").classList.add("is-open");
  $("#cartOverlay").classList.add("is-open");
};
const closeCart = () => {
  $("#cartDrawer").classList.remove("is-open");
  $("#cartOverlay").classList.remove("is-open");
};

const setCategory = (category) => {
  activeCategory = category;
  saveCategory();
  renderProducts();
  document.querySelectorAll(".chip, .menu-link[data-cat]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.cat === category);
  });
};

const renderProducts = () => {
  const shownProducts = activeCategory === "all"
    ? products
    : products.filter((product) => product.cat === activeCategory);

  $("#grid").innerHTML = shownProducts.map((product) => `
    <article class="card">
      <div class="thumb" style="background:${product.bg}">
        ${product.tag ? `<span class="tag sale">${product.tag}</span>` : ""}
        <img src="${product.img}" alt="${product.name}" onerror="this.remove()">
      </div>
      <div class="card-body">
        <span class="cat">${product.cat}</span>
        <h3>${product.name}</h3>
        <p class="specs">${product.specs}</p>
        <div class="rating">★ ${product.rating}</div>
        <div class="price-row">
          <span class="price">${money(product.price)}</span>
          ${product.old ? `<span class="old-price">${money(product.old)}</span>` : ""}
        </div>
        <button class="add-btn" data-add="${product.id}">Add to Cart</button>
      </div>
    </article>
  `).join("");
};

const updateCart = () => {
  saveCart();
  renderCart();
};

const renderCart = () => {
  const itemCount = cart.reduce((total, item) => total + item.qty, 0);
  $("#cartCount").textContent = itemCount;
  $("#cartCount2").textContent = itemCount;

  if (cart.length === 0) {
    $("#cartItems").innerHTML = `<div class="cart-empty"><span class="big">🛒</span><b>Your cart is empty</b><p>Add products to get started.</p></div>`;
  } else {
    $("#cartItems").innerHTML = cart.map((item) => {
      const product = findProduct(item.id);
      if (!product) return "";
      return `
        <div class="line">
          <div class="line-info">
            <div class="line-top">
              <span class="line-name">${product.name}</span>
              <span class="line-price">${money(product.price * item.qty)}</span>
            </div>
            <div class="qty-row">
              <div class="stepper">
                <button data-dec="${product.id}">−</button>
                <span class="qty">${item.qty}</span>
                <button data-inc="${product.id}">+</button>
              </div>
              <button class="remove-btn" data-remove="${product.id}">Remove</button>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  const subtotal = cart.reduce((sum, item) => {
    const product = findProduct(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const shipping = subtotal > 0 && subtotal < 50000 ? 250 : 0;
  const vat = subtotal * 0.13;

  $("#subtotal").textContent = money(subtotal);
  $("#shipping").textContent = shipping ? money(shipping) : (subtotal ? "FREE" : money(0));
  $("#tax").textContent = money(vat);
  $("#total").textContent = money(subtotal + shipping + vat);
};

const addToCart = (id) => {
  const item = cart.find((product) => product.id === Number(id));
  if (item) item.qty++;
  else cart.push({ id: Number(id), qty: 1 });
  updateCart();
  showToast("Product added to cart");
};
const changeQuantity = (id, amount) => {
  const item = cart.find((product) => product.id === Number(id));
  if (!item) return;
  item.qty += amount;
  if (item.qty <= 0) cart = cart.filter((product) => product.id !== Number(id));
  updateCart();
};
const removeFromCart = (id) => {
  cart = cart.filter((item) => item.id !== Number(id));
  updateCart();
};
const clearCart = () => {
  cart = [];
  updateCart();
  showToast("Cart cleared");
};

// Hamburger menu
$("#hamburgerBtn").addEventListener("click", openMenu);
$("#closeMenuBtn").addEventListener("click", closeMenu);
$("#navOverlay").addEventListener("click", closeMenu);
$("#menuTopBtn").addEventListener("click", () => {
  closeMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Shopping cart drawer
$("#openCartBtn").addEventListener("click", openCart);
$("#menuCartBtn").addEventListener("click", openCart);
$("#closeCartBtn").addEventListener("click", closeCart);
$("#cartOverlay").addEventListener("click", closeCart);

// Product buttons and cart quantity buttons
$("#grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});
$("#cartItems").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.inc) changeQuantity(button.dataset.inc, 1);
  if (button.dataset.dec) changeQuantity(button.dataset.dec, -1);
  if (button.dataset.remove) removeFromCart(button.dataset.remove);
});

// Category filters
$("#filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-cat]");
  if (button) setCategory(button.dataset.cat);
});
$("#drawerMenu").addEventListener("click", (event) => {
  const button = event.target.closest("[data-cat]");
  if (button) {
    setCategory(button.dataset.cat);
    closeMenu();
  }
});

$("#menuClearBtn").addEventListener("click", () => {
  clearCart();
  closeMenu();
});
$("#clearCartBtn").addEventListener("click", clearCart);

$("#checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }
  showToast("Demo checkout successful!");
  cart = [];
  updateCart();
  closeCart();
});

// Escape key closes open panels
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    closeCart();
  }
});

// Update cart if another browser tab changes localStorage
window.addEventListener("storage", (event) => {
  if (event.key === cartKey) {
    cart = JSON.parse(event.newValue) || [];
    renderCart();
  }
});

// Start website
setCategory(activeCategory);
renderCart();
