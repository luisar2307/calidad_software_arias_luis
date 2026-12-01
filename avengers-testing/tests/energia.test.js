const{calcularEnergiaRestante}
        = require('../src/energia');

test('calcularEnergiaRestante',()=>{
    const resultado=
        calcularEnergiaRestante(100,5,10);
    expect(resultado).toBe(50);
});

test('calcula la energia de una mision normal',()=>{
    const resultado=
        calcularEnergiaRestante(100,3,15);
    expect(resultado).toBe(55);
});


test('calcula la energia de una mision de reconocimiento',()=>{
    const resultado=
        calcularEnergiaRestante(80,2,10);
    expect(resultado).toBe(60);
});