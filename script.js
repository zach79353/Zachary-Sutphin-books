const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
}

function showMessage() {
  const message = document.getElementById('formMessage');
  if (message) {
    message.textContent = 'Thanks for joining. Hook this form up to your email platform to collect real signups.';
  }
}
