// ===== HAMBURGER =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", (e) => {
  e.stopPropagation();
  menu.classList.toggle("active");
});

// ===== DROPDOWN =====
const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(dropdown => {
  const toggle = dropdown.querySelector(".dropdown-toggle");

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();

    dropdowns.forEach(d => {
      if (d !== dropdown) d.classList.remove("active");
    });

    dropdown.classList.toggle("active");
  });
});

// klik luar
document.addEventListener("click", () => {
  menu.classList.remove("active");
  dropdowns.forEach(d => d.classList.remove("active"));
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;

    e.preventDefault();

    const offset = document.querySelector(".navbar").offsetHeight;
    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: "smooth"
    });

    menu.classList.remove("active");
    dropdowns.forEach(d => d.classList.remove("active"));
  });
});

// ========================================
// SMOOTH SCROLL NAVBAR (SEMUA LINK)
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);

    if (!target) return;

    e.preventDefault();

    const navbarHeight =
      document.querySelector(".navbar")?.offsetHeight || 90;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.pageYOffset -
      navbarHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth"
    });

    // Tutup menu & dropdown setelah klik
    dropdowns.forEach(d => d.classList.remove("active"));
    menu?.classList.remove("active");
  });
});


// ========================================
// FLOATING BUTTON
// ========================================

const floatingBtn = document.querySelector(".floating-daftar");

window.addEventListener("scroll", () => {
  if (!floatingBtn) return;

  if (window.scrollY > 300) {
    floatingBtn.style.opacity = "1";
    floatingBtn.style.pointerEvents = "auto";
  } else {
    floatingBtn.style.opacity = "0";
    floatingBtn.style.pointerEvents = "none";
  }
});


// ========================================
// FLOW ANIMATION (INTERSECTION OBSERVER)
// ========================================

const flowSteps = document.querySelectorAll(".flow-step");

const flowObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.4 }
);

flowSteps.forEach(step => flowObserver.observe(step));


// ========================================
// BEASISWA ANIMATION
// ========================================

const beasiswaCards = document.querySelectorAll(".beasiswa-card");

const beasiswaObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.3 }
);

beasiswaCards.forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  beasiswaObserver.observe(card);
});
// ================= FAKULTAS ACCORDION =================
const fakultasHeaders = document.querySelectorAll(".fakultas-header");

fakultasHeaders.forEach(header => {
  header.addEventListener("click", () => {
    const content = header.nextElementSibling;

    // tutup semua
    document.querySelectorAll(".fakultas-content").forEach(c => {
      if (c !== content) {
        c.style.maxHeight = null;
      }
    });

    // toggle aktif
    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});
