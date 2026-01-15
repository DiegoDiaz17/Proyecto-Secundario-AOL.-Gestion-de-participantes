// src/models/Cl_mNotificacion.ts
/**
 * Modelo de Notificación
 * Mensajes que el administrador difunde a los participantes
 */
export default class Cl_mNotificacion {
    constructor(titulo, contenido) {
        this._id = Date.now();
        this._titulo = titulo;
        this._contenido = contenido;
        this._fecha = new Date();
        this._leida = false;
    }
    // ========== GETTERS ==========
    get id() {
        return this._id;
    }
    get titulo() {
        return this._titulo;
    }
    get contenido() {
        return this._contenido;
    }
    get fecha() {
        return this._fecha;
    }
    get leida() {
        return this._leida;
    }
    // ========== MÉTODOS ==========
    marcarLeida() {
        this._leida = true;
    }
    toJSON() {
        return {
            id: this._id,
            titulo: this._titulo,
            contenido: this._contenido,
            fecha: this._fecha.toISOString(),
            leida: this._leida
        };
    }
    static fromJSON(obj) {
        const notif = new Cl_mNotificacion(obj.titulo, obj.contenido);
        notif._id = obj.id;
        notif._fecha = new Date(obj.fecha);
        notif._leida = obj.leida;
        return notif;
    }
}
