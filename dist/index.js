// src/index.ts
var _a, _b;
import Cl_Controlador from './Cl_Controlador.js';
import Cl_init from './Cl_init.js';
// Crear controlador
const app = new Cl_Controlador();
window.app = app;
// Inicializar
Cl_init.inicializar(app);
// Event Listeners Globales (Navegación)
// Event Listeners Globales (Navegación)
(_a = document.getElementById('navBtnUsuario')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', () => {
    app.irAdmin('panelUsuario');
});
(_b = document.getElementById('navBtnAdmin')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', () => {
    const password = prompt('Ingrese la contraseña de administrador:');
    if (password === 'admin123') {
        app.irAdmin('panelAdmin');
    }
    else {
        alert('Contraseña incorrecta');
    }
});
