const btnOpen = document.getElementById('menuOpen');
const btnClose = document.getElementById('menuClose');
const nav = document.getElementById('sideNav');
const overlay = document.getElementById('overlay');

const toggleMenu = () => {
  nav.classList.toggle('active');
  overlay.classList.toggle('active');
  document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : 'auto';
};

btnOpen.addEventListener('click', toggleMenu);
btnClose.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);