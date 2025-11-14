let saldo = 500; // Saldo inicial, persistente

// Función global para mostrar una pantalla y ocultar las demás
function showScreen(screenId) {
    // Array de todos los IDs de las pantallas
    const screens = [
        'welcome-screen', 
        'login-screen', 
        'menu-screen', 
        'retiro-screen', 
        'deposito-screen', 
        'transferencia-screen', 
        'saldo-screen'
    ];
    
    // Ocultar todas las pantallas
    screens.forEach(id => {
        const screen = document.getElementById(id);
        if (screen) {
            screen.style.display = 'none';
        }
    });

    // Mostrar solo la pantalla solicitada
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.style.display = 'flex'; 
    }
}

/* --- LOGIN --- */
function login() {
    let dni = document.getElementById("dni").value;
    let clave = document.getElementById("clave").value;

    if (dni === "12345678" && clave === "1234") {
        showScreen('menu-screen');
    } else {
        alert("Datos incorrectos. Intenta con DNI: 12345678 y Clave: 1234");
    }
}

function logout() {
    showScreen('welcome-screen'); 
    alert("Sesión cerrada correctamente.");
}

/* --- RETIRO --- */
function retirar() {
    let montoInput = document.getElementById("monto-retirar");
    let monto = Number(montoInput.value);

    if (monto <= 0) return alert("Monto inválido. Debe ser mayor a S/0.");
    if (monto > saldo) return alert("Saldo insuficiente. Tu saldo es S/." + saldo.toFixed(2));

    saldo -= monto;
    alert("Retiro exitoso de S/." + monto.toFixed(2) + ". Saldo restante: S/." + saldo.toFixed(2));
    montoInput.value = ''; 
    showScreen('menu-screen');
}

/* --- DEPÓSITO --- */
function depositar() {
    let montoInput = document.getElementById("monto-depositar");
    let monto = Number(montoInput.value);

    if (monto <= 0) return alert("Monto inválido. Debe ser mayor a S/0.");

    saldo += monto;
    alert("Depósito exitoso de S/." + monto.toFixed(2) + ". Nuevo saldo: S/." + saldo.toFixed(2));
    montoInput.value = ''; 
    showScreen('menu-screen');
}

/* --- TRANSFERENCIA --- */
function transferir() {
    let destino = document.getElementById("cuenta-destino").value;
    let montoInput = document.getElementById("monto-transferir");
    let monto = Number(montoInput.value);

    if (destino.length < 8) return alert("Ingresa una cuenta destino válida (ej. 8 dígitos).");
    if (monto <= 0) return alert("Monto inválido. Debe ser mayor a S/0.");
    if (monto > saldo) return alert("Saldo insuficiente para transferir. Tu saldo es S/." + saldo.toFixed(2));

    saldo -= monto;
    alert("Transferencia de S/." + monto.toFixed(2) + " a cuenta " + destino + " realizada. Saldo restante: S/." + saldo.toFixed(2));
    document.getElementById("cuenta-destino").value = ''; 
    montoInput.value = ''; 
    showScreen('menu-screen');
}

/* --- CONSULTA DE SALDO --- */
function cargarSaldo() {
    document.getElementById("saldo-text").innerText = "S/. " + saldo.toFixed(2); 
}

// Inicializar la aplicación mostrando la pantalla de bienvenida al cargar
document.addEventListener('DOMContentLoaded', () => {
    showScreen('welcome-screen');
});