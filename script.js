
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a link
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// WhatsApp contact setup
// Replace with your business WhatsApp number.
// Include country code 91, without + or spaces.
const whatsappNumber = "91XXXXXXXXXX";

document.querySelectorAll(".whatsapp-link").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();

    if (whatsappNumber.includes("X")) {
      alert("Please add your WhatsApp number in script.js first.");
      return;
    }

    const message = encodeURIComponent(
      "Hello PIXEL WEB! I am interested in getting a website for my business. Please share more details."
    );

    const url =
      `https://wa.me/${whatsappNumber}?text=${message}`;

    window.open(url, "_blank", "noopener,noreferrer");
  });
});
