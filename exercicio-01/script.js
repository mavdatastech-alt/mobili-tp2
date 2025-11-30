const toggle = document.querySelector(".menu-toggle");
const menuLinks = document.querySelector(".menu-links");

toggle.addEventListener("click", () => {
  menuLinks.classList.toggle("active");
});
