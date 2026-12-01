function costoTotalCombustible(
    cantidad , costo , impuesto
){
    const subtotal= cantidad * costo;
    const total=subtotal +(subtotal * impuesto);
    return total;
}

module.exports = {costoTotalCombustible};