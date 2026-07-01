// --- CONFIGURACION NUMERICA PARA LLENAR TUS GRAFICOS (PÁSALOS DE 0 A LO QUE QUIERAS) ---
const CONFIG_BALANCE = 12450.80;
const CONFIG_INGRESOS = 4850.00;
const CONFIG_GASTOS = 2900.00;
const CONFIG_TASA_AHORRO = 40.2; 

const PORCENTAJE_PROGRESO_MOVIL = 68;  
const PORCENTAJE_META_VACACIONES = 64; 
const PORCENTAJE_META_EMERGENCIA = 70; 

document.addEventListener("DOMContentLoaded", function() {
    const datosSesion = localStorage.getItem("usuario_sesion_activa");

    if (!datosSesion) {
        window.location.href = "sesion.html";
        return;
    }

    const usuarioLogueado = JSON.parse(datosSesion);
    const primerNombre = usuarioLogueado.nombre.split(" ")[0];
    const iniciales = usuarioLogueado.nombre.substring(0, 2).toUpperCase();

    // INYECCION DE NOMBRE PROPIO DINAMICO DESDE LA BASE
    document.getElementById("nombre_escritorio_saludo").textContent = `Buenos dias, ${primerNombre} 👋`;
    document.getElementById("nombre_lateral").textContent = usuarioLogueado.nombre;
    document.getElementById("correo_lateral").textContent = usuarioLogueado.correo;
    document.getElementById("avatar_lateral").textContent = iniciales;
    document.getElementById("avatar_escritorio").textContent = iniciales;

    document.getElementById("nombre_movil_saludo").textContent = usuarioLogueado.nombre;
    document.getElementById("avatar_movil").textContent = iniciales;

    // VALORES RESUMEN
    document.getElementById("balance_valor_pc").textContent = `$${CONFIG_BALANCE.toLocaleString('en-US')}`;
    document.getElementById("ingresos_valor_pc").textContent = `$${CONFIG_INGRESOS.toLocaleString('en-US')}`;
    document.getElementById("gastos_valor_pc").textContent = `$${CONFIG_GASTOS.toLocaleString('en-US')}`;
    document.getElementById("tasa_valor_pc").textContent = `${CONFIG_TASA_AHORRO}%`;

    document.getElementById("balance_valor_movil").textContent = `$${CONFIG_BALANCE.toLocaleString('en-US')}`;
    document.getElementById("movil_ingresos_texto").textContent = `$${CONFIG_INGRESOS.toLocaleString('en-US')}`;
    document.getElementById("movil_gastos_texto").textContent = `$${CONFIG_GASTOS.toLocaleString('en-US')}`;

    // LLENADO ANIMADO DE BARRAS DESDE EL MODELADO LOGICO
    document.getElementById("porcentaje_progreso_texto").textContent = `${PORCENTAJE_PROGRESO_MOVIL}% del objetivo`;
    document.getElementById("barra_progreso_dinamica").style.width = `${PORCENTAJE_PROGRESO_MOVIL}%`;
    document.getElementById("ahorrado_monto_movil").textContent = `$8,500 ahorrados`;
    document.getElementById("meta_monto_movil").textContent = `Meta: $12,500`;

    document.getElementById("texto_porcentaje_meta1").textContent = `${PORCENTAJE_META_VACACIONES}%`;
    document.getElementById("barra_meta_1").style.width = `${PORCENTAJE_META_VACACIONES}%`;

    document.getElementById("texto_porcentaje_meta2").textContent = `${PORCENTAJE_META_EMERGENCIA}%`;
    document.getElementById("barra_meta_2").style.width = `${PORCENTAJE_META_EMERGENCIA}%`;

    // CIERRE DE CUENTA
    const botonSalir = document.getElementById("boton_cerrar_sesion");
    if (botonSalir) {
        botonSalir.addEventListener("click", function(e) {
            e.preventDefault();
            localStorage.removeItem("usuario_sesion_activa");
            window.location.href = "bienvenido.html";
        });
    }
});