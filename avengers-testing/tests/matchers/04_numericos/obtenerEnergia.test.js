const {calcularPoderMjolnir,calcularProduccionEnergetica,procesarLecturaEnergetica}=
    require('../../../src/matchers/04_numericos/obtenerEnergia');
describe('Puerba de mayor del poder de Mjolnir',() =>{

    test('Prueba de mayor que',()=>{
        const resultado=calcularPoderMjolnir
        (
            100,4,true
        );
        expect(resultado).toBeGreaterThan(200);
        expect(resultado).toBeGreaterThanOrEqual(200);
    });
    test('Prueba de mayor que',()=>{
        const resultado=calcularPoderMjolnir
        (
            20,4,true
        );
        expect(resultado).toBeGreaterThan(180);
        expect(resultado).toBeGreaterThanOrEqual(180);
    });
});

describe('Produccion energetica',() =>{

    test('Cercano ',()=>{
        const resultado=calcularProduccionEnergetica
        (
            0.1,0.2,0.3
        );
        expect(resultado).toBeCloseTo(0.6,5);
    });
});

describe('Procesar Lectura Energetica',() =>{

    test('Recibir Numero ',()=>{
        const resultado=procesarLecturaEnergetica
        (
            "20.5"
        );
        expect(resultado).toBe(20.5);
    });
    test('Recibir Nan ',()=>{
        const resultado=procesarLecturaEnergetica
        (
            "ERROR_SENSOR"
        );
        expect(resultado).toBeNaN;
    });
});

