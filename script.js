(() => {
  "use strict";

  // 1. Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Interactive Neural Particle Constellation Canvas
  const canvas = document.getElementById("neuralCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: -9999, y: -9999 };
    const particleCount = Math.min(72, Math.floor((width * height) / 22000));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.6 + 0.8,
      hue: Math.random() > 0.5 ? "34, 211, 238" : "99, 102, 241"
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    function animateCanvas() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Subtle cursor attraction
        const dxm = mouse.x - p.x;
        const dym = mouse.y - p.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 170 && dm > 10) {
          p.x += (dxm / dm) * 0.32;
          p.y += (dym / dm) * 0.32;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dm / 170) * 0.25})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, 0.65)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dist / 130) * 0.16})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateCanvas);
    }
    animateCanvas();
  }

  // 3. Scroll Progress
  const progressEl = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
    if (progressEl) progressEl.style.width = `${pct}%`;
  }, { passive: true });

  // 4. Typing Subtitle Loop
  const typingEl = document.getElementById("typingText");
  const phrases = [
    "Full-Stack Web & Game Developer",
    "TypeScript • React • Three.js • Vite",
    "C# (.NET MVC) • Unity 2D URP • PHP",
    "Engineering Sleek & Interactive Products"
  ];
  if (typingEl) {
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;
    setTimeout(function tick() {
      const phrase = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        typingEl.textContent = phrase.slice(0, cIdx);
        if (cIdx === phrase.length) {
          deleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 48);
      } else {
        cIdx--;
        typingEl.textContent = phrase.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 26);
      }
    }, 2000);
  }

  // 5. Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 6. Spotlight Glow + 3D Perspective Tilt
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 7. Code Tabs + Toast + Clipboard
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  document.querySelectorAll(".code-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      document.querySelectorAll(".code-tab").forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.querySelectorAll(".code-pane").forEach((p) => {
        p.classList.toggle("active", p.dataset.pane === target);
      });
    });
  });

  document.getElementById("copyCodeBtn")?.addEventListener("click", async () => {
    const active = document.querySelector(".code-pane.active");
    if (!active) return;
    try {
      await navigator.clipboard.writeText(active.innerText.trim());
      showToast("Copied snippet to clipboard");
    } catch {
      showToast("Clipboard unavailable");
    }
  });

  document.getElementById("copyHandleBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("hungcongchu123");
      showToast("Copied handle: @hungcongchu123");
    } catch {
      showToast("@hungcongchu123");
    }
  });

  // 8. Category Filters
  function setupFilter(filterId, gridId, selector) {
    const wrap = document.getElementById(filterId);
    const grid = document.getElementById(gridId);
    if (!wrap || !grid) return;
    const btns = wrap.querySelectorAll(".filter-pill");
    const items = grid.querySelectorAll(selector);
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.dataset.filter;
        btns.forEach((b) => b.classList.toggle("active", b === btn));
        items.forEach((item) => {
          item.classList.toggle("hidden", f !== "all" && item.dataset.cat !== f);
        });
      });
    });
  }
  setupFilter("projectFilters", "projectsGrid", ".project-card");
  setupFilter("stackFilters", "stackGrid", ".stack-card");

  // 9. Command Palette (Ctrl+K)
  const cmdBackdrop = document.getElementById("cmdBackdrop");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");
  const commands = [
    { label: "Jump to Featured Projects", tag: "Section", run: () => location.hash = "#projects" },
    { label: "Jump to Tech Arsenal", tag: "Section", run: () => location.hash = "#stack" },
    { label: "Jump to Contribution Activity", tag: "Section", run: () => location.hash = "#activity" },
    { label: "Open GitHub Profile (@hungcongchu123)", tag: "External", run: () => window.open("https://github.com/hungcongchu123", "_blank") },
    { label: "Open SIMS-SE07101 (ASP.NET Core)", tag: "Repo", run: () => window.open("https://github.com/hungcongchu123/SIMS-SE07101", "_blank") },
    { label: "Open game-arrybird (Unity 2D)", tag: "Repo", run: () => window.open("https://github.com/hungcongchu123/game-arrybird", "_blank") },
    { label: "Open asm-web-7419 (PHP E-Commerce)", tag: "Repo", run: () => window.open("https://github.com/hungcongchu123/asm-web-7419", "_blank") },
    { label: "Copy GitHub Handle (@hungcongchu123)", tag: "Action", run: () => navigator.clipboard?.writeText("hungcongchu123").then(() => showToast("Copied @hungcongchu123")) }
  ];

  function renderCommands(q = "") {
    if (!cmdList) return;
    const filtered = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
    cmdList.innerHTML = "";
    filtered.forEach((cmd) => {
      const btn = document.createElement("button");
      btn.className = "cmd-item";
      btn.type = "button";
      btn.innerHTML = `<span>${cmd.label}</span><span>${cmd.tag}</span>`;
      btn.addEventListener("click", () => {
        closeCmd();
        cmd.run();
      });
      cmdList.appendChild(btn);
    });
  }

  function openCmd() {
    if (!cmdBackdrop || !cmdInput) return;
    cmdBackdrop.hidden = false;
    cmdInput.value = "";
    renderCommands();
    cmdInput.focus();
  }

  function closeCmd() {
    if (cmdBackdrop) cmdBackdrop.hidden = true;
  }

  document.getElementById("cmdTrigger")?.addEventListener("click", openCmd);
  cmdBackdrop?.addEventListener("click", (e) => { if (e.target === cmdBackdrop) closeCmd(); });
  cmdInput?.addEventListener("input", () => renderCommands(cmdInput.value));
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdBackdrop?.hidden ? openCmd() : closeCmd();
    } else if (e.key === "Escape") {
      closeCmd();
    }
  });

  // 10. Live Vietnam Clock (UTC+7)
  const localClock = document.getElementById("localClock");
  const heroClock = document.getElementById("heroClock");
  function updateClock() {
    try {
      const full = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(new Date());
      if (localClock) localClock.textContent = full;
      if (heroClock) heroClock.textContent = full.slice(0, 5);
    } catch {
      const fallback = new Date().toTimeString().slice(0, 8);
      if (localClock) localClock.textContent = fallback;
      if (heroClock) heroClock.textContent = fallback.slice(0, 5);
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 11. Live GitHub Telemetry
  (async () => {
    try {
      const [uRes, rRes] = await Promise.all([
        fetch("https://api.github.com/users/hungcongchu123"),
        fetch("https://api.github.com/users/hungcongchu123/repos?per_page=30&sort=updated")
      ]);
      if (!uRes.ok || !rRes.ok) return;
      const user = await uRes.json();
      const repos = await rRes.json();
      if (typeof user.public_repos === "number") {
        const ghRepos = document.getElementById("ghRepos");
        const heroRepo = document.getElementById("heroRepoCount");
        if (ghRepos) ghRepos.textContent = String(user.public_repos);
        if (heroRepo) heroRepo.textContent = String(user.public_repos);
      }
      if (Array.isArray(repos)) {
        const langs = new Set(repos.map((r) => r.language).filter(Boolean));
        const ghLangs = document.getElementById("ghLangs");
        if (ghLangs && langs.size) ghLangs.textContent = `${Math.max(langs.size, 6)}+`;
        if (repos[0]?.pushed_at) {
          const d = new Date(repos[0].pushed_at);
          const upd = document.getElementById("ghUpdated");
          if (upd) upd.textContent = `Latest push: ${d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}.`;
        }
      }
    } catch {
      // Static fallback active
    }
  })();

  // 12. Snake Fallback
  const snakeImg = document.getElementById("snakeImg");
  const snakeWrap = document.getElementById("snakeWrap");
  if (snakeImg && snakeWrap) {
    snakeImg.addEventListener("error", () => {
      snakeWrap.innerHTML = `<p style="color:#94a3b8;font-size:0.9rem;padding:18px 0;">Contribution animation is syncing. <a href="https://github.com/hungcongchu123" target="_blank" rel="noopener noreferrer" style="color:#22d3ee;text-decoration:underline;">View live profile on GitHub ↗</a></p>`;
    });
  }

  // 13. Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
