import { homePage } from 'cypress/pages/home.page';

class ChallengingDomPage {
    abrir(): void {
        homePage.abrirExemplo(5, 'Challenging DOM');
    }

    validarCabecalhos(cabecalhos: string[]): void {
        cabecalhos.forEach((cabecalho, index) => {
            cy.get(`thead > tr > :nth-child(${index + 1})`).should('include.text', cabecalho);
        });
    }

    validarSegundaColuna(): void {
        for (let linha = 1; linha <= 9; linha++) {
            cy.get(`tbody > :nth-child(${linha}) > :nth-child(2)`).should('include.text', `Apeirian${linha - 1}`);
        }
    }

    validarCoresDosBotoes(): void {
        const cores = ['rgb(43, 166, 203)', 'rgb(198, 15, 19)', 'rgb(93, 164, 35)'];
        cores.forEach((cor, index) => {
            cy.get('.button').eq(index).should('have.css', 'background-color').and('eq', cor);
        });
    }
}

export const challengingDomPage = new ChallengingDomPage();
