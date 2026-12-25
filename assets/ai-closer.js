// Página do AI Closer: famílias de objeção. As falas são exemplos sintéticos.
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.innerHTML = html; return e; };

  const FAMILIAS = [
    { nome: 'Econômica', oq: 'Dinheiro: preço, verba, forma de pagar.', fala: '"Gostei, mas a verba deste ano já está toda comprometida."', nota: 'A janela de orçamento citada vira atributo. Ajuda a saber quando voltar.' },
    { nome: 'Autoridade', oq: 'Quem decide não está na call.', fala: '"Preciso conversar com meu sócio antes de fechar qualquer coisa."', nota: 'Decidir com sócio ou família é regra em muito mercado. Não desqualifica o lead.' },
    { nome: 'Timing', oq: 'O momento, não o produto.', fala: '"Agora estamos em plena safra. Me chama depois de março."', nota: '"Vou pensar" sem motivo só entra aqui depois de procurar a causa e não achar. A data prometida fica registrada.' },
    { nome: 'Fit', oq: 'O produto não parece feito pra ele.', fala: '"Isso é pra empresa grande. Eu sou pequeno."', nota: '"Sou pequeno" tem nuance: às vezes é porte de verdade, às vezes é insegurança.' },
    { nome: 'Confiança', oq: 'Dúvida sobre a entrega ou sobre quem vende.', fala: '"Já paguei por algo parecido e não vi resultado."', nota: 'Ceticismo, experiência ruim anterior e credibilidade do fornecedor são coisas diferentes.' },
    { nome: 'Capacidade', oq: 'Quer, mas não consegue tocar agora.', fala: '"Hoje eu não tenho equipe pra colocar isso de pé."', nota: 'Luto e doença não são objeção. São pausa, e não se anota.' }
  ];

  // ---------- taxonomia ----------
  const fams = $('#familias'), ex = $('#exemplo');
  function abrirFamilia(i) {
    const f = FAMILIAS[i];
    [...fams.children].forEach((b, j) => b.setAttribute('aria-selected', j === i));
    ex.innerHTML = `<p><b>${f.nome}.</b> ${f.oq}</p><blockquote>${f.fala}</blockquote><p class="nota">${f.nota}</p>`;
  }
  FAMILIAS.forEach((f, i) => { const b = el('button', { type: 'button', role: 'tab', 'aria-selected': 'false' }, f.nome); b.addEventListener('click', () => abrirFamilia(i)); fams.append(b); });
  abrirFamilia(0);
})();
