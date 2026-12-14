const { generarFichaPaciente } =
    require('../../../src/matchers/06_objetos/fichaPaciente_mp_arias_luis');

describe('Generacion de ficha de paciente', () => {
    test('La ficha contiene la propiedad nombre', () => {
        const resultado = generarFichaPaciente('Ana', 90);

        expect(resultado).toHaveProperty('nombre');
    });

    test('Comprueba las condiciones y el estado del paciente', () => {
        const resultado = generarFichaPaciente('Carlos', 80);

        expect(resultado).toMatchObject({
            estado: 'PRIORITARIO',
            condiciones: {
                requiereSeguimiento: true,
                requiereEspecialista: true
            }
        });
    });
});