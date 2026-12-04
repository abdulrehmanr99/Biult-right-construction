const PROJECTS_DATA = {
  "modern-family-home": {
    title: "Modern Family Home",
    category: "Residential",
    location: "Karen, Nairobi",
    timeline: "11 Months",
    area: "420 sqm",
    image: "/src/assets/images/residential_home_1796377212270.jpg",
    summary:
      "A two-story contemporary residence featuring reinforced concrete framing, energy-efficient double-glazed floor-to-ceiling windows, natural slate cladding, and bespoke landscaped grounds.",
  },
  "office-complex": {
    title: "Office Complex",
    category: "Commercial",
    location: "Westlands, Nairobi",
    timeline: "18 Months",
    area: "4,800 sqm",
    image: "/src/assets/images/commercial_office_1796377211478.jpg",
    summary:
      "Grade-A commercial headquarters built with curtain-wall glazing, structural steel and concrete composite slabs, acoustic floor assemblies, and an accessible landscaped arrival plaza.",
  },
  "luxury-villa": {
    title: "Luxury Villa",
    category: "Residential",
    location: "Runda, Nairobi",
    timeline: "14 Months",
    area: "560 sqm",
    image: "/src/assets/images/luxury_villa_1796377213522.jpg",
    summary:
      "Custom private villa combining hand-dressed limestone masonry, cantilevered timber-soffit terraces, indoor-outdoor courtyard glazing, and rainwater harvesting infrastructure.",
  },
  "retail-building": {
    title: "Retail Building",
    category: "Commercial",
    location: "Kilimani, Nairobi",
    timeline: "12 Months",
    area: "2,350 sqm",
    image: "/src/assets/images/retail_building_1796377213448.jpg",
    summary:
      "Mixed-use commercial plaza engineered for high foot traffic with wide anodized-aluminum shopfronts, natural stone facade bands, and shaded pedestrian walkways.",
  },
};

const BLOG_ARTICLES = [
  {
    date: "November 2026",
    readTime: "4 min read",
    title: "Pre-Construction Cost Control: How Early Quantities Prevent Mid-Build Overruns",
    summary:
      "A practical breakdown of how bill-of-quantities verification, soil testing, and supplier scheduling keep residential and commercial budgets predictable from foundation to handover.",
  },
  {
    date: "October 2026",
    readTime: "5 min read",
    title: "Selecting Curtain-Wall Glazing and Thermal Masonry for Nairobi Commercial Builds",
    summary:
      "Balancing daylighting, solar heat gain, and long-term facade maintenance across mid-rise office and retail developments in East Africa.",
  },
  {
    date: "September 2026",
    readTime: "3 min read",
    title: "Structural Inspection Checklist Before Renovating Load-Bearing Spaces",
    summary:
      "What property owners should verify with structural engineers before removing internal partitions or adding second-story extensions.",
  },
];

function initStickyHeader() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const updateHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileNavDrawer");
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    drawer.hidden = !isOpen;
  };

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!isCurrentlyOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

function initSmoothScrollAndServiceLinks() {
  const serviceSelect = document.getElementById("serviceRequired");

  document.querySelectorAll("[data-select-service]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const selectedService = trigger.getAttribute("data-select-service");
      if (serviceSelect && selectedService) {
        serviceSelect.value = selectedService;
      }
    });
  });

  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }
}

function initActiveNavOnScroll() {
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute("data-section")))
    .filter(Boolean);

  if (!sections.length) return;

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("data-section") === sectionId;
      link.classList.toggle("active", matches);
    });
  };

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-35% 0px -50% 0px",
      threshold: 0.05,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function initProjectFilters() {
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const projectCards = Array.from(document.querySelectorAll(".project-card[data-category]"));
  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;

        card.classList.remove("is-filtering-in");
        if (shouldShow) {
          card.classList.remove("is-hidden");
          void card.offsetWidth;
          card.classList.add("is-filtering-in");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });
}

