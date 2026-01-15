// src/models/Cl_mAsistente.ts

import type { IAsistente } from './IAsistente.js';

/**
 * Modelo de Asistente
 * Representa un participante del evento
 */
export default class Cl_mAsistente {
    private _cedula: string;
    private _nombre: string;
    private _correo: string;
    private _telefono?: string;
    private _estatus: 'registrado' | 'confirmado' | 'asistió';
    private _fechaRegistro: Date;
    private _fechaConfirmacion?: Date;

    constructor(
        cedula: string,
        nombre: string,
        correo: string,
        telefono?: string
    ) {
        this._cedula = cedula;
        this._nombre = nombre;
        this._correo = correo;
        this._telefono = telefono;
        this._estatus = 'registrado';
        this._fechaRegistro = new Date();
    }

    // ========== GETTERS ==========

    get cedula(): string {
        return this._cedula;
    }

    get nombre(): string {
        return this._nombre;
    }

    get correo(): string {
        return this._correo;
    }

    get telefono(): string | undefined {
        return this._telefono;
    }

    get estatus(): 'registrado' | 'confirmado' | 'asistió' {
        return this._estatus;
    }

    get fechaRegistro(): Date {
        return this._fechaRegistro;
    }

    get fechaConfirmacion(): Date | undefined {
        return this._fechaConfirmacion;
    }

    // ========== SETTERS ==========

    set estatus(estatus: 'registrado' | 'confirmado' | 'asistió') {
        this._estatus = estatus;
        if (estatus === 'confirmado' && !this._fechaConfirmacion) {
            this._fechaConfirmacion = new Date();
        }
    }

    set nombre(nombre: string) {
        this._nombre = nombre;
    }

    set correo(correo: string) {
        this._correo = correo;
    }

    set telefono(telefono: string | undefined) {
        this._telefono = telefono;
    }

    // ========== MÉTODOS PÚBLICOS ==========

    /**
     * Valida los datos del asistente
     */
    validar(): string | false {
        if (!this._cedula || this._cedula.trim() === '') {
            return 'La cédula es obligatoria.';
        }

        if (!this._nombre || this._nombre.trim() === '') {
            return 'El nombre es obligatorio.';
        }

        if (!this._correo || this._correo.trim() === '') {
            return 'El correo es obligatorio.';
        }

        // Validar formato de correo básico
        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexCorreo.test(this._correo)) {
            return 'El correo no es válido.';
        }

        return false;
    }

    /**
     * Convierte a objeto JSON plano
     */
    toJSON(): IAsistente {
        return {
            cedula: this._cedula,
            nombre: this._nombre,
            correo: this._correo,
            telefono: this._telefono,
            estatus: this._estatus,
            fechaRegistro: this._fechaRegistro.toISOString(),
            fechaConfirmacion: this._fechaConfirmacion?.toISOString()
        };
    }

    /**
     * Crea instancia desde JSON
     */
    static fromJSON(obj: IAsistente): Cl_mAsistente {
        const asistente = new Cl_mAsistente(
            obj.cedula,
            obj.nombre,
            obj.correo,
            obj.telefono
        );
        asistente._estatus = obj.estatus;
        asistente._fechaRegistro = new Date(obj.fechaRegistro);
        if (obj.fechaConfirmacion) {
            asistente._fechaConfirmacion = new Date(obj.fechaConfirmacion);
        }
        return asistente;
    }
}
