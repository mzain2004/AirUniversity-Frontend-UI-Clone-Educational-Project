// The menu button on small screens
const menuButton = document.getElementById('menu-button');
const menu = document.getElementById('menu');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
}

menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.classList.contains('open')) return;
  setMenu(false);
  menuButton.focus();
});
