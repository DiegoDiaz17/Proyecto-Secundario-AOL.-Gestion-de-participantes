// src/models/Cl_mNotificacion.ts

import type { INotificacion } from './INotificacion.js';

/**
 * Modelo de Notificación
 * Mensajes que el administrador difunde a los participantes
 */
export default class Cl_mNotificacion {
    private _id: number;
    private _titulo: string;
    private _contenido: string;
    private _fecha: Date;
    private _leida: boolean;

    constructor(titulo: string, contenido: string) {
        this._id = Date.now();
        this._titulo = titulo;
        this._contenido = contenido;
        this._fecha = new Date();
        this._leida = false;
    }

    // ========== GETTERS ==========

    get id(): number {
        return this._id;
    }

    get titulo(): string {
        return this._titulo;
    }

    get contenido(): string {
        return this._contenido;
    }

    get fecha(): Date {
        return this._fecha;
    }

    get leida(): boolean {
        return this._leida;
    }

    // ========== MÉTODOS ==========

    marcarLeida(): void {
        this._leida = true;
    }

    toJSON(): INotificacion {
        return {
            id: this._id,
            titulo: this._titulo,
            contenido: this._contenido,
            fecha: this._fecha.toISOString(),
            leida: this._leida
        };
    }

    static fromJSON(obj: INotificacion): Cl_mNotificacion {
        const notif = new Cl_mNotificacion(obj.titulo, obj.contenido);
        notif._id = obj.id;
        notif._fecha = new Date(obj.fecha);
        notif._leida = obj.leida;
        return notif;
    }
}
