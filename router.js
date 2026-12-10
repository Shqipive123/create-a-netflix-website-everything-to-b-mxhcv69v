/*
 * Static-host-safe routing.
 * Every destination uses the existing entry document:
 * index.html?page=movies, index.html?page=watch&title=interstellar, etc.
 * No server rewrites, HTML fetches, or separate page deployment required.
 * Run before script.js and app.js so the correct page DOM exists at startup.
 */
(() => {
  "use strict";

  const files = {
    "index.html": "home",
    "movies.html": "movies",
    "tv-shows.html": "tv",
    "latest.html": "new",
    "my-list.html": "list",
    "account.html": "account",
    "help.html": "help",
    "watch.html": "watch"
  };
  const validPages = new Set(Object.values(files));
  const entry = new URL("index.html", location.href);
  entry.search = "";
  entry.hash = "";

  function destination(page, params = new URLSearchParams(), hash = "") {
    const url = new URL(entry.href);
    url.search = params.toString();
    if (page !== "home") url.searchParams.set("page", page);
    else url.searchParams.delete("page");
    url.hash = hash;
    return url.href;
  }

  function internalDestination(href) {
    if (!href || href.startsWith("#")) return null;
    let url;
    try { url = new URL(href, location.href); } catch { return null; }
    if (url.origin !== location.origin) return null;
    const filename = url.pathname.split("/").pop();
    if (!Object.prototype.hasOwnProperty.call(files, filename)) return null;
    const requested = url.searchParams.get("page");
    const page = filename === "index.html" && validPages.has(requested)
      ? requested : files[filename];
    return destination(page, url.searchParams, url.hash);
  }

  const requestedPage = new URLSearchParams(location.search).get("page") || "home";
  const page = validPages.has(requestedPage) ? requestedPage : "home";
  document.body.dataset.page = page;

  const collectionCopy = {
    movies: ["YOUR FRONT-ROW SEAT", "Movies", "Big ideas. Unforgettable characters. Find your next movie night."],
    tv: ["JUST ONE MORE EPISODE", "TV Shows", "Meet your next obsession. Worlds worth returning to, episode after episode."],
    new: ["DISCOVER SOMETHING GREAT", "New & Popular", "Standout releases and conversation starters from this curated collection."],
    list: ["YOUR PERSONAL COLLECTION", "My List", "Less searching, more watching. All your next favorites, in one place."]
  };

  function collectionTemplate(key) {
    const [eyebrow, title, copy] = collectionCopy[key];
    const isList = key === "list";
    return `
      <section class="collection-intro ${isList ? "list-intro" : ""}">
        <div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${copy}</p>
        ${isList ? '<span class="intro-note">Saved on this browser when local storage is available.</span>' : ""}
        ${key === "new" ? '<span class="intro-note">Curated demo selections, not live Netflix rankings.</span>' : ""}</div>
        ${isList ? '<button class="quiet-button" id="clearListButton">Clear my list</button>' : ""}
      </section>
      ${isList ? "" : '<div id="featuredSpotlight"></div>'}
      <section class="collection-controls" aria-label="Filter collection">
        <div class="collection-search"><span aria-hidden="true">⌕</span>
          <input id="collectionSearch" type="search" placeholder="Search titles, genres, or cast" aria-label="Search ${title}">
        </div>
        <div class="select-wrap"><label for="sortSelect">Sort by</label>
          <select id="sortSelect">
            <option value="featured">${isList ? "Recently saved" : "Featured"}</option>
            <option value="newest">Release year: newest</option>
            <option value="oldest">Release year: oldest</option>
            <option value="az">Title: A–Z</option>
          </select>
        </div>
        <button class="layout-toggle" id="layoutToggle" aria-label="Switch to compact layout" aria-pressed="false">▦ <span>Compact view</span></button>
      </section>
      <div class="collection-genres" id="collectionGenres" aria-label="Genres"></div>
      <div class="results-heading"><h2 id="resultsHeading">${isList ? "Saved for later" : "Explore the collection"}</h2><span id="resultCount" role="status" aria-live="polite"></span></div>
      <div class="collection-grid" id="collectionGrid"></div>
      <section class="collection-empty" id="collectionEmpty" hidden>
        <span class="empty-symbol" aria-hidden="true">${isList ? "＋" : "⌕"}</span>
        <h2 id="listEmptyTitle">No matching titles</h2>
        <p id="listEmptyCopy">Try another search or reset your filters.</p>
        <button class="button button-white" id="clearFilters">Reset filters</button>
        ${isList ? '<a class="button button-white" id="emptyExplore" href="movies.html">Discover movies</a>' : ""}
      </section>`;
  }

  function accountTemplate() {
    return `
      <section class="collection-intro"><span class="eyebrow">MAKE YOURSELF AT HOME</span><h1>Your profile</h1><p>A little personal touch for your next movie night.</p></section>
      <div class="settings-layout">
        <aside class="settings-sidebar">
          <a class="active" href="#profileSection">Profile</a>
          <a href="#preferencesSection">Browsing preferences</a>
          <a href="#dataSection">Your data</a>
          <a href="help.html">Help & about ↗</a>
        </aside>
        <div class="settings-content">
          <form id="profileForm">
            <section class="settings-card" id="profileSection">
              <div class="settings-card-heading"><h2>Profile details</h2><span>LOCAL PROFILE</span></div>
              <div class="profile-preview"><span class="avatar large-avatar" id="avatarPreview"><span></span></span><div><strong id="profilePreviewName">Movie lover</strong><p>Your profile lives on this browser.</p></div></div>
              <label class="field-label" for="profileName">Profile name</label>
              <input class="settings-input" id="profileName" name="name" maxlength="30" required autocomplete="nickname" placeholder="Movie lover">
              <fieldset class="avatar-fieldset"><legend>Choose an avatar color</legend><div class="color-options">
                ${[
                  ["gold", "#d99b5c", "Golden"],
                  ["blue", "#4296aa", "Ocean blue"],
                  ["purple", "#9374c8", "Purple"],
                  ["green", "#72a57a", "Forest green"],
                  ["red", "#cf646a", "Rose red"]
                ].map(([value, color, label]) => `
                  <label class="color-choice" style="--avatar-color:${color}">
                    <input type="radio" name="color" value="${value}" ${value === "gold" ? "checked" : ""}>
                    <span></span><span class="sr-only">${label}</span>
                  </label>`).join("")}
              </div></fieldset>
            </section>
            <section class="settings-card" id="preferencesSection">
              <div class="settings-card-heading"><h2>Browsing preferences</h2></div>
              <label class="preference-row" for="compactPreference"><span><strong>Compact collection view</strong><small>Show more titles in each row on larger screens.</small></span><input class="switch-input" id="compactPreference" name="compact" type="checkbox"></label>
              <label class="preference-row" for="motionPreference"><span><strong>Reduce motion</strong><small>Disable hover animations and smooth scrolling.</small></span><input class="switch-input" id="motionPreference" name="reduceMotion" type="checkbox"></label>
              <p class="settings-hint">Trailer playback always requires a click. Your device’s reduced-motion preference is also respected.</p>
            </section>
            <div class="settings-save"><button class="button button-white" type="submit">Save changes</button><button class="quiet-button" id="discardChanges" type="button">Discard changes</button><span id="settingsStatus" role="status" aria-live="polite"></span></div>
          </form>
          <section class="settings-card data-card" id="dataSection">
            <div class="settings-card-heading"><h2>Your data</h2></div>
            <p>This demo has no login, billing, or cloud account. Your profile, list, and recent trailer history are stored locally when browser storage is available.</p>
            <div class="data-stat"><span>Saved titles</span><a id="savedCount" href="my-list.html">0 titles →</a></div>
            <div class="data-actions"><button class="quiet-button" id="exportData">Export my data</button><button class="quiet-button danger-button" id="resetData">Reset local data</button></div>
          </section>
        </div>
      </div>`;
  }

  function helpTemplate() {
    const topics = [
      ["Is this the official Netflix website?", "No. This is an independent, Netflix-inspired interface demo, not affiliated with Netflix. Do not enter Netflix credentials here."],
      ["Can I watch full movies or episodes?", "No. This demo provides title discovery and trailer previews only. Interstellar has an embedded YouTube trailer; other titles link to trailer search."],
      ["How do I save a title?", 'Select the + button on a title card or in its details. Open <a href="my-list.html">My List</a> to view and remove saved titles.'],
      ["Where is my data stored?", "Your profile and list are saved in this browser’s local storage when available. They are not uploaded or synchronized across devices."],
      ["Why won’t a trailer play?", "YouTube availability and embedding permissions can vary. Browser extensions and network restrictions may also affect playback. Try the YouTube link on the player page."],
      ["Are the artwork and rankings official?", "No. Artwork uses illustrative Unsplash photographs. Rankings and home-page match percentages are demo values, not live or personalized recommendations."],
      ["How do search and filters work?", 'Visit <a href="movies.html">Movies</a> or <a href="tv-shows.html">TV Shows</a>. Search by title, cast, or genre, then use genre chips and sorting to narrow the collection.'],
      ["How do I export or reset my data?", 'Open <a href="account.html#dataSection">Your data</a> in profile settings. Export downloads JSON; reset asks for confirmation before removing local demo data.'],
      ["Why did the old page links show 404?", "Navigation now uses index.html with a page query parameter. The sections are built into this entry point, so they no longer depend on the host serving separate HTML pages."],
      ["Can I use a keyboard?", "Yes. Use Tab to move between controls, Enter or Space to activate buttons, and Escape to close dialogs. Reduced-motion preferences are supported."]
    ];
    return `
      <section class="collection-intro"><span class="eyebrow">A LITTLE HELP, A BETTER MOVIE NIGHT</span><h1>How can we help?</h1><p>Everything you need to know about this browsing experience.</p></section>
      <div class="collection-search help-search"><span aria-hidden="true">⌕</span><input type="search" id="helpSearch" aria-label="Search help topics" placeholder="Search help topics"></div>
      <div class="help-shortcuts">
        <a href="movies.html"><span>▷</span><strong>Discover titles</strong><small>Search, filter, and explore →</small></a>
        <a href="my-list.html"><span>＋</span><strong>Manage My List</strong><small>Your favorites, together →</small></a>
        <a href="account.html"><span>☺</span><strong>Personalize your profile</strong><small>Your name and preferences →</small></a>
      </div>
      <section class="faq-section" aria-labelledby="faqHeading"><h2 id="faqHeading">Frequently asked questions</h2>
        <div id="faqItems">${topics.map(([question, answer]) => `<details class="faq-item"><summary>${question}</summary><p>${answer}</p></details>`).join("")}</div>
        <p class="notice" id="helpEmpty" hidden>No matching help topics. Try “trailer”, “list”, or “profile”.</p>
        <span class="sr-only" id="helpCount" role="status" aria-live="polite"></span>
      </section>
      <section class="about-note"><span class="eyebrow">BUILT FOR EXPLORING</span><h2>A demo with honest boundaries.</h2><p>Browsing, filters, saved lists, profile preferences, and trailer previews work in the browser. Full-film streaming, subscriptions, and cloud accounts are not included.</p><a class="text-button" href="index.html">Back to browsing →</a></section>`;
  }

  function watchTemplate() {
    return `
      <a class="back-link" href="movies.html" id="watchBack">← Back to collection</a>
      <section class="player-section" aria-label="Trailer player">
        <div class="player-stage" id="playerStage"><p>Loading title…</p></div>
        <div class="player-caption"><span><i></i> TRAILER PREVIEW</span><a id="youtubeFallback" href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a></div>
      </section>
      <section class="watch-info">
        <div><span class="eyebrow">TONIGHT’S PICK</span><h1 id="watchTitle">Trailer preview</h1><div class="watch-meta" id="watchMeta"></div><p id="watchDescription"></p></div>
        <div class="watch-side"><button class="button button-glass" id="watchSave">＋ My List</button><div id="watchFacts"></div></div>
      </section>
      <p class="notice player-disclaimer">Independent browsing demo. No full films or episodes. Trailer playback depends on YouTube availability and embedding permissions.</p>
      <section class="related-section"><div class="results-heading"><h2>More like this</h2><a href="movies.html" id="relatedExplore">Explore all →</a></div><div class="collection-grid" id="relatedGrid"></div></section>`;
  }

  if (page !== "home") {
    document.body.className = "subpage";
    const className = page === "account" ? "settings-main"
      : page === "help" ? "help-main"
      : page === "watch" ? "watch-main" : "";
    const content = collectionCopy[page] ? collectionTemplate(page)
      : page === "account" ? accountTemplate()
      : page === "help" ? helpTemplate() : watchTemplate();
    document.body.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <div id="siteHeader"></div>
      <main id="main" class="page-main ${className}">${content}</main>
      <div id="siteFooter"></div><div id="siteDialogs"></div>`;
    document.title = `${collectionCopy[page]?.[1] || ({ account: "Profile Settings", help: "Help & About", watch: "Trailer Player" })[page]} — Netflix UI Demo`;
  }

  // Registered before the legacy capture handler in app.js.
  // Prevent it from sending users back to unavailable standalone HTML files.
  document.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const view = target.closest("[data-view]");
    const homeAction = page === "home"
      ? target.closest("#exploreButton, #profileList, #heroPlay, #trailerLink")
      : null;

    let url = null;
    if (view && validPages.has(view.dataset.view)) {
      url = destination(view.dataset.view);
    } else if (homeAction) {
      if (homeAction.id === "exploreButton") url = destination("movies");
      if (homeAction.id === "profileList") url = destination("list");
      if (homeAction.id === "heroPlay") {
        url = destination("watch", new URLSearchParams({ title: "interstellar" }));
      }
      if (homeAction.id === "trailerLink") {
        url = internalDestination(homeAction.getAttribute("href"));
      }
    } else {
      const anchor = target.closest("a[href]");
      if (anchor && !anchor.hasAttribute("download")) {
        url = internalDestination(anchor.getAttribute("href"));
        if (url) anchor.href = url;
        // Allow opening rewritten links in a new tab using normal browser behavior.
        if (url && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || anchor.target === "_blank")) {
          event.stopImmediatePropagation();
          return;
        }
      }
    }

    if (!url) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    location.assign(url);
  }, true);

  function rewriteLinks(root) {
    if (!(root instanceof Element) && root !== document) return;
    const anchors = root instanceof Element && root.matches("a[href]")
      ? [root, ...root.querySelectorAll("a[href]")]
      : root.querySelectorAll("a[href]");
    anchors.forEach(anchor => {
      const original = anchor.getAttribute("href");
      const next = internalDestination(original);
      if (next && next !== original) anchor.setAttribute("href", next);
    });
  }

  rewriteLinks(document);
  const observer = new MutationObserver(records => {
    records.forEach(record => {
      if (record.type === "attributes") rewriteLinks(record.target);
      else record.addedNodes.forEach(rewriteLinks);
    });
  });
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["href"]
  });

  // app.js rebuilds query strings for search. Preserve the page selector so
  // refreshing a filtered collection still opens that collection.
  const nativeReplaceState = history.replaceState.bind(history);
  history.replaceState = function (state, unused, url) {
    if (url != null && page !== "home") {
      const next = new URL(url, location.href);
      if (next.origin === location.origin) {
        next.searchParams.set("page", page);
        return nativeReplaceState(state, unused, next.href);
      }
    }
    return nativeReplaceState(state, unused, url);
  };

  // Settings deep links are resolved after app.js builds and initializes the DOM.
  if (location.hash) {
    window.addEventListener("load", () => {
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      document.getElementById(id)?.scrollIntoView();
    }, { once: true });
  }
})();