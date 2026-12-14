function obtenerCostoConsulta(tarifas, tipoConsulta) {
    const consulta = tarifas.find(
        elemento => elemento.tipo === tipoConsulta
    );

    return consulta?.costo;
}

module.exports = { obtenerCostoConsulta };