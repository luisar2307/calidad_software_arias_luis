const {generarFichaArmadura}=
    require('../../../src/matchers/06_objetos/fichaArmadura');
describe('Prueba Generar Ficha Armadura',() =>{

    test('Contiene la propiedad modelo',()=>{
        const resultado=generarFichaArmadura
        (
            'Mark 85',90
        );
        console.log(resultado);
        expect(resultado).toHaveProperty('modelo')
    });


    test('Comprueba los sistemas por valores de las propiedades',()=>{
        const resultado=generarFichaArmadura
        (
            'Mark 90',80
        );
        console.log(resultado);
        expect(resultado).toMatchObject({
            estado:'OPERATIVA',
            sistemas:{
                vuelo:true
            }
        });
    });
});