function registrarConsulta(
    paciente,
    prioridad,
    motivo
) {
    return {
        paciente: paciente,
        prioridad: prioridad,
        motivo: motivo,
        completada: false,
        costo: 500
    };
}

module.exports = { registrarConsulta };