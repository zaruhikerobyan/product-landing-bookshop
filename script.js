document.addEventListener("DOMContentLoaded", () => {
  // Active nav highlight
  const sections = document.querySelectorAll("header, section");
  const links = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 150) {
        current = sec.id;
      }
    });

    links.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });

  // Modal
  const modal = document.getElementById("modal");
  const open = document.getElementById("openModal");
  const close = document.getElementById("closeModal");
  const form = document.getElementById("ctaForm");

  open.addEventListener("click", () => (modal.style.display = "block"));
  close.addEventListener("click", () => (modal.style.display = "none"));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.style.display = "none";
  });

  // Form validation
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email) {
      alert("All fields required");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Invalid email");
      return;
    }

    alert("Welcome to The Book Nook!");
    form.reset();
    modal.style.display = "none";
  });
});
