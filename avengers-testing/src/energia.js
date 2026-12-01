function calcularEnergiaRestante(energiaInicial, cantidadDisparos, consumoPorDisparo){
    const energiaConsumida = cantidadDisparos * consumoPorDisparo;
    const energiaRestante= energiaInicial - energiaConsumida;
    return energiaRestante;
}

module.exports = {calcularEnergiaRestante}