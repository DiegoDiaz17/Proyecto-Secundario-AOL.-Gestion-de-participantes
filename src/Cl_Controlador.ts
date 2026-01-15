// src/Cl_Controlador.ts

import Cl_mSistema from './Cl_mSistema.js';
import Cl_mAsistente from './Cl_mAsistente.js';
import Cl_vUsuario from './Cl_vUsuario.js';
import Cl_vAdmin from './Cl_vAdmin.js';

/**
 * Controlador Principal
 * Mediador entre Modelo y Vistas
 */
export default class Cl_Controlador {
    private modelo: Cl_mSistema;
    private vUsuario: Cl_vUsuario;
    private vAdmin: Cl_vAdmin;
    private eventoActualId?: number;

    constructor() {
        this.modelo = new Cl_mSistema();
        this.vUsuario = new Cl_vUsuario();
        this.vAdmin = new Cl_vAdmin();
        
        this.conectarControlador();
        this.inicializar();
    }

    /**
     * Conecta los eventos de las vistas con los métodos del controlador
     */
    private conectarControlador(): void {
        // Usuario
        this.vUsuario.bindRegistrarAsistente(this.registrarAsistente.bind(this));

        // Admin
        this.vAdmin.bindCrearEvento(this.crearEvento.bind(this));
        this.vAdmin.bindEnviarNotificacion(this.enviarNotificacion.bind(this));
        this.vAdmin.bindConfirmarAsistente(this.confirmarAsistente.bind(this));
        this.vAdmin.bindMarcarPresente(this.marcarPresente.bind(this));
        this.vAdmin.bindEditarAsistente(this.editarAsistente.bind(this));
    }

    /**
     * Inicialización del sistema
     */
    private inicializar(): void {
        const eventos = this.modelo.obtenerEventos();
        
        if (eventos.length === 0) {
            console.log('Creando evento de demo...');
            this.crearEventoDemo();
        } else {
            this.eventoActualId = eventos[0].id;
            this.actualizarVistas();
        }
    }

    /**
     * Crea un evento de demostración
     */
    private crearEventoDemo(): void {
        const resultado = this.modelo.crearEvento(
            'Conferencia de Tecnología',
            'Una conferencia sobre las últimas tendencias en tecnología e innovación',
            '2026-01-25',
            'Auditorio Principal',
            '14:00',
            100
        );

        if (resultado.evento) {
            this.eventoActualId = resultado.evento.id;
            this.actualizarVistas();
        }
    }

    /**
     * Actualiza ambas vistas
     */
    private actualizarVistas(): void {
        if (!this.eventoActualId) return;

        const evento = this.modelo.obtenerEvento(this.eventoActualId);
        if (!evento) return;

        // Actualizar vista usuario
        this.vUsuario.mostrarInfoEvento(evento);
        this.vUsuario.mostrarNotificaciones(evento.notificaciones.map(n => n.toJSON()));
        this.vUsuario.mostrarAsistentesConfirmados(
            evento.obtenerAsistentesPorEstatus('confirmado').map(a => a.toJSON())
        );

        // Actualizar vista admin
        this.vAdmin.mostrarListadoAsistentes(evento);
        this.vAdmin.mostrarEstadisticas(evento);
    }

    // ========== ACCIONES USUARIO ==========

    /**
     * Registra un asistente
     */
    registrarAsistente(datos: { cedula: string, nombre: string, correo: string, telefono: string }): void {
        if (!this.eventoActualId) return;

        const evento = this.modelo.obtenerEvento(this.eventoActualId);
        if (!evento) return;

        const asistente = new Cl_mAsistente(datos.cedula, datos.nombre, datos.correo, datos.telefono);

        const error = evento.registrarAsistente(asistente);

        if (error) {
            this.vUsuario.mostrarAlerta(error, 'error');
        } else {
            this.vUsuario.mostrarAlerta('✓ Registrado exitosamente', 'success');
            this.vUsuario.resetFormulario();
            this.modelo.guardar?.();
            this.actualizarVistas();
        }
    }

    // ========== ACCIONES ADMIN ==========

    /**
     * Crea un evento nuevo
     */
    crearEvento(datos: { nombre: string, descripcion: string, fecha: string, lugar: string, hora: string, aforo: string }): void {
        const resultado = this.modelo.crearEvento(
            datos.nombre,
            datos.descripcion,
            datos.fecha,
            datos.lugar,
            datos.hora,
            parseInt(datos.aforo)
        );

        if (resultado.error) {
            this.vAdmin.mostrarAlerta(resultado.error, 'error');
        } else {
            this.vAdmin.mostrarAlerta('✓ Evento creado exitosamente', 'success');
            if (resultado.evento) {
                this.eventoActualId = resultado.evento.id;
                this.actualizarVistas();
            }
        }
    }

    /**
     * Confirma la asistencia de un asistente
     */
    confirmarAsistente(cedula: string): void {
        if (!this.eventoActualId) return;

        const evento = this.modelo.obtenerEvento(this.eventoActualId);
        if (!evento) return;

        const error = evento.confirmarAsistente(cedula);

        if (error) {
            this.vAdmin.mostrarAlerta(error, 'error');
        } else {
            this.vAdmin.mostrarAlerta('✓ Asistencia confirmada', 'success');
            this.modelo.guardar?.();
            this.actualizarVistas();
        }
    }

    /**
     * Marca un asistente como presente
     */
    marcarPresente(cedula: string): void {
        if (!this.eventoActualId) return;

        const evento = this.modelo.obtenerEvento(this.eventoActualId);
        if (!evento) return;

        const error = evento.marcarPresente(cedula);

        if (error) {
            this.vAdmin.mostrarAlerta(error, 'error');
        } else {
            this.vAdmin.mostrarAlerta('✓ Asistente marcado como presente', 'success');
            this.modelo.guardar?.();
            this.actualizarVistas();
        }
    }

    /**
     * Edita datos de un asistente
     */
    editarAsistente(cedula: string): void {
        if (!this.eventoActualId) return;

        const evento = this.modelo.obtenerEvento(this.eventoActualId);
        if (!evento) return;

        const asistente = evento.obtenerAsistente(cedula);
        if (!asistente) {
            this.vAdmin.mostrarAlerta('Asistente no encontrado', 'error');
            return;
        }

        const nuevoNombre = prompt('Nuevo nombre:', asistente.nombre);
        if (!nuevoNombre) return;

        const error = evento.editarAsistente(cedula, { nombre: nuevoNombre });

        if (error) {
            this.vAdmin.mostrarAlerta(error, 'error');
        } else {
            this.vAdmin.mostrarAlerta('✓ Asistente actualizado', 'success');
            this.modelo.guardar?.();
            this.actualizarVistas();
        }
    }

    /**
     * Envía notificación
     */
    enviarNotificacion(datos: { titulo: string, contenido: string }): void {
        if (!this.eventoActualId) return;

        const evento = this.modelo.obtenerEvento(this.eventoActualId);
        if (!evento) return;

        evento.difundirNotificacion(datos.titulo, datos.contenido);

        this.vAdmin.mostrarAlerta('✓ Notificación enviada', 'success');
        this.vAdmin.resetFormularioNotificacion();
        this.modelo.guardar?.();
        this.actualizarVistas();
    }

    /**
     * Cambia a sección admin
     */
    irAdmin(seccionId: string): void {
        this.vAdmin.irSeccion(seccionId);
        this.actualizarVistas();
    }
}

// Exposición global solo para navegación de tabs (temporal, idealmente debería ser también por eventos)
declare global {
    interface Window {
        app: Cl_Controlador;
    }
}
