// Página inicial: desenha o mapa do sistema e a lista de casos. Sem biblioteca.
(function () {
  'use strict';
  // O painel e o AI Closer já moraram na página inicial. Link antigo continua chegando neles.
  const mudou = { '#painel': 'casos/relatorios/#painel', '#ai-closer': 'casos/ai-closer/' }[location.hash];
  if (mudou) { location.replace(mudou); return; }
  const C = window.CONTEUDO;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.innerHTML = html; return e; };

  // ---------- mapa do sistema ----------
  const trilho = $('#trilho'), ficha = $('#ficha');
  function abrirEtapa(i) {
    const e = C.etapas[i];
    [...trilho.querySelectorAll('button')].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    ficha.innerHTML = `<p class="rotulo">Etapa ${String(i + 1).padStart(2, '0')} de ${String(C.etapas.length).padStart(2, '0')}</p>
      <h3>${e.nome}</h3>
      <dl><div><dt>O que faz</dt><dd>${e.faz}</dd></div>
      <div><dt>O que impede o erro</dt><dd>${e.trava}</dd></div>
      <div><dt>Peças</dt><dd class="etiquetas">${e.pecas.map(p => `<span>${p}</span>`).join('')}</dd></div></dl>`;
  }
  C.etapas.forEach((e, i) => {
    const li = el('li');
    const b = el('button', { type: 'button', 'aria-pressed': 'false' }, `<div><b>${e.nome}</b><span>${e.curto}</span></div><i aria-hidden="true">→</i>`);
    b.addEventListener('click', () => abrirEtapa(i));
    li.append(b); trilho.append(li);
  });
  abrirEtapa(2);
  $('#camada').innerHTML = C.camada.map(c => `<div><b>${c.nome}</b><span>${c.txt}</span></div>`).join('');

  // ---------- casos ----------
  const pagina = c => `
    <a class="caso linha-caso" href="${c.pagina}"><span class="num">${c.n}</span><div><h3>${c.titulo}</h3><p class="linha-res">${c.linha}</p></div><span class="selo">${c.etiqueta}</span><span class="mais" aria-hidden="true">→</span></a>`;
  const cartao = c => c.pagina ? pagina(c) : `
    <details class="caso">
      <summary><span class="num">${c.n}</span><div><h3>${c.titulo}</h3><p class="linha-res">${c.linha}</p></div><span class="selo">${c.etiqueta}</span><span class="mais" aria-hidden="true">+</span></summary>
      <div class="corpo">
        <div><h4>Contexto</h4><p>${c.contexto}</p></div>
        <div><h4>Problema</h4><p>${c.problema}</p></div>
        ${c.dispara ? `<div><h4>O que dispara</h4><p>${c.dispara}</p></div>` : ''}
        ${c.entrou ? `<div><h4>Como entrou no ar</h4><p>${c.entrou}</p></div>` : ''}
        ${c.passos ? `<div class="passos"><h4>Passo a passo</h4><ol>${c.passos.map(p => `<li><b>${p[0]}</b> ${p[1]}</li>`).join('')}</ol></div>` : `<div><h4>O que eu fiz</h4><ul>${c.fiz.map(f => `<li>${f}</li>`).join('')}</ul></div>`}
        ${c.decido ? `<div><h4>${c.decido[0]}</h4><p>${c.decido[1]}</p></div>` : ''}
        ${c.aprendi ? `<div><h4>O que eu aprendi</h4><p>${c.aprendi}</p></div>` : ''}
        <div class="res"><h4>Resultado</h4><p>${c.resultado}</p></div>
        <div class="pe"><span>${c.stack}</span><a href="https://github.com/furtssz/portfolio-revops/blob/main/${c.arquivo}" rel="noopener">Ler no repositório →</a></div>
      </div>
    </details>`;
  $('#lista-casos').innerHTML = C.casos.map(cartao).join('');
})();
