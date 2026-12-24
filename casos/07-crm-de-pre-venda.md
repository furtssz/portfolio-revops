# CRM de pré-venda com agente de IA

**[Abrir a demonstração](https://furtssz.github.io/portfolio-revops/crm/)** · empresas inventadas, nada é enviado.

**Contexto.** Projeto próprio, em desenvolvimento.

**Problema.** CRM comum guarda histórico. Quem faz pré-venda precisa saber quem está esperando resposta
agora.

**O que eu fiz.**
- Fila do dia com a resposta já rascunhada pelo agente. Só uma pessoa envia.
- Funil em colunas e em visão de quadra.
- WhatsApp, e-mail e Instagram no mesmo fio.
- Dossiê de 36 perguntas por empresa, com o que já se sabe e o que falta perguntar.
- Telas separadas pra celular e computador.

**Banco e segurança.** Banco modelado em SQL, com 32 tabelas. A regra do projeto: nada sai sem aprovação
de uma pessoa, e cada ação fica registrada.

**Resultado até aqui.** Telas prontas, com testes automáticos. Com 3.000 empresas no simulador de celular,
abrir caiu de 494 pra 227 milissegundos. O servidor está em teste e nenhum lead real passou por ele.

**Stack.** JavaScript, SQL, Linux em VPS e Claude Code.
