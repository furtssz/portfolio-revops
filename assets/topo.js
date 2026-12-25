// Tema claro ou escuro e menu do celular. Vale pra todas as páginas.
(function () {
  'use strict';
  const raiz = document.documentElement, menu = document.getElementById('menu'), abre = document.getElementById('abre-menu');
  try { const t = localStorage.getItem('tema'); if (t) raiz.dataset.theme = t; } catch (e) {}
  document.getElementById('tema').addEventListener('click', () => {
    const escuro = raiz.dataset.theme ? raiz.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    raiz.dataset.theme = escuro ? 'light' : 'dark';
    try { localStorage.setItem('tema', raiz.dataset.theme); } catch (e) {}
  });
  const muda = aberto => { menu.classList.toggle('aberto', aberto); abre.setAttribute('aria-expanded', aberto); abre.textContent = aberto ? 'Fechar' : 'Menu'; };
  abre.addEventListener('click', () => muda(!menu.classList.contains('aberto')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) muda(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.topo')) muda(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { muda(false); abre.focus(); } });
})();
