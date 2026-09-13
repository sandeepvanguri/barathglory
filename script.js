const heroVisual = document.getElementById('hero-visual');
const heroContent = document.getElementById('hero-content');
const heroNote = document.getElementById('hero-note');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

if (!prefersReducedMotion && window.innerWidth > 800) {
  window.addEventListener('pointermove', (event) => {
    const x = event.clientX / window.innerWidth - .5;
    const y = event.clientY / window.innerHeight - .5;
    heroVisual.style.transform = `scale(1.055) translate(${x * -18}px, ${y * -12}px)`;
    heroContent.style.transform = `translate3d(${x * 8}px, ${y * 5}px, 0)`;
    heroNote.style.transform = `rotate(${-3 + x * 3}deg) translate3d(${x * 10}px, ${y * 8}px, 0)`;
  });
}
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
}));
const form = document.getElementById('enquiry-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) { status.textContent = 'Please add your name and a valid email address before continuing.'; form.reportValidity(); return; }
  const data = new FormData(form);
  const subject = encodeURIComponent(`Varanasi journey enquiry from ${data.get('name')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPreferred month: ${data.get('month') || 'Not specified'}\nGroup size: ${data.get('group') || 'Not specified'}\nInterests: ${data.get('interest') || 'Not specified'}`);
  status.textContent = 'Your email app will open with your enquiry ready to send.';
  window.location.href = `mailto:eshankmishra8@gmail.com?subject=${subject}&body=${body}`;
});