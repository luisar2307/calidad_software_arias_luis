const{calcularEdad}
= require('../src/edad');

test('calcularEdad',()=>{
    const resultado= 
    calcularEdad(2007,2026);
    expect (resultado).toBe(19);
});