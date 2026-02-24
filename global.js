// Sayt to'liq yuklangandan so'ng loading sahifasini yashirish
window.addEventListener("load", function () {
  const loadingPage = document.getElementById("loading-page");
  if (loadingPage) {
    // 1 soniyadan so'ng sahifani yashirish
    setTimeout(() => {
      loadingPage.classList.add("fade-out");
      // Animatsiya tugagandan so'ng elementni DOM'dan olib tashlash
      loadingPage.addEventListener("transitionend", () => {
        loadingPage.style.display = "none";
      });
    }, 1000); // 1000ms = 1 soniya
  }
});

// Savat ma'lumotlarini LocalStorage'dan olish
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Umumiy DOM elementlari
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.querySelector(".cart-count");
const closeCart = document.getElementById("closeCart");
const navCart = document.querySelector(".nav-cart");
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// Barcha sahifalar uchun hodisalarni sozlash
document.addEventListener("DOMContentLoaded", function () {
  setupEventListeners();
  updateCartDisplay();
});

// Hodisalarni sozlash
function setupEventListeners() {
  navCart.addEventListener("click", () => {
    cartModal.classList.add("active");
  });

  closeCart.addEventListener("click", () => {
    cartModal.classList.remove("active");
  });

  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      cartModal.classList.remove("active");
    }
  });

  // Mobil menyuni ochish/yopish
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Jami narx va miqdorni hisoblash
  updateCartDisplay();
}

// Savatni yangilash va hisoblash
function updateCartDisplay() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  if (cartItems) {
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
  }

  if (cartTotal) {
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    cartTotal.textContent = formatPrice(total);
  }
}

// Narxni formatlash
function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// Bildirishnoma ko'rsatish
function showNotification(message) {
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

  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  setTimeout(() => {
    notification.style.transform = "translateX(100%)";
    notification.addEventListener("transitionend", () => {
      notification.remove();
    });
  }, 3000);
}

// Savatni yangilash
function updateCartAndStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartDisplay();
}