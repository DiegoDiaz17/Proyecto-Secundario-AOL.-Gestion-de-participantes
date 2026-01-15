// src/models/IAsistente.ts

/**
 * Interfaz que define la estructura de un Asistente
 */
export interface IAsistente {
    cedula: string;
    nombre: string;
    correo: string;
    telefono?: string;
    estatus: 'registrado' | 'confirmado' | 'asistió';
    fechaRegistro: string;
    fechaConfirmacion?: string;
}
