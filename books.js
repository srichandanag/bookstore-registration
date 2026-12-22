const BOOKS = [
  {
    id: "midnight-library",
    title: "The Midnight Library",
    author: "Matt Haig",
    genre: "Contemporary Fiction",
    rating: "4.8 ★ (2,410 reviews)",
    price: "₹499",
    pages: 304,
    cover: "https://unsplash.com",
    description:
      "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-Improvement",
    rating: "4.9 ★ (5,820 reviews)",
    price: "₹549",
    pages: 320,
    cover: "https://unsplash.com",
    description:
      "An easy and proven way to build good habits and break bad ones. Tiny changes in daily routines compound into remarkable long-term personal and professional results.",
  },
  {
    id: "dune",
    title: "Dune",
    author: "Frank Herbert",
    genre: "Science Fiction",
    rating: "4.7 ★ (3,940 reviews)",
    price: "₹650",
    pages: 688,
    cover: "https://unsplash.com",
    description:
      "Set on the desert planet Arrakis, Dune tells the sweeping story of young Paul Atreides as noble families battle for control of the universe's most valuable resource.",
  },
  {
    id: "silent-patient",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genre: "Psychological Thriller",
    rating: "4.6 ★ (3,120 reviews)",
    price: "₹399",
    pages: 336,
    cover: "https://unsplash.com",
    description:
      "Alicia Berenson’s life is seemingly perfect until one evening she shoots her husband five times and never speaks another word—sparking a psychotherapist's obsession to uncover why.",
  },
];

const bookNavList = document.getElementById("bookNavList");
const contentFrame = document.getElementById("contentFrame");

// 1. Render clickable items inside the Navigation Frame
function renderNavigation() {
  BOOKS.forEach((book) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "book-nav-btn";
    button.dataset.bookId = book.id;
    button.innerHTML = `
      <span class="nav-book-title">${book.title}</span>
      <span class="nav-book-author">by ${book.author}</span>
    `;

    button.addEventListener("click", () => {
      setActiveNavButton(book.id);
      loadBookDetails(book);
    });

    li.appendChild(button);
    bookNavList.appendChild(li);
  });
}

// 2. Highlight the active book in the Navigation Frame
function setActiveNavButton(selectedId) {
  document.querySelectorAll(".book-nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.bookId === selectedId);
  });
}

// 3. Dynamically inject book details into the Content Frame
function loadBookDetails(book) {
  contentFrame.innerHTML = `
    <article class="book-detail-card">
      <img src="${book.cover}" alt="${book.title} cover" class="book-cover" />
      <div class="book-info">
        <span class="genre-pill">${book.genre}</span>
        <h1>${book.title}</h1>
        <p class="book-meta">By <strong>${book.author}</strong> &bull; ${book.pages} pages &bull; ${book.rating}</p>
        <p class="book-desc">${book.description}</p>
        <div class="book-footer">
          <span class="book-price">${book.price}</span>
          <button type="button" class="buy-btn" id="addToCartBtn">Add to Cart</button>
        </div>
        <p class="cart-msg" id="cartMsg"></p>
      </div>
    </article>
  `;

  document.getElementById("addToCartBtn").addEventListener("click", () => {
    document.getElementById("cartMsg").textContent = `✅ "${book.title}" added to your cart!`;
  });
}

// Initialize the navigation frame on page load
renderNavigation();
