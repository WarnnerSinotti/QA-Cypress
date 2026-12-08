import { geolocationPage } from 'cypress/pages/geolocation.page';
import { registrarCaso, registrarSuite } from 'cypress/support/catalog/registrarTeste';

registrarSuite('WEB-025', () => {
    const latitude = 13.7749;
    const longitude = -122.4194;

    beforeEach(() => {
        geolocationPage.visitarComCoordenadas(latitude, longitude);
    });

    registrarCaso('WEB-025-01', () => {
        geolocationPage.consultarLocalizacao(latitude, longitude);
    });
});
