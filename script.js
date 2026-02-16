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
    reviews: ["Captured every emotional moment perfectly.", "Fast turnaround and beautiful color grading."],
    metaConnection: "6 mutuals on Facebook • 2 on Instagram",
    gallery: ["Golden hour wedding portraits", "Ceremony wide shot", "Reception dance moments"],
    availability: {
      "Apr 18": ["10:00 AM", "1:30 PM", "4:00 PM"],
      "Apr 19": ["9:00 AM", "2:00 PM"],
    },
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
    metaConnection: "3 mutuals on Instagram",
    gallery: ["Rigged roller sequence", "Track-day panning shot", "Studio detail closeups"],
    availability: {
      "Apr 20": ["11:00 AM", "3:00 PM"],
      "Apr 22": ["9:30 AM", "12:30 PM", "5:30 PM"],
    },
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
    metaConnection: "You both follow each other on Instagram",
    gallery: ["Campus portraits", "Cap-and-gown editorial", "Sunset lifestyle session"],
    availability: {
      "Apr 18": ["8:00 AM", "12:00 PM", "6:00 PM"],
      "Apr 21": ["10:30 AM", "4:30 PM"],
    },
  },
  {
    id: 4,
    name: "Jordan Kim",
    category: "Professional corporate headshots",
    price: 210,
    rating: 4.6,
    distance: 7.4,
    picks: 34,
    returningClients: 53,
    years: 9,
    about: "Corporate portrait specialist for teams, founders, and speaker branding.",
    specialties: ["Corporate", "Commercial", "Promotional"],
    reviews: ["Our whole team looked polished and natural.", "Very efficient for office shoots."],
    metaConnection: "4 mutuals on Facebook",
    gallery: ["Team headshots", "Founder branding set", "Office environmental portraits"],
    availability: {
      "Apr 19": ["9:00 AM", "11:00 AM"],
      "Apr 23": ["1:00 PM", "3:30 PM", "6:00 PM"],
    },
  },
  {
    id: 5,
    name: "Sasha Nguyen",
    category: "Promotional",
    price: 185,
    rating: 4.5,
    distance: 4.1,
    picks: 62,
    returningClients: 36,
    years: 7,
    about: "Campaign-driven photographer for content drops and social launches.",
    specialties: ["Promotional", "Social media", "Commercial"],
    reviews: ["Perfect for launch-week content.", "Great shot list planning and pacing."],
    metaConnection: "2 mutuals on Instagram • 1 on Facebook",
    gallery: ["Brand launch flatlays", "Product hero portraits", "Creator content reels stills"],
    availability: {
      "Apr 20": ["10:00 AM", "2:30 PM", "5:30 PM"],
      "Apr 24": ["9:30 AM", "12:00 PM"],
    },
  },
];

const TRENDING_THRESHOLD = 55;
const savedPhotographerIds = new Set();

const state = {
  tab: "forYou",
  location: "Austin, TX",
  search: "",
  activeProfileId: null,
};

const el = {
  gallery: document.getElementById("gallery"),
  searchResults: document.getElementById("searchResults"),
  savedList: document.getElementById("savedList"),
  categoryFilter: document.getElementById("categoryFilter"),
  priceFilter: document.getElementById("priceFilter"),
  searchInput: document.getElementById("searchInput"),
  locationButton: document.getElementById("locationButton"),
  profilePage: document.getElementById("profilePage"),
  tabBar: document.getElementById("tabBar"),
};

function starMarkup(rating) {
  const fullStars = Math.round(rating);
  return Array.from({ length: 5 }, (_, i) => (i < fullStars ? "★" : "☆")).join("");
}

function cardTemplate(photographer) {
  const saved = savedPhotographerIds.has(photographer.id);
  const trending = photographer.picks >= TRENDING_THRESHOLD;

  return `
    <article class="card">
      <div class="card-head">
        <div class="meta">
          <h3>${photographer.name}</h3>
          <div class="star-row">
            <span class="stars" aria-label="Rating ${photographer.rating} out of 5">${starMarkup(photographer.rating)}</span>
            <small>${photographer.rating.toFixed(1)}</small>
          </div>
          <small>${photographer.category} • ${photographer.distance} mi away</small>
          <small class="meta-connection">Meta: ${photographer.metaConnection}</small>
        </div>
        ${trending ? '<span class="tag trending">Trending pick</span>' : ""}
      </div>

      <div class="card-body">
        <span>$${photographer.price}/hr</span>
        <span>${photographer.years} yrs exp</span>
        <span>${photographer.returningClients} returning</span>
        <span>${photographer.picks} picks</span>
      </div>

      <div class="actions">
        <button class="btn primary" data-action="profile" data-id="${photographer.id}">View profile</button>
        <button class="btn secondary ${saved ? "saved" : ""}" data-action="save" data-id="${photographer.id}">
          ${saved ? "Saved" : "Pin"}
        </button>
      </div>
    </article>
  `;
}

function filteredPhotographers() {
  const selectedCategory = el.categoryFilter.value;
  const maxPrice = Number(el.priceFilter.value);

  return photographers.filter((p) => {
    const categoryMatch = selectedCategory === "All" || p.category === selectedCategory;
    return categoryMatch && p.price <= maxPrice;
  });
}

