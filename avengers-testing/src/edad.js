function calcularEdad(
    anioNacimiento,
    anioActual) {
        const edad = anioActual - anioNacimiento;
        return edad;
    }

    module.exports = {
        calcularEdad
    };