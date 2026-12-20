
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const whatsappNumber = "917453829804";
const message = encodeURIComponent(
  "Hello PIXEL WEB, I want to discuss a website project."
);

document.querySelectorAll(".whatsapp-link").forEach(link => {
  link.href = `https://wa.me/${whatsappNumber}?text=${message}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});
