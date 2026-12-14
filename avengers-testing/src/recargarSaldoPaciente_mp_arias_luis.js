function recargarSaldoPaciente(saldoActual, recarga) {
    const saldoTotal = saldoActual + recarga;
    return saldoTotal;
}

module.exports = { recargarSaldoPaciente };