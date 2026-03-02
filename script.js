const links = document.querySelectorAll(".nav-links a");
const indicator = document.querySelector(".nav-indicator");

links.forEach(link => {
  link.addEventListener("mouseenter", () => {
    indicator.style.width = link.offsetWidth + "px";
    indicator.style.left = link.offsetLeft + "px";
  });
});

// Reset when mouse leaves navbar
document.querySelector(".nav-links").addEventListener("mouseleave", () => {
  indicator.style.width = "0";
});
const slides = document.querySelectorAll(".carousel img");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 3000);

const skillSection = document.querySelector(".skills");
const skillBars = document.querySelectorAll(".skill-progress");

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillBars.forEach(bar => {
        bar.style.width = bar.getAttribute("data-width");
      });
    }
  });
}, { threshold: 0.3 });

skillObserver.observe(skillSection);




