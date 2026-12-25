// Tema claro ou escuro nas páginas de caso. A página inicial faz o mesmo em site.js.
(function () {
  'use strict';
  const raiz = document.documentElement;
  try { const t = localStorage.getItem('tema'); if (t) raiz.dataset.theme = t; } catch (e) {}
  document.getElementById('tema').addEventListener('click', () => {
    const escuro = raiz.dataset.theme ? raiz.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    raiz.dataset.theme = escuro ? 'light' : 'dark';
    try { localStorage.setItem('tema', raiz.dataset.theme); } catch (e) {}
  });
})();
