// src/views/Cl_vAdmin.ts
/**
 * Vista Admin (Administradores)
 * Interfaz para administrar el evento y asistentes
 */
export default class Cl_vAdmin {
    constructor() {
        this.inicializarEventos();
    }
    /**
     * Configura los event listeners
     */
    inicializarEventos() {
        // Evento para crear evento
        const formEvento = document.getElementById('formCrearEvento');
        if (formEvento) {
            formEvento.addEventListener('submit', (e) => {
                e.preventDefault();
                if (this.handleCrearEvento) {
                    this.handleCrearEvento(this.obtenerDatosEvento());
                }
            });
        }
        // Evento para notificación
        const formNotif = document.getElementById('formNotificacion');
        if (formNotif) {
            formNotif.addEventListener('submit', (e) => {
                e.preventDefault();
                if (this.handleNotificacion) {
                    this.handleNotificacion(this.obtenerDatosNotificacion());
                }
            });
        }
        // Delegación de eventos para la lista de asistentes (botones dinámicos)
        const listaAsistentes = document.getElementById('listadoAsistentes');
        if (listaAsistentes) {
            listaAsistentes.addEventListener('click', (e) => {
                const target = e.target;
                const btn = target.closest('button');
                if (!btn)
                    return;
                const accion = btn.dataset.accion;
                const cedula = btn.dataset.cedula;
                if (accion && cedula) {
                    if (accion === 'confirmar' && this.handleConfirmar) {
                        this.handleConfirmar(cedula);
                    }
                    else if (accion === 'presente' && this.handlePresente) {
                        this.handlePresente(cedula);
                    }
                    else if (accion === 'editar' && this.handleEditar) {
                        this.handleEditar(cedula);
                    }
                }
            });
        }
    }
    // ========== BINDING METHODS ==========
    bindCrearEvento(handler) {
        this.handleCrearEvento = handler;
    }
    bindEnviarNotificacion(handler) {
        this.handleNotificacion = handler;
    }
    bindConfirmarAsistente(handler) {
        this.handleConfirmar = handler;
    }
    bindMarcarPresente(handler) {
        this.handlePresente = handler;
    }
    bindEditarAsistente(handler) {
        this.handleEditar = handler;
    }
    // ========== DATA GATHERING ==========
    /**
     * Obtiene datos para crear evento
     */
    obtenerDatosEvento() {
        return {
            nombre: document.getElementById('eventoNombre').value,
            descripcion: document.getElementById('eventoDescripcion').value,
            fecha: document.getElementById('eventoFecha').value,
            lugar: document.getElementById('eventoLugar').value,
            hora: document.getElementById('eventoHora').value,
            aforo: document.getElementById('eventoAforo').value
        };
    }
    /**
     * Obtiene datos para notificación
     */
    obtenerDatosNotificacion() {
        return {
            titulo: document.getElementById('notifTitulo').value,
            contenido: document.getElementById('notifContenido').value
        };
    }
    // ========== RENDER METHODS ==========
    /**
     * Muestra lista de asistentes con opciones
     */
    mostrarListadoAsistentes(evento) {
        const contenedor = document.getElementById('listadoAsistentes');
        if (!contenedor)
            return;
        const asistentes = evento.asistentes;
        if (asistentes.length === 0) {
            contenedor.innerHTML = '<p>No hay asistentes registrados.</p>';
            return;
        }
        contenedor.innerHTML = asistentes
            .map(a => `
                <div class="asistente-card">
                    <div class="asistente-info">
                        <p><strong>Cédula:</strong> ${a.cedula}</p>
                        <p><strong>Nombre:</strong> ${a.nombre}</p>
                        <p><strong>Correo:</strong> ${a.correo}</p>
                        <p><strong>Teléfono:</strong> ${a.telefono || 'N/A'}</p>
                        <p><strong>Estado:</strong> <span class="badge badge-${a.estatus}">${a.estatus}</span></p>
                    </div>
                    <div class="asistente-acciones">
                        ${a.estatus !== 'confirmado' ? `
                            <button class="btn-small" data-accion="confirmar" data-cedula="${a.cedula}">
                                ✓ Confirmar
                            </button>
                        ` : ''}
                        <button class="btn-small" data-accion="presente" data-cedula="${a.cedula}">
                            🎯 Presente
                        </button>
                        <button class="btn-small" data-accion="editar" data-cedula="${a.cedula}">
                            ✏️ Editar
                        </button>
                    </div>
                </div>
            `)
            .join('');
    }
    /**
     * Muestra estadísticas del evento
     */
    mostrarEstadisticas(evento) {
        const contenedor = document.getElementById('estadisticasEvento');
        if (!contenedor)
            return;
        const stats = evento.obtenerEstadisticas();
        contenedor.innerHTML = `
            <div class="stats-grid">
                <div class="stat-card">
                    <h4>Registrados</h4>
                    <p class="stat-number">${stats.totalRegistrados}</p>
                </div>
                <div class="stat-card">
                    <h4>Confirmados</h4>
                    <p class="stat-number">${stats.totalConfirmados}</p>
                </div>
                <div class="stat-card">
                    <h4>Presentes</h4>
                    <p class="stat-number">${stats.totalPresentes}</p>
                </div>
                <div class="stat-card">
                    <h4>% Confirmación</h4>
                    <p class="stat-number">${stats.porcentajeConfirmacion}%</p>
                </div>
                <div class="stat-card">
                    <h4>% Asistencia</h4>
                    <p class="stat-number">${stats.porcentajeasistencia}%</p>
                </div>
                <div class="stat-card">
                    <h4>Aforo Disponible</h4>
                    <p class="stat-number">${stats.aforoDisponible}</p>
                </div>
            </div>
        `;
    }
    /**
     * Resetea formulario de notificación
     */
    resetFormularioNotificacion() {
        const form = document.getElementById('formNotificacion');
        if (form)
            form.reset();
    }
    /**
     * Muestra alerta al admin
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
    /**
     * Cambia a vista específica
     */
    irSeccion(seccionId) {
        document.querySelectorAll('.seccion-admin').forEach(s => {
            s.classList.remove('activo');
        });
        const seccion = document.getElementById(seccionId);
        if (seccion) {
            seccion.classList.add('activo');
        }
    }
}
