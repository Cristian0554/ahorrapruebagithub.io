// --- ESTO COMPONE LA RESTRICCION CORREGIDA QUE REVISA LA BASE DINAMICA ---
let base_datos_usuarios = [];
if (localStorage.getItem("base_datos_usuarios")) {
    base_datos_usuarios = JSON.parse(localStorage.getItem("base_datos_usuarios"));
} else {
    // Registro por defecto por seguridad de acceso inicial
    base_datos_usuarios = [{ nombre: "Cristian", correo: "cristian@email.com", contrasena: "123456" }];
}

document.addEventListener("DOMContentLoaded", function() {
    const botonAutenticar = document.getElementById("boton_autenticar_sistema");
    const entradaCorreo = document.getElementById("entrada_correo");
    const entradaContrasena = document.getElementById("entrada_contrasena");
    const errorCorreo = document.getElementById("error_correo");
    const errorContrasena = document.getElementById("error_contrasena");

    if (botonAutenticar) {
        botonAutenticar.addEventListener("click", function() {
            let formularioValido = true;
            errorCorreo.textContent = "";
            errorContrasena.textContent = "";
            entradaCorreo.classList.remove("borde_error");
            entradaContrasena.classList.remove("borde_error");

            if (entradaCorreo.value.trim() === "") { errorCorreo.textContent = "Diligenciar correo electronico"; entradaCorreo.classList.add("borde_error"); formularioValido = false; }
            if (entradaContrasena.value.trim() === "") { errorContrasena.textContent = "Diligenciar contraseña"; entradaContrasena.classList.add("borde_error"); formularioValido = false; }

            if (formularioValido) {
                const correoIngresado = entradaCorreo.value.trim().toLowerCase();
                const contrasenaIngresada = entradaContrasena.value;

                const usuarioEncontrado = base_datos_usuarios.find(u => u.correo.toLowerCase() === correoIngresado && u.contrasena === contrasenaIngresada);

                if (usuarioEncontrado) {
                    localStorage.setItem("usuario_sesion_activa", JSON.stringify(usuarioEncontrado));
                    window.location.href = "inicio.html";
                } else {
                    errorCorreo.textContent = "Las credenciales ingresadas no corresponden a ningun usuario";
                    entradaCorreo.classList.add("borde_error");
                    entradaContrasena.classList.add("borde_error");
                }
            }
        });
    }
});