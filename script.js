/* ═══════════════════════════════════════════════════════════
   AURUM — Luxury Restaurant JavaScript
   Theme · GSAP Animations · Booking · Auth · Navigation
   ═══════════════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {
  /* ─────────────────────────────────────────────────────
       1. THEME SYSTEM
       ───────────────────────────────────────────────────── */
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function setTheme(theme) {
    html.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "🌙" : "☀️";
    localStorage.setItem("aurum-theme", theme);

    // Animate icon rotation
    gsap.fromTo(
      themeIcon,
      { rotation: -180, scale: 0 },
      { rotation: 0, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
    );
  }

  // Initialize theme
  const savedTheme = localStorage.getItem("aurum-theme");
  setTheme(savedTheme || getSystemTheme());

  themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });

  // Listen for system theme changes
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!localStorage.getItem("aurum-theme")) {
        setTheme(e.matches ? "dark" : "light");
      }
    });

  /* ─────────────────────────────────────────────────────
       2. NAVBAR
       ───────────────────────────────────────────────────── */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;

      if (scrollY > 80) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      lastScroll = scrollY;
    },
    { passive: true },
  );

  // Hamburger toggle
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
    document.body.style.overflow = navLinks.classList.contains("active")
      ? "hidden"
      : "";
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  /* ─────────────────────────────────────────────────────
       3. GSAP — HERO ANIMATIONS
       ───────────────────────────────────────────────────── */
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance timeline
  const heroTL = gsap.timeline({ delay: 0.3 });

  heroTL
    .to("#heroTagline", {
      opacity: 1,
      duration: 1,
      ease: "power2.out",
    })
    .to(
      ".title-line",
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      },
      "-=0.5",
    )
    .to(
      "#heroDesc",
      {
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
      },
      "-=0.4",
    )
    .to(
      "#heroCtas",
      {
        opacity: 1,
        duration: 0.7,
        ease: "power2.out",
      },
      "-=0.3",
    )
    .to(
      "#heroScroll",
      {
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
      },
      "-=0.2",
    );

  /* ─────────────────────────────────────────────────────
       4. GSAP — SCROLL ANIMATIONS
       ───────────────────────────────────────────────────── */
  // Animate all elements with .animate-on-scroll
  const animateElements = document.querySelectorAll(".animate-on-scroll");

  animateElements.forEach((el, index) => {
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        end: "top 50%",
        toggleActions: "play none none none",
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: el.closest(".gallery-grid, .testimonial-grid, .menu-grid")
        ? (Array.from(el.parentElement.children).indexOf(el) % 3) * 0.12
        : 0,
      ease: "power2.out",
    });
  });

  // Section labels — slide in from left
  gsap.utils.toArray(".section-label").forEach((label) => {
    gsap.from(label, {
      scrollTrigger: {
        trigger: label,
        start: "top 90%",
        toggleActions: "play none none none",
      },
      x: -30,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
    });
  });

  // Section titles — reveal
  gsap.utils.toArray(".section-title").forEach((title) => {
    gsap.from(title, {
      scrollTrigger: {
        trigger: title,
        start: "top 88%",
        toggleActions: "play none none none",
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  });

  // About divider line expand
  gsap.from(".about-divider", {
    scrollTrigger: {
      trigger: ".about-divider",
      start: "top 88%",
      toggleActions: "play none none none",
    },
    width: 0,
    duration: 0.8,
    ease: "power2.inOut",
  });

  // Experience counter animation
  const expNumber = document.querySelector(".experience-number");
  if (expNumber) {
    ScrollTrigger.create({
      trigger: expNumber,
      start: "top 85%",
      onEnter: () => {
        gsap.from(expNumber, {
          textContent: 0,
          duration: 2,
          snap: { textContent: 1 },
          ease: "power2.out",
          onUpdate: function () {
            expNumber.textContent =
              Math.ceil(parseFloat(expNumber.textContent)) + "+";
          },
        });
      },
      once: true,
    });
  }

  /* ─────────────────────────────────────────────────────
       5. MENU TABS & CARDS
       ───────────────────────────────────────────────────── */
  const menuTabs = document.querySelectorAll(".menu-tab");
  const menuCards = document.querySelectorAll(".menu-card");

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const category = tab.dataset.category;

      // Update active tab
      menuTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      // Filter cards with GSAP
      menuCards.forEach((card) => {
        if (card.dataset.category === category) {
          card.style.display = "";
          gsap.fromTo(
            card,
            { opacity: 0, y: 20, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5,
              ease: "power2.out",
              delay:
                Array.from(
                  card.parentElement.querySelectorAll(
                    `[data-category="${category}"]`,
                  ),
                ).indexOf(card) * 0.08,
            },
          );
        } else {
          gsap.to(card, {
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
              card.style.display = "none";
            },
          });
        }
      });
    });
  });

  // Menu card hover micro-interactions
  menuCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card.querySelector(".menu-card-image img"), {
        scale: 1.08,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(card.querySelector(".menu-card-price"), {
        scale: 1.1,
        color: "var(--accent-hover)",
        duration: 0.3,
        ease: "power2.out",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card.querySelector(".menu-card-image img"), {
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(card.querySelector(".menu-card-price"), {
        scale: 1,
        color: "var(--accent)",
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });

  /* ─────────────────────────────────────────────────────
       6. BOOKING FORM
       ───────────────────────────────────────────────────── */
  const bookingForm = document.getElementById("bookingForm");
  const bookingConfirmation = document.getElementById("bookingConfirmation");
  const newBookingBtn = document.getElementById("newBookingBtn");

  // Set minimum date to today
  const dateInput = document.getElementById("bookDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(bookingForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const date = formData.get("date");
    const time = formData.get("time");
    const guests = formData.get("guests");
    const notes = formData.get("notes");

    // Format the date nicely
    const formattedDate = new Date(date + "T00:00:00").toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      },
    );

    // Format the time
    const [h, m] = time.split(":");
    const hour = parseInt(h);
    const formattedTime = `${hour > 12 ? hour - 12 : hour}:${m} ${hour >= 12 ? "PM" : "AM"}`;

    // Populate confirmation
    document.getElementById("confirmName").textContent = name;
    document.getElementById("confirmEmail").textContent = email;
    document.getElementById("confirmDetails").innerHTML = `
            <strong>📅 Date:</strong> ${formattedDate}<br>
            <strong>🕐 Time:</strong> ${formattedTime}<br>
            <strong>👥 Guests:</strong> ${guests}<br>
            ${notes ? `<strong>📝 Notes:</strong> ${notes}` : ""}
        `;

    // Animate transition
    gsap.to(bookingForm, {
      opacity: 0,
      y: -20,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => {
        bookingForm.style.display = "none";
        bookingConfirmation.style.display = "block";
        gsap.fromTo(
          bookingConfirmation,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        );
        gsap.fromTo(
          ".confirmation-icon",
          { scale: 0, rotation: -180 },
          {
            scale: 1,
            rotation: 0,
            duration: 0.7,
            ease: "back.out(1.7)",
            delay: 0.2,
          },
        );
      },
    });
  });

  // New booking
  newBookingBtn.addEventListener("click", () => {
    gsap.to(bookingConfirmation, {
      opacity: 0,
      y: -20,
      duration: 0.3,
      onComplete: () => {
        bookingConfirmation.style.display = "none";
        bookingForm.reset();
        bookingForm.style.display = "block";
        gsap.fromTo(
          bookingForm,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
        );
      },
    });
  });

  /* ─────────────────────────────────────────────────────
       7. LOGIN MODAL
       ───────────────────────────────────────────────────── */
  const loginBtn = document.getElementById("loginBtn");
  const loginModal = document.getElementById("loginModal");
  const modalClose = document.getElementById("modalClose");
  const modalTabs = document.querySelectorAll(".modal-tab");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  function openModal() {
    loginModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    loginModal.classList.remove("active");
    document.body.style.overflow = "";
  }

  loginBtn.addEventListener("click", openModal);
  modalClose.addEventListener("click", closeModal);

  // Close on overlay click
  loginModal.addEventListener("click", (e) => {
    if (e.target === loginModal) closeModal();
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && loginModal.classList.contains("active")) {
      closeModal();
    }
  });

  // Modal tab switching
  modalTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      modalTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const targetTab = tab.dataset.tab;

      if (targetTab === "login") {
        gsap.to(signupForm, {
          opacity: 0,
          duration: 0.2,
          onComplete: () => {
            signupForm.style.display = "none";
            loginForm.style.display = "block";
            gsap.fromTo(
              loginForm,
              { opacity: 0 },
              { opacity: 1, duration: 0.3 },
            );
          },
        });
      } else {
        gsap.to(loginForm, {
          opacity: 0,
          duration: 0.2,
          onComplete: () => {
            loginForm.style.display = "none";
            signupForm.style.display = "block";
            gsap.fromTo(
              signupForm,
              { opacity: 0 },
              { opacity: 1, duration: 0.3 },
            );
          },
        });
      }
    });
  });

  // Form submissions (demo only)
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = loginForm.querySelector(".btn");
    const originalText = btn.textContent;
    btn.textContent = "Signing in...";
    btn.style.opacity = "0.7";
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = "Welcome back! ✦";
      btn.style.opacity = "1";
      setTimeout(() => {
        closeModal();
        btn.textContent = originalText;
        btn.disabled = false;
        loginForm.reset();
      }, 1200);
    }, 1500);
  });

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = signupForm.querySelector(".btn");
    const originalText = btn.textContent;
    btn.textContent = "Creating account...";
    btn.style.opacity = "0.7";
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = "Account created! ✦";
      btn.style.opacity = "1";
      setTimeout(() => {
        closeModal();
        btn.textContent = originalText;
        btn.disabled = false;
        signupForm.reset();
      }, 1200);
    }, 1500);
  });

  /* ─────────────────────────────────────────────────────
       8. SMOOTH SCROLL FOR ANCHOR LINKS
       ───────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition =
          targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  /* ─────────────────────────────────────────────────────
       9. BUTTON HOVER MICRO-INTERACTIONS
       ───────────────────────────────────────────────────── */
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      gsap.to(btn, {
        scale: 1.03,
        duration: 0.25,
        ease: "power2.out",
      });
    });

    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, {
        scale: 1,
        duration: 0.25,
        ease: "power2.out",
      });
    });
  });

  /* ─────────────────────────────────────────────────────
       10. PARALLAX EFFECT ON HERO
       ───────────────────────────────────────────────────── */
  gsap.to(".hero", {
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
    backgroundPositionY: "30%",
    ease: "none",
  });

  // Hero content fade on scroll
  gsap.to(".hero-content", {
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "60% top",
      scrub: true,
    },
    opacity: 0,
    y: -60,
    ease: "none",
  });

  /* ─────────────────────────────────────────────────────
       11. GALLERY HOVER EFFECTS
       ───────────────────────────────────────────────────── */
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("mouseenter", () => {
      gsap.to(item.querySelector("img"), {
        scale: 1.06,
        duration: 0.7,
        ease: "power2.out",
      });
    });

    item.addEventListener("mouseleave", () => {
      gsap.to(item.querySelector("img"), {
        scale: 1,
        duration: 0.7,
        ease: "power2.out",
      });
    });
  });

  /* ─────────────────────────────────────────────────────
       12. TESTIMONIAL CARD INTERACTIONS
       ───────────────────────────────────────────────────── */
  document.querySelectorAll(".testimonial-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        y: -6,
        boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
        duration: 0.35,
        ease: "power2.out",
      });
      gsap.to(card.querySelector(".testimonial-stars"), {
        scale: 1.1,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        y: 0,
        boxShadow: "none",
        duration: 0.35,
        ease: "power2.out",
      });
      gsap.to(card.querySelector(".testimonial-stars"), {
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });

  /* ─────────────────────────────────────────────────────
       13. CONTACT ITEMS STAGGER
       ───────────────────────────────────────────────────── */
  gsap.from(".contact-item", {
    scrollTrigger: {
      trigger: ".contact-details",
      start: "top 85%",
      toggleActions: "play none none none",
    },
    opacity: 0,
    x: -30,
    stagger: 0.12,
    duration: 0.6,
    ease: "power2.out",
  });

  // Booking features stagger
  gsap.from(".booking-feature", {
    scrollTrigger: {
      trigger: ".booking-features",
      start: "top 85%",
      toggleActions: "play none none none",
    },
    opacity: 0,
    x: -20,
    stagger: 0.15,
    duration: 0.6,
    ease: "power2.out",
  });
});
