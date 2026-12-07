const { calcularMinutosAtencion } =
    require('../../../../src/matchers/toBe/calcularMinutosAtencion');

describe('Duracion de atencion medica', () => {

    test('Calcula los minutos de atencion disponibles', () => {
        const presupuesto = 100;
        const costoPorMinuto = 5;

        const resultado = calcularMinutosAtencion(
            presupuesto,
            costoPorMinuto
        );

        expect(resultado).toBe(17);
    });

    test('Calcula los minutos de atencion con presupuesto reducido', () => {
        const resultado = calcularMinutosAtencion(20, 5);
        expect(resultado).toBe(1);
    });

    test('Devuelve cero cuando el presupuesto no cubre la reserva minima', () => {
        const resultado = calcularMinutosAtencion(10, 5);
        expect(resultado).toBe(0);
    });

});