/* =========================================================
   Veda Technology — interactions
   Vanilla JavaScript, no dependencies.
   Each setup function is small and can be read independently.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Marks the document as JS-enabled so reveal animations only hide content
  // when JavaScript is available to show it again.
  document.documentElement.classList.add("js-enabled");

  setupYear();
  setupHeaderScroll();
  setupMobileNav();
  setupSmoothScroll();
  setupActiveNav();
  setupReveal();
  setupFAQ();
  setupBackToTop();
  setupProgramDialogs();
  setupServiceCards();
  setupContactForm(reduceMotion);
});

/* ---------- Footer year ---------- */
function setupYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

/* ---------- Sticky header shadow on scroll ---------- */
function setupHeaderScroll() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const update = () => header.classList.toggle("scrolled", window.scrollY > 20);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------- Responsive mobile navigation ---------- */
function setupMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("primaryNav");
  const closeButton = document.getElementById("navClose");
  const overlay = document.getElementById("navOverlay");

  if (!hamburger || !nav || !closeButton || !overlay) return;

  function openMenu() {
    nav.classList.add("open");
    overlay.classList.add("open");
    document.body.classList.add("menu-open");
    hamburger.setAttribute("aria-expanded", "true");
    hamburger.setAttribute("aria-label", "Close menu");
    closeButton.focus();
  }

  function closeMenu(returnFocus = false) {
    nav.classList.remove("open");
    overlay.classList.remove("open");
    document.body.classList.remove("menu-open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open menu");
    if (returnFocus) hamburger.focus();
  }

  hamburger.addEventListener("click", () => {
    nav.classList.contains("open") ? closeMenu(true) : openMenu();
  });

  closeButton.addEventListener("click", () => closeMenu(true));
  overlay.addEventListener("click", () => closeMenu(true));

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) closeMenu(true);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980 && nav.classList.contains("open")) closeMenu();
  });
}

/* ---------- Smooth scrolling for internal links ---------- */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
      });

      try {
        window.history.pushState(null, "", hash);
      } catch (error) {
        // Some local file setups block history changes; scrolling still works.
      }
    });
  });
}

/* ---------- Highlight the section currently in view ---------- */
function setupActiveNav() {
  const links = Array.from(document.querySelectorAll(".nav-link"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-42% 0px -52% 0px" });

  sections.forEach((section) => observer.observe(section));
}

/* ---------- Scroll reveal animations ---------- */
function setupReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  elements.forEach((element) => {
    // Show anything already on screen immediately, then observe the rest.
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      element.classList.add("is-visible");
      return;
    }
    observer.observe(element);
  });
}

/* ---------- Accessible FAQ accordion ---------- */
function setupFAQ() {
  const items = Array.from(document.querySelectorAll("#faqList .faq-item"));
  if (!items.length) return;

  function setItem(item, shouldOpen) {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!button || !answer) return;

    item.classList.toggle("open", shouldOpen);
    button.setAttribute("aria-expanded", String(shouldOpen));
    answer.style.maxHeight = shouldOpen ? `${answer.scrollHeight}px` : "0px";
  }

  items.forEach((item) => {
    const button = item.querySelector(".faq-question");
    if (!button) return;

    button.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      items.forEach((other) => {
        if (other !== item) setItem(other, false);
      });

      setItem(item, !isOpen);
    });
  });

  // Open the first answer so the pattern is visible immediately.
  setItem(items[0], true);

  window.addEventListener("resize", () => {
    items.forEach((item) => {
      if (item.classList.contains("open")) {
        const answer = item.querySelector(".faq-answer");
        if (answer) answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });
}

/* ---------- Back-to-top button ---------- */
function setupBackToTop() {
  const button = document.getElementById("backToTop");
  if (!button) return;

  const update = () => button.classList.toggle("visible", window.scrollY > 550);
  update();
  window.addEventListener("scroll", update, { passive: true });

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  });
}

