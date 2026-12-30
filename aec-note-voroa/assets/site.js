document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('[data-fallback-image]').forEach(function (img) {
    img.addEventListener('error', function () {
      const fallback = img.parentElement.querySelector('.image-fallback');
      if (fallback) fallback.style.display = 'grid';
      img.style.display = 'none';
    }, { once: true });
  });
});
