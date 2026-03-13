const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");
const revealElements = document.querySelectorAll(".reveal");
const backToTop = document.getElementById("backToTop");
const scrollBtn = document.getElementById("scrollBtn");
const progressBar = document.getElementById("progressBar");

/* =========================
   THEME TOGGLE
========================= */
function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

(function initTheme() {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme) {
    applyTheme(savedTheme);
    return;
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light");
})();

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

navItems.forEach(link => {
  link.addEventListener("click", () => {
    menuToggle?.classList.remove("active");
    navLinks?.classList.remove("show");
  });
});

/* =========================
   OUTSIDE CLICK MENU CLOSE
========================= */
document.addEventListener("click", (event) => {
  if (!menuToggle || !navLinks) return;

  const clickedInsideMenu = navLinks.contains(event.target);
  const clickedOnToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedOnToggle) {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("show");
  }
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
const revealObserver = new IntersectionObserver((entries, observer) => {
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
  revealObserver.observe(element);
});

/* =========================
   BACK TO TOP
========================= */
backToTop?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* =========================
   SCROLL PROGRESS BAR
========================= */
function updateProgressBar() {
  if (!progressBar) return;

  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  progressBar.style.width = `${progress}%`;
}

/* =========================
   SCROLL EVENTS
========================= */
window.addEventListener("scroll", () => {
  backToTop?.classList.toggle("show", window.scrollY > 500);
  setActiveLink();
  updateProgressBar();
});

/* =========================
   INITIAL CALLS
========================= */
setActiveLink();
updateProgressBar();