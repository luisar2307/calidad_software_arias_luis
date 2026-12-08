const {obtenerEnergia}=
    require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEnergia');
describe('Prueba de Buscar Heroe',() =>{

    test('Buscar y mostrar energia undefined',()=>{
        const heroes=[
            {nombre:"IronMan", modelo:'X35', energia:80},
            {nombre:"Thor", modelo:'Z54', energia:70},
            {nombre:"Loky", modelo:'X75', energia:80},
        ];
        const nombreHeroe='Thanos';
        const resultado=obtenerEnergia
        (
            heroes,nombreHeroe
        );
        expect(resultado).toBeUndefined();
    });
    test('Buscar y mostrar energia definido',()=>{
        const heroes=[
            {nombre:"IronMan", modelo:'X35', energia:80},
            {nombre:"Thor", modelo:'Z54', energia:70},
            {nombre:"Loky", modelo:'X75', energia:80},
        ];
        const nombreHeroe='IronMan';
        const resultado=obtenerEnergia
        (
            heroes,nombreHeroe
        );
        expect(resultado).toBeDefined();
    });
});
