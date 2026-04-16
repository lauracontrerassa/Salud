// Configuración de los iconos de los sellos
const CONFIG = {
    mental: { emoji: '🧠', pagina: 2 },
    fisica: { emoji: '💪', pagina: 3 },
    financiera: { emoji: '💰', pagina: 4 }
};

function crearPerfil() {
    const nombre = document.getElementById('nombre-usuario').value;
    if (!nombre) return alert("Por favor, ingresa tu nombre.");

    const usuario = {
        nombre: nombre,
        sellos: { mental: false, fisica: false, financiera: false }
    };

    localStorage.setItem('perfilSalud', JSON.stringify(usuario));
    mostrarPasaporte();
}

function mostrarPasaporte() {
    const datos = JSON.parse(localStorage.getItem('perfilSalud'));
    
    if (datos) {
        document.getElementById('registro-seccion').style.display = 'none';
        document.getElementById('pasaporte-seccion').style.display = 'block';
        document.getElementById('display-nombre').innerText = datos.nombre;
        
        actualizarVisuales(datos.sellos);

        // Inicializar Turn.js
        $("#album-salud").turn({
            width: 360,
            height: 480,
            autoCenter: false,
            acceleration: true,
            gradients: true
        });

        // Revisar si venimos de un QR después de mostrar el pasaporte
        revisarQR();
    }
}

function revisarQR() {
    const urlParams = new URLSearchParams(window.location.search);
    const actividad = urlParams.get('validar');

    if (actividad && CONFIG[actividad]) {
        setTimeout(() => {
            simularEscaneo(actividad);
            // Limpiar la URL para evitar validación doble
            window.history.replaceState({}, document.title, window.location.pathname);
        }, 1000); // Pequeño delay para que el usuario vea el libro abrirse
    }
}

function simularEscaneo(actividad) {
    let datos = JSON.parse(localStorage.getItem('perfilSalud'));
    
    if (!datos.sellos[actividad]) {
        datos.sellos[actividad] = true;
        localStorage.setItem('perfilSalud', JSON.stringify(datos));
        
        // Ir a la página del sello
        $("#album-salud").turn("page", CONFIG[actividad].pagina);
        
        // Actualizar visualmente
        actualizarVisuales(datos.sellos);
    }
}

function actualizarVisuales(sellos) {
    for (const key in sellos) {
        if (sellos[key]) {
            const el = document.getElementById(`sello-${key}`);
            el.classList.remove('bloqueado');
            el.classList.add('desbloqueado');
            el.innerText = CONFIG[key].emoji;
            document.getElementById(`status-${key}`).innerText = "¡Completado!";
        }
    }
}

// Iniciar al cargar
window.onload = mostrarPasaporte;