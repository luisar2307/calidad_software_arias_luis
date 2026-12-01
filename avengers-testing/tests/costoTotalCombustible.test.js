const{costoTotalCombustible} 
= require('../src/costoTotalCombustible');

test('costoTotalCombustible',()=>{
    const resultado =
    costoTotalCombustible(5,5,2);
    expect(resultado).toBe(75);
});