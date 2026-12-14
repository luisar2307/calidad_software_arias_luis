const {
    generarCodigoConsulta,
    transferirSaldoPaciente
} = require('../../../src/matchers/07_string/codigosConsulta_mp_arias_luis');

describe('Generacion de codigo de consulta', () => {
    test('El codigo comienza con MED', () => {
        const resultado = generarCodigoConsulta('general', 25);

        expect(resultado).toMatch(/^MED/);
    });

    test('Genera el codigo con el numero de consulta completo', () => {
        const resultado = generarCodigoConsulta('general', 25);

        expect(resultado).toBe('MED-GENERAL-0025');
    });
});

describe('Transferencia de saldo entre pacientes', () => {
    test('Transfiere saldo correctamente', () => {
        const resultado = transferirSaldoPaciente(80, 40, 20);

        expect(resultado).toEqual({
            saldoOrigen: 60,
            saldoDestino: 60
        });
    });

    test('Rechaza una cantidad igual a cero', () => {
        expect(() => {
            transferirSaldoPaciente(80, 40, 0);
        }).toThrow('La cantidad debe ser mayor que cero');
    });

    test('Rechaza una transferencia superior al saldo disponible', () => {
        expect(() => {
            transferirSaldoPaciente(20, 40, 30);
        }).toThrow('Saldo insuficiente');
    });

    test('Impide superar el limite de saldo', () => {
        expect(() => {
            transferirSaldoPaciente(80, 990, 20);
        }).toThrow('Limite de saldo superado');
    });

    test('Comprueba que se lanza un error', () => {
        expect(() => {
            transferirSaldoPaciente(20, 40, 30);
        }).toThrow(Error);
    });
});