/* ---------- Program detail dialog ---------- */
function setupProgramDialogs() {
  const dialog = document.getElementById("programDialog");
  const closeButton = document.getElementById("dialogClose");
  const doneButton = document.getElementById("dialogDone");
  const contactLink = document.getElementById("dialogContact");

  if (!dialog || !closeButton || !doneButton || !contactLink) return;

  // Content is kept in JS so the cards stay simple and reusable.
  const details = {
    "web-development": {
      title: "Web Development",
      badge: "Publicly listed",
      icon: "assets/icons/web.svg",
      description: "A publicly listed track covering HTML, CSS and JavaScript through to responsive front-end builds and practical projects.",
      focus: ["HTML & CSS", "JavaScript", "Responsive layouts", "Front-end projects"],
      note: "Summarised from publicly available Veda Technology information. Confirm current structure before enrolling."
    },
    "full-stack-development": {
      title: "Full Stack Development",
      badge: "Sample content",
      icon: "assets/icons/layers.svg",
      description: "An illustrative track outline showing how a full-stack path could connect interfaces, APIs and databases. It is not presented as a confirmed current offering.",
      focus: ["User interfaces", "APIs", "Databases", "Integration project"],
      note: "Sample content only. Ask Veda Technology whether this track is currently available."
    },
    "python-programming": {
      title: "Python Programming",
      badge: "Publicly listed",
      icon: "assets/icons/python.svg",
      description: "The official site describes core Python, automation scripts and mini application projects.",
      focus: ["Python basics", "Automation", "Mini applications", "Practice tasks"],
      note: "Summarised from publicly available Veda Technology information."
    },
    "java-programming": {
      title: "Java Programming",
      badge: "Publicly listed",
      icon: "assets/icons/java.svg",
      description: "A publicly listed area covering core Java, object-oriented concepts, collections, exception handling and problem-solving.",
      focus: ["Core Java", "OOP", "Collections", "Problem solving"],
      note: "Summarised from publicly available Veda Technology information."
    },
    "data-analytics": {
      title: "Data Analytics",
      badge: "Publicly listed",
      icon: "assets/icons/analytics.svg",
      description: "Published descriptions mention Excel, SQL, Python, Power BI and real dataset case studies.",
      focus: ["Excel", "SQL", "Python", "Power BI"],
      note: "Summarised from publicly available Veda Technology information."
    },
    "artificial-intelligence": {
      title: "Artificial Intelligence",
      badge: "Publicly referenced",
      icon: "assets/icons/ai.svg",
      description: "AI & ML appears in public application and internship references. This card describes the area without claiming a current cohort structure.",
      focus: ["Python", "Data preparation", "Machine-learning basics", "Case studies"],
      note: "Publicly referenced only. Ask for current dates, scope and eligibility."
    }
  };

  function badgeClass(label) {
    if (label === "Publicly listed") return "badge badge-public";
    if (label === "Sample content") return "badge badge-sample";
    return "badge badge-reference";
  }

  function closeDialog() {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function openDialog(key) {
    const item = details[key];
    if (!item) return;

    const badge = document.getElementById("dialogBadge");
    const icon = document.getElementById("dialogIcon");
    const title = document.getElementById("dialogTitle");
    const description = document.getElementById("dialogDescription");
    const focusList = document.getElementById("dialogFocus");
    const note = document.getElementById("dialogNote");

    if (!badge || !icon || !title || !description || !focusList || !note) return;

    badge.className = badgeClass(item.badge);
    badge.textContent = item.badge;
    icon.src = item.icon;
    title.textContent = item.title;
    description.textContent = item.description;
    note.textContent = item.note;
    contactLink.dataset.subject = `Program enquiry: ${item.title}`;

    focusList.replaceChildren();
    item.focus.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      focusList.appendChild(li);
    });

    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");

    doneButton.focus();
  }

  document.querySelectorAll("[data-program]").forEach((button) => {
    button.addEventListener("click", () => {
      // Keep the trigger available for focus restoration after closing.
      dialog.dataset.activeProgram = button.dataset.program;
      openDialog(button.dataset.program);
    });
  });

  closeButton.addEventListener("click", closeDialog);
  doneButton.addEventListener("click", closeDialog);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener("close", () => {
    const key = dialog.dataset.activeProgram;
    const trigger = Array.from(document.querySelectorAll("[data-program]"))
      .find((button) => button.dataset.program === key);
    if (trigger) trigger.focus();
  });

  contactLink.addEventListener("click", () => {
    const subjectInput = document.getElementById("subject");
    if (subjectInput && contactLink.dataset.subject) {
      subjectInput.value = contactLink.dataset.subject;
    }
    closeDialog();
  });
}

