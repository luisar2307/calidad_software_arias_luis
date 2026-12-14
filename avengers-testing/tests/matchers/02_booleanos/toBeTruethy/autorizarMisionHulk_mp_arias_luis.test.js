const { autorizarAtencionUrgente } =
    require('../../../../src/matchers/toBeTruethy/autorizarAtencionUrgente');

describe('Autorizacion de atencion medica urgente', () => {

    test('Autoriza la atencion si existe presupuesto y el paciente esta estable', () => {
        const presupuesto = 60;
        const estabilidad = 60;
        const contraindicado = false;

        const resultado = autorizarAtencionUrgente(
            presupuesto,
            estabilidad,
            contraindicado
        );

        expect(resultado).toBeTruthy();
    });

});