import dadosFake from 'cypress/utils/dadosFake';
import { dynamicControlsPage } from 'cypress/pages/dynamicControls.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-015', () => {
    const name: string = dadosFake.firstName;

    beforeEach(() => {
        dynamicControlsPage.abrir();
    });

    registrarCaso('WEB-015-01', () => {
        dynamicControlsPage.validarTextos();
    });

    registrarCaso('WEB-015-02', () => {
        dynamicControlsPage.removerCheckbox();
    });

    registrarCaso('WEB-015-03', () => {
        dynamicControlsPage.habilitarInput(name);
    });
});
