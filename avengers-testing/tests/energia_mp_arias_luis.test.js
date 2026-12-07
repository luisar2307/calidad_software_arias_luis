const { calcularPresupuestoRestante } = require('../src/presupuestoRestante');

test('calcularPresupuestoRestante', () => {
    const resultado = calcularPresupuestoRestante(100, 5, 10);
    expect(resultado).toBe(50);
});

test('calcula el presupuesto restante de una consulta normal', () => {
    const resultado = calcularPresupuestoRestante(100, 3, 15);
    expect(resultado).toBe(55);
});

test('calcula el presupuesto restante de una consulta de reconocimiento', () => {
    const resultado = calcularPresupuestoRestante(80, 2, 10);
    expect(resultado).toBe(60);
});