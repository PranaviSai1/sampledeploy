(() => {
  const THEME_KEY = "portfolio_theme";
  const SESSION_KEY = "student_portal_session";

  const PROJECTS = {
    "study-sync": {
      tag: "Web · 2026",
      title: "StudySync Planner",
      description:
        "A fast, distraction-free planner designed for juggling coursework deadlines, weekly exam prep, and study streaks without needing an account.",
      highlights: [
        "Filter tasks by course, priority, and due date.",
        "Tracks weekly study hours with persistent LocalStorage saving.",
        "Built with zero external frameworks for sub-second loads."
      ],
      stack: ["JavaScript", "HTML/CSS", "LocalStorage"]
    },
    "grade-scope": {
      tag: "Data / ML · 2026",
      title: "Campus Transit Predictor",
      description:
        "A regression pipeline that forecasts campus shuttle arrival delays using historical GPS pings, peak class hours, and rainfall data.",
      highlights: [
        "Cleaned 48,000+ timestamped shuttle records with Pandas.",
        "Reduced mean absolute arrival error by 22% over baseline schedules.",
        "Exported simple JSON summaries for a lightweight web map."
      ],
      stack: ["Python", "scikit-learn", "Pandas"]
    },
    "note-kit": {
      tag: "Design · 2025",
      title: "Accessible UI NoteKit",
      description:
        "A compact design system and component kit created so campus clubs can launch readable, keyboard-friendly sites quickly.",
      highlights: [
        "All text/background pairings verified for WCAG AA contrast.",
        "CSS custom properties for effortless light and dark theming.",
        "Documented buttons, cards, forms, and dialogs in Figma."
      ],
      stack: ["Figma", "CSS Tokens", "Accessibility"]
    },
    "book-swap": {
      tag: "Web · 2025",
      title: "Dorm BookSwap",
      description:
        "A peer-to-peer textbook exchange built during a 24-hour university hackathon to help students save money on semester materials.",
      highlights: [
        "Instant ISBN search and course-code filtering.",
        "Used by 120+ students during spring registration week.",
        "Won 'Most Practical Campus Hack' among 28 teams."
      ],
      stack: ["React", "Node.js", "SQLite"]
    }
  };

  const SUN_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
  const MOON_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

  const themeToggle = document.getElementById("themeToggle");
  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
    }
    localStorage.setItem(THEME_KEY, theme);
  };

  const savedTheme =
    localStorage.getItem(THEME_KEY) ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(savedTheme);

  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Reflect signed-in state from login.html
  const authNavLink = document.getElementById("authNavLink");
  const activeSession =
    localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
  if (authNavLink && activeSession) {
    authNavLink.textContent = "Account";
    authNavLink.title = "Signed in — click to manage session";
  }

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  };

  // Project category filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Project modal
  const modal = document.getElementById("projectModal");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalStack = document.getElementById("modalStack");
  const closeModalBtn = document.getElementById("closeModalBtn");

  const openModal = (key) => {
    const project = PROJECTS[key];
    if (!project || !modal) return;
    modalTag.textContent = project.tag;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalHighlights.innerHTML = project.highlights
      .map((item) => `<li>${item}</li>`)
      .join("");
    modalStack.innerHTML = project.stack
      .map((tech) => `<span class="pill">${tech}</span>`)
      .join("");
    modal.hidden = false;
  };

  const closeModal = () => {
    if (modal) modal.hidden = true;
  };

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.project));
  });
  closeModalBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Copy email
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  copyEmailBtn?.addEventListener("click", async () => {
    const email = "maya.patel@university.edu";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied to clipboard");
    } catch {
      showToast(email);
    }
  });

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    contactSuccess.classList.add("hidden");

    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const message = contactForm.elements.message.value.trim();

    const errors = {
      name: name.length < 2 ? "Please enter your name." : "",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? ""
        : "Please enter a valid email.",
      message: message.length < 8 ? "Please write a brief message (8+ characters)." : ""
    };

    Object.entries(errors).forEach(([field, msg]) => {
      const el = contactForm.querySelector(`[data-error="${field}"]`);
      if (el) el.textContent = msg;
    });

    if (Object.values(errors).some(Boolean)) return;

    contactForm.reset();
    contactSuccess.classList.remove("hidden");
    showToast("Message sent");
  });
})();
