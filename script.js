const photographers = [
  {
    id: 1,
    name: "Elena Brooks",
    category: "Wedding photographers",
    price: 240,
    rating: 4.9,
    distance: 2.8,
    picks: 71,
    returningClients: 64,
    years: 11,
    about: "Editorial wedding storyteller blending candid moments with cinematic portraits.",
    specialties: ["Weddings", "Promotional", "Social media"],
    reviews: [
      "Captured every emotional moment perfectly.",
      "Fast turnaround and beautiful color grading.",
    ],
  },
  {
    id: 2,
    name: "Miles Rivera",
    category: "Automotive photographers",
    price: 170,
    rating: 4.7,
    distance: 5.5,
    picks: 42,
    returningClients: 29,
    years: 8,
    about: "Specializes in rolling shots, event coverage, and custom car studio work.",
    specialties: ["Automotive", "Commercial", "Promotional"],
    reviews: ["Made my build look magazine-ready.", "Great at directing lighting on metallic paint."],
  },
  {
    id: 3,
    name: "Nia Carter",
    category: "Senior photos",
    price: 125,
    rating: 4.8,
    distance: 3.2,
    picks: 57,
    returningClients: 41,
    years: 6,
    about: "Senior and graduation portraits with creative location concepts.",
    specialties: ["Senior photos", "Homecoming", "Social media"],
    reviews: ["Made us feel super comfortable.", "Loved the location ideas and outfit guidance."],
  },
  {
    id: 4,
    name: "Jordan Kim",
    category: "Professional corporate headshots",
    price: 210,
    rating: 4.9,
    distance: 1.9,
    picks: 63,
    returningClients: 77,
    years: 13,
    about: "Corporate portrait expert for teams, founders, and executive branding.",
    specialties: ["Corporate", "Commercial", "Professional headshots"],
    reviews: ["Our company look upgraded overnight.", "Efficient and super polished process."],
  },
  {
    id: 5,
    name: "Sasha Vaughn",
    category: "Prom",
    price: 95,
    rating: 4.5,
    distance: 6.1,
    picks: 19,
    returningClients: 12,
    years: 4,
    about: "Vibrant prom and event photography for social sharing and prints.",
    specialties: ["Prom", "Homecoming", "Social media"],
    reviews: ["Loved the energy and editing style.", "Affordable and very friendly."],
  },
  {
    id: 6,
    name: "Arlo Simmons",
    category: "Commercial photography",
    price: 280,
    rating: 4.8,
    distance: 9.4,
    picks: 51,
    returningClients: 58,
    years: 10,
    about: "Brand and product campaigns for web, print, and billboards.",
    specialties: ["Commercial", "Promotional", "Social media"],
    reviews: ["Campaign photos exceeded our KPIs.", "Excellent production planning."],
  },
];

const state = {
  saved: new Set(),
  activeTab: "forYou",
};

const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const ratingFilter = document.getElementById("ratingFilter");
const distanceFilter = document.getElementById("distanceFilter");
const gallery = document.getElementById("gallery");
const savedList = document.getElementById("savedList");
const searchResults = document.getElementById("searchResults");
const searchInput = document.getElementById("searchInput");
const profileModal = document.getElementById("profileModal");
const profileContent = document.getElementById("profileContent");

const categories = [
  "All categories",
  ...new Set([
    ...photographers.map((p) => p.category),
    "Homecoming",
    "Promotional",
    "Social media",
  ]),
];

categoryFilter.innerHTML = categories
  .map((c) => `<option value="${c}">${c}</option>`)
  .join("");

function isTrending(p) {
  return p.picks >= 50;
}

