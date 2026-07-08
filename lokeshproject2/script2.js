// Fade-in animation on scroll
window.addEventListener("scroll", () => {
  document.querySelectorAll(".fade-in").forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      sec.style.opacity = 1;
      sec.style.transition = "opacity 1s ease-in";
    }
  });
});
