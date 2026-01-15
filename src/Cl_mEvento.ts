// src/models/Cl_mEvento.ts

import Cl_mAsistente from './Cl_mAsistente.js';
import Cl_mNotificacion from './Cl_mNotificacion.js';
import type { IEvento } from './IEvento.js';
import type { IAsistente } from './IAsistente.js';

/**
 * Modelo del Evento
 * Clase principal que gestiona todo lo relacionado con el evento
 */
export default class Cl_mEvento {
    private _id: number;
    private _nombre: string;
    private _descripcion: string;
    private _fecha: Date;
    private _lugar: string;
    private _hora: string;
    private _aforo: number;
    private _asistentes: Cl_mAsistente[];
    private _notificaciones: Cl_mNotificacion[];

    constructor(
        nombre: string,
        descripcion: string,
        fecha: string,
        lugar: string,
        hora: string,
        aforo: number
    ) {
        this._id = Date.now();
        this._nombre = nombre;
        this._descripcion = descripcion;
        this._fecha = new Date(fecha + 'T' + hora);
        this._lugar = lugar;
        this._hora = hora;
        this._aforo = aforo;
        this._asistentes = [];
        this._notificaciones = [];
    }

    // ========== GETTERS ==========

    get id(): number {
        return this._id;
    }

    get nombre(): string {
        return this._nombre;
    }

    get descripcion(): string {
        return this._descripcion;
    }

    get fecha(): Date {
        return this._fecha;
    }

    get lugar(): string {
        return this._lugar;
    }

    get hora(): string {
        return this._hora;
    }

    get aforo(): number {
        return this._aforo;
    }

    get asistentes(): Cl_mAsistente[] {
        return this._asistentes;
    }

    get notificaciones(): Cl_mNotificacion[] {
        return this._notificaciones;
    }

    // ========== MÉTODOS PÚBLICOS ==========

    /**
     * Registra un asistente en el evento
     */
    registrarAsistente(asistente: Cl_mAsistente): string | false {
        const error = asistente.validar();
        if (error) return error;

        // Verificar si ya existe
        if (this._asistentes.find(a => a.cedula === asistente.cedula)) {
            return 'Este asistente ya está registrado.';
        }

        this._asistentes.push(asistente);
        return false;
    }

    /**
     * Confirma la asistencia de un asistente
     */
    confirmarAsistente(cedula: string): string | false {
        const asistente = this._asistentes.find(a => a.cedula === cedula);
        if (!asistente) {
            return 'Asistente no encontrado.';
        }

        asistente.estatus = 'confirmado';
        return false;
    }

    /**
     * Marca un asistente como presente
     */
    marcarPresente(cedula: string): string | false {
        const asistente = this._asistentes.find(a => a.cedula === cedula);
        if (!asistente) {
            return 'Asistente no encontrado.';
        }

        asistente.estatus = 'asistió';
        return false;
    }

    /**
     * Obtiene un asistente por cédula
     */
    obtenerAsistente(cedula: string): Cl_mAsistente | undefined {
        return this._asistentes.find(a => a.cedula === cedula);
    }

    /**
     * Obtiene asistentes por estatus
     */
    obtenerAsistentesPorEstatus(estatus: 'registrado' | 'confirmado' | 'asistió'): Cl_mAsistente[] {
        return this._asistentes.filter(a => a.estatus === estatus);
    }

    /**
     * Calcula estadísticas del evento
     */
    obtenerEstadisticas(): {
        totalRegistrados: number;
        totalConfirmados: number;
        totalPresentes: number;
        porcentajeConfirmacion: string;
        porcentajeasistencia: string;
        aforoDisponible: number;
    } {
        const confirmados = this._asistentes.filter(a => a.estatus === 'confirmado').length;
        const presentes = this._asistentes.filter(a => a.estatus === 'asistió').length;
        const total = this._asistentes.length;

        return {
            totalRegistrados: total,
            totalConfirmados: confirmados,
            totalPresentes: presentes,
            porcentajeConfirmacion: total > 0 ? ((confirmados / total) * 100).toFixed(2) : '0.00',
            porcentajeasistencia: confirmados > 0 ? ((presentes / confirmados) * 100).toFixed(2) : '0.00',
            aforoDisponible: Math.max(0, this._aforo - presentes)
        };
    }

    /**
     * Difunde una notificación
     */
    difundirNotificacion(titulo: string, contenido: string): void {
        const notif = new Cl_mNotificacion(titulo, contenido);
        this._notificaciones.push(notif);
    }

    /**
     * Obtiene notificaciones no leídas
     */
    obtenerNotificacionesNOLeidas(): Cl_mNotificacion[] {
        return this._notificaciones.filter(n => !n.leida);
    }

    /**
     * Edita datos de un asistente
     */
    editarAsistente(
        cedula: string,
        datos: { nombre?: string; correo?: string; telefono?: string }
    ): string | false {
        const asistente = this._asistentes.find(a => a.cedula === cedula);
        if (!asistente) {
            return 'Asistente no encontrado.';
        }

        if (datos.nombre) asistente.nombre = datos.nombre;
        if (datos.correo) asistente.correo = datos.correo;
        if (datos.telefono !== undefined) asistente.telefono = datos.telefono;

        return false;
    }

    /**
     * Convierte a JSON
     */
    toJSON(): IEvento {
        return {
            id: this._id,
            nombre: this._nombre,
            descripcion: this._descripcion,
            fecha: this._fecha.toISOString().split('T')[0],
            lugar: this._lugar,
            hora: this._hora,
            aforo: this._aforo,
            asistentes: this._asistentes.map(a => a.toJSON()),
            notificaciones: this._notificaciones.map(n => n.toJSON())
        };
    }

    /**
     * Crea desde JSON
     */
    static fromJSON(obj: IEvento): Cl_mEvento {
        const evento = new Cl_mEvento(
            obj.nombre,
            obj.descripcion,
            obj.fecha,
            obj.lugar,
            obj.hora,
            obj.aforo
        );
        evento._id = obj.id;
        evento._asistentes = obj.asistentes.map(a => Cl_mAsistente.fromJSON(a));
        evento._notificaciones = obj.notificaciones.map(n => Cl_mNotificacion.fromJSON(n));
        return evento;
    }
}
