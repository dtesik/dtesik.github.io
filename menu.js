document.documentElement.classList.add('js');
const button = document.querySelector('.menu-button');
const menu = document.getElementById('menu');
function setOpen(open) {
  button.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
}
button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
