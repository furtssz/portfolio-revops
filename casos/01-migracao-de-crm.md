# Migração de CRM sem parar a prospecção

**Contexto.** Operação de pré-vendas B2B no agronegócio, com prospecção ativa diária, cadência de follow-up
em 7 toques e agendamento para um time de closers. O CRM (Kommo) seria trocado pelo UpTeam.

**Problema.** A operação não podia parar: a cadência corre todo dia e um lead que fica sem o toque do dia
esfria. Os dois CRMs têm funis, etapas e campos diferentes, e parte do histórico vivia só em conversas de
WhatsApp.

**O que eu fiz.**
- Mapeei funis, etapas e campos de um CRM para o outro e defini o que seria campo, o que seria etiqueta e
  o que ficaria no histórico da conversa.
- Integrei o UpTeam por API REST e webhooks: criação de card, movimento de etapa, etiquetas, envio de
  mensagem e leitura do histórico da conversa.
- Reescrevi as rotinas que dependiam do CRM antigo (fila do dia, cadência, confirmação de reunião) para
  a API nova, com interruptores por ambiente para ligar função por função.
- Rodei as duas operações em paralelo por alguns dias, comparando contagens, antes de desligar a antiga.

**Resultado.** A prospecção não parou um dia. O CRM novo passou a rodar por API e webhook, com navegador
automatizado em parte dos envios. O processo ficou auditável: cada ação tem log com lead, hora e motivo.

**Stack.** Node.js, API REST do UpTeam, webhooks, Playwright, systemd (timers e units), VPS Linux.
