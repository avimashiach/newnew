document.addEventListener("DOMContentLoaded", function () {
  // --------------------
  // ניווט למובייל
  // --------------------
  const navToggle = document.querySelector(".nav-toggle-button");
  const nav = document.querySelector("#mobileNav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active");
      nav.classList.toggle("open");
    });
  }

  // --------------------
  // חלונית Cookies
  // --------------------
  const cookieBanner = document.getElementById("cookie-banner");
  const acceptBtn = document.getElementById("accept-cookies");
  const declineBtn = document.getElementById("decline-cookies");

  if (cookieBanner && acceptBtn && declineBtn) {
    const cookiesAccepted = localStorage.getItem("cookiesAccepted");

    if (!cookiesAccepted) {
      cookieBanner.classList.add("show");
    } else {
      cookieBanner.classList.remove("show");
    }

    acceptBtn.addEventListener("click", () => {
      localStorage.setItem("cookiesAccepted", "true");
      cookieBanner.classList.remove("show");
    });

    declineBtn.addEventListener("click", () => {
      localStorage.setItem("cookiesAccepted", "false");
      cookieBanner.classList.remove("show");
    });
  }

  // --------------------
  // חלקיקים / אפקט גרפי
  // --------------------
  const particlesContainer = document.querySelector(".particles");
  if (particlesContainer) {
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      const size = Math.random() * 4 + 2;
      particle.style.width = size + "px";
      particle.style.height = size + "px";
      particle.style.animationDuration = `${Math.random() * 10 + 5}s`;
      particle.style.opacity = Math.random() * 0.5 + 0.3;
      particlesContainer.appendChild(particle);
    }
  }
});
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");

// פתיחת וסגירת תפריט בלחיצה על הכפתור
navToggle.addEventListener("click", () => {
  mobileNav.classList.toggle("active");
});

// סגירת התפריט בעת לחיצה על קישור
const navLinks = mobileNav.querySelectorAll("a");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    mobileNav.classList.remove("active"); // סוגר את התפריט תמיד

    // אם הקישור הוא עוגן בתוך אותו עמוד
    if (link.hash) {
      e.preventDefault(); // מונע גלילה אוטומטית
      const target = document.querySelector(link.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" }); // גלילה חלקה
      }
    }
  });
});
