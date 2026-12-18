(() => {
  "use strict";

  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const mobileLinks = document.querySelectorAll(".mobile-link, .mobile-cta");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const heroVideo = document.getElementById("heroVideo");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const copyButtons = document.querySelectorAll(".copy-btn");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Header scroll state & active section highlight
  const handleScroll = () => {
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", window.scrollY > 24);
    }

    const scrollPos = window.scrollY + 130;
    let currentId = "home";
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.slice(1);
      link.classList.toggle("active", targetId === currentId);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile navigation toggle
  const setMobileMenu = (isOpen) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileNav.classList.toggle("open", isOpen);
    mobileNav.setAttribute("aria-hidden", String(!isOpen));
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = !mobileNav?.classList.contains("open");
    setMobileMenu(isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMobileMenu(false);
    }
  });

  // Ensure hero video plays cleanly in browsers with strict autoplay policies
  if (heroVideo) {
    heroVideo.muted = true;
    const playPromise = heroVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Poster frame (video_frames_30fps/frame_000001.jpg) remains visible cleanly
      });
    }
  }

  // Project category filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter || "all";

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = selected === "all" || category === selected;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  // Reveal elements on scroll
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // Copy to clipboard buttons
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        const originalText = btn.textContent;
        btn.textContent = "Copied";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove("copied");
        }, 1800);
      } catch {
        // Fallback for restricted clipboard contexts
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1800);
      }
    });
  });

  // Contact form mailto composition
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "";
    const email = document.getElementById("senderEmail")?.value.trim() || "";
    const subject = document.getElementById("messageSubject")?.value.trim() || "Portfolio Inquiry";
    const message = document.getElementById("messageBody")?.value.trim() || "";

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:taufeeqahmadansari1998@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;

    if (formStatus) {
      formStatus.textContent = "Opening your email client with your message...";
    }
  });
})();
