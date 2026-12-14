function buscarEspecialista(especialistas, especialidad) {
    const especialista = especialistas.find(
        elemento => elemento.especialidad === especialidad
    );

    return especialista || null;
}

module.exports = { buscarEspecialista };