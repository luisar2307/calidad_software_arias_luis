function calcularPresupuestoRestante(
    presupuestoInicial,
    cantidadConsultas,
    costoPorConsulta
) {
    const presupuestoConsumido =
        cantidadConsultas * costoPorConsulta;

    const presupuestoRestante =
        presupuestoInicial - presupuestoConsumido;

    return presupuestoRestante;
}

module.exports = { calcularPresupuestoRestante };