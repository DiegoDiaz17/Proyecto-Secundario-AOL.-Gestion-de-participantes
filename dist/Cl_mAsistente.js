// src/models/Cl_mAsistente.ts
/**
 * Modelo de Asistente
 * Representa un participante del evento
 */
export default class Cl_mAsistente {
    constructor(cedula, nombre, correo, telefono) {
        this._cedula = cedula;
        this._nombre = nombre;
        this._correo = correo;
        this._telefono = telefono;
        this._estatus = 'registrado';
        this._fechaRegistro = new Date();
    }
    // ========== GETTERS ==========
    get cedula() {
        return this._cedula;
    }
    get nombre() {
        return this._nombre;
    }
    get correo() {
        return this._correo;
    }
    get telefono() {
        return this._telefono;
    }
    get estatus() {
        return this._estatus;
    }
    get fechaRegistro() {
        return this._fechaRegistro;
    }
    get fechaConfirmacion() {
        return this._fechaConfirmacion;
    }
    // ========== SETTERS ==========
    set estatus(estatus) {
        this._estatus = estatus;
        if (estatus === 'confirmado' && !this._fechaConfirmacion) {
            this._fechaConfirmacion = new Date();
        }
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    set correo(correo) {
        this._correo = correo;
    }
    set telefono(telefono) {
        this._telefono = telefono;
    }
    // ========== MÉTODOS PÚBLICOS ==========
    /**
     * Valida los datos del asistente
     */
    validar() {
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
    toJSON() {
        var _a;
        return {
            cedula: this._cedula,
            nombre: this._nombre,
            correo: this._correo,
            telefono: this._telefono,
            estatus: this._estatus,
            fechaRegistro: this._fechaRegistro.toISOString(),
            fechaConfirmacion: (_a = this._fechaConfirmacion) === null || _a === void 0 ? void 0 : _a.toISOString()
        };
    }
    /**
     * Crea instancia desde JSON
     */
    static fromJSON(obj) {
        const asistente = new Cl_mAsistente(obj.cedula, obj.nombre, obj.correo, obj.telefono);
        asistente._estatus = obj.estatus;
        asistente._fechaRegistro = new Date(obj.fechaRegistro);
        if (obj.fechaConfirmacion) {
            asistente._fechaConfirmacion = new Date(obj.fechaConfirmacion);
        }
        return asistente;
    }
}
