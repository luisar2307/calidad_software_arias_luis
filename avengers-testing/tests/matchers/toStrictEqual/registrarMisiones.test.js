const {registrarMisiones}=
    require('../../../src/matchers/toStrictEqual/registrarMisiones');
describe('Reguistro de misiones',() =>{

    test('Se registra una nueva mision con los datos proporcionados',()=>{
        const nombre="Misin de prueba";
        const dificultad=5;
        const descripcion='Descripcion de prueba';
        const resultado=registrarMisiones
        (
            nombre,dificultad,descripcion
        );
        expect(resultado).toStrictEqual({
            nombre:"Mision de prueba",
            dificultad:5,
            descripcion:"Descripcion de prueba",
            completada:false,
            recompensa: 500
        });
    });
});
