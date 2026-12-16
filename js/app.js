/* ==========================================================================
   Insight Nepal Travels, Treks and Expedition — Multi-Page Application Controller
   ========================================================================== */

(() => {
  const bodyEl = document.body;
  const pageType = bodyEl.dataset.page || "home";
  const pageTripId = bodyEl.dataset.tripId || "";

  const state = {
    lang: localStorage.getItem("insightNepalLang") || "en",
    theme: localStorage.getItem("insightNepalTheme") || "light",
    currency: localStorage.getItem("insightNepalCurrency") || "USD",
    rangeFilter: "all",
    culinaryFilter: "all",
    activityFilter: "all",
    activeSlide: 0
  };

  const htmlEl = document.documentElement;
  const siteHeader = document.getElementById("siteHeader");
  const mainNav = document.getElementById("mainNav");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const themeToggle = document.getElementById("themeToggle");

  function t(key) {
    const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getDifficultyLabel(key) {
    const map = {
      easy: t("diffEasy"),
      moderate: t("diffModerate"),
      challenging: t("diffChallenging"),
      extreme: t("diffExtreme")
    };
    return map[key] || key;
  }

  function resolveAsset(path) {
    return (pageType === "home" ? "" : "../") + path;
  }

  function resolvePageHref(slug) {
    if (slug === "index.html") {
      return pageType === "home" ? "index.html" : "../index.html";
    }
    return (pageType === "home" ? "pages/" : "") + slug;
  }

  function getSectionBackHref(section) {
    if (section === "himalayan") return resolvePageHref("himalayan-expeditions.html");
    if (section === "inside-kathmandu") return resolvePageHref("inside-kathmandu.html");
    if (section === "outside-kathmandu") return resolvePageHref("outside-kathmandu.html");
    return resolvePageHref("index.html");
  }

  function getSectionTitleKey(section) {
    if (section === "himalayan") return "navHimalayan";
    if (section === "inside-kathmandu") return "navInsideKtm";
    if (section === "outside-kathmandu") return "navOutsideKtm";
    return "navHome";
  }

  /* ==========================================================================
     Theme & Language
     ========================================================================== */
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", state.theme);
    localStorage.setItem("insightNepalTheme", state.theme);
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    state.lang = lang;
    htmlEl.setAttribute("lang", lang);
    localStorage.setItem("insightNepalLang", lang);

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    if (pageType === "home") {
      renderHomeFeatured();
      renderCulinaryGrid("homeCulinaryGrid", 3, "all");
      renderActivitiesGrid("homeActivitiesGrid", 3, "all");
    }
    if (pageType === "himalayan") renderCategoryGrid("himalayan");
    if (pageType === "inside-kathmandu") renderCategoryGrid("inside-kathmandu");
    if (pageType === "outside-kathmandu") renderCategoryGrid("outside-kathmandu");
    if (pageType === "culinary") renderCulinaryGrid("culinaryPageGrid", null, state.culinaryFilter);
    if (pageType === "activities") renderActivitiesGrid("activitiesPageGrid", null, state.activityFilter);
    if (pageType === "tour-detail") renderTourDetail();
  }

  /* ==========================================================================
     Tour Cards (Introduction First — No Price Quoted Upfront)
     ========================================================================== */
  function buildTourCardHtml(trip) {
    const title = escapeHtml(trip.title[state.lang] || trip.title.en);
    const rangeLabel = escapeHtml(trip.rangeLabel[state.lang] || trip.rangeLabel.en);
    const location = escapeHtml(trip.location[state.lang] || trip.location.en);
    const summary = escapeHtml(trip.summary[state.lang] || trip.summary.en);
    const bestTime = escapeHtml(trip.bestTime[state.lang] || trip.bestTime.en);
    const difficulty = escapeHtml(getDifficultyLabel(trip.difficultyKey));
    const daysText = `${trip.days} ${escapeHtml(t("cardDaysSuffix"))}`;

    const href = escapeHtml(resolvePageHref(trip.slug));
    const imgSrc = escapeHtml(resolveAsset(trip.image));

    return `
      <article class="trip-card">
        <a href="${href}" class="trip-media" aria-label="${title}">
          <img src="${imgSrc}" alt="${title}" loading="lazy" />
          <div class="trip-media-badges">
            <span class="badge-glass">${rangeLabel}</span>
            <span class="badge-glass badge-altitude">${trip.elevationM.toLocaleString("en-US")} m</span>
          </div>
        </a>
        <div class="trip-body">
          <div class="trip-meta-row">
            <span class="trip-location">${location}</span>
            <span class="diff-tag">${difficulty}</span>
          </div>
          <h3 class="trip-title">
            <a href="${href}">${title}</a>
          </h3>
          <p class="trip-summary">${summary}</p>

          <div class="trip-specs-two">
            <div class="spec-cell">
              <span>${escapeHtml(t("cardTime"))}</span>
              <strong>${daysText}</strong>
            </div>
            <div class="spec-cell">
              <span>${escapeHtml(t("cardBestTime"))}</span>
              <strong>${bestTime}</strong>
            </div>
          </div>

          <div class="trip-footer">
            <a href="${href}" class="btn btn-primary btn-sm btn-full">${escapeHtml(t("cardReadTour"))}</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderHomeFeatured() {
    const grid = document.getElementById("featuredToursGrid");
    if (!grid) return;
    const picks = TRIPS.filter((trip) => trip.featured).slice(0, 6);
    grid.innerHTML = picks.map(buildTourCardHtml).join("");
  }

  function renderCategoryGrid(sectionName) {
    const grid = document.getElementById("categoryToursGrid");
    if (!grid) return;

    const list = TRIPS.filter((trip) => {
      if (trip.section !== sectionName) return false;
      if (sectionName === "himalayan" && state.rangeFilter !== "all" && trip.range !== state.rangeFilter) {
        return false;
      }
      return true;
    });

    grid.innerHTML = list.map(buildTourCardHtml).join("");
  }

  /* ==========================================================================
     Culinary Foods & Paired Activities Rendering
     ========================================================================== */
  function buildCulinaryCardHtml(item) {
    const title = escapeHtml(item.title[state.lang] || item.title.en);
    const desc = escapeHtml(item.description[state.lang] || item.description.en);
    const food = escapeHtml(item.foodLabel[state.lang] || item.foodLabel.en);
    const activity = escapeHtml(item.activityLabel[state.lang] || item.activityLabel.en);
    const duration = escapeHtml(item.duration[state.lang] || item.duration.en);
    const regionLabel = escapeHtml(t(getSectionTitleKey(item.region)));

    const href = escapeHtml(resolvePageHref(item.linkedTourSlug));
    const imgSrc = escapeHtml(resolveAsset(item.image));

    return `
      <article class="culinary-card">
        <a href="${href}" class="trip-media" aria-label="${title}">
          <img src="${imgSrc}" alt="${title}" loading="lazy" />
          <div class="trip-media-badges">
            <span class="badge-glass">${regionLabel}</span>
            <span class="badge-glass badge-altitude">${duration}</span>
          </div>
        </a>
        <div class="trip-body">
          <h3 class="trip-title">
            <a href="${href}">${title}</a>
          </h3>
          <p class="trip-summary">${desc}</p>

          <div class="culinary-pair-boxes">
            <div class="pair-box">
              <span class="pair-box-label">${escapeHtml(t("culFoodLabel"))}</span>
              <p>${food}</p>
            </div>
            <div class="pair-box activity">
              <span class="pair-box-label">${escapeHtml(t("culActivityLabel"))}</span>
              <p>${activity}</p>
            </div>
          </div>

          <div class="trip-footer">
            <a href="${href}" class="btn btn-outline btn-sm btn-full">${escapeHtml(t("culViewLinkedTour"))}</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderCulinaryGrid(targetId, limit, regionFilter) {
    const grid = document.getElementById(targetId);
    if (!grid || typeof CULINARY_PAIRINGS === "undefined") return;

    let list = CULINARY_PAIRINGS.filter((item) => regionFilter === "all" || item.region === regionFilter);
    if (limit) {
      list = list.slice(0, limit);
    }
    grid.innerHTML = list.map(buildCulinaryCardHtml).join("");
  }

  /* ==========================================================================
     Outdoor & Adventure Activities Rendering
     ========================================================================== */
  function getActivityCatLabel(cat) {
    if (cat === "land") return t("actLand");
    if (cat === "water") return t("actWater");
    if (cat === "air") return t("actAir");
    return t("actAll");
  }

  function buildActivityCardHtml(act) {
    const title = escapeHtml(act.title[state.lang] || act.title.en);
    const location = escapeHtml(act.location[state.lang] || act.location.en);
    const summary = escapeHtml(act.summary[state.lang] || act.summary.en);
    const duration = escapeHtml(act.duration[state.lang] || act.duration.en);
    const season = escapeHtml(act.season[state.lang] || act.season.en);
    const catLabel = escapeHtml(getActivityCatLabel(act.category));
    const highlights = (act.highlights[state.lang] || act.highlights.en)
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join("");

    const href = escapeHtml(resolvePageHref(act.linkedTourSlug));
    const imgSrc = escapeHtml(resolveAsset(act.image));

    return `
      <article class="trip-card">
        <a href="${href}" class="trip-media" aria-label="${title}">
          <img src="${imgSrc}" alt="${title}" loading="lazy" />
          <div class="trip-media-badges">
            <span class="badge-glass">${catLabel}</span>
            <span class="badge-glass badge-altitude">${duration}</span>
          </div>
        </a>
        <div class="trip-body">
          <div class="trip-meta-row">
            <span class="trip-location">${location}</span>
          </div>
          <h3 class="trip-title">
            <a href="${href}">${title}</a>
          </h3>
          <p class="trip-summary">${summary}</p>

          <ul class="highlights-chips" style="margin-bottom: 16px;">${highlights}</ul>

          <div class="trip-specs-two">
            <div class="spec-cell">
              <span>${escapeHtml(t("cardTime"))}</span>
              <strong>${duration}</strong>
            </div>
            <div class="spec-cell">
              <span>${escapeHtml(t("actSeasonLabel"))}</span>
              <strong>${season}</strong>
            </div>
          </div>

          <div class="trip-footer">
            <a href="${href}" class="btn btn-primary btn-sm btn-full">${escapeHtml(t("actViewTour"))}</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderActivitiesGrid(targetId, limit, catFilter) {
    const grid = document.getElementById(targetId);
    if (!grid || typeof ADVENTURE_ACTIVITIES === "undefined") return;

    let list = ADVENTURE_ACTIVITIES.filter((item) => catFilter === "all" || item.category === catFilter);
    if (limit) {
      list = list.slice(0, limit);
    }
    grid.innerHTML = list.map(buildActivityCardHtml).join("");
  }

  /* ==========================================================================
     Dedicated Individual Tour Page Hydration
     ========================================================================== */
  function renderTourDetail() {
    const trip = TRIPS.find((item) => item.id === pageTripId);
    if (!trip) return;

    const title = trip.title[state.lang] || trip.title.en;
    const rangeLabel = trip.rangeLabel[state.lang] || trip.rangeLabel.en;
    const location = trip.location[state.lang] || trip.location.en;
    const bestTime = trip.bestTime[state.lang] || trip.bestTime.en;
    const summary = trip.summary[state.lang] || trip.summary.en;
    const difficulty = getDifficultyLabel(trip.difficultyKey);

    document.title = `${title} | Insight Nepal Travels, Treks and Expedition`;

    const bcCategory = document.getElementById("bcCategory");
    if (bcCategory) {
      bcCategory.href = getSectionBackHref(trip.section);
      bcCategory.textContent = t(getSectionTitleKey(trip.section));
    }

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("bcTourTitle", title);
    setText("tourRangeBadge", rangeLabel);
    setText("tourPageTitle", title);
    setText("tourPageSubtitle", location);
    setText("tourDurationVal", `${trip.days} ${t("cardDaysSuffix")}`);
    setText("tourSeasonVal", bestTime);
    setText("tourElevVal", `${trip.elevationM.toLocaleString("en-US")} m`);
    setText("tourDiffVal", difficulty);
    setText("tourIntroText", summary);

    const fillList = (id, arr) => {
      const el = document.getElementById(id);
      if (el && Array.isArray(arr)) {
        el.innerHTML = arr.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
      }
    };

    fillList("tourHighlightsList", trip.highlights[state.lang] || trip.highlights.en);
    fillList("tourItineraryList", trip.itinerary[state.lang] || trip.itinerary.en);
    fillList("tourInclusionsList", trip.inclusions[state.lang] || trip.inclusions.en);
    if (trip.culinary) fillList("tourCulinaryList", trip.culinary[state.lang] || trip.culinary.en);
    if (trip.activities) fillList("tourActivitiesList", trip.activities[state.lang] || trip.activities.en);
  }

  /* ==========================================================================
     Hero Slider (Home Page)
     ========================================================================== */
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroDots = Array.from(document.querySelectorAll(".hero-dot"));

  function setHeroSlide(index) {
    if (!heroSlides.length) return;
    state.activeSlide = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((slide, idx) => slide.classList.toggle("active", idx === state.activeSlide));
    heroDots.forEach((dot, idx) => dot.classList.toggle("active", idx === state.activeSlide));
  }

  if (heroSlides.length > 1) {
    setInterval(() => setHeroSlide(state.activeSlide + 1), 6500);
  }

  /* ==========================================================================
     Event Listeners
     ========================================================================== */
  window.addEventListener("scroll", () => {
    if (siteHeader) siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  });

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
  }

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  heroDots.forEach((dot) => {
    dot.addEventListener("click", () => setHeroSlide(Number(dot.dataset.slide)));
  });

  const rangeFilterBar = document.getElementById("rangeFilterBar");
  if (rangeFilterBar) {
    rangeFilterBar.addEventListener("click", (event) => {
      const pill = event.target.closest("[data-range]");
      if (!pill) return;
      state.rangeFilter = pill.dataset.range;
      rangeFilterBar.querySelectorAll("[data-range]").forEach((btn) => {
        btn.classList.toggle("active", btn === pill);
      });
      renderCategoryGrid("himalayan");
    });
  }

  const culinaryFilterBar = document.getElementById("culinaryFilterBar");
  if (culinaryFilterBar) {
    culinaryFilterBar.addEventListener("click", (event) => {
      const pill = event.target.closest("[data-culinary-region]");
      if (!pill) return;
      state.culinaryFilter = pill.dataset.culinaryRegion;
      culinaryFilterBar.querySelectorAll("[data-culinary-region]").forEach((btn) => {
        btn.classList.toggle("active", btn === pill);
      });
      renderCulinaryGrid("culinaryPageGrid", null, state.culinaryFilter);
    });
  }

  const activityFilterBar = document.getElementById("activityFilterBar");
  if (activityFilterBar) {
    activityFilterBar.addEventListener("click", (event) => {
      const pill = event.target.closest("[data-activity-cat]");
      if (!pill) return;
      state.activityFilter = pill.dataset.activityCat;
      activityFilterBar.querySelectorAll("[data-activity-cat]").forEach((btn) => {
        btn.classList.toggle("active", btn === pill);
      });
      renderActivitiesGrid("activitiesPageGrid", null, state.activityFilter);
    });
  }

  /* ==========================================================================
     Boot
     ========================================================================== */
  applyTheme(state.theme);
  applyLanguage(state.lang);
})();
