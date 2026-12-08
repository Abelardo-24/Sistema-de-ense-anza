// asistencia.js

/**
 * Calcula el porcentaje de asistencia.
 * Cada retardo equivale a media asistencia (0.5).
 */
function calcularPorcentajeAsistencia(asistencias, retardos, totalClases) {
    if (
        typeof asistencias !== 'number' ||
        typeof retardos !== 'number' ||
        typeof totalClases !== 'number' ||
        totalClases <= 0 ||
        asistencias < 0 ||
        retardos < 0 ||
        asistencias + retardos > totalClases
    ) {
        throw new Error('Datos de asistencia inválidos');
    }

    const asistenciasEfectivas = asistencias + retardos * 0.5;
    return Math.round((asistenciasEfectivas / totalClases) * 100);
}

/**
 * Evalúa si el alumno tiene derecho a examen según su porcentaje (mínimo 80%).
 */
function evaluarEstadoAsistencia(porcentaje, minimoRequerido = 80) {
    if (porcentaje < 0 || porcentaje > 100) {
        throw new Error('El porcentaje debe estar entre 0 y 100');
    }

    if (porcentaje >= minimoRequerido) {
        return {
            estado: 'Regular',
            alerta: false,
            mensaje: `Asistencia aprobatoria (${porcentaje}%). Con derecho a examen.`
        };
    }

    if (porcentaje >= 60) {
        return {
            estado: 'En riesgo',
            alerta: true,
            mensaje: `Alerta (${porcentaje}%): Estás por debajo del ${minimoRequerido}%. Riesgo de perder derecho a examen.`
        };
    }

    return {
        estado: 'Sin derecho',
        alerta: true,
        mensaje: `Alerta crítica (${porcentaje}%): Menos del 60% de asistencia. Sin derecho a examen.`
    };
}

// Conexión con la interfaz HTML (solo se ejecuta en el navegador)
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('formAsistencia');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const alumno = document.getElementById('nombreAlumno').value.trim();
            const totalClases = Number(document.getElementById('totalClases').value);
            const asistencias = Number(document.getElementById('asistencias').value);
            const retardos = Number(document.getElementById('retardos').value);
            const cajaResultado = document.getElementById('resultadoAsistencia');

            try {
                const porcentaje = calcularPorcentajeAsistencia(asistencias, retardos, totalClases);
                const evaluacion = evaluarEstadoAsistencia(porcentaje);

                cajaResultado.textContent = `${alumno}: ${evaluacion.mensaje}`;
                cajaResultado.className = evaluacion.alerta ? 'alerta-roja' : 'alerta-verde';
                cajaResultado.style.display = 'block';
            } catch (error) {
                cajaResultado.textContent = error.message;
                cajaResultado.className = 'alerta-roja';
                cajaResultado.style.display = 'block';
            }
        });
    });
}

// Exportación para pruebas unitarias en Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcularPorcentajeAsistencia, evaluarEstadoAsistencia };
}
