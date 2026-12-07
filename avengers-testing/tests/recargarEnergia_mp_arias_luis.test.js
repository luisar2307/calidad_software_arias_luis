const { recargarSaldoPaciente } = require('../src/recargarSaldoPaciente');

test('recargarSaldoPaciente', () => {
    const resultado = recargarSaldoPaciente(200, 5);
    expect(resultado).toBe(205);
});