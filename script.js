/* Scroll hero */
document.getElementById("scrollBtn")?.addEventListener("click", () => {
  document.querySelector("#intro").scrollIntoView({ behavior: "smooth" });
});

/* Burger menu */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navLinks.classList.toggle("show");
});

/* Active nav link */
const navItems = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";
  document.querySelectorAll("section").forEach(section => {
    if (scrollY >= section.offsetTop - 150) {
      current = section.id;
    }
  });

  navItems.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) {
      a.classList.add("active");
    }
  });
});

/* Scroll reveal */
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.15 });

sections.forEach(section => {
  section.classList.add("hidden");
  observer.observe(section);
});

/* Back to top */
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* Inject animation CSS */
document.head.insertAdjacentHTML("beforeend", `
<style>
.hidden { opacity:0; transform:translateY(40px); }
.visible { opacity:1; transform:translateY(0); transition:.8s; }
</style>
`);
