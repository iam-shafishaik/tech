(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = root.dataset.theme !== "dark";
      root.dataset.theme = isDark ? "dark" : "light";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  const cards = Array.from(document.querySelectorAll(".post-card"));
  const search = document.querySelector("#post-search");
  const filters = Array.from(document.querySelectorAll(".filter-chip"));
  const emptyMessage = document.querySelector(".search-empty");
  const resultsCount = document.querySelector("#results-count");
  let activeCategory = "all";

  const updatePosts = () => {
    const query = search ? search.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    cards.forEach((card) => {
      const categories = (card.dataset.categories || "").split("|").filter(Boolean);
      const matchesCategory = activeCategory === "all" || categories.includes(activeCategory);
      const matchesSearch = !query || (card.dataset.search || "").includes(query);
      const isVisible = matchesCategory && matchesSearch;

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (emptyMessage) emptyMessage.hidden = visibleCount > 0;
    if (resultsCount) {
      resultsCount.textContent = `${visibleCount} ${visibleCount === 1 ? "note" : "notes"}`;
    }
  };

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      activeCategory = filter.dataset.category || "all";
      filters.forEach((item) => {
        const isActive = item === filter;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      updatePosts();
    });
  });

  if (search) search.addEventListener("input", updatePosts);

  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const revealItems = document.querySelectorAll(".reveal");
  if (!motionPreference.matches && "IntersectionObserver" in window) {
    root.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }

  const hero = document.querySelector(".hero");
  const heroArt = document.querySelector(".hero-art");
  if (hero && heroArt && !motionPreference.matches && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      hero.style.setProperty("--shift-x", `${x * 9}px`);
      hero.style.setProperty("--shift-y", `${y * 9}px`);
    });
    hero.addEventListener("pointerleave", () => {
      hero.style.setProperty("--shift-x", "0px");
      hero.style.setProperty("--shift-y", "0px");
    });
  }
})();
