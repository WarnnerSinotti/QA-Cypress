import { validarTextoContem } from 'cypress/assertions/ui.assertions';
import { homePage } from 'cypress/pages/home.page';

class FileDownloadPage {
    abrir(): void {
        homePage.abrirExemplo(17, 'File Download');
    }

    baixarPrimeiroArquivo(): void {
        validarTextoContem('h3', 'File Downloader');
        cy.get('.example a')
            .eq(0)
            .invoke('text')
            .then((text) => {
                cy.get(`[href="download/${text}"]`).should('be.visible').click();
                cy.get(`[href="download/${text}"]`)
                    .invoke('attr', 'href')
                    .then((url) => {
                        cy.log(url);
                        const nomeArquivo = url.split('/').pop().split('?')[0];
                        cy.log('Nome do arquivo:', nomeArquivo);
                        cy.readFile(`cypress/downloads/${nomeArquivo}`).should('exist');
                    });
            });
    }
}

export const fileDownloadPage = new FileDownloadPage();
