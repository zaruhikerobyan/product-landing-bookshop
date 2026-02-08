// Active section highlight
const sections = document.querySelectorAll("section, header");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) current = section.getAttribute("id");
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current)
      link.classList.add("active");
  });
});

// Modal
const modal = document.getElementById("modal");
const getStartedBtn = document.getElementById("getStartedBtn");
const closeBtn = document.querySelector(".close-btn");
const ctaForm = document.getElementById("ctaForm");

getStartedBtn.addEventListener("click", () => (modal.style.display = "block"));
closeBtn.addEventListener("click", () => (modal.style.display = "none"));
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

ctaForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert(
    `Thank you, ${ctaForm.name.value}! We'll contact you at ${ctaForm.email.value}.`,
  );
  modal.style.display = "none";
  ctaForm.reset();
});
