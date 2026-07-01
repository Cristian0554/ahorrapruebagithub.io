document.addEventListener("DOMContentLoaded", function() {
    const botonEscritorioSesion = document.getElementById("boton_escritorio_sesion");
    const botonEscritorioCrear = document.getElementById("boton_escritorio_crear");
    const botonMovilSesion = document.getElementById("boton_movil_sesion");
    const botonMovilCrear = document.getElementById("boton_movil_crear");

    if (botonEscritorioSesion) botonEscritorioSesion.addEventListener("click", () => { window.location.href = "sesion.html"; });
    if (botonMovilSesion) botonMovilSesion.addEventListener("click", () => { window.location.href = "sesion.html"; });
    if (botonEscritorioCrear) botonEscritorioCrear.addEventListener("click", () => { window.location.href = "crear.html"; });
    if (botonMovilCrear) botonMovilCrear.addEventListener("click", () => { window.location.href = "crear.html"; });
});