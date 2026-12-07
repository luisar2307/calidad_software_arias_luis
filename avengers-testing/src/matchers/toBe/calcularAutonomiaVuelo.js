function calcularAutonomiaVuelo (energiaDisponible,consumoPorMinuto){
    const reserva=15;
    if(energiaDisponible<=reserva){
        return 0;
    }
    const energiaUtilizable=
        energiaDisponible - reserva;
        return Math.floor(
            energiaUtilizable / consumoPorMinuto
        );
    };
module.exports = {calcularAutonomiaVuelo}