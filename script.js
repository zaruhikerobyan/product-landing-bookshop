// Navbar active highlight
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

// Modal functionality
const modal = document.getElementById("modal");
const btn = document.getElementById("getStartedBtn");
const closeBtn = document.querySelector(".close-btn");
const form = document.getElementById("ctaForm");

// Open modal
btn.addEventListener("click", () => (modal.style.display = "block"));

// Close modal
closeBtn.addEventListener("click", () => (modal.style.display = "none"));
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.style.display = "none";
});

// Form submit with validation
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

  if (name === "" || email === "") {
    alert("Please fill in all fields.");
    return;
  }
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email.");
    return;
  }

  alert(`Thank you, ${name}! We'll contact you at ${email}.`);
  modal.style.display = "none";
  form.reset();
});
