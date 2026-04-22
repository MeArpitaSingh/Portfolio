const navLinks = document.querySelectorAll(".navbar-link");
const articles = document.querySelectorAll("article");

navLinks.forEach((link, index) => {
  link.addEventListener("click", () => {
    
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    articles.forEach(a => a.classList.remove("active"));
    articles[index].classList.add("active");
  });
});

const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');

document.addEventListener('mousemove', (e) => {
  dot.style.left = ring.style.left = e.clientX + 'px';
  dot.style.top = ring.style.top = e.clientY + 'px';
});