function renderForYou() {
  const list = filteredPhotographers();
  el.gallery.innerHTML = list.length
    ? list.map(cardTemplate).join("")
    : '<p class="empty">No photographers match this filter yet.</p>';
}

function renderSearch() {
  const query = state.search.trim().toLowerCase();

  const matches = photographers.filter((p) => {
    if (!query) return true;
    return (
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.specialties.some((s) => s.toLowerCase().includes(query))
    );
  });

  el.searchResults.innerHTML = matches.length
    ? matches.map(cardTemplate).join("")
    : '<p class="empty">No results. Try another keyword.</p>';
}

function renderSaved() {
  const saved = photographers.filter((p) => savedPhotographerIds.has(p.id));

  el.savedList.innerHTML = saved.length
    ? saved.map(cardTemplate).join("")
    : '<p class="empty">No saved photographers yet. Tap Pin on a profile card.</p>';
}

function renderProfile(photographerId) {
  const photographer = photographers.find((p) => p.id === photographerId);
  if (!photographer) return;

  state.activeProfileId = photographerId;
  document.querySelectorAll(".tab-page").forEach((section) => section.classList.add("hidden"));
  el.tabBar.classList.add("hidden");
  el.profilePage.classList.remove("hidden");

  const availabilityRows = Object.entries(photographer.availability)
    .map(
      ([day, slots]) => `
        <div class="availability-day">
          <strong>${day}</strong>
          <div class="slots">
            ${slots
              .map(
                (slot) => `<button class="slot-btn" data-action="book" data-id="${photographer.id}" data-slot="${day} • ${slot}">${slot}</button>`
              )
              .join("")}
          </div>
        </div>
      `
    )
    .join("");

  el.profilePage.innerHTML = `
    <article class="profile-shell">
      <button class="back-btn" data-action="back">←</button>
      <h2>${photographer.name}</h2>
      <div class="star-row">
        <span class="stars">${starMarkup(photographer.rating)}</span>
        <small>${photographer.rating.toFixed(1)} • ${photographer.category}</small>
      </div>
      <p class="meta-connection">Meta connection: ${photographer.metaConnection}</p>

      <p>${photographer.about}</p>

      <div class="profile-grid">
        <div><strong>$${photographer.price}/hr</strong><small>Rate</small></div>
        <div><strong>${photographer.distance} mi</strong><small>Distance</small></div>
        <div><strong>${photographer.years} years</strong><small>Experience</small></div>
        <div><strong>${photographer.returningClients}</strong><small>Returning clients</small></div>
      </div>

      <h3>Photo gallery</h3>
      <div class="photo-strip">
        ${photographer.gallery.map((label) => `<div class="photo-tile">${label}</div>`).join("")}
      </div>

      <button class="btn primary full" data-action="toggle-availability">View availability</button>
      <section id="availabilityPanel" class="availability hidden">${availabilityRows}</section>

      <h3>Reviews</h3>
      ${photographer.reviews.map((review) => `<p class="review">“${review}”</p>`).join("")}
    </article>
  `;
}

function setupCategoryFilter() {
  const categories = ["All", ...new Set(photographers.map((p) => p.category))];
  el.categoryFilter.innerHTML = categories.map((category) => `<option value="${category}">${category}</option>`).join("");
}

function switchTab(nextTabId) {
  state.tab = nextTabId;
  document.querySelectorAll(".tab-page").forEach((section) => {
    section.classList.toggle("active", section.id === nextTabId);
    section.classList.remove("hidden");
  });

  document.querySelectorAll(".tab-bar button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === nextTabId);
  });

  el.profilePage.classList.add("hidden");
  el.tabBar.classList.remove("hidden");
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const action = target.dataset.action;
    if (!action) return;

    if (action === "save") {
      const photographerId = Number(target.dataset.id);
      if (savedPhotographerIds.has(photographerId)) {
        savedPhotographerIds.delete(photographerId);
      } else {
        savedPhotographerIds.add(photographerId);
      }
      renderAll();
      return;
    }

    if (action === "profile") {
      renderProfile(Number(target.dataset.id));
      return;
    }

    if (action === "back") {
      switchTab(state.tab);
      renderAll();
      return;
    }

    if (action === "toggle-availability") {
      document.getElementById("availabilityPanel")?.classList.toggle("hidden");
      return;
    }

    if (action === "book") {
      const p = photographers.find((item) => item.id === Number(target.dataset.id));
      const slot = target.dataset.slot;
      alert(`Booking request sent to ${p?.name} for ${slot} in ${state.location}.`);
    }
  });

  el.categoryFilter.addEventListener("change", renderForYou);
  el.priceFilter.addEventListener("change", renderForYou);

  el.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderSearch();
  });

  document.querySelectorAll(".tab-bar button").forEach((button) => {
    button.addEventListener("click", () => {
      switchTab(button.dataset.tab);
    });
  });

  el.locationButton.addEventListener("click", () => {
    const nextLocation = prompt("Set location", state.location);
    if (!nextLocation) return;
    state.location = nextLocation;
    el.locationButton.textContent = `📍 ${nextLocation}`;
  });
}

function renderAll() {
  renderForYou();
  renderSearch();
  renderSaved();
}

setupCategoryFilter();
bindEvents();
renderAll();
