const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light");

  toggleBtn.innerHTML = body.classList.contains("light")
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
});

/* ===== PARALLAX SCROLL ===== */
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const heroText = document.querySelector(".hero-content");

  heroText.style.transform = `translateY(${scrollY * 0.3}px)`;
});

/* ===== SCROLL REVEAL SCRIPT ===== */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 150;

    if (sectionTop < triggerPoint) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
