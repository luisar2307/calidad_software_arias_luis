const { registrarConsulta } =
    require('../../../../src/matchers/toStrictEqual/registrarConsulta');

describe('Registro de consultas medicas', () => {

    test('Registra una nueva consulta con los datos proporcionados', () => {
        const paciente = "Paciente de prueba";
        const prioridad = 5;
        const motivo = 'Consulta de prueba';

        const resultado = registrarConsulta(
            paciente,
            prioridad,
            motivo
        );

        expect(resultado).toStrictEqual({
            paciente: "Paciente de prueba",
            prioridad: 5,
            motivo: "Consulta de prueba",
            completada: false,
            costo: 500
        });
    });

});