const {
    obtenerPacientesDisponibles,
    obtenerObjetosPacientesDisponibles
} = require('../../../src/matchers/05_arreglos/pacientes_mp_arias_luis');

const pacientes = [
    { nombre: 'Ana', prioridad: 90, atendido: false },
    { nombre: 'Carlos', prioridad: 80, atendido: true },
    { nombre: 'Maria', prioridad: 70, atendido: false }
];

describe('Pacientes disponibles para atencion', () => {
    test('Incluye a Ana entre los pacientes disponibles', () => {
        const resultado = obtenerPacientesDisponibles(pacientes);

        expect(resultado).toContain('Ana');
    });
});

describe('Objetos de pacientes disponibles', () => {
    test('Incluye el objeto de Ana', () => {
        const resultado = obtenerObjetosPacientesDisponibles(pacientes);

        expect(resultado).toContainEqual({
            nombre: 'Ana',
            prioridad: 90,
            atendido: false
        });
    });

    test('Devuelve dos pacientes disponibles', () => {
        const resultado = obtenerObjetosPacientesDisponibles(pacientes);

        expect(resultado).toHaveLength(2);
    });
});