function initRevealAnimations() {
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

function initModals() {
  const modal = document.getElementById("infoModal");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeBtn = document.getElementById("modalCloseBtn");
  if (!modal || !modalKicker || !modalTitle || !modalBody || !closeBtn) return;

  let lastTrigger = null;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  const openModal = ({ kicker, title, contentHtml, trigger }) => {
    lastTrigger = trigger || null;
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalBody.innerHTML = contentHtml;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  document.querySelectorAll("[data-project-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-project-id");
      const project = PROJECTS_DATA[id];
      if (!project) return;

      const html = `
        <img src="${project.image}" alt="${project.title}" class="modal-project-img" referrerpolicy="no-referrer" />
        <div class="modal-meta-grid">
          <div>
            <span class="modal-meta-label">Location</span>
            <span class="modal-meta-value">${project.location}</span>
          </div>
          <div>
            <span class="modal-meta-label">Duration</span>
            <span class="modal-meta-value">${project.timeline}</span>
          </div>
          <div>
            <span class="modal-meta-label">Built Area</span>
            <span class="modal-meta-value">${project.area}</span>
          </div>
        </div>
        <p class="modal-desc">${project.summary}</p>
        <a href="#contact" class="btn btn-primary" id="modalQuoteAction">Request Similar Project Quote</a>
      `;

      openModal({
        kicker: `${project.category} Project`,
        title: project.title,
        contentHtml: html,
        trigger: btn,
      });

      const quoteAction = document.getElementById("modalQuoteAction");
      if (quoteAction) {
        quoteAction.addEventListener("click", () => {
          const serviceSelect = document.getElementById("serviceRequired");
          const detailsInput = document.getElementById("projectDetails");
          if (serviceSelect) {
            serviceSelect.value = `${project.category} Construction`;
          }
          if (detailsInput && !detailsInput.value.trim()) {
            detailsInput.value = `Inquiry regarding a ${project.category.toLowerCase()} build similar to ${project.title}.`;
          }
          closeModal();
        });
      }
    });
  });

  document.querySelectorAll("[data-open-blog='true']").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const articlesHtml = `
        <div class="blog-article-list">
          ${BLOG_ARTICLES.map(
            (article) => `
            <article class="blog-article-item">
              <p class="blog-article-meta">${article.date} · ${article.readTime}</p>
              <h3 class="blog-article-title">${article.title}</h3>
              <p class="blog-article-summary">${article.summary}</p>
            </article>
          `
          ).join("")}
        </div>
      `;

      openModal({
        kicker: "BuildRight Field Notes",
        title: "Construction Insights & Guides",
        contentHtml: articlesHtml,
        trigger: link,
      });
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initContactForm() {
  const form = document.getElementById("quoteForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  const fields = {
    fullName: {
      input: document.getElementById("fullName"),
      error: document.getElementById("fullNameError"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your full name."),
    },
    emailAddress: {
      input: document.getElementById("emailAddress"),
      error: document.getElementById("emailAddressError"),
      validate: (val) => {
        const trimmed = val.trim();
        if (!trimmed) return "Please enter your email address.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(trimmed) ? "" : "Please enter a valid email address.";
      },
    },
    phoneNumber: {
      input: document.getElementById("phoneNumber"),
      error: document.getElementById("phoneNumberError"),
      validate: (val) => {
        const digits = val.replace(/\D/g, "");
        return digits.length >= 7 ? "" : "Please enter a valid phone number.";
      },
    },
    serviceRequired: {
      input: document.getElementById("serviceRequired"),
      error: document.getElementById("serviceRequiredError"),
      validate: (val) => (val ? "" : "Please select the construction service you need."),
    },
    projectDetails: {
      input: document.getElementById("projectDetails"),
      error: document.getElementById("projectDetailsError"),
      validate: (val) =>
        val.trim().length >= 10
          ? ""
          : "Please provide at least a short summary of your project (10+ characters).",
    },
  };

  const validateField = (fieldKey) => {
    const field = fields[fieldKey];
    if (!field || !field.input || !field.error) return true;

    const message = field.validate(field.input.value);
    field.error.textContent = message;
    field.input.classList.toggle("is-invalid", Boolean(message));
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  };

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.input) return;

    field.input.addEventListener("blur", () => validateField(key));
    field.input.addEventListener("input", () => {
      if (field.input.classList.contains("is-invalid")) {
        validateField(key);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const results = Object.keys(fields).map((key) => validateField(key));
    const isValid = results.every(Boolean);

    if (!isValid) {
      statusEl.hidden = false;
      statusEl.className = "form-status is-error";
      statusEl.textContent = "Please review and correct the highlighted fields above before submitting.";

      const firstInvalid = Object.values(fields).find((f) =>
        f.input?.classList.contains("is-invalid")
      );
      if (firstInvalid?.input) {
        firstInvalid.input.focus();
      }
      return;
    }

    const name = fields.fullName.input.value.trim();
    const service = fields.serviceRequired.input.value;

    statusEl.hidden = false;
    statusEl.className = "form-status is-success";
    statusEl.textContent = `Thank you, ${name}. Your ${service} inquiry has been validated and prepared. No backend email service is connected in this preview—please send directly to info@buildright.co.ke or call +254 712 345 678.`;

    form.reset();
    Object.values(fields).forEach((field) => {
      if (field.input) {
        field.input.classList.remove("is-invalid");
        field.input.removeAttribute("aria-invalid");
      }
      if (field.error) {
        field.error.textContent = "";
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initMobileMenu();
  initSmoothScrollAndServiceLinks();
  initActiveNavOnScroll();
  initProjectFilters();
  initRevealAnimations();
  initModals();
  initContactForm();
});
