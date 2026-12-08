---
name: qa-cypress-pom
description: Implementa testes Cypress deste repositório com Page Object Model, asserts separados e specs finos. Use ao criar ou editar page objects, assertions, specs .cy.ts, POM ou automação E2E.
---

# Page Object no QA Cypress

## Onde cada coisa fica

| Peça | Pasta | Responsabilidade |
| --- | --- | --- |
| Spec | `cypress/e2e/web/` | Ordem do cenário e dados do teste |
| Page | `cypress/pages/*.page.ts` | Seletores, navegação e ações da tela |
| Assert | `cypress/assertions/` | Validação reutilizável (`validar*`, `assertionAlert`) |
| Catálogo | `cypress/support/catalog/` | Código, título, severidade e skip |

A page é uma classe com métodos `camelCase` e uma instância exportada: `export const loginPage = new LoginPage()`.

Navegação pelo menu da home usa `homePage`. Não repita `cy.visit('/')` mais o seletor do menu dentro do spec.

## Spec

O spec importa a page, chama `registrarSuite` / `registrarCaso` e não contém seletor.

```typescript
import { loginPage } from 'cypress/pages/login.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-023', () => {
    beforeEach(() => {
        loginPage.abrir();
    });

    registrarCaso('WEB-023-01', () => {
        loginPage.autenticar('Invalid', 'SuperSecretPassword!', 'Your username is invalid!');
    });
});
```

## Page

- `abrir` ou `visitar` entra na tela.
- Um método por ação de usuário.
- Assert que só existe naquela tela pode ser método `validar*` da page.
- Assert usado em mais de uma tela vai para `cypress/assertions/`.

## Assert

Funções exportadas, sem classe. Exemplos já existentes: `validarTextoContem`, `validarUrlInclui`, `assertionAlert`, `validarPaginasNoPdf`.

## Ao alterar um fluxo

1. Procure a page da tela antes de criar outra.
2. Mantenha a ordem dos comandos Cypress do cenário que já passa.
3. Se o comando customizado em `cypress/support` duplicar seletor, faça ele chamar a page.
