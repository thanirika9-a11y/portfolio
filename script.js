(() => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const toastEl = document.getElementById("toast");

  // 1. Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  // 2. Multi-Theme Selector & Light/Dark Toggle (persisted in localStorage)
  const VALID_THEMES = ["cyber", "aurora", "emerald", "sunset", "light"];
  const THEME_LABELS = {
    cyber: "Cyber Cyan",
    aurora: "Aurora Violet",
    emerald: "Emerald Cloud",
    sunset: "Rose Gold",
    light: "Clean Daylight"
  };
  const swatchBtns = document.querySelectorAll("[data-theme-choice]");

  function applyTheme(theme, announce = false) {
    const safeTheme = VALID_THEMES.includes(theme) ? theme : "cyber";
    htmlEl.setAttribute("data-theme", safeTheme);
    localStorage.setItem("portfolio-theme", safeTheme);

    if (safeTheme !== "light") {
      localStorage.setItem("portfolio-last-dark", safeTheme);
    }

    swatchBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeChoice === safeTheme);
    });

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        safeTheme === "light" ? "Switch to dark theme" : "Switch to light mode"
      );
    }

    if (announce) {
      showToast(`Theme: ${THEME_LABELS[safeTheme]}`);
    }
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  applyTheme(savedTheme === "dark" ? "cyber" : savedTheme || "cyber");

  swatchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.themeChoice, true);
    });
  });

  themeToggle?.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    const lastDark = localStorage.getItem("portfolio-last-dark") || "cyber";
    const next = current === "light" ? lastDark : "light";
    applyTheme(next, true);
  });

  // 3. Mobile navigation menu
  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // 4. Copy email button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  copyEmailBtn?.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "thanirika9@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  // 5. Skills filter
  const skillFilterBtns = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll(".skill-card");

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.skillFilter;
      skillFilterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      skillCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // 6. Projects filter
  const projectFilterBtns = document.querySelectorAll("[data-project-filter]");
  const projectCards = document.querySelectorAll(".project-card");

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.projectFilter;
      projectFilterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const tags = (card.dataset.tags || "").split(" ");
        const match = filter === "all" || tags.includes(filter);
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // 7. Project details modal
  const PROJECT_DATA = {
    "01": {
      badge: "Career Guidance",
      title: "01 — AI Career Pilot Pro",
      summary:
        "AI-powered career guidance application designed to help students explore suitable career paths based on their profile and interests.",
      points: [
        "Designed an application to help students explore suitable career paths based on profile and interests.",
        "Includes career assessment and AI-based recommendation workflow.",
        "Focused on practical student-oriented career guidance."
      ],
      tags: ["Flutter", "Firebase", "AI"]
    },
    "02": {
      badge: "Safety & Detection",
      title: "02 — Job Shield AI",
      summary:
        "Job scam awareness and detection project focused on identifying suspicious job opportunities and improving awareness of fraudulent recruitment.",
      points: [
        "Designed a solution focused on identifying suspicious job opportunities and improving awareness of fraudulent recruitment.",
        "Built around a practical student/job-seeker safety use case.",
        "Focused on an application-oriented approach to scam prevention."
      ],
      tags: ["Flutter", "Firebase", "AI"]
    },
    "03": {
      badge: "Cybersecurity",
      title: "03 — AI Phishing Detector",
      summary:
        "AI-based phishing detection application designed to analyze potentially suspicious links and support phishing/scam awareness.",
      points: [
        "Designed to analyze potentially suspicious links and support phishing/scam awareness.",
        "Explores AI-assisted detection of potentially unsafe links.",
        "Developed as a practical cybersecurity-oriented project."
      ],
      tags: ["AI", "Phishing Detection"]
    },
    "04": {
      badge: "Digital Vault",
      title: "04 — Trust Vault AI",
      summary:
        "AI-oriented secure digital vault concept designed around secure organization and management of important digital documents and data.",
      points: [
        "Designed around secure organization and management of important digital documents/data.",
        "Explores intelligent functionality for a digital information vault.",
        "Focused on practical data organization and protection."
      ],
      tags: ["AI", "Digital Information Management"]
    }
  };

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalPoints = document.getElementById("modal-points");
  const modalTags = document.getElementById("modal-tags");

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = PROJECT_DATA[btn.dataset.project];
      if (!data || !modal) return;

      modalBadge.textContent = data.badge;
      modalTitle.textContent = data.title;
      modalSummary.textContent = data.summary;

      modalPoints.innerHTML = "";
      data.points.forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        modalPoints.appendChild(li);
      });

      modalTags.innerHTML = "";
      data.tags.forEach((tag) => {
        const li = document.createElement("li");
        li.className = "tag";
        li.textContent = tag;
        modalTags.appendChild(li);
      });

      modal.showModal();
    });
  });

  modalClose?.addEventListener("click", () => modal?.close());
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });

  // 8. Contact form (opens prefilled mailto link with validation)
  const contactForm = document.getElementById("contact-form");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in all fields before sending.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:thanirika9@gmail.com?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
    contactForm.reset();
  });

  // 9. Active section highlight on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link:not(.nav-cta)");

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${id}`
              );
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // 10. Current year in footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
