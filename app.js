const books = [
  {
    id: "midnight-library",
    title: "The Midnight Library",
    author: "Matt Haig",
    category: "Fiction",
    price: 18.5,
    rating: "4.8",
    label: "Staff pick",
    cover: "linear-gradient(145deg, #16314a, #327071 58%, #b18c64)",
    ink: "#f5e8c9",
    kicker: "BETWEEN LIFE & POSSIBILITY",
    available: true,
  },
  {
    id: "silent-patient",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    category: "Mystery",
    price: 16,
    rating: "4.7",
    label: "Page turner",
    cover: "linear-gradient(145deg, #352c3f, #8b5360 58%, #d29a6c)",
    ink: "#f5e3d3",
    kicker: "A THRILLER",
    available: true,
  },
  {
    id: "educated",
    title: "Educated",
    author: "Tara Westover",
    category: "Nonfiction",
    price: 20,
    rating: "4.9",
    label: "Reader favorite",
    cover: "linear-gradient(145deg, #435547, #8f996d 58%, #d7b77d)",
    ink: "#fff1d2",
    kicker: "A MEMOIR",
    available: false,
  },
  {
    id: "fourth-wing",
    title: "Fourth Wing",
    author: "Rebecca Yarros",
    category: "Fantasy",
    price: 22,
    rating: "4.8",
    label: "New favorite",
    cover: "linear-gradient(145deg, #241d33, #5d3c4d 55%, #ba774d)",
    ink: "#f2dbbd",
    kicker: "A DRAGON RIDER STORY",
    available: true,
  },
  {
    id: "small-things",
    title: "Small Things Like These",
    author: "Claire Keegan",
    category: "Fiction",
    price: 14.5,
    rating: "4.6",
    label: "",
    cover: "linear-gradient(145deg, #344954, #768c83 58%, #c1a47a)",
    ink: "#f4e8d2",
    kicker: "A NOVEL",
    available: true,
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Nonfiction",
    price: 19,
    rating: "4.9",
    label: "Bestseller",
    cover: "linear-gradient(145deg, #334e68, #647d8e 55%, #b4a17c)",
    ink: "#f4eddd",
    kicker: "TINY CHANGES, REMARKABLE RESULTS",
    available: true,
  },
  {
    id: "house-cerulean",
    title: "The House in the Cerulean Sea",
    author: "TJ Klune",
    category: "Fantasy",
    price: 17.5,
    rating: "4.8",
    label: "Feel-good read",
    cover: "linear-gradient(145deg, #1d4052, #43817c 58%, #d1a96e)",
    ink: "#fff1d2",
    kicker: "A MAGICAL ISLAND",
    available: true,
  },
  {
    id: "guest-list",
    title: "The Guest List",
    author: "Lucy Foley",
    category: "Mystery",
    price: 15.5,
    rating: "4.5",
    label: "",
    cover: "linear-gradient(145deg, #263b45, #526b68 58%, #aa8669)",
    ink: "#f5e4d1",
    kicker: "A WEDDING TO DIE FOR",
    available: true,
  },
];

const storageKey = "nightstand-library-v1";
const defaultState = { basket: [], borrowed: [], owned: [], favorites: [] };
let state = loadState();
let activeCategory = "All";
let searchTerm = "";
let sortMode = "featured";
let toastTimer;

