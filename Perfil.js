const CLAVE_NOMBRE_ALUMNO = "unisia_nombre_alumno";
const CLAVE_NOMBRE_MAESTRO = "unisia_nombre_maestro";

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("Personalizacion");
    const inputNombre = document.getElementById("NombreUsuario");
    const elementoNombrePanel = document.querySelector(".profile-name");

    const esPaginaMaestro =
        window.location.pathname.toLowerCase().includes("maestro") ||
        Boolean(document.getElementById("ClaveMaestro"));

    const claveStorage = esPaginaMaestro ? CLAVE_NOMBRE_MAESTRO : CLAVE_NOMBRE_ALUMNO;
    const destinoPanel = esPaginaMaestro ? "PanelMaestro.html" : "PanelAlumno.html";

    if (elementoNombrePanel && !formulario) {
        const nombreGuardado = localStorage.getItem(claveStorage);
        if (nombreGuardado && nombreGuardado.trim() !== "") {
            elementoNombrePanel.textContent = nombreGuardado.trim();
        }
    }

    if (formulario && inputNombre) {
        const nombreActual = localStorage.getItem(claveStorage);
        if (nombreActual) {
            inputNombre.value = nombreActual;
        }

        formulario.addEventListener("submit", (event) => {
            event.preventDefault();

            const nuevoNombre = inputNombre.value.trim();
            if (!nuevoNombre) {
                alert("Escribe un nombre de usuario antes de guardar.");
                inputNombre.focus();
                return;
            }

            localStorage.setItem(claveStorage, nuevoNombre);
            window.location.assign(destinoPanel);
        });
    }
});