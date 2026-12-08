import { horizontalSliderPage } from 'cypress/pages/horizontalSlider.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-026', () => {
    beforeEach(() => {
        horizontalSliderPage.abrir();
    });

    registrarCaso('WEB-026-01', () => {
        horizontalSliderPage.percorrerValores();
    });
});
