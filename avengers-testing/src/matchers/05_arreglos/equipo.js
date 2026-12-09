function obtenerHeroesDisponibles(heroes){
    return heroes.filter(heroe=>
        heroe.energia>50 && !heroe.ocupado
    ).map(heroe=> heroe.nombre);
}

function obtenerObjetoHeroesDisponibles(heroes){
    return heroes.filter(heroe=>
        heroe.energia>50 && !heroe.ocupado
    );
}

module.exports={obtenerHeroesDisponibles,};