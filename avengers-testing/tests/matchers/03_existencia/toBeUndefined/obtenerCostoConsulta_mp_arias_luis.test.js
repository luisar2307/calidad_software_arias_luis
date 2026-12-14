const { obtenerCostoConsulta } =
    require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerCostoConsulta_mp_arias_luis');

describe('Busqueda del costo de consultas', () => {
    const tarifas = [
        { tipo: 'General', costo: 25 },
        { tipo: 'Especializada', costo: 50 }
    ];

    test('Devuelve undefined si el tipo de consulta no existe', () => {
        expect(
            obtenerCostoConsulta(tarifas, 'Odontologica')
        ).toBeUndefined();
    });

    test('Devuelve el costo cuando encuentra la consulta', () => {
        expect(
            obtenerCostoConsulta(tarifas, 'General')
        ).toBeDefined();
    });
});