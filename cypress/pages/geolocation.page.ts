class GeolocationPage {
    visitarComCoordenadas(latitude: number, longitude: number): void {
        cy.visit('/geolocation', {
            onBeforeLoad(win) {
                cy.stub(win.navigator.geolocation, 'getCurrentPosition').callsFake((successCallback) => {
                    successCallback({
                        coords: {
                            latitude,
                            longitude,
                        },
                    });
                });
            },
        });
    }

    consultarLocalizacao(latitude: number, longitude: number): void {
        cy.get('h3').should('contain.text', 'Geolocation');
        cy.get('[onclick="getLocation()"]').should('contain.text', 'Where am I?').click();
        cy.get('#lat-value').should('contain', latitude);
        cy.get('#long-value').should('contain', longitude);
    }
}

export const geolocationPage = new GeolocationPage();
