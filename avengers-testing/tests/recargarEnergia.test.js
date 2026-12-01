const{recargarEnergia} 
= require('../src/recargarEnergia');

test('recargarEnergia',()=>{
    const resultado =
    recargarEnergia(200,5);
    expect(resultado).toBe(205);
});