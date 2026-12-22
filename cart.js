const STORE_BOOKS = [
  {
    id: "midnight-library",
    title: "The Midnight Library",
    author: "Matt Haig",
    genre: "Fiction",
    price: 499,
    cover: "https://unsplash.com",
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-Help",
    price: 549,
    cover: "https://unsplash.com",
  },
  {
    id: "dune",
    title: "Dune",
    author: "Frank Herbert",
    genre: "Sci-Fi",
    price: 650,
    cover: "https://unsplash.com",
  },
  {
    id: "silent-patient",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genre: "Thriller",
    price: 399,
    cover: "https://unsplash.com",
  },
];

// Load saved cart from localStorage or start empty
let cart = JSON.parse(localStorage.getItem("bookstoreCart")) || [];

const catalogGrid = document.getElementById("catalogGrid");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const navCartCount = document.getElementById("navCartCount");
const summaryCount = document.getElementById("summaryCount");
const summaryTotal = document.getElementById("summaryTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutStatus = document.getElementById("checkoutStatus");

function saveCart() {
  localStorage.setItem("bookstoreCart", JSON.stringify(cart));
}

// 1. Render Book Catalog
function renderCatalog() {
  catalogGrid.innerHTML = STORE_BOOKS.map(
    (book) => `
      <article class="book-card">
        <img src="${book.cover}" alt="${book.title}" />
        <div class="book-card-body">
          <span class="book-genre">${book.genre}</span>
          <h3 class="book-title">${book.title}</h3>
          <p class="book-author">by ${book.author}</p>
          <div class="book-card-footer">
            <span class="book-price">₹${book.price}</span>
            <button type="button" class="add-btn" onclick="addToCart('${book.id}')">+ Add to Cart</button>
          </div>
        </div>
      </article>
    `
  ).join("");
}

// 2. Add Book to Cart (or increment quantity if already present)
function addToCart(bookId) {
  checkoutStatus.textContent = "";
  const book = STORE_BOOKS.find((b) => b.id === bookId);
  if (!book) return;

  const existingItem = cart.find((item) => item.id === bookId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...book, quantity: 1 });
  }

  saveCart();
  renderCart();
}

// 3. Update Quantity (+1 or -1)
function updateQuantity(bookId, change) {
  const item = cart.find((entry) => entry.id === bookId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(bookId);
    return;
  }

  saveCart();
  renderCart();
}

// 4. Remove Item from Cart
function removeFromCart(bookId) {
  cart = cart.filter((item) => item.id !== bookId);
  saveCart();
  renderCart();
}

// 5. Render Shopping Cart Contents & Totals
function renderCart() {
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        Your cart is currently empty.<br/>Add books from the left to get started!
      </div>
    `;
  } else {
    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.title}</h4>
            <span>₹${item.price} &times; ${item.quantity} = <strong>₹${item.price * item.quantity}</strong></span>
          </div>
          <div class="cart-controls">
            <button type="button" class="qty-btn" onclick="updateQuantity('${item.id}', -1)" aria-label="Decrease quantity">-</button>
            <span>${item.quantity}</span>
            <button type="button" class="qty-btn" onclick="updateQuantity('${item.id}', 1)" aria-label="Increase quantity">+</button>
            <button type="button" class="remove-btn" onclick="removeFromCart('${item.id}')" title="Remove item">✕</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  navCartCount.textContent = totalItems;
  summaryCount.textContent = totalItems;
  summaryTotal.textContent = `₹${totalAmount}`;
}

// Clear entire cart
clearCartBtn.addEventListener("click", () => {
  cart = [];
  checkoutStatus.textContent = "";
  saveCart();
  renderCart();
});

// Checkout action
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    checkoutStatus.style.color = "#dc2626";
    checkoutStatus.textContent = "⚠️ Add at least one book before checking out.";
    return;
  }
  checkoutStatus.style.color = "#15803d";
  checkoutStatus.textContent = "🎉 Order placed successfully! Thank you for shopping.";
  cart = [];
  saveCart();
  renderCart();
});

// Initialize page
renderCatalog();
renderCart();
