function recargarEnergia(energiaActual, recarga){
    const energiaTotal = energiaActual + recarga;
    return energiaTotal;
}

module.exports = {recargarEnergia};