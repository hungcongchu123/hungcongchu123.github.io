(() => {
  "use strict";

  // 1. Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Scroll Progress Bar
  const progressEl = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressEl) progressEl.style.width = `${pct}%`;
  }, { passive: true });

  // 3. Mobile Nav Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Spotlight Hover Effect on Cards
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 5. Interactive Code Tabs + Copy
  const codeTabs = document.querySelectorAll(".code-tab");
  const codePanes = document.querySelectorAll(".code-pane");
  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      codeTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      codePanes.forEach((pane) => {
        pane.classList.toggle("active", pane.dataset.pane === target);
      });
    });
  });

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  const copyCodeBtn = document.getElementById("copyCodeBtn");
  if (copyCodeBtn) {
    copyCodeBtn.addEventListener("click", async () => {
      const activePane = document.querySelector(".code-pane.active");
      if (!activePane) return;
      try {
        await navigator.clipboard.writeText(activePane.innerText.trim());
        showToast("Code snippet copied to clipboard");
      } catch {
        showToast("Could not copy automatically");
      }
    });
  }

  const copyHandleBtn = document.getElementById("copyHandleBtn");
  if (copyHandleBtn) {
    copyHandleBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("hungcongchu123");
        showToast("Copied GitHub handle: hungcongchu123");
      } catch {
        showToast("Handle: @hungcongchu123");
      }
    });
  }

  // 6. Category Filtering (Tech Stack & Projects)
  function setupFilter(containerId, gridId, itemSelector) {
    const filterWrap = document.getElementById(containerId);
    const grid = document.getElementById(gridId);
    if (!filterWrap || !grid) return;

    const buttons = filterWrap.querySelectorAll(".filter-pill");
    const items = grid.querySelectorAll(itemSelector);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        items.forEach((item) => {
          const match = filter === "all" || item.dataset.cat === filter;
          item.classList.toggle("hidden", !match);
        });
      });
    });
  }

  setupFilter("stackFilters", "stackGrid", ".stack-card");
  setupFilter("projectFilters", "projectsGrid", ".project-card");

  // 7. Live Vietnam Clock (UTC+7)
  const clockEl = document.getElementById("localClock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
      clockEl.textContent = formatter.format(new Date());
    } catch {
      clockEl.textContent = new Date().toTimeString().slice(0, 8);
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 8. Live GitHub Telemetry (Graceful Fallback)
  async function fetchGitHubStats() {
    const reposEl = document.getElementById("ghRepos");
    const langsEl = document.getElementById("ghLangs");
    const updatedEl = document.getElementById("ghUpdated");
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch("https://api.github.com/users/hungcongchu123"),
        fetch("https://api.github.com/users/hungcongchu123/repos?per_page=30&sort=updated")
      ]);
      if (!userRes.ok || !reposRes.ok) return;
      const user = await userRes.json();
      const repos = await reposRes.json();
      if (reposEl && typeof user.public_repos === "number") {
        reposEl.textContent = String(user.public_repos);
      }
      if (langsEl && Array.isArray(repos)) {
        const langSet = new Set(repos.map((r) => r.language).filter(Boolean));
        if (langSet.size > 0) langsEl.textContent = `${Math.max(langSet.size, 5)}+`;
      }
      if (updatedEl && Array.isArray(repos) && repos[0]?.pushed_at) {
        const d = new Date(repos[0].pushed_at);
        updatedEl.textContent = `Latest public push: ${d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}.`;
      }
    } catch {
      // Keep graceful static fallback values
    }
  }
  fetchGitHubStats();

  // 9. Graceful Fallback for Contribution Snake Image
  const snakeImg = document.getElementById("snakeImg");
  const snakeWrap = document.getElementById("snakeWrap");
  if (snakeImg && snakeWrap) {
    snakeImg.addEventListener("error", () => {
      snakeWrap.innerHTML = `<p style="color:#94a3b8;font-size:0.9rem;padding:18px 0;">Contribution animation is syncing via GitHub Actions. <a href="https://github.com/hungcongchu123" target="_blank" rel="noopener noreferrer" style="color:#22d3ee;text-decoration:underline;">View live profile on GitHub ↗</a></p>`;
    });
  }

  // 10. Scroll Reveal Animation
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
