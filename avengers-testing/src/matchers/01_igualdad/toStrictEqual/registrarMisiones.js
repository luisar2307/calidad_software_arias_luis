function registrarMisiones(
    nombre,dificultad,descripcion
){
    return{
        nombre:nombre,
        dificultad:dificultad,
        descripcion:descripcion,

    };
}

module.exports={registrarMisiones}