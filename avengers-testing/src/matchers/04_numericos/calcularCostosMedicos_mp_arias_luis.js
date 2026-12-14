function calcularCostoConsulta(costoBase, procedimientos, esUrgente) {
    let costo = costoBase + procedimientos * 25;

    if (esUrgente) {
        costo *= 1.5;
    }

    return costo;
}

function calcularCostoTotalConsultas(consultaGeneral, consultaEspecializada, examen) {
    return consultaGeneral + consultaEspecializada + examen;
}

function procesarLecturaCosto(lectura) {
    return Number(lectura);
}

module.exports = {
    calcularCostoConsulta,
    calcularCostoTotalConsultas,
    procesarLecturaCosto
};