function obtenerEnergia(
    heroes,nombre
){
    const heroe = heroes.find(
        heroe=>heroe.nombre===nombre
    )
    return heroe?.energia;
}
module.exports={obtenerEnergia};