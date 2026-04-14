AOS.init({
  duration: 900,
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      // Close mobile menu if open
      document.querySelector(".nav-menu").classList.remove("active");
      document.querySelector(".hamburger").classList.remove("active");
    }
  });
});

// Hamburger menu toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close menu on outside click (mobile)
const header = document.querySelector("header");
document.addEventListener("click", (e) => {
  if (!header.contains(e.target)) {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  }
});

// Form submission (demo)
document
  .querySelector(".contact-form button")
  .addEventListener("click", function (e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent. We will contact you soon.");
  });
