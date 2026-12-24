# Contrato automático, do ganho no CRM à assinatura

**Contexto.** O negócio fechou. Falta preencher o contrato, mandar pra assinatura e guardar o arquivo.

**Problema.** São três sistemas diferentes: o CRM, a assinatura eletrônica e a pasta de documentos.

**O que dispara.** O negócio marcado como ganho no RD Station.

**Passo a passo.**

1. **Dados:** A automação lê o negócio ganho no CRM.
2. **Contrato:** Preenche o modelo com esses dados.
3. **Validação:** A closer confere o contrato antes de ele sair.
4. **Assinatura:** Vai pra D4Sign.
5. **Arquivo:** O documento fica guardado no Google Drive.

**Quem confere.** A closer. A automação prepara, e uma pessoa libera.

**O que eu aprendi.** Automatizar o envio não bastava. Em 20 envios, 85% dos clientes pediam revisão. Por
isso a validação entrou antes da assinatura.

**Resultado.** Do ganho ao arquivo guardado, o contrato segue um fluxo só, com integração por API e
conferência no meio.

**Stack.** RD Station · D4Sign · Google Drive · integração por API · Node.js
