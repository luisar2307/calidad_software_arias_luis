function obtenerPacientesDisponibles(pacientes) {
    return pacientes
        .filter(paciente => paciente.prioridad > 50 && !paciente.atendido)
        .map(paciente => paciente.nombre);
}

function obtenerObjetosPacientesDisponibles(pacientes) {
    return pacientes.filter(
        paciente => paciente.prioridad > 50 && !paciente.atendido
    );
}

module.exports = {
    obtenerPacientesDisponibles,
    obtenerObjetosPacientesDisponibles
};