function cardTemplate(p) {
  const isSaved = state.saved.has(p.id);
  const tags = [p.category, ...p.specialties.slice(0, 2)]
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  return `
    <article class="card">
      <div class="card-head">
        <div class="meta">
          <strong>${p.name}</strong><br />
          <small>${p.about}</small>
          <div class="tags">
            ${isTrending(p) ? '<span class="tag trending">🔥 Trending Pick</span>' : ""}
            ${tags}
          </div>
        </div>
      </div>

      <div class="card-body">
        <div><strong>$${p.price}</strong><br/><small>/hr</small></div>
        <div><strong>${p.rating}</strong><br/><small>⭐ reviews</small></div>
        <div><strong>${p.distance} mi</strong><br/><small>near you</small></div>
        <div><strong>${p.picks}</strong><br/><small>picks</small></div>
      </div>

      <div class="actions">
        <button class="btn primary" data-view="${p.id}">View Profile</button>
        <button class="btn secondary ${isSaved ? "saved" : ""}" data-save="${p.id}">
          ${isSaved ? "Pinned ✓" : "Pin 📌"}
        </button>
      </div>
    </article>
  `;
}

function applyFilters() {
  const selectedCategory = categoryFilter.value;
  const maxPrice = Number(priceFilter.value);
  const minRating = Number(ratingFilter.value);
  const maxDistance = Number(distanceFilter.value);

  return photographers.filter((p) => {
    const inCategory =
      selectedCategory === "All categories" ||
      p.category === selectedCategory ||
      p.specialties.includes(selectedCategory);
    return inCategory && p.price <= maxPrice && p.rating >= minRating && p.distance <= maxDistance;
  });
}

function renderGallery() {
  const filtered = applyFilters();
  gallery.innerHTML = filtered.length
    ? filtered.map(cardTemplate).join("")
    : `<div class="empty">No photographers match your filters yet.</div>`;
}

function renderSaved() {
  const savedItems = photographers.filter((p) => state.saved.has(p.id));
  savedList.innerHTML = savedItems.length
    ? savedItems.map(cardTemplate).join("")
    : `<div class="empty">No pinned photographers yet. Tap Pin 📌 in any gallery card.</div>`;
}

function renderSearch() {
  const query = searchInput.value.trim().toLowerCase();
  const items = !query
    ? photographers
    : photographers.filter((p) => {
        const haystack = [p.name, p.category, p.about, ...p.specialties].join(" ").toLowerCase();
        return haystack.includes(query);
      });

  searchResults.innerHTML = items.length
    ? items.map(cardTemplate).join("")
    : `<div class="empty">No results for "${query}".</div>`;
}

function renderProfile(id) {
  const p = photographers.find((person) => person.id === id);
  profileContent.innerHTML = `
    <h2>${p.name}</h2>
    <p>${p.about}</p>
    <div class="profile-grid">
      <div class="tag">${p.category}</div>
      <div class="tag">⭐ ${p.rating} rating</div>
      <div class="tag">$${p.price}/hr</div>
      <div class="tag">${p.distance} miles away</div>
      <div class="tag">${p.years} years exp.</div>
      <div class="tag">${p.returningClients} returning clients</div>
    </div>
    <h3>Reviews</h3>
    ${p.reviews.map((review) => `<div class="review">“${review}”</div>`).join("")}
  `;
  profileModal.showModal();
}

function refresh() {
  renderGallery();
  renderSaved();
  renderSearch();
}

[categoryFilter, priceFilter, ratingFilter, distanceFilter].forEach((el) =>
  el.addEventListener("change", renderGallery)
);

searchInput.addEventListener("input", renderSearch);

document.body.addEventListener("click", (event) => {
  const saveId = event.target.getAttribute("data-save");
  const viewId = event.target.getAttribute("data-view");

  if (saveId) {
    const id = Number(saveId);
    if (state.saved.has(id)) {
      state.saved.delete(id);
    } else {
      state.saved.add(id);
    }
    refresh();
  }

  if (viewId) {
    renderProfile(Number(viewId));
  }
});

document.querySelectorAll(".tab-bar button").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.tab;
    state.activeTab = target;

    document.querySelectorAll(".tab-page").forEach((page) => {
      page.classList.toggle("active", page.id === target);
    });

    document.querySelectorAll(".tab-bar button").forEach((btn) => {
      btn.classList.toggle("active", btn === button);
    });
  });
});

document.getElementById("closeModal").addEventListener("click", () => profileModal.close());

refresh();
