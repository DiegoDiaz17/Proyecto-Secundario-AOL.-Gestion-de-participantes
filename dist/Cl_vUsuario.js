// src/views/Cl_vUsuario.ts
/**
 * Vista Usuario (Participantes)
 * Interfaz para que los asistentes se registren y vean notificaciones
 */
export default class Cl_vUsuario {
    constructor() {
        this.inicializarEventos();
    }
    /**
     * Configura los event listeners
     */
    inicializarEventos() {
        const formRegistro = document.getElementById('formRegistroAsistente');
        if (formRegistro) {
            formRegistro.addEventListener('submit', (e) => {
                e.preventDefault();
                if (this.handleRegistrar) {
                    this.handleRegistrar(this.obtenerDatosRegistro());
                }
            });
        }
    }
    /**
     * Binds the registrar command from the controller
     */
    bindRegistrarAsistente(handler) {
        this.handleRegistrar = handler;
    }
    /**
     * Muestra la información del evento
     */
    mostrarInfoEvento(evento) {
        const infoEvento = document.getElementById('infoEvento');
        if (!infoEvento)
            return;
        const fecha = evento.fecha.toLocaleDateString('es-ES');
        const hora = evento.hora;
        infoEvento.innerHTML = `
            <div class="event-card">
                <h2>${evento.nombre}</h2>
                <p><strong>📅 Fecha:</strong> ${fecha}</p>
                <p><strong>🕐 Hora:</strong> ${hora}</p>
                <p><strong>📍 Lugar:</strong> ${evento.lugar}</p>
                <p><strong>ℹ️ Descripción:</strong> ${evento.descripcion}</p>
            </div>
        `;
    }
    /**
     * Obtiene datos del formulario de registro
     */
    obtenerDatosRegistro() {
        return {
            cedula: document.getElementById('registroCedula').value,
            nombre: document.getElementById('registroNombre').value,
            correo: document.getElementById('registroCorreo').value,
            telefono: document.getElementById('registroTelefono').value
        };
    }
    /**
     * Resetea el formulario
     */
    resetFormulario() {
        const form = document.getElementById('formRegistroAsistente');
        if (form)
            form.reset();
    }
    /**
     * Muestra notificaciones
     */
    mostrarNotificaciones(notificaciones) {
        const contenedor = document.getElementById('notificacionesUsuario');
        if (!contenedor)
            return;
        if (notificaciones.length === 0) {
            contenedor.innerHTML = '<p>No hay notificaciones.</p>';
            return;
        }
        contenedor.innerHTML = notificaciones
            .map(n => `
                <div class="notificacion-card">
                    <h4>${n.titulo}</h4>
                    <p>${n.contenido}</p>
                    <small>${new Date(n.fecha).toLocaleDateString('es-ES')}</small>
                </div>
            `)
            .join('');
    }
    /**
     * Muestra lista de asistentes confirmados
     */
    mostrarAsistentesConfirmados(asistentes) {
        const contenedor = document.getElementById('listadoConfirmados');
        if (!contenedor)
            return;
        if (asistentes.length === 0) {
            contenedor.innerHTML = '<p>No hay asistentes confirmados aún.</p>';
            return;
        }
        contenedor.innerHTML = `
            <table class="tabla-asistentes">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Correo</th>
                    </tr>
                </thead>
                <tbody>
                    ${asistentes
            .map(a => `
                            <tr>
                                <td>${a.nombre}</td>
                                <td>${a.correo}</td>
                            </tr>
                        `)
            .join('')}
                </tbody>
            </table>
        `;
    }
    /**
     * Muestra alerta al usuario
     */
    mostrarAlerta(mensaje, tipo) {
        const alerta = document.createElement('div');
        alerta.className = `alerta alerta-${tipo}`;
        alerta.textContent = mensaje;
        alerta.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 5px;
            background: ${tipo === 'success' ? '#4caf50' : tipo === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            z-index: 1000;
        `;
        document.body.appendChild(alerta);
        setTimeout(() => alerta.remove(), 4000);
    }
}
