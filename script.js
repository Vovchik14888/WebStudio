document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.querySelector('.header_second_box--btn');
  const modal = document.getElementById('modal');
  const closeBtn = document.getElementById('closeModal');

  if (!openBtn || !modal || !closeBtn) {
    console.log('Ошибка: элементы не найдены');
    return;
  }

  openBtn.addEventListener('click', () => {
    modal.classList.add('active');
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
});


const burgerBtn = document.querySelector('.burger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuClose = document.querySelector('.mobile-menu__close');

function openMenu() {
  burgerBtn.classList.add('active');
  mobileMenu.classList.add('open');
  document.body.classList.add('no-scroll');
}

function closeMenu() {
  burgerBtn.classList.remove('active');
  mobileMenu.classList.remove('open');
  document.body.classList.remove('no-scroll');
}

if (burgerBtn && mobileMenu) {
  burgerBtn.addEventListener('click', openMenu);

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMenu);
  }

  // Закрити при кліку на посилання
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Закрити при кліку на оверлей
  mobileMenu.addEventListener('click', e => {
    if (e.target === mobileMenu) closeMenu();
  });
}