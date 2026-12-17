const lucideScript = document.querySelector("[data-lucide-script]");
const createIcons = () => {
  if (window.lucide) window.lucide.createIcons();
};

if (window.lucide) {
  createIcons();
} else {
  lucideScript.addEventListener("load", createIcons, { once: true });
}

document.getElementById("year").textContent = new Date().getFullYear();

const galleryItems = [
  { src: "assets/images/ac-room.jpg", category: "rooms", title: "AC Bedroom" },
  { src: "assets/images/non-ac-room.jpg", category: "rooms", title: "Non-AC Bedroom with Cooler" },
  { src: "assets/images/living-dining.jpg", category: "spaces", title: "Living & Dining Area" },
  { src: "assets/images/parking.jpg", category: "exterior", title: "Private Parking & EV Charging" },
  { src: "assets/images/hero.jpg", category: "exterior", title: "Kutumb Kunj Exterior" },
];

let currentFilteredItems = [...galleryItems];
let currentLightboxIndex = 0;

const galleryGrid = document.getElementById("gallery-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");
const videoModal = document.getElementById("video-modal");
const videoPlayer = document.getElementById("modal-video-player");
const videoTitle = document.getElementById("video-modal-title");
const videoDesc = document.getElementById("video-modal-desc");

function renderGallery(filter = "all") {
  currentFilteredItems = filter === "all"
    ? [...galleryItems]
    : galleryItems.filter((item) => item.category === filter);

  galleryGrid.innerHTML = currentFilteredItems.map((item, index) => `
    <div
      role="button"
      tabindex="0"
      aria-label="View ${item.title}"
      onclick="openLightbox(${index})"
      onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openLightbox(${index})}"
      class="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-200 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 animate-fade-in"
    >
      <img
        src="${item.src}"
        alt="${item.title}"
        onerror="this.onerror=null;this.src='assets/images/image-placeholder.svg'"
        loading="lazy"
        decoding="async"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      >
      <div class="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <span class="text-[10px] uppercase tracking-widest text-terracotta font-semibold">${item.category}</span>
        <p class="text-cream font-serif text-base leading-snug">${item.title}</p>
      </div>
    </div>
  `).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filterButton) => {
      filterButton.classList.remove("bg-forest", "text-cream", "shadow-sm");
      filterButton.classList.add("bg-white", "text-slate-700", "border", "border-stone-200");
      filterButton.setAttribute("aria-pressed", "false");
    });
    button.classList.remove("bg-white", "text-slate-700", "border", "border-stone-200");
    button.classList.add("bg-forest", "text-cream", "shadow-sm");
    button.setAttribute("aria-pressed", "true");
    renderGallery(button.dataset.filter);
  });
});

function openLightbox(index) {
  currentLightboxIndex = index;
  updateLightboxContent();
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox(event) {
  if (event && event.target !== lightbox && !event.target.closest('button[aria-label="Close"]')) {
    return;
  }
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
}

function changeLightboxImage(direction, event) {
  if (event) event.stopPropagation();
  currentLightboxIndex = (
    currentLightboxIndex + direction + currentFilteredItems.length
  ) % currentFilteredItems.length;
  updateLightboxContent();
}

function updateLightboxContent() {
  const item = currentFilteredItems[currentLightboxIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.title;
  lightboxCaption.textContent = item.title;
  lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${currentFilteredItems.length}`;
}

lightboxImg.addEventListener("error", () => {
  if (lightboxImg.getAttribute("src") !== "assets/images/image-placeholder.svg") {
    lightboxImg.src = "assets/images/image-placeholder.svg";
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("hidden")) {
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") changeLightboxImage(1);
    if (event.key === "ArrowLeft") changeLightboxImage(-1);
  }
  if (!videoModal.classList.contains("hidden") && event.key === "Escape") {
    closeVideoModal();
  }
});

const tourVideos = [
  {
    title: "Full 2 BHK Homestay Walkthrough",
    desc: "Explore the bedrooms, living & dining space, and parking.",
    src: "assets/videos/walkthrough.mp4",
  },
];

function openVideoModal(index) {
  const video = tourVideos[index];
  videoTitle.textContent = video.title;
  videoDesc.textContent = video.desc;
  videoPlayer.src = video.src;
  videoPlayer.play().catch((error) => {
    console.error("Could not start the homestay video.", error);
  });
  videoModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeVideoModal(event) {
  if (event && event.target !== videoModal && !event.target.closest("button")) {
    return;
  }
  videoPlayer.pause();
  videoPlayer.removeAttribute("src");
  videoPlayer.load();
  videoModal.classList.add("hidden");
  document.body.style.overflow = "";
}

renderGallery();
