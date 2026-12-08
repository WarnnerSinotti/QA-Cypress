import { digestAuthPage } from 'cypress/pages/digestAuth.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-010', () => {
    registrarCaso('WEB-010-01', () => {
        digestAuthPage.autenticar('admin', 'admin');
        digestAuthPage.visitar();
        digestAuthPage.abrirPeloMenu();
        digestAuthPage.validarSucesso();
    });
});
