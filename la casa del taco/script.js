// Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", function () {
    // Obtener los botones por su clase
    const buttons = document.querySelectorAll('.but');

    // Recorrer cada botón y agregar un evento
    buttons.forEach(button => {
        button.addEventListener('click', function (event) {
            event.preventDefault(); // Evita la navegación inmediata
            const destino = this.getAttribute('href');

            // Mostrar una alerta o realizar otra acción personalizada
            alert(`Redirigiendo a: ${destino}`);

            // Redirigir después de una pequeña pausa
            setTimeout(() => {
                window.location.href = destino;
            }, 500); // 0.5 segundos
        });
    });
});


import { initializeApp } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyBpuANgt9PJfyFZvMy_ehLh6JoAUXSwYNI",
  authDomain: "taqueriaapp-245d4.firebaseapp.com",
  projectId: "taqueriaapp-245d4",
  storageBucket: "taqueriaapp-245d4.firebasestorage.app",
  messagingSenderId: "372679331444",
  appId: "1:372679331444:web:a7d0dc2dee0f8567d24b21"
};

const app = initializeApp(firebaseConfig);

// Cambiar texto de estado
const statusEl = document.getElementById('status');
statusEl.innerText = "Firebase inicializado correctamente ✅";

// Mostrar información simple del app en la página
const infoEl = document.createElement('pre');  // etiqueta para texto preformateado
infoEl.innerText = JSON.stringify({
  projectId: app.options.projectId,
  appId: app.options.appId,
  apiKey: app.options.apiKey,
}, null, 2);

document.body.appendChild(infoEl);
