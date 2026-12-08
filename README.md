# QA Cypress

Automação E2E do [The Internet](https://the-internet.herokuapp.com), organizada em Page Objects, asserts e um catálogo único de códigos.

O próximo teste entra no fim da fila. Cada cenário tem um código estável para achar o spec, a page e o relatório.

## Mapa

```text
WEB-001  spec          cypress/e2e/web/01.readPDF.cy.ts
   │
   ├─ WEB-001-01       catálogo  →  título, severidade, skip
   │
   ├─ page             cypress/pages/*.page.ts
   │
   └─ assert           cypress/assertions/*.ts
```

| Código | Arquivo | Tela | Casos |
| --- | --- | --- | --- |
| WEB-001 | `01.readPDF.cy.ts` | PDF | 01–03 |
| WEB-002 | `02.visitUrl.cy.ts` | Base URL | 01 |
| WEB-003 | `03.removeAttr.cy.ts` | Mesma aba | 01 |
| WEB-004 | `04.addRemoveElements.cy.ts` | Add/Remove | 01 |
| WEB-005 | `05.login.cy.ts` | Basic Auth | 01–02 |
| WEB-006 | `06.brokenImage.cy.ts` | Broken Images | 01–02 |
| WEB-007 | `07.challengingDom.cy.ts` | Challenging DOM | 01–03 |
| WEB-008 | `08.checkbox.cy.ts` | Checkboxes | 01 |
| WEB-009 | `09.contextMenu.cy.ts` | Context Menu | 01 |
| WEB-010 | `10.loginDigest.cy.ts` | Digest Auth | 01, pausado |
| WEB-011 | `11.disappearingElements.cy.ts` | Disappearing Elements | 01–02 |
| WEB-012 | `12.dragAndDrop.cy.ts` | Drag and Drop | 01 |
| WEB-013 | `13.dropdown.cy.ts` | Dropdown | 01 |
| WEB-014 | `14.dynamicContent.cy.ts` | Dynamic Content | 01 |
| WEB-015 | `15.dynamicControls.cy.ts` | Dynamic Controls | 01–03 |
| WEB-016 | `16.dynamicLoading.cy.ts` | Dynamic Loading | 01–02 |
| WEB-017 | `17.entryAd.cy.ts` | Entry Ad | 01 |
| WEB-018 | `18.exitIntent.cy.ts` | Exit Intent | 01 |
| WEB-019 | `19.fileDownload.cy.ts` | File Download | 01 |
| WEB-020 | `20.fileUpload.cy.ts` | File Upload | 01–03, 02 pausado |
| WEB-021 | `21.floatingMenu.cy.ts` | Floating Menu | 01 |
| WEB-022 | `22.retryPassword.cy.ts` | Forgot Password | 01 |
| WEB-023 | `23.login.cy.ts` | Form Authentication | 01–04 |
| WEB-024 | `24.frames.cy.ts` | Frames | 01–02 |
| WEB-025 | `25.geolocation.cy.ts` | Geolocation | 01 |
| WEB-026 | `26.horizontalSlider.cy.ts` | Horizontal Slider | 01 |
| WEB-027 | `27.hover.cy.ts` | Hovers | 01–02 |
| WEB-028 | `28.scroll.cy.ts` | Infinite Scroll | 01 |
| WEB-029 | `29.jqueryui.cy.ts` | JQuery UI Menu | 01 |
| WEB-030 | `30.alert.cy.ts` | JavaScript Alerts | 01–03 |
| WEB-031 | `31.keyPresses.cy.ts` | Key Presses | 01 |
| WEB-032 | `32.newWindows.cy.ts` | Windows | 01 |

O título que aparece no Cypress é `[WEB-023-01] Usuário inválido`. A lista completa de títulos e severidades está em `cypress/support/catalog/testCatalog.ts`.

| Severidade | Uso |
| --- | --- |
| `blocker` | Login, acesso e leitura de documento |
| `critical` | Fluxo principal da tela |
| `normal` | Comportamento esperado do exemplo |
| `minor` | Conteúdo visual secundário |
| `trivial` | Detalhe de estilo ou navegação auxiliar |

## Estrutura

```text
cypress/
├── e2e/web/          specs numerados. Só chamam page, assert e catálogo
├── pages/            uma classe por tela
├── assertions/       validarTexto, validarUrl, PDF e alerta
├── support/catalog/  códigos WEB e o registro do describe/it
├── support/          comandos que delegam para page ou assert
├── fixtures/
└── scripts/          tasks de PDF
```

| Camada | Faz | Não faz |
| --- | --- | --- |
| Spec | Abre a tela, executa o caso, passa dados | Não guarda seletor |
| Page | Visita, clica, preenche | Não decide o código do teste |
| Assert | Confere texto, URL, imagem, PDF, alerta | Não navega no menu |
| Catálogo | Código, título, severidade, skip | Não executa Cypress |

## Começar

Pré-requisitos: Node.js LTS, npm e um dos browsers que o Cypress abre.

```bash
npm install
cp cypress.envExemplo.json cypress.env.json
npm run cypress:open
```

| Comando | Efeito |
| --- | --- |
| `npm run cypress:open` | Abre o Cypress |
| `npm run cypress:run` | Roda no Chrome e gera resultado do Allure |
| `npm run reporter:allure` | Abre o relatório |
| `npm run lint` | ESLint nos arquivos `.ts` |
| `docker compose up` | Sobe o mesmo `cypress:run` no container |

`cypress.env.json` fica de fora do Git. O exemplo traz `BASE_URL`, `USERNAME` e `PASSWORD` do Basic Auth.

O Allure agrupa pelo código da suíte (`WEB-008`) e grava a severidade definida no catálogo.

## Teste novo

1. Abra `cypress/support/catalog/testCatalog.ts` e use o próximo número. A próxima suíte é `WEB-033`, no arquivo `33.nome.cy.ts`.
2. Se a tela já existe, acrescente o caso no fim da suíte (`WEB-015-04`).
3. Coloque a ação em `cypress/pages`. Assert repetido vai para `cypress/assertions`.
4. No spec, use só `registrarSuite` e `registrarCaso`.

```typescript
registrarSuite('WEB-008', () => {
    beforeEach(() => {
        checkboxesPage.abrir();
    });

    registrarCaso('WEB-008-01', () => {
        checkboxesPage.exercitar();
    });
});
```

O catálogo recusa código fora de ordem. Não reutilize um `WEB-XXX` já publicado e não pule número.

## Agente de QA

Há um único agente de automação: `qa-automation`.

| Peça | Caminho |
| --- | --- |
| Agente | `.cursor/agents/qa-automation.md` |
| Instruções do repositório | `AGENTS.md` |
| Regra geral | `.cursor/rules/qa-automation.mdc` |
| Regra dos códigos | `.cursor/rules/test-codes.mdc` |
| Skill de Page Object | `.cursor/skills/qa-cypress-pom/` |
| Skill dos códigos | `.cursor/skills/qa-test-codes/` |

No chat, peça o agente `qa-automation` para criar ou revisar um teste. Ele segue o catálogo, a page e o assert desta estrutura.

## Licença

Projeto público para estudo. O uso é de responsabilidade de quem executa. Os recursos de exemplo são gratuitos.

QA Engineer: Warnner
