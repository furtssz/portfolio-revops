# Gabriel Furtado Guarnieri · Revenue Operations

**Site: https://furtssz.github.io/portfolio-revops/**

Pré-vendas e RevOps no B2B. Cuido do que faz a pré-venda funcionar: processo, CRM e dados de funil,
com integrações por API e agentes de IA no que é repetitivo.

[LinkedIn](https://www.linkedin.com/in/gabriel-furtado-guarnieri/) · [Site do portfólio](https://furtssz.github.io/portfolio-revops/)

**Resultados na BeefPoint, em 2026:** 13 dos 17 contratos do time entre julho e novembro vieram de reuniões que
eu marquei. Mais de 200 reuniões agendadas e mais de 130 realizadas. O tempo mediano de resposta ao lead caiu de
50 minutos em julho pra 12 em setembro.

Construído com apoio do Claude Code. As regras de negócio, os testes e a conferência dos números são meus.

## O que tem no site

- **O sistema.** As sete etapas que eu montei, do lead que entra até a call com o closer, e o que impede
  cada uma de errar.
- **[Painel de funil](https://furtssz.github.io/portfolio-revops/casos/relatorios/#painel).** Uma simulação com dados inventados, calculada no navegador em cima do CSV deste
  repositório. Nenhum número dele é resultado meu. Filtro por fase e por origem.
- **Estudos de caso.** Quatro em destaque, cada um com página própria:
  [CRM de pré-venda](https://furtssz.github.io/portfolio-revops/casos/crm-de-pre-venda/),
  [SDR de IA](https://furtssz.github.io/portfolio-revops/casos/sdr-de-ia/),
  [migração de CRM](https://furtssz.github.io/portfolio-revops/casos/migracao-de-crm/) e
  [relatórios](https://furtssz.github.io/portfolio-revops/casos/relatorios/). Mais sete em lista. Sem dado de cliente.
- **CRM de pré-venda, demonstração.** Projeto próprio, em desenvolvimento, pra
  [abrir e mexer](https://furtssz.github.io/portfolio-revops/crm/). Empresas inventadas, nada é enviado.
- **[AI Closer](https://furtssz.github.io/portfolio-revops/casos/ai-closer/).** Projeto em grupo: inteligência comercial a partir da call de venda.

## Como o repositório está organizado

| Caminho | O que é |
|---|---|
| [`index.html`](index.html) | A página do site |
| [`assets/`](assets/) | Estilo (`site.css`), textos (`conteudo.js`), menu e tema (`topo.js`) e o código de cada página (`site.js`, `painel.js`, `ai-closer.js`), sem biblioteca externa |
| [`casos/`](casos/) | Os estudos de caso em texto |
| [`crm/`](crm/) | A demonstração do CRM de pré-venda. Tem [licença própria](crm/LICENCA.md), fora da MIT |
| [`dados/`](dados/) | Gerador em Python do conjunto fictício (640 leads, jul a set/2026) e os CSVs |
| [`dashboard/`](dashboard/) | A primeira versão do painel (d3) e o roteiro do mesmo painel no Looker Studio |

## Estudos de caso

1. [CRM de pré-venda com agente de IA](casos/07-crm-de-pre-venda.md)
2. [SDR de IA receptivo dentro do CRM](casos/10-sdr-de-ia-no-crm.md)
3. [Migração de CRM sem parar a prospecção](casos/01-migracao-de-crm.md)
4. [Pipeline de dados comerciais e relatórios que se conferem](casos/04-pipeline-de-dados-e-relatorios.md)
5. [Personalização da prospecção em escala](casos/08-personalizacao-da-prospeccao.md)
6. [Agentes de IA na conversa com o lead](casos/05-agentes-de-ia-na-pre-venda.md)
7. [Contrato automático, do ganho no CRM à assinatura](casos/09-contrato-automatico.md)
8. [Passagem SDR → closer automatizada](casos/03-passagem-sdr-closer.md)
9. [Cadência ajustada pela taxa de resposta](casos/11-cadencia-por-taxa-de-resposta.md)
10. [Regra de qualificação por perfil de cliente ideal](casos/02-qualificacao-por-icp.md)
11. [AI Closer: inteligência comercial a partir da call](casos/06-ai-closer.md)

## Stack

RevOps · CRM (HubSpot, RD Station, Exact Spotter, UpTeam, Kommo, Clint, Pipedrive) · APIs REST e webhooks ·
n8n · Node.js · Python · SQL · SQLite · Google Sheets, Calendar e Meet API · D4Sign · Whisper · Agentes de IA (Claude, GPT, Gemini) · Engenharia de prompt ·
Automação de navegador (Playwright) · Linux, systemd e VPS · Looker Studio

## Rodar na sua máquina

```
python3 -m http.server 8000
```

Depois abra http://localhost:8000. O painel lê `dados/funil_ficticio.csv`, por isso precisa de um servidor
local. Abrir o arquivo direto no navegador não carrega os dados.

## Sobre os dados

Nenhum arquivo deste repositório contém nome ou dado de cliente ou lead. Os números citados nos casos são
totais. O conjunto em `dados/` é gerado por código, no mesmo formato das operações reais, com taxas de conversão plausíveis para pré-venda B2B.
