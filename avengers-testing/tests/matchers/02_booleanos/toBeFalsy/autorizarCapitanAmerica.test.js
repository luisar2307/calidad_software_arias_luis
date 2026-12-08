const { autorizarCapitanAmerica } =
    require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica');

describe('Autorizacion Mision Capitan América', () => {

    test('Esperar Negativa de Autorizacion Capitan America', () => {
        const energia = 60;
        const escudo = 40;
        

        const resultado = autorizarCapitanAmerica(
            energia,escudo
        );

        expect(resultado).toBeFalsy();
    });

});