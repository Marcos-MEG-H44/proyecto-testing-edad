const esEdadValida = require('./validadorEdad');

describe('Pruebas de Validación de Edad', () => {
    test('Debe retornar true para una edad normal (30)', () => {
        const edadPrueba = 30;
        const resultado = esEdadValida(edadPrueba);
        expect(resultado).toBe(true);
    });

    test('Debe retornar false para edades inválidas', () => {
        expect(esEdadValida(-5)).toBe(false);
        expect(esEdadValida(0)).toBe(false);
        expect(esEdadValida(150)).toBe(false);
    });

    test('Debe retornar false si no es número entero', () => {
        expect(esEdadValida(25.5)).toBe(false);
        expect(esEdadValida("30")).toBe(false);
    });
});
