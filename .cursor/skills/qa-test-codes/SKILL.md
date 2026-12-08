---
name: qa-test-codes
description: Numera cenários Cypress em ordem com códigos WEB-XXX e WEB-XXX-YY no catálogo testCatalog. Use ao criar, renomear ou mapear testes, suites, specs ou o código de um caso.
---

# Códigos dos testes

Fonte única: `cypress/support/catalog/testCatalog.ts`.

| Nível | Formato | Exemplo | Onde aparece |
| --- | --- | --- | --- |
| Suíte | `WEB-001` | arquivo `01.readPDF.cy.ts` | `describe` via `registrarSuite` |
| Caso | `WEB-001-01` | primeiro `it` da suíte | `it` via `registrarCaso` |

O número da suíte tem 3 dígitos. O número do caso tem 2 dígitos. Os dois crescem de 1 em 1, sem buraco e sem reuso.

## Novo cenário em suíte existente

1. Abra a suíte no catálogo.
2. Use o próximo sufixo. Se o último é `WEB-015-03`, o novo é `WEB-015-04`.
3. Coloque `title`, `severity` (`blocker`, `critical`, `normal`, `minor`, `trivial`) e `skip: true` quando o teste ainda não deve rodar.
4. Chame `registrarCaso` com esse código.

## Nova suíte

1. O próximo código é o último `WEB-XXX` do catálogo + 1. Hoje o último é `WEB-032`, então a próxima suíte é `WEB-033`.
2. Crie `cypress/e2e/web/33.nome.cy.ts`. O prefixo numérico do arquivo é o mesmo número da suíte, com 2 dígitos.
3. Inclua a suíte no final do array `testCatalog`. A validação do arquivo quebra a carga se a ordem fugir.

Severidade e skip não ficam no spec. O registrar lê o catálogo, monta o título `[WEB-015-03] ...` e envia suíte e severidade ao Allure.

Não renumere códigos já publicados para encaixar um teste no meio. Acrescente no fim da suíte ou crie a próxima suíte.
