document.addEventListener("DOMContentLoaded", function() {
    if (!localStorage.getItem("base_datos_usuarios")) {
        // Tu registro inicial por defecto
        const registrosIniciales = [{ nombre: "Cristian", correo: "cristian@email.com", contrasena: "123456" }];
        localStorage.setItem("base_datos_usuarios", JSON.stringify(registrosIniciales));
    }

    const botonRegistrar = document.getElementById("boton_registrar_sistema");
    const botonRegresar = document.getElementById("boton_regresar_bienvenido");
    const entradaNombre = document.getElementById("entrada_nombre");
    const entradaCorreo = document.getElementById("entrada_correo");
    const entradaContrasena = document.getElementById("entrada_contrasena");
    const entradaConfirmar = document.getElementById("entrada_confirmar");

    const errorNombre = document.getElementById("error_nombre");
    const errorCorreo = document.getElementById("error_correo");
    const errorContrasena = document.getElementById("error_contrasena");
    const errorConfirmar = document.getElementById("error_confirmar");

    if (botonRegresar) botonRegresar.addEventListener("click", () => { window.location.href = "bienvenido.html"; });

    if (botonRegistrar) {
        botonRegistrar.addEventListener("click", function() {
            let formularioValido = true;
            const campos = [entradaNombre, entradaCorreo, entradaContrasena, entradaConfirmar];
            const errores = [errorNombre, errorCorreo, errorContrasena, errorConfirmar];
            
            campos.forEach(c => c.classList.remove("borde_error"));
            errores.forEach(e => e.textContent = "");

            if (entradaNombre.value.trim() === "") { errorNombre.textContent = "Diligenciar nombre completo"; entradaNombre.classList.add("borde_error"); formularioValido = false; }
            if (entradaCorreo.value.trim() === "") { errorCorreo.textContent = "Diligenciar correo electronico"; entradaCorreo.classList.add("borde_error"); formularioValido = false; }
            if (entradaContrasena.value.trim() === "") { errorContrasena.textContent = "Diligenciar contraseña"; entradaContrasena.classList.add("borde_error"); formularioValido = false; }
            if (entradaConfirmar.value.trim() === "") { errorConfirmar.textContent = "Diligenciar confirmacion de contraseña"; entradaConfirmar.classList.add("borde_error"); formularioValido = false; }

            if (formularioValido && entradaContrasena.value !== entradaConfirmar.value) {
                errorConfirmar.textContent = "Las contraseñas ingresadas no coinciden";
                entradaConfirmar.classList.add("borde_error");
                formularioValido = false;
            }

            if (formularioValido) {
                let baseActual = JSON.parse(localStorage.getItem("base_datos_usuarios"));
                const correoDuplicado = baseActual.some(u => u.correo.toLowerCase() === entradaCorreo.value.trim().toLowerCase());

                if (correoDuplicado) {
                    errorCorreo.textContent = "Este correo electronico ya se encuentra registrado";
                    entradaCorreo.classList.add("borde_error");
                } else {
                    baseActual.push({ nombre: entradaNombre.value.trim(), correo: entradaCorreo.value.trim(), contrasena: entradaContrasena.value });
                    localStorage.setItem("base_datos_usuarios", JSON.stringify(baseActual));
                    window.location.href = "sesion.html";
                }
            }
        });
    }
});