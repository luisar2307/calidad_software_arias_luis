function calcularMinutosAtencion(presupuesto, costoPorMinuto) {
    const reserva = 15;

    if (presupuesto <= reserva) {
        return 0;
    }

    const presupuestoUtilizable = presupuesto - reserva;

    return Math.floor(
        presupuestoUtilizable / costoPorMinuto
    );
}

module.exports = { calcularMinutosAtencion };