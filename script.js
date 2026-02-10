/* MODAL */
const modal = document.getElementById("modal");
document.getElementById("openModal").onclick = () =>
  modal.classList.remove("hidden");
document.getElementById("closeModal").onclick = () =>
  modal.classList.add("hidden");
modal.onclick = (e) => e.target === modal && modal.classList.add("hidden");

/* GALLERY FILTER */
const filters = document.querySelectorAll(".filter");
const imgs = document.querySelectorAll(".gallery-img");

filters.forEach((btn) => {
  btn.onclick = () => {
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");

    imgs.forEach((img) => {
      img.style.display =
        btn.dataset.filter === "all" ||
        img.dataset.category === btn.dataset.filter
          ? "block"
          : "none";
    });
  };
});

/* LIGHTBOX */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
let index = 0;

imgs.forEach((img, i) => {
  img.onclick = () => {
    index = i;
    lightboxImg.src = img.src;
    lightbox.classList.remove("hidden");
  };
});

document.getElementById("next").onclick = () => {
  index = (index + 1) % imgs.length;
  lightboxImg.src = imgs[index].src;
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + imgs.length) % imgs.length;
  lightboxImg.src = imgs[index].src;
};

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.classList.add("hidden");
});
