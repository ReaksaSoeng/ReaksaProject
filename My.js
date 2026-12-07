// Personalize her name, your date, and the letter here; replace sample gallery photos in Structure.html.
const LOVE_NOTE = {
  // Change herName and relationshipStart to make this page yours.
  herName: "my love",
  relationshipStart: "2020-09-17T00:00:00",
  letter: [
    "I don't think I will ever find the perfect words for what you mean to me, but I want to keep trying.",
    "You make ordinary days feel like something worth remembering. Your kindness, your laughter, the way you make room for the people you love — I notice all of it, and I love you for all of it.",
    "Thank you for being my safe place, my favorite person, and the unexpected little joy in every day. I am so grateful that out of all the people in this world, I get to do life with you.",
    "I hope you never forget how deeply you are loved. Not only for everything you do, but simply for being exactly who you are."
  ],
  signoff: "Always yours, with all my heart"
};

document.body.classList.add("has-js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const particles = document.getElementById("particles");
const stars = document.getElementById("sky-stars");
const leaves = document.getElementById("falling-leaves");
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("open-letter");
const letterSection = document.getElementById("letter");
const letterGreeting = document.getElementById("letter-greeting");
const letterCopy = document.getElementById("letter-copy");
const letterSignoff = document.getElementById("letter-signoff");

function createAmbientParticles() {
  for (let index = 0; index < 58; index += 1) {
    const star = document.createElement("span");
    star.className = "sky-star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty("--size", `${1 + Math.random() * 2}px`);
    star.style.setProperty("--duration", `${2.5 + Math.random() * 5}s`);
    star.style.setProperty("--delay", `${Math.random() * -7}s`);
    stars.appendChild(star);
  }

  if (reducedMotion) return;

  for (let index = 0; index < 28; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty("--duration", `${6 + Math.random() * 8}s`);
    particle.style.setProperty("--delay", `${Math.random() * -12}s`);
    particle.style.setProperty("--opacity", `${0.2 + Math.random() * 0.4}`);
    particles.appendChild(particle);
  }

  const leafColors = ["#e8a36f", "#dc8575", "#d9bd7b", "#bb7568"];
  for (let index = 0; index < 11; index += 1) {
    const leaf = document.createElement("span");
    leaf.className = "falling-leaf";
    leaf.style.left = `${Math.random() * 100}%`;
    leaf.style.setProperty("--duration", `${15 + Math.random() * 18}s`);
    leaf.style.setProperty("--delay", `${Math.random() * -24}s`);
    leaf.style.setProperty("--drift", `${Math.random() * 22 - 11}vw`);
    leaf.style.setProperty("--leaf-color", leafColors[index % leafColors.length]);
    leaves.appendChild(leaf);
  }
}

function setLetterDate() {
  document.getElementById("letter-date").textContent = new Intl.DateTimeFormat(
    undefined,
    { year: "numeric", month: "long", day: "numeric" }
  ).format(new Date());
}

async function typeParagraph(element, text) {
  const paragraph = document.createElement("p");
  element.appendChild(paragraph);

  if (reducedMotion) {
    paragraph.textContent = text;
    return;
  }

  for (const character of text) {
    paragraph.textContent += character;
    await new Promise((resolve) => window.setTimeout(resolve, 18));
  }
}

let typingStarted = false;

async function revealLetter() {
  if (typingStarted) return;
  typingStarted = true;
  letterGreeting.textContent = `My dearest ${LOVE_NOTE.herName},`;

  for (const paragraph of LOVE_NOTE.letter) {
    await typeParagraph(letterCopy, paragraph);
  }

  letterSignoff.textContent = LOVE_NOTE.signoff;
}

openButton.addEventListener("click", () => {
  envelope.classList.add("is-open");
  openButton.disabled = true;
  openButton.querySelector("span").textContent = "With all my love";
  window.setTimeout(() => {
    letterSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }, reducedMotion ? 0 : 850);
});

function observeReveals() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    revealLetter();
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
      if (entry.target.classList.contains("letter-paper")) revealLetter();
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
}

function updateLoveCounter() {
  const start = new Date(LOVE_NOTE.relationshipStart);
  if (Number.isNaN(start.getTime())) {
    throw new Error("Set LOVE_NOTE.relationshipStart to a valid date in My.js.");
  }

  const elapsedSeconds = Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000));
  const days = Math.floor(elapsedSeconds / 86400);
  const hours = Math.floor((elapsedSeconds % 86400) / 3600);
  const minutes = Math.floor((elapsedSeconds % 3600) / 60);
  const seconds = elapsedSeconds % 60;

  document.getElementById("counter-days").textContent = String(days);
  document.getElementById("counter-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("counter-minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("counter-seconds").textContent = String(seconds).padStart(2, "0");
}

function showRelationshipStartDate() {
  const start = new Date(LOVE_NOTE.relationshipStart);
  if (Number.isNaN(start.getTime())) {
    throw new Error("Set LOVE_NOTE.relationshipStart to a valid date in My.js.");
  }

  const formattedDate = new Intl.DateTimeFormat(
    undefined,
    { year: "numeric", month: "long", day: "numeric" }
  ).format(start);
  document.getElementById("relationship-start-date").textContent = `Since ${formattedDate}`;
}

const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
const musicPlayerPanel = document.getElementById("music-player-panel");
const spotifyEmbed = document.getElementById("spotify-embed");
const spotifyEmbedUrl = "https://open.spotify.com/embed/track/1fDFHXcykq4iw8Gg7s5hG9?utm_source=oembed&theme=0";

