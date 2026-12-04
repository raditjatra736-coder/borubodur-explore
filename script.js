// =====================================================
// BOROBUDUR EXPLORE - script.js
// JavaScript murni (Vanilla JS)
// =====================================================

// Tandai bahwa JavaScript aktif (dipakai CSS untuk animasi "reveal")
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {

  // ---------- 1. Ambil elemen penting ----------
  var navbar = document.getElementById('navbar');
  var menuToggle = document.getElementById('menuToggle');
  var navMenu = document.getElementById('navMenu');
  var navLinks = document.querySelectorAll('.nav-link');
  var sections = document.querySelectorAll('main section[id]');

  // ---------- 2. Aktifkan ikon Lucide (jika CDN berhasil dimuat) ----------
  function initIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
  initIcons();
  // Script Lucide memakai "defer", jadi jalankan lagi setelah semua halaman termuat
  window.addEventListener('load', initIcons);

  // ---------- 3. Navbar sticky: berubah gelap saat digulir ----------
  function updateNavbar() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  // ---------- 4. Menu hamburger (mobile) ----------
  function setMenu(open) {
    navMenu.classList.toggle('open', open);
    navbar.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', open);
    menuToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');

    // Ganti ikon: menu <-> x
    menuToggle.innerHTML = '<i data-lucide="' + (open ? 'x' : 'menu') + '"></i>';
    initIcons();
  }

  menuToggle.addEventListener('click', function () {
    setMenu(!navMenu.classList.contains('open'));
  });

  // Tutup menu setelah salah satu link (termasuk tombol Explore) diklik
  navMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenu(false);
    });
  });

  // Tutup menu dengan tombol Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // ---------- 5. Menu menandai section yang sedang dilihat ----------
  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });

    // ---------- 6. Animasi muncul saat digulir ----------
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // cukup sekali
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Browser lama: langsung tampilkan semua
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ---------- 7. Footer: tahun otomatis ----------
  document.getElementById('year').textContent = new Date().getFullYear();

  // ---------- 8. Cadangan jika foto galeri gagal dimuat ----------
  document.querySelectorAll('.g-item img, .about-photo img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.style.display = 'none'; // sembunyikan gambar rusak, latar gelap tetap rapi
    });
  });

});
