import { fileDownloadPage } from 'cypress/pages/fileDownload.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-019', () => {
    beforeEach(() => {
        fileDownloadPage.abrir();
    });

    registrarCaso('WEB-019-01', () => {
        fileDownloadPage.baixarPrimeiroArquivo();
    });
});
