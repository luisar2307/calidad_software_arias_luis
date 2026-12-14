const {generarCodigoMision,transferirEnergia}=
    require('../../../src/matchers/07_string/codigos');
describe('Prueba Generar Codigo Mision',() =>{

    test('El codigo empieza con SHIELD',()=>{
        const resultado=generarCodigoMision
        (
            'alta',25
        );
        console.log(resultado);
        expect(resultado).toMatch(/^SHIELD/);
    });
});

describe('Transferencia de energia',() =>{

    test('Transfiere energia correctamente',()=>{
        const resultado=transferirEnergia
        (
            80,40,20
        );
        console.log(resultado);
        expect(resultado).toEqual({
            energiaOrigen: 60,
            energiaDestino:60
        });
    });
    test('Rechaza la transferencia de cero unidades',()=>{
        expect(()=>{
            transferirEnergia(20,40,30);
        }).toThrow('Energia Insuficiente')
    });
    test('Impide superar la capacidad maxima',()=>{
        expect(()=>{
            transferirEnergia(80,90,20);
        }).toThrow('Capacidad maxima superada')
    });
    test('comprueba el tip de excepcion',()=>{
        expect(()=>{
            transferirEnergia(80,90,20);
        }).toThrow(Error)
    });
});