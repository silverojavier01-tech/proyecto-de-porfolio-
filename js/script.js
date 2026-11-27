// Portfolio de Javier Silvero

// 2) Menú: marca la sección que se está viendo
const enlaces = document.querySelectorAll('nav ul a');
const secciones = Array.from(enlaces).map(function (a) {
  return document.querySelector(a.getAttribute('href'));
});

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (!e.isIntersecting) return;
      enlaces.forEach(function (a) {
        a.removeAttribute('aria-current');
        if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  secciones.forEach(function (s) { if (s) observador.observe(s); });
}