const grid = document.querySelector("#book-grid");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#book-search");
const basketModal = document.querySelector("#basket-modal");
const toast = document.querySelector("#toast");

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || typeof saved !== "object") return { ...defaultState };
    return {
      basket: Array.isArray(saved.basket) ? saved.basket.filter((id) => books.some((book) => book.id === id)) : [],
      borrowed: Array.isArray(saved.borrowed) ? saved.borrowed.filter((id) => books.some((book) => book.id === id)) : [],
      owned: Array.isArray(saved.owned) ? saved.owned.filter((id) => books.some((book) => book.id === id)) : [],
      favorites: Array.isArray(saved.favorites) ? saved.favorites.filter((id) => books.some((book) => book.id === id)) : [],
    };
  } catch (error) {
    console.error("Could not load your Nightstand library data.", error);
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch (error) {
    console.error("Could not save your Nightstand library data.", error);
    showToast("Your browser couldn't save this change.");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function visibleBooks() {
  let result = books.filter((book) => {
    const matchesCategory = activeCategory === "All"
      || (activeCategory === "borrowed"
        ? state.borrowed.includes(book.id) || state.owned.includes(book.id)
        : book.category === activeCategory);
    const searchable = `${book.title} ${book.author} ${book.category} ${book.label}`.toLowerCase();
    return matchesCategory && searchable.includes(searchTerm);
  });

  if (sortMode === "title") result = [...result].sort((a, b) => a.title.localeCompare(b.title));
  if (sortMode === "price-low") result = [...result].sort((a, b) => a.price - b.price);
  if (sortMode === "price-high") result = [...result].sort((a, b) => b.price - a.price);
  return result;
}

function renderBooks() {
  const visible = visibleBooks();
  grid.innerHTML = visible.map((book) => {
    const borrowed = state.borrowed.includes(book.id);
    const owned = state.owned.includes(book.id);
    const favorite = state.favorites.includes(book.id);
    const inBasket = state.basket.includes(book.id);
    const label = borrowed ? "On your shelf" : owned ? "In your library" : book.label;
    return `
      <article class="book-card">
        <div class="cover-wrap">
          <div class="book-cover" style="background:${book.cover};color:${book.ink}">
            ${label ? `<span class="book-badge">${escapeHTML(label)}</span>` : ""}
            <span class="cover-kicker">${escapeHTML(book.kicker)}</span>
            <span class="cover-title">${escapeHTML(book.title)}</span>
            <span class="cover-author">${escapeHTML(book.author)}</span>
          </div>
          <button class="favorite-button${favorite ? " is-favorite" : ""}" type="button" data-action="favorite" data-id="${book.id}" aria-label="${favorite ? "Remove from" : "Add to"} favorites: ${escapeHTML(book.title)}" aria-pressed="${favorite}">${favorite ? "♥" : "♡"}</button>
        </div>
        <div class="book-meta"><span>${escapeHTML(book.category)}</span><span class="rating"><span>★</span> ${book.rating}</span></div>
        <h3 class="book-title" title="${escapeHTML(book.title)}">${escapeHTML(book.title)}</h3>
        <p class="book-author">by ${escapeHTML(book.author)}</p>
        <div class="book-actions">
          <span class="book-price">$${book.price.toFixed(2)}</span>
          <div class="action-group">
              <button class="small-button" type="button" data-action="${borrowed ? "return" : "borrow"}" data-id="${book.id}" ${owned && !borrowed ? "disabled" : ""}>${borrowed ? "Return" : owned ? "Owned" : "Borrow"}</button>
              <button class="small-button buy-button" type="button" data-action="buy" data-id="${book.id}" ${inBasket || owned ? "disabled" : ""}>${owned ? "Owned" : inBasket ? "In basket" : "Buy"}</button>
          </div>
        </div>
        <p class="availability${!book.available && !owned ? " unavailable" : ""}">${owned ? "● In your library" : book.available ? "● Available to borrow" : "● Currently checked out"}</p>
      </article>`;
  }).join("");
  grid.hidden = visible.length === 0;
  emptyState.hidden = visible.length !== 0;
  document.querySelector("#book-total").textContent = `${visible.length} ${visible.length === 1 ? "book" : "books"} in this collection`;
  document.querySelector("#basket-count").textContent = String(state.basket.length);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const selected = chip.dataset.category === category;
    chip.classList.toggle("selected", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  renderBooks();
}

function renderBasket() {
  const basketBooks = state.basket.map((id) => books.find((book) => book.id === id)).filter(Boolean);
  const items = document.querySelector("#basket-items");
  items.innerHTML = basketBooks.length
    ? basketBooks.map((book) => `
      <div class="basket-line">
        <div>${escapeHTML(book.title)}<small>by ${escapeHTML(book.author)}</small><button class="remove-item" type="button" data-action="remove" data-id="${book.id}">Remove</button></div>
        <strong>$${book.price.toFixed(2)}</strong>
      </div>`).join("")
    : '<p class="basket-empty">Your basket is waiting for a good story.</p>';
  document.querySelector("#basket-subtotal").textContent = `$${basketBooks.reduce((sum, book) => sum + book.price, 0).toFixed(2)}`;
  document.querySelector("#checkout-button").disabled = basketBooks.length === 0;
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  const book = books.find((item) => item.id === id);
  if (!book) return;

  if (action === "buy" && !state.basket.includes(id)) {
    state.basket.push(id);
    showToast(`${book.title} added to your basket.`);
  } else if (action === "borrow") {
    if (!book.available) {
      showToast("This book is checked out right now. Try another pick.");
      return;
    }
    if (!state.borrowed.includes(id)) {
      state.borrowed.push(id);
      showToast(`${book.title} is on your shelf for 14 days.`);
    }
  } else if (action === "return") {
    state.borrowed = state.borrowed.filter((borrowedId) => borrowedId !== id);
    showToast(`${book.title} has been returned.`);
  } else if (action === "favorite") {
    state.favorites = state.favorites.includes(id)
      ? state.favorites.filter((favoriteId) => favoriteId !== id)
      : [...state.favorites, id];
  }
  saveState();
  renderBooks();
});

document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.setAttribute("aria-pressed", String(chip.classList.contains("selected")));
  chip.addEventListener("click", () => setCategory(chip.dataset.category));
});

document.querySelectorAll("[data-filter-link]").forEach((link) => {
  link.addEventListener("click", () => setCategory(link.dataset.filterLink));
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  renderBooks();
});
document.querySelector("#sort-books").addEventListener("change", (event) => {
  sortMode = event.target.value;
  renderBooks();
});
document.querySelector("#reset-filters").addEventListener("click", () => {
  searchInput.value = "";
  searchTerm = "";
  document.querySelector("#sort-books").value = "featured";
  sortMode = "featured";
  setCategory("All");
});
document.querySelector("#basket-button").addEventListener("click", () => {
  renderBasket();
  basketModal.hidden = false;
  document.querySelector("#close-basket").focus();
});
document.querySelector("#close-basket").addEventListener("click", () => {
  basketModal.hidden = true;
  document.querySelector("#basket-button").focus();
});
basketModal.addEventListener("click", (event) => {
  if (event.target === basketModal) basketModal.hidden = true;
  const removeButton = event.target.closest("[data-action='remove']");
  if (removeButton) {
    state.basket = state.basket.filter((id) => id !== removeButton.dataset.id);
    saveState();
    renderBasket();
    renderBooks();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !basketModal.hidden) basketModal.hidden = true;
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});
document.querySelector("#checkout-button").addEventListener("click", () => {
  if (state.basket.length === 0) return;
  const count = state.basket.length;
  state.owned = [...new Set([...state.owned, ...state.basket])];
  state.basket = [];
  saveState();
  renderBooks();
  renderBasket();
  basketModal.hidden = true;
  showToast(`Demo purchase complete — ${count} ${count === 1 ? "book" : "books"} added to your library.`);
});

renderBooks();
