/* The original home-page application is isolated from the secondary pages. */
if (!document.body.dataset.page || document.body.dataset.page === "home") {
const image = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const titles = [
  {
    id: "interstellar", title: "Interstellar", type: "movie", year: 2014, rating: "PG-13", duration: "2h 49m", match: 98,
    genres: ["Sci-Fi", "Adventure", "Drama"], image: image("photo-1464822759023-fed622ff2c3b"),
    description: "With Earth becoming uninhabitable, a former pilot joins a team of researchers traveling through a wormhole in search of a new home for humanity.",
    cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain", director: "Christopher Nolan", trailer: "https://www.youtube.com/watch?v=zSWdZVtXT7E", trending: true
  },
  {
    id: "stranger-things", title: "Stranger Things", type: "tv", year: 2016, rating: "TV-14", duration: "Series", match: 97,
    genres: ["Sci-Fi", "Thriller", "Drama"], image: image("photo-1519608487953-e999c86e7455"),
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one extraordinary little girl.",
    cast: "Millie Bobby Brown, Winona Ryder, David Harbour", director: "The Duffer Brothers", trending: true
  },
  {
    id: "dune", title: "Dune", type: "movie", year: 2021, rating: "PG-13", duration: "2h 35m", match: 96,
    genres: ["Sci-Fi", "Adventure", "Drama"], image: image("photo-1509316785289-025f5b846b35"),
    description: "Paul Atreides travels to the most dangerous planet in the universe, where the fate of his family and his people hangs in the balance.",
    cast: "Timothée Chalamet, Rebecca Ferguson, Oscar Isaac", director: "Denis Villeneuve", trending: true
  },
  {
    id: "the-dark-knight", title: "The Dark Knight", type: "movie", year: 2008, rating: "PG-13", duration: "2h 32m", match: 99,
    genres: ["Thriller", "Drama"], image: image("photo-1519608487953-e999c86e7455"),
    description: "Batman faces his greatest psychological and physical test when a criminal mastermind known as the Joker plunges Gotham City into chaos.",
    cast: "Christian Bale, Heath Ledger, Aaron Eckhart", director: "Christopher Nolan", trending: true
  },
  {
    id: "the-crown", title: "The Crown", type: "tv", year: 2016, rating: "TV-MA", duration: "6 seasons", match: 95,
    genres: ["Drama"], image: image("photo-1513635269975-59663e0ac1ad"),
    description: "The reign of Queen Elizabeth II unfolds through the personal rivalries, political decisions, and intimate moments that shaped an era.",
    cast: "Claire Foy, Olivia Colman, Imelda Staunton", director: "Peter Morgan", trending: true
  },
  {
    id: "inception", title: "Inception", type: "movie", year: 2010, rating: "PG-13", duration: "2h 28m", match: 98,
    genres: ["Sci-Fi", "Thriller"], image: image("photo-1519501025264-65ba15a82390"),
    description: "A skilled thief who steals secrets from people's dreams is offered a chance to reclaim his life—if he can plant an idea instead.",
    cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page", director: "Christopher Nolan", trending: true
  },
  {
    id: "our-planet", title: "Our Planet", type: "tv", year: 2019, rating: "TV-PG", duration: "2 seasons", match: 99,
    genres: ["Adventure", "Documentary"], image: image("photo-1441974231531-c6227db76b6e"),
    description: "Experience the natural beauty of our planet, from remote Arctic wilderness to vibrant tropical forests, with narration by David Attenborough.",
    cast: "David Attenborough", director: "Alastair Fothergill, Keith Scholey"
  },
  {
    id: "blade-runner", title: "Blade Runner 2049", type: "movie", year: 2017, rating: "R", duration: "2h 44m", match: 96,
    genres: ["Sci-Fi", "Thriller", "Drama"], image: image("photo-1519608487953-e999c86e7455"),
    description: "A young blade runner's discovery of a long-buried secret leads him on a search for Rick Deckard, a former blade runner missing for thirty years.",
    cast: "Ryan Gosling, Harrison Ford, Ana de Armas", director: "Denis Villeneuve"
  },
  {
    id: "the-revenant", title: "The Revenant", type: "movie", year: 2015, rating: "R", duration: "2h 36m", match: 94,
    genres: ["Adventure", "Drama", "Thriller"], image: image("photo-1472396961693-142e6e269027"),
    description: "Left for dead after a brutal bear attack, a frontiersman battles the elements and his own grief on an extraordinary journey of survival.",
    cast: "Leonardo DiCaprio, Tom Hardy, Domhnall Gleeson", director: "Alejandro G. Iñárritu"
  },
  {
    id: "queens-gambit", title: "The Queen's Gambit", type: "tv", year: 2020, rating: "TV-MA", duration: "Limited series", match: 98,
    genres: ["Drama"], image: image("photo-1519608487953-e999c86e7455"),
    description: "In a 1950s orphanage, a young girl discovers an astonishing talent for chess and begins a remarkable journey toward the world stage.",
    cast: "Anya Taylor-Joy, Bill Camp, Marielle Heller", director: "Scott Frank, Allan Scott"
  },
  {
    id: "the-martian", title: "The Martian", type: "movie", year: 2015, rating: "PG-13", duration: "2h 24m", match: 97,
    genres: ["Sci-Fi", "Adventure", "Drama"], image: image("photo-1509316785289-025f5b846b35"),
    description: "Stranded on Mars and presumed dead, an astronaut must rely on his ingenuity to survive while a global team races to bring him home.",
    cast: "Matt Damon, Jessica Chastain, Chiwetel Ejiofor", director: "Ridley Scott"
  },
  {
    id: "dark", title: "Dark", type: "tv", year: 2017, rating: "TV-MA", duration: "3 seasons", match: 96,
    genres: ["Sci-Fi", "Thriller", "Drama"], image: image("photo-1441974231531-c6227db76b6e"),
    description: "The disappearance of two children in a German town exposes a tangled mystery that spans four families and multiple generations.",
    cast: "Louis Hofmann, Lisa Vicari, Oliver Masucci", director: "Baran bo Odar, Jantje Friese"
  }
];

let saved;
try {
  const stored = JSON.parse(localStorage.getItem("cinema-my-list") || "[]");
  saved = new Set(Array.isArray(stored) ? stored.filter(id => typeof id === "string") : []);
} catch { saved = new Set(); }

let currentView = "home";
let currentGenre = "All";
let currentTitle = null;
let toastTimer;
let previousFocus;
const catalog = document.getElementById("catalog");
const dialog = document.getElementById("detailDialog");
const searchInput = document.getElementById("searchInput");
const icon = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;

function notify(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

function saveTitle(id) {
  const title = titles.find(t => t.id === id);
  if (!title) return;
  const wasSaved = saved.has(id);
  wasSaved ? saved.delete(id) : saved.add(id);
  let persisted = true;
  try { localStorage.setItem("cinema-my-list", JSON.stringify([...saved])); } catch { persisted = false; }
  notify(persisted ? (wasSaved ? `${title.title} removed from My List` : `${title.title} added to My List`) : "Browser storage is unavailable. Changes last only on this page.");
  document.querySelectorAll(`[data-save="${id}"]`).forEach(button => updateSaveButton(button, id));
  if (currentTitle?.id === id) updateSaveButton(document.getElementById("detailSave"), id);
  if (currentView === "list") render();
}

function updateSaveButton(button, id) {
  const isSaved = saved.has(id);
  button.innerHTML = icon(isSaved ? "check" : "plus");
  button.classList.toggle("saved", isSaved);
  button.setAttribute("aria-label", `${isSaved ? "Remove from" : "Add to"} My List`);
  button.setAttribute("aria-pressed", String(isSaved));
}

function cardMarkup(title, rank) {
  const art = `
    <div class="card-art" role="button" tabindex="0" data-detail="${title.id}" aria-label="View details for ${title.title}">
      <img src="${title.image}" alt="${title.title} — illustrative cinematic artwork" loading="lazy">
      <span class="card-n" aria-hidden="true">N</span>
      ${title.trending ? '<span class="card-badge">TOP<br>10</span>' : ""}
      <span class="card-title ${title.title.length > 16 ? "small-title" : ""}">${title.title}</span>
    </div>
    <div class="card-bottom">
      <div class="card-meta"><span class="match" title="Illustrative demo value, not a personalized recommendation">${title.match}% match</span><span class="rating-tag">${title.rating}</span><span>${title.year}</span></div>
      <button class="card-save ${saved.has(title.id) ? "saved" : ""}" data-save="${title.id}" aria-label="${saved.has(title.id) ? "Remove from" : "Add to"} My List" aria-pressed="${saved.has(title.id)}">${icon(saved.has(title.id) ? "check" : "plus")}</button>
    </div>`;
  return `<article class="movie-card ${rank ? "rank-card" : ""}">${rank ? `<span class="rank-number" aria-hidden="true">${rank}</span><div class="rank-content">${art}</div>` : art}</article>`;
}

function sectionMarkup(label, items, ranked = false, subtitle = "") {
  return `<section class="movie-section">
    <div class="section-heading"><h2>${label}</h2>${subtitle ? `<span>${subtitle}</span>` : ""}
      <div class="row-navigation"><button class="previous" data-scroll="-1" aria-label="Scroll ${label} left">${icon("chevron")}</button><button data-scroll="1" aria-label="Scroll ${label} right">${icon("chevron")}</button></div>
    </div>
    <div class="movie-row">${items.map((t, i) => cardMarkup(t, ranked ? i + 1 : null)).join("")}</div>
  </section>`;
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = currentView !== "home" || currentGenre !== "All" || query;
  document.body.classList.toggle("filtered", Boolean(filtered));
  const viewNames = { home: "Your next obsession", tv: "TV Shows", movies: "Movies", new: "New & Popular", list: "My List" };
  document.getElementById("viewTitle").textContent = query ? `Search results for “${searchInput.value.trim()}”` : viewNames[currentView];
  document.getElementById("viewSubtitle").textContent = currentView === "list" ? "All your favorites, in one place." : query ? "Find something worth watching." : "Stories worth staying in for.";
  document.querySelectorAll("[data-view]").forEach(button => {
    const active = button.dataset.view === currentView;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });

  const items = titles.filter(t => {
    const viewMatch = currentView === "tv" ? t.type === "tv" : currentView === "movies" ? t.type === "movie" : currentView === "new" ? t.trending : currentView === "list" ? saved.has(t.id) : true;
    const genreMatch = currentGenre === "All" || t.genres.includes(currentGenre);
    const queryMatch = !query || `${t.title} ${t.genres.join(" ")} ${t.cast} ${t.director}`.toLowerCase().includes(query);
    return viewMatch && genreMatch && queryMatch;
  });

  document.getElementById("emptyState").hidden = items.length > 0;
  if (!items.length) {
    const listEmpty = currentView === "list" && !query && currentGenre === "All";
    document.getElementById("emptyTitle").textContent = listEmpty ? "Your list starts here" : "No titles found";
    document.getElementById("emptyMessage").textContent = listEmpty ? "Tap the + on any title to save it for your next movie night." : "Try another title or choose a different genre.";
    catalog.innerHTML = "";
    return;
  }
  if (filtered) {
    const heading = query ? "Matching titles" : currentView === "list" ? "Saved for later" : currentGenre !== "All" ? `${currentGenre} picks` : currentView === "new" ? "Popular in this collection" : "Explore the collection";
    catalog.innerHTML = sectionMarkup(heading, items);
  } else {
    catalog.innerHTML =
      sectionMarkup("Trending Now", titles.filter(t => t.trending), false, "Curated demo picks") +
      sectionMarkup("Top 10 in This Collection", [titles[0], titles[2], titles[1], titles[5], titles[4], titles[3]], true) +
      sectionMarkup("Sci-Fi & Other Worlds", titles.filter(t => t.genres.includes("Sci-Fi")), false, "A little further from ordinary") +
      sectionMarkup("Critically Acclaimed", [titles[9], titles[8], titles[6], titles[3], titles[4], titles[7]], false, "Extraordinary, from start to finish");
  }
}

function openDetails(id) {
  const title = titles.find(t => t.id === id);
  if (!title) return;
  currentTitle = title;
  previousFocus = document.activeElement;
  document.getElementById("detailTitle").textContent = title.title;
  document.getElementById("detailArt").style.backgroundImage = `url("${title.image}")`;
  document.getElementById("detailDescription").textContent = title.description;
  document.getElementById("detailMeta").innerHTML = `<span class="match" title="Illustrative demo value">${title.match}% match</span><span>${title.year}</span><span class="rating-tag">${title.rating}</span><span>${title.duration}</span><span class="hd-tag">HD</span>`;
  document.getElementById("detailFacts").innerHTML = `<p><span>Cast:</span> ${title.cast}</p><p><span>${title.type === "tv" ? "Created by" : "Director"}:</span> ${title.director}</p><p><span>Genres:</span> ${title.genres.join(", ")}</p>`;
  const link = document.getElementById("trailerLink");
  link.href = `watch.html?title=${encodeURIComponent(title.id)}`;
  link.removeAttribute("target");
  link.innerHTML = `${icon("play")}Preview Trailer`;
  updateSaveButton(document.getElementById("detailSave"), id);
  document.body.classList.add("modal-open");
  dialog.showModal();
  document.getElementById("dialogClose").focus();
}

function setView(view) {
  currentView = view;
  searchInput.value = "";
  currentGenre = "All";
  syncGenres();
  closeMenus();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function syncGenres() {
  document.querySelectorAll("[data-genre]").forEach(button => {
    const active = button.dataset.genre === currentGenre;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function closeMenus() {
  document.getElementById("profileMenu").hidden = true;
  document.getElementById("notificationPanel").hidden = true;
  document.getElementById("profileToggle").setAttribute("aria-expanded", "false");
  document.getElementById("notificationToggle").setAttribute("aria-expanded", "false");
}

document.addEventListener("click", event => {
  const view = event.target.closest("[data-view]");
  if (view) setView(view.dataset.view);
  const genre = event.target.closest("[data-genre]");
  if (genre) {
    currentGenre = genre.dataset.genre;
    syncGenres();
    render();
  }
  const save = event.target.closest("[data-save]");
  if (save) saveTitle(save.dataset.save);
  const detail = event.target.closest("[data-detail]");
  if (detail) openDetails(detail.dataset.detail);
  const scroll = event.target.closest("[data-scroll]");
  if (scroll) {
    const row = scroll.closest(".movie-section").querySelector(".movie-row");
    row.scrollBy({ left: Number(scroll.dataset.scroll) * row.clientWidth * .85, behavior: "smooth" });
  }
  if (!event.target.closest(".header-right")) closeMenus();
  const brand = event.target.closest("a.brand");
  if (brand) { event.preventDefault(); setView("home"); }
});

catalog.addEventListener("keydown", event => {
  const card = event.target.closest("[data-detail]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openDetails(card.dataset.detail);
  }
});

document.getElementById("heroInfo").addEventListener("click", () => openDetails("interstellar"));
document.getElementById("heroPlay").addEventListener("click", () => {
  location.href = "watch.html?title=interstellar";
});
document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  if (previousFocus?.isConnected) previousFocus.focus();
});
document.getElementById("detailSave").addEventListener("click", () => {
  if (currentTitle) saveTitle(currentTitle.id);
});

document.getElementById("searchToggle").addEventListener("click", () => {
  const wrap = document.getElementById("searchWrap");
  const open = !wrap.classList.contains("open");
  wrap.classList.toggle("open", open);
  document.getElementById("searchToggle").setAttribute("aria-expanded", String(open));
  if (open) searchInput.focus();
  else { searchInput.value = ""; render(); }
});
searchInput.addEventListener("input", render);
searchInput.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    searchInput.value = "";
    document.getElementById("searchWrap").classList.remove("open");
    document.getElementById("searchToggle").setAttribute("aria-expanded", "false");
    document.getElementById("searchToggle").focus();
    render();
  }
});

function toggleMenu(buttonId, panelId) {
  const panel = document.getElementById(panelId);
  const open = panel.hidden;
  closeMenus();
  panel.hidden = !open;
  document.getElementById(buttonId).setAttribute("aria-expanded", String(open));
}
document.getElementById("profileToggle").addEventListener("click", () => toggleMenu("profileToggle", "profileMenu"));
document.getElementById("notificationToggle").addEventListener("click", () => toggleMenu("notificationToggle", "notificationPanel"));
document.getElementById("profileList").addEventListener("click", () => setView("list"));
document.getElementById("profileReset").addEventListener("click", () => {
  if (!window.confirm("Remove all saved titles from this browser?")) return;
  saved.clear();
  let persisted = true;
  try { localStorage.setItem("cinema-my-list", "[]"); } catch { persisted = false; }
  closeMenus();
  render();
  if (currentTitle) updateSaveButton(document.getElementById("detailSave"),currentTitle.id);
  notify(persisted ? "Your saved list has been cleared" : "Storage is unavailable. List cleared on this page only.");
});
document.getElementById("resetFilters").addEventListener("click", () => setView("home"));
document.getElementById("exploreButton").addEventListener("click", () => setView("movies"));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenus(); });
window.addEventListener("scroll", () => document.getElementById("header").classList.toggle("scrolled", window.scrollY > 35), { passive: true });
window.addEventListener("storage", event => {
  if (event.key === "cinema-my-list" || event.key === null) {
    try {
      const value = JSON.parse(localStorage.getItem("cinema-my-list") || "[]");
      saved = new Set(Array.isArray(value) ? value.filter(id => typeof id === "string") : []);
    } catch { saved = new Set(); }
    render();
    if (currentTitle) updateSaveButton(document.getElementById("detailSave"),currentTitle.id);
  }
});
render();
}