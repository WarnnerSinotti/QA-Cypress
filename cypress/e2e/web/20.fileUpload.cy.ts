import { fileUploadPage } from 'cypress/pages/fileUpload.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-020', () => {
    const filePath = 'document.txt';

    beforeEach(() => {
        fileUploadPage.abrir();
    });

    registrarCaso('WEB-020-01', () => {
        fileUploadPage.enviarArquivo(filePath);
    });

    registrarCaso('WEB-020-02', () => {
        fileUploadPage.enviarPorArraste();
    });

    registrarCaso('WEB-020-03', () => {
        fileUploadPage.enviarSemArquivo();
    });
});
