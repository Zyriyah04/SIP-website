// Scroll reveal animation
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");
    const reveal = () => {
      sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 50) sec.classList.add("show");
      });
    };
    window.addEventListener("scroll", reveal);
    reveal();
  });
  