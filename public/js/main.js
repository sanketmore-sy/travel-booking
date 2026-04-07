// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 60);
});

// Mobile nav toggle
function toggleNav() {
  document.getElementById('navLinks')?.classList.toggle('open');
  document.getElementById('burger')?.classList.toggle('active');
}

// Hero background slider
const slides = document.querySelectorAll('.hero-slide');
if (slides.length) {
  let cur = 0;
  setInterval(() => {
    slides[cur].classList.remove('active');
    cur = (cur + 1) % slides.length;
    slides[cur].classList.add('active');
  }, 5000);
}

// Auto-dismiss alerts
document.querySelectorAll('.alert-error, .toast-success').forEach(el => {
  setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 400); }, 5000);
});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.tour-card, .why-card, .stat').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});