/* ---------- Service cards pre-fill the contact subject ---------- */
function setupServiceCards() {
  const subjectInput = document.getElementById("subject");
  const contactSection = document.getElementById("contact");
  if (!subjectInput || !contactSection) return;

  document.querySelectorAll("[data-contact-subject]").forEach((card) => {
    card.addEventListener("click", (event) => {
      // Let links inside a card behave normally, if any are added later.
      if (event.target instanceof Element && event.target.closest("a")) return;

      subjectInput.value = card.dataset.contactSubject;
      subjectInput.dispatchEvent(new Event("input", { bubbles: true }));

      contactSection.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
      });

      window.setTimeout(() => {
        subjectInput.focus({ preventScroll: true });
      }, 450);
    });
  });
}

/* ---------- Contact form validation (no backend) ---------- */
function setupContactForm(reduceMotion) {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  const fields = {
    name: form.querySelector("#name"),
    email: form.querySelector("#email"),
    phone: form.querySelector("#phone"),
    subject: form.querySelector("#subject"),
    message: form.querySelector("#message")
  };

  const rules = {
    name: (value) => value.trim().length >= 2 ? "" : "Enter your name (at least 2 characters).",
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? "" : "Enter a valid email address.",
    phone: (value) => {
      const digits = value.replace(/\D/g, "");
      return /^[+\d\s()-]+$/.test(value.trim()) && digits.length >= 10
        ? ""
        : "Enter a phone number with at least 10 digits.";
    },
    subject: (value) => value.trim().length >= 3 ? "" : "Enter a short subject.",
    message: (value) => value.trim().length >= 10 ? "" : "Add a little more detail (at least 10 characters)."
  };

  function setFieldState(input, message) {
    const wrapper = input.closest(".field");
    const error = wrapper ? wrapper.querySelector(".error-text") : null;

    if (wrapper) wrapper.classList.toggle("invalid", Boolean(message));
    if (error) error.textContent = message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  function validateField(name) {
    const input = fields[name];
    if (!input || !rules[name]) return "";
    const message = rules[name](input.value);
    setFieldState(input, message);
    return message;
  }

  Object.entries(fields).forEach(([name, input]) => {
    if (!input) return;

    input.addEventListener("input", () => {
      setFieldState(input, "");
      status.hidden = true;
    });

    input.addEventListener("blur", () => validateField(name));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.hidden = true;
    status.classList.remove("error");

    const invalid = [];
    Object.keys(rules).forEach((name) => {
      if (validateField(name)) invalid.push(fields[name]);
    });

    if (invalid.length) {
      status.textContent = "Please fix the highlighted fields before continuing.";
      status.classList.add("error");
      status.hidden = false;
      invalid[0].focus();
      return;
    }

    // There is no backend. Build a mailto link so the visitor can send
    // the validated details through their own email application.
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const phone = fields.phone.value.trim();
    const subject = fields.subject.value.trim();
    const message = fields.message.value.trim();
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;
    const mailto = `mailto:support@vedatechnology.in?subject=${encodeURIComponent(`[Website] ${subject}`)}&body=${encodeURIComponent(body)}`;

    status.replaceChildren();
    status.appendChild(document.createTextNode("Details look valid. Nothing has been sent by this page. "));

    const link = document.createElement("a");
    link.href = mailto;
    link.textContent = "Open your email app to send them.";
    status.appendChild(link);
    status.hidden = false;

    if (!reduceMotion && typeof status.animate === "function") {
      status.animate(
        [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 280, easing: "ease-out" }
      );
    }
  });
}