musicToggle.addEventListener("click", () => {
  const isExpanded = musicToggle.getAttribute("aria-expanded") === "true";
  if (isExpanded) {
    spotifyEmbed.src = "about:blank";
    musicPlayerPanel.hidden = true;
    musicToggle.setAttribute("aria-expanded", "false");
    musicLabel.textContent = "Listen to About You";
    return;
  }

  musicPlayerPanel.hidden = false;
  musicToggle.setAttribute("aria-expanded", "true");
  musicLabel.textContent = "Hide song player";
  spotifyEmbed.src = spotifyEmbedUrl;
});

const surprise = document.getElementById("surprise");
const surpriseButton = document.getElementById("surprise-button");
const closeSurpriseButton = document.getElementById("close-surprise");
const surpriseHearts = document.getElementById("surprise-hearts");
let previousFocus;

function createSurpriseHearts() {
  if (surpriseHearts.childElementCount > 0) return;

  for (let index = 0; index < 30; index += 1) {
    const heart = document.createElement("span");
    heart.className = "surprise-heart";
    heart.textContent = index % 4 === 0 ? "♡" : "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 19}px`;
    heart.style.setProperty("--duration", `${7 + Math.random() * 8}s`);
    heart.style.setProperty("--delay", `${Math.random() * -12}s`);
    heart.style.setProperty("--drift", `${Math.random() * 100 - 50}px`);
    surpriseHearts.appendChild(heart);
  }
}

function openSurprise() {
  previousFocus = document.activeElement;
  createSurpriseHearts();
  surprise.classList.add("is-visible");
  surprise.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  closeSurpriseButton.focus();
}

function closeSurprise() {
  surprise.classList.remove("is-visible");
  surprise.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
}

surpriseButton.addEventListener("click", openSurprise);
closeSurpriseButton.addEventListener("click", closeSurprise);
surprise.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSurprise();
  if (event.key === "Tab") {
    event.preventDefault();
    closeSurpriseButton.focus();
  }
});

const memoryGrid = document.getElementById("memory-gallery");
const memoryCards = Array.from(memoryGrid.querySelectorAll(".memory-card"));
const memoryFilters = Array.from(document.querySelectorAll("[data-memory-filter]"));
const memoryFilterStatus = document.getElementById("memory-filter-status");
const memoryLightbox = document.getElementById("memory-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCount = document.getElementById("lightbox-count");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrevious = document.getElementById("lightbox-previous");
const lightboxNext = document.getElementById("lightbox-next");
let activeMemoryCards = [];
let activeMemoryIndex = 0;
let memoryOpener;

function visibleMemoryCards() {
  return memoryCards.filter((card) => !card.hidden);
}

memoryFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.memoryFilter;
    memoryCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.memoryCategory !== filter;
    });
    memoryFilters.forEach((filterButton) => {
      filterButton.setAttribute("aria-pressed", String(filterButton === button));
    });
    memoryGrid.classList.toggle("memory-grid--filtered", filter !== "all");

    const count = visibleMemoryCards().length;
    const countLabel = count === 1 ? "memory" : "memories";
    const descriptions = {
      her: "of her",
      together: "of you together",
      game: "from game nights"
    };
    memoryFilterStatus.textContent = filter === "all"
      ? `Showing all ${count} ${countLabel}`
      : `Showing ${count} ${countLabel} ${descriptions[filter]}`;
  });
});

function renderMemoryLightbox() {
  const card = activeMemoryCards[activeMemoryIndex];
  const image = card.querySelector("img");
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = card.querySelector(".memory-card__caption").textContent;
  lightboxCount.textContent = `${activeMemoryIndex + 1} of ${activeMemoryCards.length}`;
  lightboxPrevious.disabled = activeMemoryCards.length < 2;
  lightboxNext.disabled = activeMemoryCards.length < 2;
}

function openMemoryLightbox(card) {
  activeMemoryCards = visibleMemoryCards();
  activeMemoryIndex = activeMemoryCards.indexOf(card);
  memoryOpener = card;
  renderMemoryLightbox();
  memoryLightbox.classList.add("is-visible");
  memoryLightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  lightboxClose.focus();
}

function closeMemoryLightbox() {
  memoryLightbox.classList.remove("is-visible");
  memoryLightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (memoryOpener instanceof HTMLElement) memoryOpener.focus();
}

function stepMemoryLightbox(direction) {
  activeMemoryIndex = (
    activeMemoryIndex + direction + activeMemoryCards.length
  ) % activeMemoryCards.length;
  renderMemoryLightbox();
}

memoryCards.forEach((card) => {
  const caption = card.querySelector(".memory-card__caption").textContent;
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", `View photo: ${caption}`);
  card.addEventListener("click", () => openMemoryLightbox(card));
  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openMemoryLightbox(card);
  });
});

lightboxClose.addEventListener("click", closeMemoryLightbox);
lightboxPrevious.addEventListener("click", () => stepMemoryLightbox(-1));
lightboxNext.addEventListener("click", () => stepMemoryLightbox(1));
memoryLightbox.addEventListener("click", (event) => {
  if (event.target === memoryLightbox) closeMemoryLightbox();
});
memoryLightbox.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMemoryLightbox();
  if (event.key === "ArrowLeft") stepMemoryLightbox(-1);
  if (event.key === "ArrowRight") stepMemoryLightbox(1);
  if (event.key === "Tab") {
    const controls = Array.from(
      memoryLightbox.querySelectorAll("[data-lightbox-control]:not(:disabled)")
    );
    const currentIndex = controls.indexOf(document.activeElement);
    const nextIndex = event.shiftKey
      ? (currentIndex <= 0 ? controls.length - 1 : currentIndex - 1)
      : (currentIndex + 1) % controls.length;
    event.preventDefault();
    controls[nextIndex].focus();
  }
});

createAmbientParticles();
setLetterDate();
showRelationshipStartDate();
updateLoveCounter();
window.setInterval(updateLoveCounter, 1000);
observeReveals();