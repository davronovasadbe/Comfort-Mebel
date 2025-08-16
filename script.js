// Product Data
const products = [
  {
    id: 1,
    name: 'MacBook Pro 14"',
    price: 25000000,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1026&q=80",
    category: "noutbuk",
  },
  {
    id: 2,
    name: "iPhone 15 Pro",
    price: 15000000,
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
    category: "telefon",
  },
  {
    id: 3,
    name: "Samsung Galaxy S24",
    price: 12000000,
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "telefon",
  },
  {
    id: 4,
    name: "Dell XPS 13",
    price: 18000000,
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "noutbuk",
  },
  {
    id: 5,
    name: "AirPods Pro",
    price: 3500000,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "aksessuar",
  },
  {
    id: 6,
    name: 'iPad Pro 12.9"',
    price: 18000000,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1111&q=80",
    category: "planshet",
  },
  {
    id: 7,
    name: "Gaming Mouse",
    price: 800000,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1167&q=80",
    category: "aksessuar",
  },
  {
    id: 8,
    name: "Mechanical Keyboard",
    price: 1200000,
    image:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1016&q=80",
    category: "aksessuar",
  },
];

// Shopping Cart
let cart = [];

// DOM Elements
const productsGrid = document.getElementById("productsGrid");
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.querySelector(".cart-count");
const closeCart = document.getElementById("closeCart");
const navCart = document.querySelector(".nav-cart");
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const contactForm = document.querySelector(".contact-form");

// Initialize the page
document.addEventListener("DOMContentLoaded", function () {
  displayProducts();
  setupEventListeners();
  updateCartDisplay();
});

// Display Products
function displayProducts() {
  productsGrid.innerHTML = "";

  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card fade-in-up";
    productCard.innerHTML = `
            <img src="${product.image}" alt="${
      product.name
    }" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${formatPrice(product.price)} so'm</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Savatga qo'shish
                </button>
            </div>
        `;
    productsGrid.appendChild(productCard);
  });
}

// Add to Cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  updateCartDisplay();
  showNotification("Mahsulot savatga qo'shildi!");
}

// Remove from Cart
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartDisplay();
  showNotification("Mahsulot savatdan olib tashlandi!");
}

// Update Quantity
function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartDisplay();
    }
  }
}

// Update Cart Display
function updateCartDisplay() {
  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  // Update cart items
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="text-align: center; color: #6b7280; padding: 2rem;">Savat bo\'sh</p>';
  } else {
    cart.forEach((item) => {
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";
      cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(
                      item.price
                    )} so'm</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${
                          item.id
                        }, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${
                          item.id
                        }, 1)">+</button>
                    </div>
                </div>
                <button class="quantity-btn" onclick="removeFromCart(${
                  item.id
                })" style="background: #ef4444; color: white;">×</button>
            `;
      cartItems.appendChild(cartItem);
    });
  }

  // Update total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = formatPrice(total);
}

// Format Price
function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// Setup Event Listeners
function setupEventListeners() {
  // Cart toggle
  navCart.addEventListener("click", () => {
    cartModal.classList.add("active");
  });

  closeCart.addEventListener("click", () => {
    cartModal.classList.remove("active");
  });

  // Close cart when clicking outside
  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      cartModal.classList.remove("active");
    }
  });

  // Mobile menu toggle
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Contact form submission
  contactForm.addEventListener("submit", handleContactSubmit);

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Checkout button
  document
    .getElementById("checkoutBtn")
    .addEventListener("click", handleCheckout);
}

// Telegram Bot Configuration
const TELEGRAM_BOT_TOKEN = "8080226386:AAFZyn2Nk3_ZXytu-aCUvEIeSb1BpP-FS_M";
const TELEGRAM_CHAT_ID = "6779514691";

// Handle Contact Form Submission
async function handleContactSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const btnText = submitBtn.querySelector(".btn-text");
  const btnLoading = submitBtn.querySelector(".btn-loading");

  // Show loading state
  btnText.style.display = "none";
  btnLoading.style.display = "inline-block";
  submitBtn.disabled = true;

  try {
    const formData = new FormData(form);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const message = formData.get("message");

    // Create message for Telegram
    const telegramMessage = `
🆕 Yangi xabar TechStore saytidan!

👤 Ism: ${name}
📧 Email: ${email}
📱 Telefon: ${phone}
💬 Xabar: ${message}

⏰ Vaqt: ${new Date().toLocaleString("uz-UZ")}
    `.trim();

    // Send to Telegram
    const response = await sendToTelegram(telegramMessage);

    if (response.ok) {
      showNotification(
        "✅ Xabar muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz."
      );
      form.reset();
    } else {
      throw new Error("Telegram xabar yuborishda xatolik");
    }
  } catch (error) {
    console.error("Error sending message:", error);
    showNotification(
      "❌ Xabar yuborishda xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring."
    );
  } finally {
    // Hide loading state
    btnText.style.display = "inline-block";
    btnLoading.style.display = "none";
    submitBtn.disabled = false;
  }
}

// Send message to Telegram
async function sendToTelegram(message) {
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: "HTML",
    }),
  });

  return response;
}

// Handle Checkout
function handleCheckout() {
  if (cart.length === 0) {
    showNotification("Savat bo'sh!");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = `Buyurtma ma'lumotlari:\n\n${cart
    .map(
      (item) =>
        `${item.name} x${item.quantity} = ${formatPrice(
          item.price * item.quantity
        )} so'm`
    )
    .join("\n")}\n\nJami: ${formatPrice(total)} so'm`;

  alert(message);
  showNotification("Buyurtma qabul qilindi! Tez orada siz bilan bog'lanamiz.");

  // Clear cart
  cart = [];
  updateCartDisplay();
  cartModal.classList.remove("active");
}

// Show Notification
function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2563eb;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
  notification.textContent = message;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(255, 255, 255, 0.98)";
    navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
    navbar.style.boxShadow = "none";
  }
});

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in-up");
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(
    ".feature-card, .product-card, .stat, .contact-item"
  );
  animateElements.forEach((el) => observer.observe(el));
});

// Search functionality (if needed)
function searchProducts(query) {
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
  );

  // Update display with filtered products
  productsGrid.innerHTML = "";
  filteredProducts.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card fade-in-up";
    productCard.innerHTML = `
            <img src="${product.image}" alt="${
      product.name
    }" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${formatPrice(product.price)} so'm</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Savatga qo'shish
                </button>
            </div>
        `;
    productsGrid.appendChild(productCard);
  });
}

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // ESC to close cart
  if (e.key === "Escape") {
    cartModal.classList.remove("active");
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  }

  // Ctrl/Cmd + K to open cart
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    cartModal.classList.add("active");
  }
});

// Local storage for cart persistence
function saveCart() {
  localStorage.setItem("techstore-cart", JSON.stringify(cart));
}

function loadCart() {
  const savedCart = localStorage.getItem("techstore-cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartDisplay();
  }
}

// Save cart whenever it changes
const originalUpdateCartDisplay = updateCartDisplay;
updateCartDisplay = function () {
  originalUpdateCartDisplay();
  saveCart();
};

// Load cart on page load
loadCart();
