// SCROLL ANIMATION
window.addEventListener("scroll", reveal);

function reveal() {
  let reveals = document.querySelectorAll(".reveal");

  for (let i = 0; i < reveals.length; i++) {
    let windowHeight = window.innerHeight;
    let elementTop = reveals[i].getBoundingClientRect().top;
    let elementVisible = 120;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    }
  }
}

// Glow effect on mouse move
document.addEventListener("mousemove", (e) => {
  let glow = document.querySelector(".hero");
  let x = e.clientX;
  let y = e.clientY;

  glow.style.background = `radial-gradient(circle at ${x}px ${y}px, #5a189a, #0a0014)`;
});