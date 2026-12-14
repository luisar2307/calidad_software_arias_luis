function generarCodigoConsulta(nivel, numeroConsulta) {
    const numero = String(numeroConsulta).padStart(4, '0');

    return `MED-${nivel.toUpperCase()}-${numero}`;
}

function transferirSaldoPaciente(saldoOrigen, saldoDestino, cantidad) {
    if (cantidad <= 0) {
        throw new Error('La cantidad debe ser mayor que cero');
    }

    if (cantidad > saldoOrigen) {
        throw new Error('Saldo insuficiente');
    }

    if (saldoDestino + cantidad > 1000) {
        throw new Error('Limite de saldo superado');
    }

    return {
        saldoOrigen: saldoOrigen - cantidad,
        saldoDestino: saldoDestino + cantidad
    };
}

module.exports = {
    generarCodigoConsulta,
    transferirSaldoPaciente
};