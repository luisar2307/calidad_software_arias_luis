const {
    calcularCostoConsulta,
    calcularCostoTotalConsultas,
    procesarLecturaCosto
} = require('../../../src/matchers/04_numericos/calcularCostosMedicos_mp_arias_luis');

describe('Calculo de costos medicos', () => {
    test('El costo de una consulta urgente supera los 200', () => {
        const resultado = calcularCostoConsulta(100, 4, true);

        expect(resultado).toBeGreaterThan(200);
        expect(resultado).toBeGreaterThanOrEqual(200);
    });

    test('Calcula correctamente otra consulta urgente', () => {
        const resultado = calcularCostoConsulta(30, 4, true);

        expect(resultado).toBeGreaterThan(180);
    });
});

describe('Costo total de servicios medicos', () => {
    test('Suma los costos de varios servicios', () => {
        const resultado = calcularCostoTotalConsultas(
            0.1,
            0.2,
            0.3
        );

        expect(resultado).toBeCloseTo(0.6, 5);
    });
});

describe('Procesamiento de costos', () => {
    test('Convierte una lectura numerica a numero', () => {
        expect(procesarLecturaCosto('20.5')).toBe(20.5);
    });

    test('Identifica una lectura no numerica', () => {
        expect(procesarLecturaCosto('ERROR')).toBeNaN();
    });
});