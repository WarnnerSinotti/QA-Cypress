import { abTestingPage } from 'cypress/pages/abTesting.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-003', () => {
    registrarCaso('WEB-003-01', () => {
        abTestingPage.abrir();
        abTestingPage.abrirElementalNaMesmaAba();
        abTestingPage.validarTituloElemental();
    });
});
