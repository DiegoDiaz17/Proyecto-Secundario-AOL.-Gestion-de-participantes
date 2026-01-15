// src/models/INotificacion.ts

/**
 * Interfaz que define la estructura de una Notificación
 */
export interface INotificacion {
    id: number;
    titulo: string;
    contenido: string;
    fecha: string;
    leida: boolean;
}
