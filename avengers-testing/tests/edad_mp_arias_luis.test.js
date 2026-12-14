const { calcularEdadPaciente } = require('../src/edadPaciente');

test('calcularEdadPaciente', () => {
    const resultado = calcularEdadPaciente(2007, 2026);
    expect(resultado).toBe(19);
});