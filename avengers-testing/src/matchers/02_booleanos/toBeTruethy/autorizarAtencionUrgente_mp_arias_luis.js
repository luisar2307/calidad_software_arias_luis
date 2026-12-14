function autorizarAtencionUrgente(
    presupuesto,
    estabilidad,
    contraindicado
) {
    return presupuesto > 50 &&
        estabilidad >= 50 &&
        !contraindicado;
}

module.exports = { autorizarAtencionUrgente };