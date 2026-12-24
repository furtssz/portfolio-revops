// Portfólio RevOps · desenha o mapa do sistema, os casos, a taxonomia e o painel de funil.
// Sem biblioteca: HTML, CSS e SVG. Os dados do painel vêm de dados/funil_ficticio.csv.
(function () {
  'use strict';
  const C = window.CONTEUDO;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.innerHTML = html; return e; };
  const pct = (a, b, d = 1) => b ? (100 * a / b).toFixed(d).replace('.', ',') + '%' : '–';
  const num = n => n.toLocaleString('pt-BR');
  const brl = n => 'R$ ' + (n >= 1000 ? num(Math.round(n / 1000)) + ' mil' : num(n));
  const mediana = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const tempo = m => m == null ? '–' : m >= 60 ? (m / 60).toFixed(1).replace('.', ',') + ' h' : Math.round(m) + ' min';

  // ---------- tema ----------
  const raiz = document.documentElement;
  try { const t = localStorage.getItem('tema'); if (t) raiz.dataset.theme = t; } catch (e) {}
  $('#tema').addEventListener('click', () => {
    const escuro = raiz.dataset.theme ? raiz.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    raiz.dataset.theme = escuro ? 'light' : 'dark';
    try { localStorage.setItem('tema', raiz.dataset.theme); } catch (e) {}
  });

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
  const cartao = (c, i) => `
    <details class="caso"${i ? '' : ' open'}>
      <summary><span class="num">${c.n}</span><div><h3>${c.titulo}</h3><p class="linha-res">${c.linha}</p></div><span class="selo">${c.selo}</span><span class="mais" aria-hidden="true">+</span></summary>
      <div class="corpo">
        <div><h4>Contexto</h4><p>${c.contexto}</p></div>
        <div><h4>Problema</h4><p>${c.problema}</p></div>
        ${c.dispara ? `<div><h4>O que dispara</h4><p>${c.dispara}</p></div>` : ''}
        ${c.entrou ? `<div><h4>Como entrou no ar</h4><p>${c.entrou}</p></div>` : ''}
        ${c.passos ? `<div class="passos"><h4>Passo a passo</h4><ol>${c.passos.map(p => `<li><b>${p[0]}</b> ${p[1]}</li>`).join('')}</ol></div>` : `<div><h4>O que eu fiz</h4><ul>${c.fiz.map(f => `<li>${f}</li>`).join('')}</ul></div>`}
        ${c.decido ? `<div><h4>${c.decido[0]}</h4><p>${c.decido[1]}</p></div>` : ''}
        ${c.aprendi ? `<div><h4>O que eu aprendi</h4><p>${c.aprendi}</p></div>` : ''}
        <div class="res"><h4>Resultado</h4><p>${c.resultado}</p></div>
        ${c.demo ? `<div class="demo"><a class="botao cheio" href="${c.demo.url}" target="_blank" rel="noopener">Abrir a demonstração</a><span>${c.demo.aviso}</span></div><div class="fotos">${(c.demo.imagens || []).map(m => `<a href="${c.demo.url}" target="_blank" rel="noopener"><img src="${m.src}" width="${m.l}" height="${m.a}" loading="lazy" alt="${m.alt}"></a>`).join('')}</div>` : ''}
        <div class="pe"><span>${c.stack}</span><a href="https://github.com/furtssz/portfolio-revops/blob/main/${c.arquivo}" rel="noopener">Ler no repositório →</a></div>
      </div>
    </details>`;
  const cartoes = C.casos.map(cartao);
  $('#lista-casos').innerHTML = cartoes.slice(0, C.principais).join('') + '<h3 class="mais-casos">Mais casos</h3>' + cartoes.slice(C.principais).join('');

  // ---------- taxonomia ----------
  const fams = $('#familias'), ex = $('#exemplo');
  function abrirFamilia(i) {
    const f = C.familias[i];
    [...fams.children].forEach((b, j) => b.setAttribute('aria-selected', j === i));
    ex.innerHTML = `<p><b>${f.nome}.</b> ${f.oq}</p><blockquote>${f.fala}</blockquote><p class="nota">${f.nota}</p>`;
  }
  C.familias.forEach((f, i) => { const b = el('button', { type: 'button', role: 'tab', 'aria-selected': 'false' }, f.nome); b.addEventListener('click', () => abrirFamilia(i)); fams.append(b); });
  abrirFamilia(0);

  // ---------- painel ----------
  const viz = $('#viz'), dica = $('#dica');
  const COR = { Manual: 'var(--serie-manual)', Automatizado: 'var(--serie-auto)' };
  const ETAPAS = [['lead', 'Lead'], ['contatado', 'Contatado'], ['respondeu', 'Respondeu'], ['qualificado', 'Qualificado'], ['agendou', 'Agendou'], ['compareceu', 'Compareceu'], ['venda', 'Venda']];
  const estado = { fase: '', origem: '' };
  let LINHAS = [];

  function mostrarDica(ev, html) {
    dica.innerHTML = html; dica.hidden = false;
    const r = viz.getBoundingClientRect(), w = dica.offsetWidth, h = dica.offsetHeight;
    let x = ev.clientX - r.left + 14, y = ev.clientY - r.top - h - 12;
    if (x + w > r.width) x = r.width - w - 4;
    if (y < 0) y = ev.clientY - r.top + 16;
    dica.style.left = Math.max(0, x) + 'px'; dica.style.top = y + 'px';
  }
  const esconder = () => { dica.hidden = true; };
  function comDica(node, fn) {
    node.addEventListener('pointermove', ev => mostrarDica(ev, fn()));
    node.addEventListener('pointerleave', esconder);
    node.addEventListener('focus', () => { const r = node.getBoundingClientRect(); mostrarDica({ clientX: r.left + r.width / 2, clientY: r.top }, fn()); });
    node.addEventListener('blur', esconder);
  }

  function lerCsv(txt) {
    const [cab, ...ls] = txt.trim().split(/\r?\n/);
    const k = cab.split(',');
    const nums = new Set(['tempo_1o_contato_min', 'lead', 'contatado', 'respondeu', 'qualificado', 'agendou', 'compareceu', 'venda', 'valor_venda']);
    return ls.map(l => { const v = l.split(','), o = {}; k.forEach((c, i) => { o[c] = nums.has(c) ? +v[i] : v[i]; }); return o; });
  }
  const soma = (a, k) => a.reduce((s, x) => s + x[k], 0);
  function resumo(a) {
    const o = { n: a.length };
    ETAPAS.forEach(([k]) => { o[k] = k === 'lead' ? a.length : soma(a, k); });
    o.valor = soma(a, 'valor_venda');
    o.tempo = mediana(a.filter(x => x.contatado).map(x => x.tempo_1o_contato_min));
    return o;
  }

  function desenhar() {
    const base = LINHAS.filter(x => !estado.origem || x.origem === estado.origem);
    const fases = estado.fase ? [estado.fase] : ['Manual', 'Automatizado'];
    const porFase = Object.fromEntries(fases.map(f => [f, resumo(base.filter(x => x.fase_processo === f))]));
    const filtrado = base.filter(x => !estado.fase || x.fase_processo === estado.fase);
    const tot = resumo(filtrado);
    const comparar = fases.length === 2;
    const M = porFase.Manual, A = porFase.Automatizado;

    // indicadores
    const tiles = [
      ['Leads', num(tot.n), comparar ? `${num(M.n)} manual · ${num(A.n)} automatizado` : 'no período'],
      ['Taxa de resposta', pct(tot.respondeu, tot.contatado), comparar ? `${pct(M.respondeu, M.contatado)} → ${pct(A.respondeu, A.contatado)}` : `${num(tot.respondeu)} de ${num(tot.contatado)} contatados`],
      ['1º contato (mediana)', tempo(tot.tempo), comparar ? `${tempo(M.tempo)} → ${tempo(A.tempo)}` : 'depois da entrada do lead'],
      ['Reuniões realizadas', num(tot.compareceu), comparar ? `${num(M.compareceu)} manual · ${num(A.compareceu)} automatizado` : `${pct(tot.compareceu, tot.agendou, 0)} de comparecimento`],
      ['Vendas', num(tot.venda), `${pct(tot.venda, tot.n)} dos leads`],
      ['Receita', brl(tot.valor), tot.venda ? `ticket médio ${brl(tot.valor / tot.venda)}` : 'sem venda no filtro']
    ];
    $('#tiles').innerHTML = tiles.map(t => `<div class="tile"><span class="l">${t[0]}</span><span class="v">${t[1]}</span><span class="s">${t[2]}</span></div>`).join('');

    // funil
    $('#leg-funil').innerHTML = comparar ? fases.map(f => `<span><i style="background:${COR[f]}"></i>${f}</span>`).join('') : '';
    const fun = $('#funil'); fun.innerHTML = ''; fun.className = 'barras';
    ETAPAS.forEach(([k, nome], i) => {
      const linha = el('div', { class: 'linha-b' }, `<span class="n">${nome}</span><div class="par"></div>`);
      fases.forEach(f => {
        const r = porFase[f], p = r.n ? 100 * r[k] / r.n : 0, ant = i ? r[ETAPAS[i - 1][0]] : r.n;
        const t = el('div', { class: 'trilha', tabindex: '0' }, `<b style="width:${Math.max(p * .86, .4)}%;background:${COR[f]}"></b><span>${pct(r[k], r.n, p < 10 ? 1 : 0)} <small>${num(r[k])}</small></span>`);
        comDica(t, () => `<b>${nome} · ${f}</b>${num(r[k])} de ${num(r.n)} leads (${pct(r[k], r.n)})${i ? `<br>${pct(r[k], ant)} da etapa anterior` : ''}`);
        linha.lastChild.append(t);
      });
      fun.append(linha);
    });
    $('#funil-tab').innerHTML = `<table class="t"><thead><tr><th>Etapa</th>${fases.map(f => `<th>${f}</th><th>% dos leads</th>`).join('')}</tr></thead><tbody>${
      ETAPAS.map(([k, nome]) => `<tr><td>${nome}</td>${fases.map(f => `<td>${num(porFase[f][k])}</td><td>${pct(porFase[f][k], porFase[f].n)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

    desenharTempo(filtrado);
    desenharIcp(filtrado);

    // origem
    const origens = [...new Set(filtrado.map(x => x.origem))].map(o => [o, resumo(filtrado.filter(x => x.origem === o))]).sort((a, b) => b[1].n - a[1].n);
    const maxN = Math.max(1, ...origens.map(o => o[1].n));
    $('#origem').innerHTML = `<table class="t"><thead><tr><th>Origem</th><th>Leads</th><th>Resposta</th><th>Reuniões</th><th>Vendas</th><th>Conversão</th></tr></thead><tbody>${
      origens.map(([o, r]) => `<tr><td>${o}</td><td class="b"><i style="width:${70 * r.n / maxN}%"></i>${num(r.n)}</td><td>${pct(r.respondeu, r.contatado, 0)}</td><td>${num(r.compareceu)}</td><td>${num(r.venda)}</td><td>${pct(r.venda, r.n)}</td></tr>`).join('')}</tbody></table>`;

    // motivos de perda
    const cont = {}; filtrado.forEach(x => { if (x.motivo_perda) cont[x.motivo_perda] = (cont[x.motivo_perda] || 0) + 1; });
    const perdas = Object.entries(cont).sort((a, b) => b[1] - a[1]); const totP = perdas.reduce((s, p) => s + p[1], 0), maxP = perdas.length ? perdas[0][1] : 1;
    const pd = $('#perda'); pd.innerHTML = ''; pd.className = 'barras';
    perdas.forEach(([m, n]) => {
      const linha = el('div', { class: 'linha-b' }, `<span class="n">${m}</span><div class="par"></div>`);
      const t = el('div', { class: 'trilha', tabindex: '0' }, `<b style="width:${78 * n / maxP}%;background:var(--seq-3)"></b><span>${num(n)} <small>${pct(n, totP, 0)}</small></span>`);
      comDica(t, () => `<b>${m}</b>${num(n)} leads, ${pct(n, totP)} de quem não virou venda`);
      linha.lastChild.append(t); pd.append(linha);
    });
  }

  function desenharTempo(a) {
    // mediana semanal do tempo até o 1º contato
    const sem = {};
    a.filter(x => x.contatado).forEach(x => { const d = new Date(x.data_entrada + 'T12:00:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); const k = d.toISOString().slice(0, 10); (sem[k] = sem[k] || []).push(x.tempo_1o_contato_min); });
    const pts = Object.keys(sem).sort().map(k => ({ k, v: mediana(sem[k]), n: sem[k].length }));
    const box = $('#tempo');
    if (pts.length < 2) { box.innerHTML = '<p class="nota">Poucos dados neste filtro.</p>'; return; }
    const W = 520, H = 250, m = { t: 22, r: 20, b: 30, l: 50 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
    const max = Math.max(...pts.map(p => p.v)), emHoras = max > 60, teto = emHoras ? Math.ceil(max / 60) * 60 : Math.max(4, Math.ceil(max / 4) * 4);
    const x = i => m.l + iw * i / (pts.length - 1), y = v => m.t + ih * (1 - v / teto);
    const ticks = emHoras ? Array.from({ length: teto / 60 + 1 }, (_, i) => i * 60) : [0, .25, .5, .75, 1].map(f => teto * f);
    const dataBR = k => k.slice(8) + '/' + k.slice(5, 7);
    const iAuto = pts.findIndex(p => p.k >= '2026-07-27');
    const mostraMarco = !estado.fase && iAuto > 0;
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mediana semanal do tempo até o primeiro contato, em minutos">`;
    ticks.forEach(t => { s += `<line class="grade-l" x1="${m.l}" x2="${W - m.r}" y1="${y(t)}" y2="${y(t)}"/><text x="${m.l - 8}" y="${y(t) + 4}" text-anchor="end">${emHoras ? (t / 60) + ' h' : Math.round(t) + ' min'}</text>`; });
    pts.forEach((p, i) => { if (i % 2 === 0) s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${dataBR(p.k)}</text>`; });
    if (mostraMarco) s += `<line x1="${x(iAuto) - iw / (pts.length - 1) / 2}" x2="${x(iAuto) - iw / (pts.length - 1) / 2}" y1="${m.t - 6}" y2="${m.t + ih}" stroke="var(--tinta-2)" stroke-dasharray="3 4"/><text x="${x(iAuto) - iw / (pts.length - 1) / 2 + 8}" y="${m.t + 4}" class="forte">automação entra em agosto</text>`;
    s += `<path d="${pts.map((p, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.v).toFixed(1)).join(' ')}" fill="none" stroke="var(--serie-auto)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
    s += `<g id="t-marca" visibility="hidden"><line class="eixo" y1="${m.t}" y2="${m.t + ih}"/><circle r="5" fill="var(--serie-auto)" stroke="var(--painel)" stroke-width="2"/></g>`;
    const ult = pts[pts.length - 1];
    s += `<circle cx="${x(pts.length - 1)}" cy="${y(ult.v)}" r="4" fill="var(--serie-auto)" stroke="var(--painel)" stroke-width="2"/><text class="forte" x="${x(pts.length - 1)}" y="${y(ult.v) - 10}" text-anchor="end">${tempo(ult.v)}</text>`;
    s += `<rect id="t-alvo" x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent"/></svg>`;
    box.innerHTML = s;
    const alvo = $('#t-alvo', box), marca = $('#t-marca', box);
    alvo.addEventListener('pointermove', ev => {
      const r = alvo.getBoundingClientRect(); const i = Math.max(0, Math.min(pts.length - 1, Math.round((ev.clientX - r.left) / r.width * (pts.length - 1)))); const p = pts[i];
      marca.setAttribute('visibility', 'visible'); marca.firstChild.setAttribute('x1', x(i)); marca.firstChild.setAttribute('x2', x(i)); marca.lastChild.setAttribute('cx', x(i)); marca.lastChild.setAttribute('cy', y(p.v));
      mostrarDica(ev, `<b>Semana de ${dataBR(p.k)}</b>mediana de ${tempo(p.v)}<br>${num(p.n)} leads contatados`);
    });
    alvo.addEventListener('pointerleave', () => { marca.setAttribute('visibility', 'hidden'); esconder(); });
  }

  function desenharIcp(a) {
    const g = [['Dentro do perfil', a.filter(x => x.icp === 'Sim')], ['Fora do perfil', a.filter(x => x.icp !== 'Sim')]].map(([n, l]) => [n, resumo(l)]);
    const max = Math.max(.0001, ...g.map(x => x[1].n ? x[1].venda / x[1].n : 0));
    const box = $('#icp'); box.innerHTML = ''; box.className = 'barras';
    g.forEach(([nome, r], i) => {
      const p = r.n ? r.venda / r.n : 0;
      const linha = el('div', { class: 'linha-b' }, `<span class="n">${nome}</span><div class="par"></div>`);
      const t = el('div', { class: 'trilha', tabindex: '0', style: 'height:28px' }, `<b style="width:${Math.max(70 * p / max, .5)}%;background:${i ? 'var(--seq-1)' : 'var(--seq-4)'}"></b><span>${pct(r.venda, r.n)} <small>${num(r.venda)} de ${num(r.n)}</small></span>`);
      comDica(t, () => `<b>${nome}</b>${num(r.n)} leads · ${num(r.qualificado)} qualificados · ${num(r.compareceu)} reuniões · ${num(r.venda)} vendas`);
      linha.lastChild.append(t); box.append(linha);
    });
    const d = g[0][1], f = g[1][1];
    if (d.n && f.n && f.venda) box.append(el('p', { class: 'nota' }, `Quem está no perfil converte ${(d.venda / d.n / (f.venda / f.n)).toFixed(0)} vezes mais.`));
    box.append(el('h3', { style: 'margin-top:10px' }, 'Qualificados entre quem respondeu'));
    g.forEach(([nome, r], i) => {
      const p = r.respondeu ? r.qualificado / r.respondeu : 0;
      const linha = el('div', { class: 'linha-b' }, `<span class="n">${nome}</span><div class="par"></div>`);
      const t = el('div', { class: 'trilha', tabindex: '0', style: 'height:28px' }, `<b style="width:${Math.max(70 * p, .5)}%;background:${i ? 'var(--seq-1)' : 'var(--seq-4)'}"></b><span>${pct(r.qualificado, r.respondeu, 0)} <small>${num(r.qualificado)} de ${num(r.respondeu)}</small></span>`);
      comDica(t, () => `<b>${nome}</b>${num(r.qualificado)} qualificados de ${num(r.respondeu)} que responderam`);
      linha.lastChild.append(t); box.append(linha);
    });
  }

  // filtros
  [...$('#f-fase').children].forEach(b => b.addEventListener('click', () => { [...$('#f-fase').children].forEach(o => o.setAttribute('aria-checked', o === b)); estado.fase = b.dataset.v; desenhar(); }));
  $('#f-origem').addEventListener('change', e => { estado.origem = e.target.value; desenhar(); });

  fetch('dados/funil_ficticio.csv').then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(txt => {
    LINHAS = lerCsv(txt);
    [...new Set(LINHAS.map(x => x.origem))].sort().forEach(o => $('#f-origem').append(el('option', { value: o }, o)));
    desenhar();
  }).catch(() => { $('#tiles').innerHTML = '<p class="nota">Não consegui carregar os dados do painel. O arquivo está em <a href="dados/funil_ficticio.csv">dados/funil_ficticio.csv</a>.</p>'; });
})();
