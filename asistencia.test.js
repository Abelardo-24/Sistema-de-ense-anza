const test = require('node:test');
const assert = require('node:assert/strict');
const { calcularPorcentajeAsistencia, evaluarEstadoAsistencia } = require('./asistencia.js');

test('Calcula correctamente 100% sin retardos', () => {
    assert.equal(calcularPorcentajeAsistencia(20, 0, 20), 100);
});

test('Calcula retardos como 0.5 de asistencia', () => {
    assert.equal(calcularPorcentajeAsistencia(8, 2, 10), 90);
});

test('Lanza error si asistencias + retardos superan el total de clases', () => {
    assert.throws(
        () => calcularPorcentajeAsistencia(15, 6, 20),
        /Datos de asistencia inválidos/
    );
});

test('Evalúa estado Regular en el límite exacto de 80%', () => {
    const res = evaluarEstadoAsistencia(80);
    assert.equal(res.estado, 'Regular');
    assert.equal(res.alerta, false);
});

test('Evalúa estado En riesgo entre 60% y 79%', () => {
    const res = evaluarEstadoAsistencia(70);
    assert.equal(res.estado, 'En riesgo');
    assert.equal(res.alerta, true);
});

test('Evalúa estado Sin derecho debajo de 60%', () => {
    const res = evaluarEstadoAsistencia(55);
    assert.equal(res.estado, 'Sin derecho');
    assert.equal(res.alerta, true);
});
