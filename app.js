/*
 * Multi-page enhancement.
 * The original script.js remains unchanged and runs only on the home page:
 * on secondary pages it is deliberately disabled below by the HTML loader
 * guard explained in the bootstrap section.
 */
(() => {
  "use strict";

  const page = document.body.dataset.page || "home";
  const routes = { home: "index.html", tv: "tv-shows.html", movies: "movies.html", new: "latest.html", list: "my-list.html" };
  const colors = { gold: "#d99b5c", blue: "#4296aa", purple: "#9374c8", green: "#72a57a", red: "#cf646a" };
  const keys = { list: "cinema-my-list", profile: "cinema-profile", history: "cinema-trailer-history" };
  const photo = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;
  const photos = {
    mountains: photo("photo-1464822759023-fed622ff2c3b"),
    sky: photo("photo-1519608487953-e999c86e7455"),
    desert: photo("photo-1509316785289-025f5b846b35"),
    city: photo("photo-1519501025264-65ba15a82390"),
    london: photo("photo-1513635269975-59663e0ac1ad"),
    forest: photo("photo-1441974231531-c6227db76b6e"),
    wild: photo("photo-1472396961693-142e6e269027"),
    cinema: photo("photo-1440404653325-ab127d49abc1")
  };

  const library = [
    { id:"interstellar", title:"Interstellar", type:"movie", year:2014, rating:"PG-13", length:"2h 49m", genres:["Sci-Fi","Adventure","Drama"], art:"mountains", cast:"Matthew McConaughey, Anne Hathaway, Jessica Chastain", creator:"Christopher Nolan", featured:true, video:"zSWdZVtXT7E", description:"With Earth becoming uninhabitable, a former pilot joins a team traveling through a wormhole in search of a new home for humanity." },
    { id:"stranger-things", title:"Stranger Things", type:"tv", year:2016, rating:"TV-14", length:"Series", genres:["Sci-Fi","Thriller","Drama"], art:"sky", cast:"Millie Bobby Brown, Winona Ryder, David Harbour", creator:"The Duffer Brothers", featured:true, description:"A boy’s disappearance draws a small town into secret experiments, supernatural forces, and a friendship with an extraordinary young girl." },
    { id:"dune", title:"Dune", type:"movie", year:2021, rating:"PG-13", length:"2h 35m", genres:["Sci-Fi","Adventure","Drama"], art:"desert", cast:"Timothée Chalamet, Rebecca Ferguson, Oscar Isaac", creator:"Denis Villeneuve", featured:true, description:"Paul Atreides travels to a desert planet where the fate of his family is entangled with a struggle for the universe’s most valuable resource." },
    { id:"the-dark-knight", title:"The Dark Knight", type:"movie", year:2008, rating:"PG-13", length:"2h 32m", genres:["Thriller","Drama","Action"], art:"city", cast:"Christian Bale, Heath Ledger, Aaron Eckhart", creator:"Christopher Nolan", featured:true, description:"Batman’s fight to protect Gotham becomes a test of his ideals when the Joker turns the city against itself." },
    { id:"the-crown", title:"The Crown", type:"tv", year:2016, rating:"TV-MA", length:"Series", genres:["Drama"], art:"london", cast:"Claire Foy, Olivia Colman, Imelda Staunton", creator:"Peter Morgan", featured:true, description:"The reign of Queen Elizabeth II unfolds through political upheaval, family tensions, and the private costs of public duty." },
    { id:"inception", title:"Inception", type:"movie", year:2010, rating:"PG-13", length:"2h 28m", genres:["Sci-Fi","Thriller","Action"], art:"city", cast:"Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page", creator:"Christopher Nolan", featured:true, description:"A thief who enters people’s dreams is offered a chance to reclaim his life, if he can accomplish the seemingly impossible: plant an idea." },
    { id:"our-planet", title:"Our Planet", type:"tv", year:2019, rating:"TV-PG", length:"Documentary series", genres:["Adventure","Documentary"], art:"forest", cast:"David Attenborough", creator:"Alastair Fothergill, Keith Scholey", description:"Explore remarkable habitats and the wildlife that depends on them, with narration by David Attenborough." },
    { id:"blade-runner", title:"Blade Runner 2049", type:"movie", year:2017, rating:"R", length:"2h 44m", genres:["Sci-Fi","Thriller","Drama"], art:"sky", cast:"Ryan Gosling, Harrison Ford, Ana de Armas", creator:"Denis Villeneuve", description:"A young blade runner uncovers a secret that leads him to search for Rick Deckard, who has been missing for decades." },
    { id:"the-revenant", title:"The Revenant", type:"movie", year:2015, rating:"R", length:"2h 36m", genres:["Adventure","Drama","Thriller"], art:"wild", cast:"Leonardo DiCaprio, Tom Hardy, Domhnall Gleeson", creator:"Alejandro G. Iñárritu", description:"Left for dead in the wilderness, a frontiersman confronts brutal weather, grief, and betrayal on a journey of survival." },
    { id:"queens-gambit", title:"The Queen's Gambit", type:"tv", year:2020, rating:"TV-MA", length:"Limited series", genres:["Drama"], art:"cinema", cast:"Anya Taylor-Joy, Bill Camp, Marielle Heller", creator:"Scott Frank, Allan Scott", description:"An orphaned chess prodigy rises through the competitive world of chess while struggling with addiction and isolation." },
    { id:"the-martian", title:"The Martian", type:"movie", year:2015, rating:"PG-13", length:"2h 24m", genres:["Sci-Fi","Adventure","Drama"], art:"desert", cast:"Matt Damon, Jessica Chastain, Chiwetel Ejiofor", creator:"Ridley Scott", description:"An astronaut stranded on Mars uses science, ingenuity, and determination to survive while Earth works to bring him home." },
    { id:"dark", title:"Dark", type:"tv", year:2017, rating:"TV-MA", length:"Series", genres:["Sci-Fi","Thriller","Drama"], art:"forest", cast:"Louis Hofmann, Lisa Vicari, Oliver Masucci", creator:"Baran bo Odar, Jantje Friese", description:"Missing children expose a web of secrets linking four families across generations in a German town." },
    { id:"arrival", title:"Arrival", type:"movie", year:2016, rating:"PG-13", length:"1h 56m", genres:["Sci-Fi","Drama"], art:"mountains", cast:"Amy Adams, Jeremy Renner, Forest Whitaker", creator:"Denis Villeneuve", description:"A linguist attempts to communicate with mysterious visitors as world leaders struggle to understand their intentions." },
    { id:"oppenheimer", title:"Oppenheimer", type:"movie", year:2023, rating:"R", length:"3h", genres:["Drama","Thriller"], art:"desert", cast:"Cillian Murphy, Emily Blunt, Robert Downey Jr.", creator:"Christopher Nolan", featured:true, description:"The story of J. Robert Oppenheimer and the Manhattan Project explores scientific ambition, political scrutiny, and the consequences of the atomic bomb." },
    { id:"dune-part-two", title:"Dune: Part Two", type:"movie", year:2024, rating:"PG-13", length:"2h 46m", genres:["Sci-Fi","Adventure","Drama"], art:"desert", cast:"Timothée Chalamet, Zendaya, Rebecca Ferguson", creator:"Denis Villeneuve", featured:true, description:"Paul Atreides joins the Fremen and faces a choice between love and the future he foresees for the universe." },
    { id:"breaking-bad", title:"Breaking Bad", type:"tv", year:2008, rating:"TV-MA", length:"Series", genres:["Drama","Thriller","Crime"], art:"desert", cast:"Bryan Cranston, Aaron Paul, Anna Gunn", creator:"Vince Gilligan", description:"A chemistry teacher’s cancer diagnosis leads him into the drug trade, transforming his life and the lives of everyone around him." },
    { id:"better-call-saul", title:"Better Call Saul", type:"tv", year:2015, rating:"TV-MA", length:"Series", genres:["Drama","Crime"], art:"city", cast:"Bob Odenkirk, Rhea Seehorn, Jonathan Banks", creator:"Vince Gilligan, Peter Gould", description:"Struggling lawyer Jimmy McGill navigates ambition, loyalty, and ethical compromise on his path to becoming Saul Goodman." },
    { id:"sherlock", title:"Sherlock", type:"tv", year:2010, rating:"TV-14", length:"Series", genres:["Thriller","Drama","Crime"], art:"london", cast:"Benedict Cumberbatch, Martin Freeman", creator:"Mark Gatiss, Steven Moffat", description:"Sherlock Holmes and Dr. Watson investigate intricate crimes in a modern-day London adaptation of the classic detective stories." },
    { id:"black-mirror", title:"Black Mirror", type:"tv", year:2011, rating:"TV-MA", length:"Anthology series", genres:["Sci-Fi","Thriller","Drama"], art:"sky", cast:"Ensemble cast", creator:"Charlie Brooker", featured:true, description:"Standalone stories explore the unsettling intersections of technology, human behavior, and the near future." },
    { id:"the-prestige", title:"The Prestige", type:"movie", year:2006, rating:"PG-13", length:"2h 10m", genres:["Thriller","Drama"], art:"cinema", cast:"Hugh Jackman, Christian Bale, Michael Caine", creator:"Christopher Nolan", description:"Two rival magicians in Victorian London become consumed by a competition that demands increasingly dangerous sacrifices." },
    { id:"gravity", title:"Gravity", type:"movie", year:2013, rating:"PG-13", length:"1h 31m", genres:["Sci-Fi","Thriller","Adventure"], art:"sky", cast:"Sandra Bullock, George Clooney", creator:"Alfonso Cuarón", description:"After a disaster destroys their shuttle, two astronauts are left drifting in space with little hope of rescue." },
    { id:"1917", title:"1917", type:"movie", year:2019, rating:"R", length:"1h 59m", genres:["Drama","Thriller"], art:"wild", cast:"George MacKay, Dean-Charles Chapman", creator:"Sam Mendes", description:"Two British soldiers cross enemy territory to deliver a message that could prevent a devastating attack." },
    { id:"parasite", title:"Parasite", type:"movie", year:2019, rating:"R", length:"2h 12m", genres:["Drama","Thriller"], art:"city", cast:"Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong", creator:"Bong Joon Ho", description:"A struggling family gains employment in a wealthy household, setting off an unpredictable collision of class, deception, and desperation." },
    { id:"severance", title:"Severance", type:"tv", year:2022, rating:"TV-MA", length:"Series", genres:["Sci-Fi","Thriller","Drama"], art:"mountains", cast:"Adam Scott, Britt Lower, Patricia Arquette", creator:"Dan Erickson", featured:true, description:"Employees whose work memories are separated from their personal lives begin to question the true nature of their employer." }
  ];

  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  const read = (key, fallback) => {
    try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); }
    catch { return fallback; }
  };
  let volatileList = null;
  let volatileProfile = null;
  const rawProfile = read(keys.profile, {});
  let profile = normalizeProfile(rawProfile);
  let timer;
  let selectedGenre = "All";
  let activeDetail = null;
  let detailFocus = null;
  let confirmationAction = null;
  let confirmationFocus = null;

  function normalizeProfile(value) {
    const p = value && typeof value === "object" ? value : {};
    return { name:typeof p.name === "string" && p.name.trim() ? p.name.trim().slice(0,30) : "Movie lover", color:colors[p.color] ? p.color : "gold", compact:p.compact === true, reduceMotion:p.reduceMotion === true };
  }
  function getList() {
    const value = volatileList ?? read(keys.list, []);
    return Array.isArray(value) ? [...new Set(value.filter(id => library.some(t => t.id === id)))] : [];
  }
  function persist(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }
  function setList(value) {
    volatileList = value;
    const ok = persist(keys.list, value);
    if (!ok) toast("Browser storage is unavailable. Changes last only on this page.");
    syncSaved();
    return ok;
  }
  function toast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("visible");
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove("visible"), 3200);
  }
  function applyProfile() {
    document.body.classList.toggle("reduce-motion", profile.reduceMotion);
    document.querySelectorAll(".profile-name").forEach(el => el.textContent = profile.name);
    document.querySelectorAll(".header .avatar").forEach(el => el.style.background = colors[profile.color]);
  }
  function watchUrl(id) { return `watch.html?title=${encodeURIComponent(id)}`; }
  function youtubeUrl(t) { return t.video ? `https://www.youtube.com/watch?v=${t.video}` : `https://www.youtube.com/results?search_query=${encodeURIComponent(t.title + " " + t.year + " official trailer")}`; }

  // The home retains its existing renderer and dialogs. Navigation now opens
  // actual pages, with capture listeners taking precedence over the old buttons.
  if (page === "home") {
    applyProfile();
    document.addEventListener("click", event => {
      const view = event.target.closest("[data-view]");
      const brand = event.target.closest("a.brand");
      const explore = event.target.closest("#exploreButton");
      const profileList = event.target.closest("#profileList");
      const heroPlay = event.target.closest("#heroPlay");
      const trailer = event.target.closest("#trailerLink");
      if (view || brand || explore || profileList || heroPlay || trailer) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (heroPlay) location.href = watchUrl("interstellar");
        else if (trailer) {
          const title = library.find(t => t.title === document.getElementById("detailTitle").textContent);
          location.href = watchUrl(title?.id || "interstellar");
        } else location.href = routes[view?.dataset.view || (explore ? "movies" : profileList ? "list" : "home")];
      }
    }, true);
    return;
  }

  buildShell();
  applyProfile();
  bindShared();
  if (["movies","tv","new","list"].includes(page)) setupCollection();
  if (page === "account") setupAccount();
  if (page === "help") setupHelp();
  if (page === "watch") setupWatch();

  function buildShell() {
    const navItems = [["home","Home"],["tv","TV Shows"],["movies","Movies"],["new","New & Popular"],["list","My List"]];
    document.getElementById("siteHeader").innerHTML = `
      <header class="header scrolled" id="header">
        <a class="brand" href="index.html" aria-label="Netflix demo home">NETFLIX</a>
        <nav class="desktop-nav" aria-label="Main navigation">${navItems.map(([key,label]) => `<a class="nav-link ${page === key ? "active" : ""}" data-page-link="${key}" href="${routes[key]}" ${page === key ? 'aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
        <div class="header-right">
          <a class="site-search-link" href="movies.html?focus=search" aria-label="Search the movie collection">⌕ Search</a>
          <button class="profile-button" id="profileToggle" aria-label="Open profile menu" aria-controls="profileMenu" aria-expanded="false"><span class="avatar"><span></span></span><span class="profile-arrow"></span></button>
          <div class="profile-menu" id="profileMenu" hidden><span class="profile-name">Movie lover</span><a class="profile-page-link" href="my-list.html">My List <span>→</span></a><a class="profile-page-link" href="account.html">Manage profile <span>→</span></a><a class="profile-page-link" href="help.html">Help & about <span>→</span></a><p>Independent browsing demo</p></div>
        </div>
      </header>`;
    document.getElementById("siteFooter").innerHTML = `
      <footer><a class="brand footer-brand" href="index.html">NETFLIX</a><p>A little less scrolling. A lot more storytelling.</p>
      <div class="page-footer-links"><a href="movies.html">Movies</a><a href="tv-shows.html">TV Shows</a><a href="latest.html">New & Popular</a><a href="my-list.html">My List</a><a href="account.html">Profile settings</a><a href="help.html">Help & about</a></div>
      <div class="footer-bottom"><span>Independent UI demo. Not affiliated with Netflix. Illustrative artwork; trailers only, not full films.</span><span>Made for movie nights.</span></div></footer>
      <nav class="mobile-nav" aria-label="Mobile navigation">${[["home","⌂","Home"],["tv","▣","TV Shows"],["movies","▷","Movies"],["list","＋","My List"],["account","☺","Profile"]].map(([key,symbol,label]) => `<a href="${routes[key] || "account.html"}" class="${page === key ? "active" : ""}" ${page === key ? 'aria-current="page"' : ""}><span aria-hidden="true">${symbol}</span>${label}</a>`).join("")}</nav>`;
    document.getElementById("siteDialogs").innerHTML = `
      <dialog class="detail-dialog" id="pageDetail" aria-labelledby="pageDetailTitle">
        <div class="detail-art" id="pageDetailArt"><button class="dialog-close icon-button" id="pageDetailClose" aria-label="Close details">✕</button><div class="detail-art-content"><span class="original-label"><span class="netflix-n">N</span><span>COLLECTION PICK</span></span><h2 id="pageDetailTitle"></h2></div></div>
        <div class="detail-body"><div class="detail-actions"><a class="button button-white" id="pageTrailer">▶ Preview trailer</a><button class="round-button" id="pageDetailSave" aria-label="Add to My List">＋</button></div><div class="detail-columns"><div><div class="detail-meta" id="pageDetailMeta"></div><p class="detail-description" id="pageDetailDescription"></p></div><div class="detail-facts" id="pageDetailFacts"></div></div><div class="trailer-note">Illustrative artwork. Trailers only; availability may vary. No full films or episodes.</div></div>
      </dialog>
      <dialog class="confirm-dialog" id="confirmDialog" aria-labelledby="confirmTitle" aria-describedby="confirmCopy"><h2 id="confirmTitle"></h2><p id="confirmCopy"></p><div class="confirm-actions"><button class="quiet-button" id="confirmCancel">Cancel</button><button class="button button-red" id="confirmProceed">Confirm</button></div></dialog>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  }

  function bindShared() {
    const toggle = document.getElementById("profileToggle");
    const menu = document.getElementById("profileMenu");
    toggle.addEventListener("click", () => {
      menu.hidden = !menu.hidden;
      toggle.setAttribute("aria-expanded", String(!menu.hidden));
    });
    document.addEventListener("click", event => {
      if (!event.target.closest(".header-right")) {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded","false");
      }
      const detail = event.target.closest("[data-open]");
      if (detail) openDetail(detail.dataset.open);
      const save = event.target.closest("[data-page-save]");
      if (save) toggleSaved(save.dataset.pageSave);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !menu.hidden) {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded","false");
        toggle.focus();
      }
    });
    const modal = document.getElementById("pageDetail");
    document.getElementById("pageDetailClose").addEventListener("click", () => modal.close());
    modal.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      if (detailFocus?.isConnected) detailFocus.focus();
      else if (document.getElementById("collectionSearch")) document.getElementById("collectionSearch").focus();
    });
    document.getElementById("pageDetailSave").addEventListener("click", () => {
      if (activeDetail) toggleSaved(activeDetail.id);
    });
    const confirm = document.getElementById("confirmDialog");
    document.getElementById("confirmCancel").addEventListener("click", () => confirm.close());
    document.getElementById("confirmProceed").addEventListener("click", () => {
      const action = confirmationAction;
      confirm.close();
      if (action) action();
    });
    confirm.addEventListener("close", () => {
      confirmationAction = null;
      document.body.classList.remove("modal-open");
      if (confirmationFocus?.isConnected) confirmationFocus.focus();
    });
    [modal,confirm].forEach(el => el.addEventListener("click", event => {
      if (event.target !== el) return;
      const r = el.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) el.close();
    }));
    window.addEventListener("storage", event => {
      if (event.key === keys.list || event.key === null) {
        volatileList = null;
        if (document.getElementById("collectionGrid")) renderCollection();
        syncSaved();
      }
      if (event.key === keys.profile || event.key === null) {
        profile = normalizeProfile(read(keys.profile,{}));
        applyProfile();
      }
    });
  }

  function ask(title, copy, label, action) {
    confirmationFocus = document.activeElement;
    confirmationAction = action;
    document.getElementById("confirmTitle").textContent = title;
    document.getElementById("confirmCopy").textContent = copy;
    document.getElementById("confirmProceed").textContent = label;
    document.body.classList.add("modal-open");
    document.getElementById("confirmDialog").showModal();
    document.getElementById("confirmCancel").focus();
  }
  function toggleSaved(id) {
    const t = library.find(item => item.id === id);
    if (!t) return;
    const list = getList();
    const exists = list.includes(id);
    const ok = setList(exists ? list.filter(item => item !== id) : [...list,id]);
    if (ok) toast(`${t.title} ${exists ? "removed from" : "added to"} My List`);
    if (page === "list") renderCollection();
  }
  function syncSaved() {
    const list = getList();
    document.querySelectorAll("[data-page-save]").forEach(button => {
      const saved = list.includes(button.dataset.pageSave);
      button.textContent = saved ? "✓" : "＋";
      button.setAttribute("aria-pressed", String(saved));
      const t = library.find(t => t.id === button.dataset.pageSave);
      button.setAttribute("aria-label",`${saved ? "Remove" : "Add"} ${t?.title || "title"} ${saved ? "from" : "to"} My List`);
    });
    if (activeDetail) {
      const button = document.getElementById("pageDetailSave");
      const exists = list.includes(activeDetail.id);
      button.textContent = exists ? "✓" : "＋";
      button.setAttribute("aria-pressed",String(exists));
      button.setAttribute("aria-label",`${exists ? "Remove from" : "Add to"} My List`);
    }
    const watchSave = document.getElementById("watchSave");
    if (watchSave?.dataset.title) {
      const exists = list.includes(watchSave.dataset.title);
      watchSave.textContent = exists ? "✓ In My List" : "＋ My List";
      watchSave.setAttribute("aria-pressed",String(exists));
      watchSave.setAttribute("aria-label",exists ? "Remove from My List" : "Add to My List");
    }
    const count = document.getElementById("savedCount");
    if (count) count.textContent = `${list.length} ${list.length === 1 ? "title" : "titles"} →`;
    const clear = document.getElementById("clearListButton");
    if (clear) clear.disabled = list.length === 0;
  }
  function tile(t) {
    const saved = getList().includes(t.id);
    return `<article class="collection-tile"><button class="tile-open" data-open="${t.id}" aria-label="View details for ${esc(t.title)}"><img src="${photos[t.art]}" alt="" loading="lazy"><span class="tile-letter" aria-hidden="true">N</span><span class="tile-title">${esc(t.title)}</span><span class="tile-play" aria-hidden="true">▶</span></button><div class="tile-info"><div><h3>${esc(t.title)}</h3><div class="tile-meta"><span>${t.year}</span><span class="rating-tag">${t.rating}</span><span>${t.type === "tv" ? "Series" : t.length}</span></div></div><button class="tile-save" data-page-save="${t.id}" aria-label="${saved ? "Remove" : "Add"} ${esc(t.title)} ${saved ? "from" : "to"} My List" aria-pressed="${saved}">${saved ? "✓" : "＋"}</button></div></article>`;
  }
  function openDetail(id) {
    const t = library.find(item => item.id === id);
    if (!t) return;
    activeDetail = t;
    detailFocus = document.activeElement;
    document.getElementById("pageDetailTitle").textContent = t.title;
    document.getElementById("pageDetailArt").style.backgroundImage = `url("${photos[t.art]}")`;
    document.getElementById("pageDetailDescription").textContent = t.description;
    document.getElementById("pageDetailMeta").innerHTML = `<span>${t.year}</span><span class="rating-tag">${t.rating}</span><span>${t.length}</span><span class="hd-tag">TRAILER</span>`;
    document.getElementById("pageDetailFacts").innerHTML = `<p><span>Cast:</span> ${esc(t.cast)}</p><p><span>${t.type === "tv" ? "Created by" : "Director"}:</span> ${esc(t.creator)}</p><p><span>Genres:</span> ${t.genres.join(", ")}</p>`;
    document.getElementById("pageTrailer").href = watchUrl(t.id);
    syncSaved();
    document.body.classList.add("modal-open");
    document.getElementById("pageDetail").showModal();
    document.getElementById("pageDetailClose").focus();
  }

  function setupCollection() {
    const params = new URLSearchParams(location.search);
    document.getElementById("collectionSearch").value = params.get("q") || "";
    document.getElementById("collectionGrid").classList.toggle("compact",profile.compact);
    document.getElementById("layoutToggle").setAttribute("aria-pressed",String(profile.compact));
    document.getElementById("layoutToggle").setAttribute("aria-label",profile.compact ? "Switch to comfortable layout" : "Switch to compact layout");
    const genres = ["All",...new Set(baseCollection().flatMap(t => t.genres))];
    if (genres.includes(params.get("genre"))) selectedGenre = params.get("genre");
    document.getElementById("collectionGenres").innerHTML = genres.map(genre => `<button class="genre-pill ${genre === selectedGenre ? "active" : ""}" data-collection-genre="${genre}" aria-pressed="${genre === selectedGenre}">${genre === "All" ? "All genres" : genre}</button>`).join("");
    document.getElementById("collectionGenres").addEventListener("click", event => {
      const button = event.target.closest("[data-collection-genre]");
      if (!button) return;
      selectedGenre = button.dataset.collectionGenre;
      document.querySelectorAll("[data-collection-genre]").forEach(el => {
        el.classList.toggle("active",el.dataset.collectionGenre === selectedGenre);
        el.setAttribute("aria-pressed",String(el.dataset.collectionGenre === selectedGenre));
      });
      renderCollection();
      syncQuery();
    });
    document.getElementById("collectionSearch").addEventListener("input", () => { renderCollection(); syncQuery(); });
    document.getElementById("sortSelect").addEventListener("change",renderCollection);
    document.getElementById("layoutToggle").addEventListener("click", () => {
      const grid = document.getElementById("collectionGrid");
      const compact = grid.classList.toggle("compact");
      const button = document.getElementById("layoutToggle");
      button.setAttribute("aria-pressed",String(compact));
      button.setAttribute("aria-label",compact ? "Switch to comfortable layout" : "Switch to compact layout");
      profile.compact = compact;
      persist(keys.profile,profile);
    });
    document.getElementById("clearFilters").addEventListener("click", () => {
      selectedGenre = "All";
      document.getElementById("collectionSearch").value = "";
      document.getElementById("sortSelect").value = "featured";
      document.querySelectorAll("[data-collection-genre]").forEach(el => {
        el.classList.toggle("active",el.dataset.collectionGenre === "All");
        el.setAttribute("aria-pressed",String(el.dataset.collectionGenre === "All"));
      });
      renderCollection();
      syncQuery();
      document.getElementById("collectionSearch").focus();
    });
    const clear = document.getElementById("clearListButton");
    if (clear) clear.addEventListener("click", () => ask("Clear your list?", "All saved titles will be removed from this browser. You can add them again whenever you like.", "Clear list", () => {
      const ok = setList([]);
      renderCollection();
      if (ok) toast("Your list has been cleared");
    }));
    const spotlight = document.getElementById("featuredSpotlight");
    if (spotlight) {
      const t = library.find(t => t.id === (page === "tv" ? "stranger-things" : page === "new" ? "dune-part-two" : "interstellar"));
      spotlight.innerHTML = `<section class="page-spotlight" aria-label="Featured title"><div class="spotlight-background" style="background-image:url('${photos[t.art]}')"></div><div class="spotlight-copy"><span class="eyebrow">FEATURED ${t.type === "tv" ? "SERIES" : "MOVIE"}</span><h2>${esc(t.title)}</h2><p>${esc(t.description)}</p><div class="spotlight-actions"><a class="button button-white" href="${watchUrl(t.id)}">▶ Preview trailer</a><button class="button button-glass" data-open="${t.id}">ⓘ More info</button></div></div><span class="spotlight-tag">CURATED FOR MOVIE NIGHTS</span></section>`;
    }
    renderCollection();
    if (params.get("focus") === "search") document.getElementById("collectionSearch").focus();
  }
  function baseCollection() {
    if (page === "list") return getList().slice().reverse().map(id => library.find(t => t.id === id)).filter(Boolean);
    return library.filter(t => page === "tv" ? t.type === "tv" : page === "movies" ? t.type === "movie" : t.featured);
  }
  function syncQuery() {
    const params = new URLSearchParams();
    const query = document.getElementById("collectionSearch").value.trim();
    if (query) params.set("q",query);
    if (selectedGenre !== "All") params.set("genre",selectedGenre);
    try { history.replaceState(null,"",location.pathname + (params.size ? `?${params}` : "")); } catch {}
  }
  function renderCollection() {
    const query = document.getElementById("collectionSearch").value.trim().toLowerCase();
    let items = baseCollection().filter(t => (selectedGenre === "All" || t.genres.includes(selectedGenre)) && (!query || `${t.title} ${t.cast} ${t.creator} ${t.genres.join(" ")}`.toLowerCase().includes(query)));
    const sort = document.getElementById("sortSelect").value;
    if (sort === "az") items.sort((a,b) => a.title.localeCompare(b.title));
    if (sort === "newest") items.sort((a,b) => b.year-a.year);
    if (sort === "oldest") items.sort((a,b) => a.year-b.year);
    document.getElementById("collectionGrid").innerHTML = items.map(tile).join("");
    document.getElementById("resultCount").textContent = `${items.length} ${items.length === 1 ? "title" : "titles"}`;
    document.getElementById("collectionEmpty").hidden = items.length !== 0;
    if (page === "list") {
      const empty = getList().length === 0;
      document.getElementById("listEmptyTitle").textContent = empty ? "Your next movie night starts here" : "No matching saved titles";
      document.getElementById("listEmptyCopy").textContent = empty ? "Add movies and shows with the + button. They’ll be waiting right here." : "Try a different search or reset your filters.";
      document.getElementById("emptyExplore").hidden = !empty;
      document.getElementById("clearFilters").hidden = empty;
    }
    syncSaved();
  }

  function setupAccount() {
    const form = document.getElementById("profileForm");
    function fillForm() {
      document.getElementById("profileName").value = profile.name;
      form.elements.color.value = profile.color;
      document.getElementById("compactPreference").checked = profile.compact;
      document.getElementById("motionPreference").checked = profile.reduceMotion;
      preview();
    }
    function preview() {
      document.getElementById("profilePreviewName").textContent = document.getElementById("profileName").value.trim() || "Movie lover";
      document.getElementById("avatarPreview").style.background = colors[form.elements.color.value] || colors.gold;
      document.getElementById("settingsStatus").textContent = "";
    }
    fillForm();
    syncSaved();
    form.addEventListener("input",preview);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("profileName").value.trim();
      if (!name) {
        document.getElementById("profileName").setCustomValidity("Enter a profile name.");
        document.getElementById("profileName").reportValidity();
        return;
      }
      profile = normalizeProfile({ name, color:form.elements.color.value, compact:document.getElementById("compactPreference").checked, reduceMotion:document.getElementById("motionPreference").checked });
      volatileProfile = profile;
      const ok = persist(keys.profile,profile);
      applyProfile();
      document.getElementById("settingsStatus").textContent = ok ? "Changes saved." : "Applied on this page only. Browser storage is unavailable.";
      toast(ok ? "Your profile has been updated" : "Browser storage is unavailable. Profile applied on this page only.");
    });
    document.getElementById("profileName").addEventListener("input", () => document.getElementById("profileName").setCustomValidity(""));
    document.getElementById("discardChanges").addEventListener("click", () => { fillForm(); toast("Unsaved changes discarded"); });
    document.getElementById("exportData").addEventListener("click", () => {
      const data = { demo:"Independent Netflix-inspired browsing UI", exportedAt:new Date().toISOString(), profile:volatileProfile || profile, savedTitles:getList(), recentTrailers:read(keys.history,[]) };
      const url = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{ type:"application/json" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "movie-night-data.json";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url),1000);
      toast("Your data export is ready");
    });
    document.getElementById("resetData").addEventListener("click", () => ask("Reset local data?", "This removes your profile preferences, saved titles, and recent trailer history from this browser. This cannot be undone.", "Reset data", () => {
      let ok = true;
      try { Object.values(keys).forEach(key => localStorage.removeItem(key)); } catch { ok = false; }
      volatileList = [];
      volatileProfile = null;
      profile = normalizeProfile({});
      applyProfile();
      fillForm();
      syncSaved();
      toast(ok ? "Local demo data has been reset" : "Storage is unavailable. Data reset on this page only.");
    }));
  }
  function setupHelp() {
    const search = document.getElementById("helpSearch");
    search.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      let count = 0;
      document.querySelectorAll(".faq-item").forEach(el => {
        const match = el.textContent.toLowerCase().includes(query);
        el.hidden = !match;
        if (match) count++;
      });
      document.getElementById("helpEmpty").hidden = count !== 0;
      document.getElementById("helpCount").textContent = `${count} matching help topics`;
    });
  }
  function setupWatch() {
    const id = new URLSearchParams(location.search).get("title") || "interstellar";
    const t = library.find(item => item.id === id);
    if (!t) {
      document.title = "Title not found — Netflix UI Demo";
      document.getElementById("playerStage").innerHTML = `<div class="player-prompt"><h1 class="player-title">Title not found</h1><p>This title isn’t in the demo collection.</p><a class="button button-white" href="movies.html">Explore movies</a></div>`;
      document.getElementById("watchTitle").textContent = "Let’s find something else";
      document.getElementById("watchDescription").textContent = "Choose a title from the collection to preview its trailer.";
      document.getElementById("watchSave").hidden = true;
      document.getElementById("youtubeFallback").hidden = true;
      document.getElementById("relatedGrid").innerHTML = library.filter(t => t.type === "movie").slice(0,4).map(tile).join("");
      return;
    }
    document.title = `${t.title} — Trailer Preview`;
    const route = t.type === "tv" ? "tv-shows.html" : "movies.html";
    document.getElementById("watchBack").href = route;
    document.getElementById("relatedExplore").href = route;
    document.getElementById("watchTitle").textContent = t.title;
    document.getElementById("watchDescription").textContent = t.description;
    document.getElementById("watchMeta").innerHTML = `<span>${t.year}</span><span class="rating-tag">${t.rating}</span><span>${t.length}</span><span>${t.genres.join(" · ")}</span>`;
    document.getElementById("watchFacts").innerHTML = `<p><span>Cast:</span> ${esc(t.cast)}</p><p><span>${t.type === "tv" ? "Created by" : "Director"}:</span> ${esc(t.creator)}</p>`;
    const save = document.getElementById("watchSave");
    save.dataset.title = t.id;
    save.addEventListener("click", () => toggleSaved(t.id));
    const stage = document.getElementById("playerStage");
    stage.style.backgroundImage = `url("${photos[t.art]}")`;
    const yt = youtubeUrl(t);
    const fallback = document.getElementById("youtubeFallback");
    fallback.href = yt;
    fallback.textContent = t.video ? "Open on YouTube ↗" : "Find trailer on YouTube ↗";
    stage.innerHTML = `<div class="player-prompt"><h2 class="player-title">${esc(t.title)}</h2>${t.video ? `<button class="player-start" id="startTrailer" aria-label="Play ${esc(t.title)} trailer">▶</button><p>Play the official trailer</p><small>Clicking play loads YouTube’s embedded player. Playback and availability are controlled by YouTube.</small>` : `<p>Discover the official trailer on YouTube.</p><a class="button button-white" href="${yt}" target="_blank" rel="noopener noreferrer" id="findWatchTrailer">▶ Find trailer</a><small>A verified embedded trailer isn’t configured for this title. This opens a YouTube search, not a full movie or episode.</small>`}</div>`;
    function record() {
      const previous = read(keys.history,[]);
      const historyItems = Array.isArray(previous) ? previous.filter(item => item && item.id !== t.id) : [];
      persist(keys.history,[{ id:t.id, title:t.title, openedAt:new Date().toISOString() },...historyItems].slice(0,20));
    }
    if (t.video) document.getElementById("startTrailer").addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${t.video}?autoplay=1&rel=0`;
      iframe.title = `${t.title} official trailer`;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      stage.replaceChildren(iframe);
      record();
      iframe.focus();
    });
    else document.getElementById("findWatchTrailer").addEventListener("click",record);
    fallback.addEventListener("click",record);
    const related = library.filter(item => item.id !== t.id).map(item => ({ item, score:item.genres.filter(g => t.genres.includes(g)).length + (item.type === t.type ? 1 : 0) })).sort((a,b) => b.score-a.score).slice(0,4).map(value => value.item);
    document.getElementById("relatedGrid").innerHTML = related.map(tile).join("");
    syncSaved();
  }
})();