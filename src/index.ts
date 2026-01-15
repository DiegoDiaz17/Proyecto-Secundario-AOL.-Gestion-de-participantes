// src/index.ts

import Cl_Controlador from './Cl_Controlador.js';
import Cl_init from './Cl_init.js';

// Crear controlador
const app = new Cl_Controlador();
window.app = app;

// Inicializar
Cl_init.inicializar(app);

// Event Listeners Globales (Navegación)
// Event Listeners Globales (Navegación)
document.getElementById('navBtnUsuario')?.addEventListener('click', () => {
    app.irAdmin('panelUsuario');
});

document.getElementById('navBtnAdmin')?.addEventListener('click', () => {
    const password = prompt('Ingrese la contraseña de administrador:');
    if (password === 'admin123') {
        app.irAdmin('panelAdmin');
    } else {
        alert('Contraseña incorrecta');
    }
});
