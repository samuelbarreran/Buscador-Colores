const cambiarColor = document.getElementById("cambiarColor");
const btnModoAuto = document.getElementById("modoAuto");
const divColor = document.getElementById("colorActual");
const historialDiv = document.getElementById("historial");

let historial = [];
let modoAutomatico = false;
let intervalo = null;

// Generar número aleatorio entre 0 y 255
function numeroAleatorio() {
    return Math.floor(Math.random() * 256);
}

// Generar color RGB aleatorio
function colorAleatorio() {
    const r = numeroAleatorio();
    const g = numeroAleatorio();
    const b = numeroAleatorio();
    return `rgb(${r}, ${g}, ${b})`;
}

// Aplicar color al fondo y actualizar historial
function aplicarColor(color) {
    document.body.style.backgroundColor = color;
    divColor.textContent = color;

    // Guardar color en historial si no está repetido
    if (!historial.includes(color)) {
        historial.push(color);
        actualizarHistorial();
    }
}

// Actualizar el historial de colores en pantalla
function actualizarHistorial() {
    historialDiv.innerHTML = "";
    historial.forEach(color => {
        const box = document.createElement("div");
        box.classList.add("colorBox");
        box.style.backgroundColor = color;

        // ✅ Hacer que al hacer click se aplique ese color
        box.addEventListener("click", () => {
            aplicarColor(color);
        });

        historialDiv.appendChild(box);
    });
}

// Evento para cambiar color aleatorio
cambiarColor.addEventListener("click", () => {
    aplicarColor(colorAleatorio());
});

// Modo automático
btnModoAuto.addEventListener("click", () => {
    modoAutomatico = !modoAutomatico;
    if (modoAutomatico) {
        btnModoAuto.textContent = "Modo Automático: ON";
        intervalo = setInterval(() => aplicarColor(colorAleatorio()), 1000);
    } else {
        btnModoAuto.textContent = "Modo Automático: OFF";
        clearInterval(intervalo);
    }
});
