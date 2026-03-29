/* =============================================
   PORTFOLIO — Suhendro Purnomo
   js/main.js
   ============================================= */

/* ── Tailwind custom config ── */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        dark: "#0a0f1e",
        darker: "#060b16",
        primary: "#38bdf8",
        secondary: "#94a3b8",
        accent: "#0ea5e9",
        glow: "#38bdf820",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "fade-in": "fadeIn 1s ease forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
};

/* ── Run after DOM ready ── */
document.addEventListener("DOMContentLoaded", () => {
  /* -- Floating particles -- */
  function createParticles() {
    const container = document.getElementById("particles");
    if (!container) return;
    for (let i = 0; i < 15; i++) {
      const p = document.createElement("div");
      const size = Math.random() * 3 + 1;
      p.className = "particle";
      p.style.cssText = `
                width: ${size}px; height: ${size}px;
                left: ${Math.random() * 100}%;
                animation-duration: ${Math.random() * 20 + 15}s;
                animation-delay: ${Math.random() * 10}s;
            `;
      container.appendChild(p);
    }
  }
  createParticles();

  /* -- Navbar scroll effect -- */
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      navbar.style.background = "rgba(10, 15, 30, 0.95)";
      navbar.style.backdropFilter = "blur(12px)";
      navbar.style.borderBottom = "1px solid rgba(56, 189, 248, 0.1)";
    } else {
      navbar.style.background = "transparent";
      navbar.style.backdropFilter = "none";
      navbar.style.borderBottom = "none";
    }
  });

  /* -- Mobile menu toggle -- */
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("open"));

  /* -- Scroll reveal -- */
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
  );
  reveals.forEach((el) => observer.observe(el));

  /* -- Hero fade-up animation -- */
  document.querySelectorAll('[style*="animation-delay"]').forEach((el) => {
    const delay = parseFloat(el.style.animationDelay) || 0;
    setTimeout(() => {
      el.style.opacity = "1";
      el.style.animation = "fadeUp 0.8s ease forwards";
    }, delay * 1000);
  });
});
