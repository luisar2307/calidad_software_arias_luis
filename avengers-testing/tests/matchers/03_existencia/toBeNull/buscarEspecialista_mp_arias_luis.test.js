const { buscarEspecialista } =
    require('../../../../src/matchers/03_existencia/toBeNull/buscarEspecialista_mp_arias_luis');

describe('Busqueda de especialistas medicos', () => {
    test('Devuelve null cuando no existe la especialidad', () => {
        const especialistas = [
            { nombre: 'Ana', especialidad: 'Cardiologia' },
            { nombre: 'Luis', especialidad: 'Pediatria' }
        ];

        const resultado = buscarEspecialista(
            especialistas,
            'Neurologia'
        );

        expect(resultado).toBeNull();
    });
});