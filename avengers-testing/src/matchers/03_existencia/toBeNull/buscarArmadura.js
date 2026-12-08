function buscarArmadura(
    armaduras,modelo
){
    const armadura=armaduras.find(elemento=>elemento.modelo===modelo)

    return armadura || null;
}

module.exports={ buscarArmadura }