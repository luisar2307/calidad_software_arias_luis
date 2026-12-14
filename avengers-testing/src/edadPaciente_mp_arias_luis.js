function calcularEdadPaciente(anioNacimiento, anioActual) {
    const edad = anioActual - anioNacimiento;
    return edad;
}

module.exports = {
    calcularEdadPaciente
};