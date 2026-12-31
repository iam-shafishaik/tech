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

  const progressBar = document.querySelector(".reading-progress");
  if (progressBar) {
    const progressFill = progressBar.querySelector("span");
    const updateReadingProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      progressFill.style.width = `${progress}%`;
      progressBar.setAttribute("aria-valuenow", String(Math.round(progress)));
    };
    window.addEventListener("scroll", updateReadingProgress, { passive: true });
    updateReadingProgress();
  }

  const choiceTool = document.querySelector("[data-site-choice]");
  if (choiceTool) {
    const tabs = Array.from(choiceTool.querySelectorAll("[data-goal]"));
    const panels = Array.from(choiceTool.querySelectorAll("[data-panel]"));
    const selectGoal = (selectedTab) => {
      const goal = selectedTab.dataset.goal;
      tabs.forEach((tab) => {
        const selected = tab === selectedTab;
        tab.classList.toggle("is-active", selected);
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== goal;
      });
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => selectGoal(tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const offset = event.key === "ArrowRight" ? 1 : -1;
        const nextTab = tabs[(index + offset + tabs.length) % tabs.length];
        selectGoal(nextTab);
        nextTab.focus();
      });
    });
  }

  const checklist = document.querySelector("[data-launch-checklist]");
  if (checklist) {
    const checks = Array.from(checklist.querySelectorAll("[data-launch-check]"));
    const count = checklist.querySelector("[data-check-count]");
    const progress = checklist.querySelector("[data-check-progress]");
    const finish = checklist.querySelector("[data-check-finish]");
    const updateChecklist = () => {
      const complete = checks.filter((check) => check.checked).length;
      const percent = checks.length ? (complete / checks.length) * 100 : 0;
      count.textContent = `${complete} OF ${checks.length} COMPLETE`;
      progress.style.width = `${percent}%`;
      finish.textContent = complete === checks.length
        ? (checklist.dataset.checkComplete || "You're ready to share the site with confidence.")
        : (checklist.dataset.checkIncomplete || "A thoughtful launch starts with a few clear decisions.");
    };
    checks.forEach((check) => check.addEventListener("change", updateChecklist));
    updateChecklist();
  }

  const tocLinks = Array.from(document.querySelectorAll("[data-toc-link]"));
  const tocSections = tocLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if (tocSections.length && "IntersectionObserver" in window) {
    const tocObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!visible) return;
      tocLinks.forEach((link) => {
        const active = link.hash === `#${visible.target.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });
    tocSections.forEach((section) => tocObserver.observe(section));
  }
})();
