const { costoTotalConsulta } = require('../src/costoTotalConsulta');

test('costoTotalConsulta', () => {
    const resultado = costoTotalConsulta(5, 5, 2);
    expect(resultado).toBe(75);
});