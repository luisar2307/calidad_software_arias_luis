function generarFichaPaciente(nombre, gravedad) {
    return {
        nombre,
        gravedad,
        condiciones: {
            requiereSeguimiento: gravedad >= 30,
            requiereEspecialista: gravedad >= 40,
            atencionPrioritaria: gravedad >= 50
        },
        estado: gravedad >= 50 ? 'PRIORITARIO' : 'ESTABLE'
    };
}

module.exports = { generarFichaPaciente };