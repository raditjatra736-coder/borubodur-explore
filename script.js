document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('#navbar');
  const menuToggle = document.querySelector('#menuToggle');
  const navMenu = document.querySelector('#navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const initIcons = () => window.lucide?.createIcons();
  initIcons();
  window.addEventListener('load', initIcons);

  const updateNavbar = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  const setMenu = open => {
    navMenu.classList.toggle('open', open);
    navbar.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', open);
    menuToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    menuToggle.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}"></i>`;
    initIcons();
  };

  menuToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
  navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => event.key === 'Escape' && setMenu(false));

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.hash === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(section => sectionObserver.observe(section));

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }

  document.querySelector('#year').textContent = new Date().getFullYear();

  document.querySelectorAll('.g-item img, .about-photo img').forEach(img => {
    img.addEventListener('error', () => img.style.display = 'none');
  });
});
