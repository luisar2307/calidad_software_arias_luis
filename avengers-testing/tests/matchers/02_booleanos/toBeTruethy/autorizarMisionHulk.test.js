const {autorizarMisionHulk}=
    require('../../../../src/matchers/01_igualdad/toBe/02_booleanos/toBeTruethy/autorizarMisionHulk');
describe('Autorizacion de mision de Hulk',() =>{

    test('Autoriza la mision si hulk tiene suficiente energia y control emocional',()=>{
        const energia=60;
        const controlEmocional=60;
        const lesionado=false;
        const resultado=autorizarMisionHulk
        (
            energia,controlEmocional,lesionado
        );
        expect(resultado).toBeTruthy();
    });
});
