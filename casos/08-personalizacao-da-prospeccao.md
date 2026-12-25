# Personalização da prospecção em escala

**Contexto.** Pré-venda B2B ativa, com uma base grande de empresas e limite de envios por dia.

**Problema.** A fila andava na ordem da planilha, e as melhores empresas ficavam no fim. Escrever à mão uma
abertura pra cada empresa não cabe no dia.

**O que dispara.** Uma rotina semanal ordena a fila. Outra, de madrugada, prepara só quem vai receber
mensagem naquele dia.

**Passo a passo.**

1. **Nota de encaixe:** Cada lead ainda não contatado ganha uma nota por setor, porte, histórico e sinais
   públicos, como participação em feiras. O envio segue a nota.
2. **Ficha da empresa:** Junta a planilha, os dados públicos da Receita num banco SQL local e o site da
   empresa. Vale 30 dias.
3. **Dossiê do lead:** Reúne CRM, conversas e reuniões anteriores, e mostra o que ainda falta saber.
4. **Frase de abertura:** Um agente pesquisa a empresa na web e escreve com um ângulo que ainda não foi
   usado com aquele lead.
5. **Checagem:** Cada fato precisa de fonte, e frase repetida é barrada. Um segundo agente pergunta "parece
   escrito por IA?" e reescreve se parecer.
6. **Envio:** A frase entra num modelo de mensagem já aprovado pelo WhatsApp.

**Onde eu decido.** Aprovo as listas em lote e cada mudança no robô. Contato genérico, como SAC e 0800, sai
da automação e vai pra abordagem manual.

**Resultado.** A fila começa por quem tem mais chance de encaixar, e cada lead recebe uma abertura escrita
pra empresa dele. Em cerca de dois meses, foram 8.541 frases geradas.

**Stack.** Node.js · LLM · busca na web por API · SQLite · WhatsApp Business Platform · systemd
