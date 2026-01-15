// src/models/IEvento.ts

import type { IAsistente } from './IAsistente.js';
import type { INotificacion } from './INotificacion.js';

/**
 * Interfaz que define la estructura de un Evento
 */
export interface IEvento {
    id: number;
    nombre: string;
    descripcion: string;
    fecha: string;
    lugar: string;
    hora: string;
    aforo: number;
    asistentes: IAsistente[];
    notificaciones: INotificacion[];
}
