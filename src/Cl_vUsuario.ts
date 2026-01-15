// src/views/Cl_vUsuario.ts

import type Cl_mEvento from './Cl_mEvento.js';
import type { INotificacion } from './INotificacion.js';
import type { IAsistente } from './IAsistente.js';

/**
 * Vista Usuario (Participantes)
 * Interfaz para que los asistentes se registren y vean notificaciones
 */
export default class Cl_vUsuario {
    private handleRegistrar?: (datos: { cedula: string, nombre: string, correo: string, telefono: string }) => void;

    constructor() {
        this.inicializarEventos();
    }

    /**
     * Configura los event listeners
     */
    private inicializarEventos(): void {
        const formRegistro = document.getElementById('formRegistroAsistente') as HTMLFormElement | null;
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
    public bindRegistrarAsistente(handler: (datos: { cedula: string, nombre: string, correo: string, telefono: string }) => void): void {
        this.handleRegistrar = handler;
    }

    /**
     * Muestra la información del evento
     */
    mostrarInfoEvento(evento: Cl_mEvento): void {
        const infoEvento = document.getElementById('infoEvento') as HTMLDivElement;
        if (!infoEvento) return;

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
    private obtenerDatosRegistro(): {
        cedula: string;
        nombre: string;
        correo: string;
        telefono: string;
    } {
        return {
            cedula: (document.getElementById('registroCedula') as HTMLInputElement).value,
            nombre: (document.getElementById('registroNombre') as HTMLInputElement).value,
            correo: (document.getElementById('registroCorreo') as HTMLInputElement).value,
            telefono: (document.getElementById('registroTelefono') as HTMLInputElement).value
        };
    }

    /**
     * Resetea el formulario
     */
    resetFormulario(): void {
        const form = document.getElementById('formRegistroAsistente') as HTMLFormElement;
        if (form) form.reset();
    }

    /**
     * Muestra notificaciones
     */
    mostrarNotificaciones(notificaciones: INotificacion[]): void {
        const contenedor = document.getElementById('notificacionesUsuario') as HTMLDivElement;
        if (!contenedor) return;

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
    mostrarAsistentesConfirmados(asistentes: IAsistente[]): void {
        const contenedor = document.getElementById('listadoConfirmados') as HTMLDivElement;
        if (!contenedor) return;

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
    mostrarAlerta(mensaje: string, tipo: 'success' | 'error' | 'info'): void {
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
