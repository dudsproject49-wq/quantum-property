
// Logo base64 — injected at build time
const LOGO_SRC = "LOGO_PLACEHOLDER";

// Cursor
const cursor = document.getElementById("cursor");
const ring   = document.getElementById("cursorRing");
if(cursor) document.addEventListener("mousemove", e => {
  cursor.style.left = (e.clientX-6)+"px"; cursor.style.top = (e.clientY-6)+"px";
  ring.style.left   = (e.clientX-20)+"px"; ring.style.top = (e.clientY-20)+"px";
});

// Nav scroll
window.addEventListener("scroll", () => {
  document.querySelector("nav")?.classList.toggle("scrolled", scrollY > 60);
});

// Set active nav link
document.querySelectorAll(".nav-links a").forEach(a => {
  if(a.href === location.href) a.classList.add("active");
});

// Inject logo
document.querySelectorAll(".nav-logo img, .footer-logo").forEach(el => {
  el.src = LOGO_SRC;
});

// Scroll reveal
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));
