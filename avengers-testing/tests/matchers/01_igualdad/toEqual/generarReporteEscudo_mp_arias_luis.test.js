const { generarReporteCobertura } =
    require('../../../../src/matchers/toEqual/generarReporteCobertura');

describe('Generacion de reporte de cobertura medica', () => {

    test('Calcula el valor cubierto y el valor restante', () => {
        const costoInicial = 100;
        const porcentajeCobertura = 50;

        const resultado = generarReporteCobertura(
            costoInicial,
            porcentajeCobertura
        );

        expect(resultado).toEqual({
            costoInicial,
            porcentajeCobertura,
            valorCubierto: 50,
            valorRestante: 50
        });
    });

});