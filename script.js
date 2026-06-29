// Hamburger Menu
const ham = document.getElementById('hamburger');
const nav = document.getElementById('nav');
ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  nav.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(l =>
  l.addEventListener('click', () => {
    ham.classList.remove('open');
    nav.classList.remove('open');
  })
);

// Form Validation
function submitForm(e) {
  e.preventDefault();
  const n = document.getElementById('name').value.trim();
  const em = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  const out = document.getElementById('form-msg');
  if (!n || !em || !msg) {
    out.style.color = '#e74c3c';
    out.textContent = '⚠️ Please fill in all fields!';
    return;
  }
  if (!em.includes('@')) {
    out.style.color = '#e74c3c';
    out.textContent = '⚠️ Please enter a valid email!';
    return;
  }
  out.style.color = '#2ecc71';
  out.textContent = '✅ Message sent successfully!';
  e.target.reset();
  setTimeout(() => out.textContent = '', 5000);
}