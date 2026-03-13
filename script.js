const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const scrollBtn = document.getElementById("scrollBtn");
const backToTop = document.getElementById("backToTop");
const navItems = document.querySelectorAll(".nav-links a");
const revealElements = document.querySelectorAll(".reveal");

/* =========================
   THEME : dark / light
========================= */
function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  applyTheme(savedTheme);
} else {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light");
}

themeToggle?.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(newTheme);
});

/* =========================
   SCROLL HERO BUTTON
========================= */
scrollBtn?.addEventListener("click", () => {
  document.querySelector("#intro")?.scrollIntoView({
    behavior: "smooth"
  });
});

/* =========================
   BURGER MENU
========================= */
menuToggle?.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navLinks.classList.toggle("show");
});

/* fermer menu après clic */
navItems.forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("show");
  });
});

/* =========================
   ACTIVE NAV LINK
========================= */
function setActiveLink() {
  let currentSection = "";

  document.querySelectorAll("section").forEach(section => {
    const sectionTop = section.offsetTop - 180;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

/* =========================
   REVEAL ON SCROLL
========================= */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach(element => {
  observer.observe(element);
});

/* =========================
   BACK TO TOP
========================= */
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 500);
  setActiveLink();
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* =========================
   CLOSE MENU ON OUTSIDE CLICK
========================= */
document.addEventListener("click", (e) => {
  const clickedInsideMenu = navLinks.contains(e.target);
  const clickedToggle = menuToggle.contains(e.target);

  if (!clickedInsideMenu && !clickedToggle) {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("show");
  }
});

/* initial call */
setActiveLink();