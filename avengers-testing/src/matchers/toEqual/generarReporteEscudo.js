function generarReporteEscudo(
    danioInicial,
    porcentajeAbsorcion
){
    const danioAbsorbido=
        danioInicial *(porcentajeAbsorcion/100);
    const danioRestante=
        danioInicial-danioAbsorbido;
    return{
        danioInicial,porcentajeAbsorcion,
        danioAbsorbido,danioRestante
    };
};
module.exports={generarReporteEscudo}