const DESTINOS_POR_ROL = {
    estudiante: 'PanelAlumno.html',
    profesor: 'PanelMaestro.html'
};

function esCodigo2FAValido(codigo) {
    return /^\d{6}$/.test(codigo.trim());
}

function obtenerDestinoPorRol(rol) {
    return DESTINOS_POR_ROL[rol] || 'index.html';
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formVerificacion');
    const inputCodigo = document.getElementById('codigo-2fa');
    const errorDiv = document.getElementById('errorCodigo');
    const btnReenviar = document.querySelector('.auth-link[href="#"]');

    if (errorDiv) errorDiv.style.display = 'none';

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!esCodigo2FAValido(inputCodigo.value)) {
            errorDiv.style.display = 'block';
            inputCodigo.focus();
            return;
        }

        errorDiv.style.display = 'none';
        const rol = sessionStorage.getItem('rolUsuario');
        window.location.href = obtenerDestinoPorRol(rol);
    });

    if (btnReenviar) {
        btnReenviar.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Se ha reenviado un nuevo código de verificación a tu correo.');
        });
    }
});
