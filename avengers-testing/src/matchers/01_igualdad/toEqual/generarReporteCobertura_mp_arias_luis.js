function generarReporteCobertura(
    costoInicial,
    porcentajeCobertura
) {
    const valorCubierto =
        costoInicial * (porcentajeCobertura / 100);

    const valorRestante =
        costoInicial - valorCubierto;

    return {
        costoInicial,
        porcentajeCobertura,
        valorCubierto,
        valorRestante
    };
}

module.exports = { generarReporteCobertura };