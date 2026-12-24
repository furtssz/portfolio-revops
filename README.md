# Gabriel Guarnieri · Revenue Operations

**Site: https://furtssz.github.io/portfolio-revops/**

Pré-vendas e RevOps no B2B. Cuido do que faz a pré-venda funcionar: processo, CRM e dados de funil,
com integrações por API e agentes de IA no que é repetitivo.

[LinkedIn](https://www.linkedin.com/in/gabriel-furtado-guarnieri/) · [Site do portfólio](https://furtssz.github.io/portfolio-revops/)

Construído com apoio do Claude Code. As regras de negócio, os testes e a conferência dos números são meus.

## O que tem no site

- **O sistema.** As sete etapas que eu opero, do lead que entra até a call com o closer, e o que impede
  cada uma de errar.
- **Painel de funil.** Antes e depois da automação, calculado no navegador em cima do CSV deste
  repositório. Filtro por fase e por origem.
- **Estudos de caso.** Seis casos de operação e um projeto próprio, sem dado de cliente.
- **CRM de pré-venda, demonstração.** Projeto próprio, em desenvolvimento, pra
  [abrir e mexer](https://furtssz.github.io/portfolio-revops/crm/). Empresas inventadas, nada é enviado.
- **AI Closer.** Projeto em grupo: inteligência comercial a partir da call de venda.

## Como o repositório está organizado

| Caminho | O que é |
|---|---|
| [`index.html`](index.html) | A página do site |
| [`assets/`](assets/) | Estilo (`site.css`), textos (`conteudo.js`) e o código do painel (`site.js`), sem biblioteca externa |
| [`casos/`](casos/) | Os estudos de caso em texto |
| [`crm/`](crm/) | A demonstração do CRM (caso 07). Tem [licença própria](crm/LICENCA.md), fora da MIT |
| [`dados/`](dados/) | Gerador em Python do conjunto fictício (640 leads, jul a set/2026) e os CSVs |
| [`dashboard/`](dashboard/) | A primeira versão do painel (d3) e o roteiro do mesmo painel no Looker Studio |

## Estudos de caso

1. [Migração de CRM sem parar a prospecção](casos/01-migracao-de-crm.md)
2. [Regra de qualificação por perfil de cliente ideal](casos/02-qualificacao-por-icp.md)
3. [Passagem SDR → closer automatizada](casos/03-passagem-sdr-closer.md)
4. [Pipeline de dados comerciais e relatórios que se conferem](casos/04-pipeline-de-dados-e-relatorios.md)
5. [Agentes de IA na conversa com o lead](casos/05-agentes-de-ia-na-pre-venda.md)
6. [AI Closer: inteligência comercial a partir da call](casos/06-ai-closer.md)
7. [CRM de pré-venda com agente de IA](casos/07-crm-de-pre-venda.md)

## Stack

RevOps · CRM (HubSpot, RD Station, Exact Spotter, UpTeam, Kommo, Pipedrive) · APIs REST e webhooks ·
n8n · Node.js · Python · SQL · Google Sheets API · Agentes de IA (Claude, GPT, Gemini) · Engenharia de prompt ·
Automação de navegador (Playwright) · Linux, systemd e VPS · Looker Studio

## Rodar na sua máquina

```
python3 -m http.server 8000
```

Depois abra http://localhost:8000. O painel lê `dados/funil_ficticio.csv`, por isso precisa de um servidor
local. Abrir o arquivo direto no navegador não carrega os dados.

## Sobre os dados

Nenhum arquivo deste repositório contém dado de cliente, lead ou empresa. O conjunto em `dados/` é gerado
por código, no mesmo formato das operações reais, com taxas de conversão plausíveis para pré-venda B2B.
