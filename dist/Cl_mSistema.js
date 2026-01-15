// src/models/Cl_mSistema.ts
import Cl_mEvento from './Cl_mEvento.js';
/**
 * Modelo del Sistema
 * Gestor central de eventos
 */
class Cl_mSistema {
    constructor() {
        this._eventos = [];
        this.cargarDelAlmacenamiento();
    }
    // ========== PERSISTENCIA ==========
    cargarDelAlmacenamiento() {
        try {
            const raw = localStorage.getItem(Cl_mSistema.STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    this._eventos = parsed.map((e) => Cl_mEvento.fromJSON(e));
                }
            }
        }
        catch (e) {
            console.warn('Error cargando eventos:', e);
            this._eventos = [];
        }
    }
    guardar() {
        try {
            const data = this._eventos.map(e => e.toJSON());
            localStorage.setItem(Cl_mSistema.STORAGE_KEY, JSON.stringify(data));
        }
        catch (e) {
            console.warn('Error guardando eventos:', e);
        }
    }
    // ========== OPERACIONES CRUD ==========
    /**
     * Crea un nuevo evento
     */
    crearEvento(nombre, descripcion, fecha, lugar, hora, aforo) {
        if (!nombre || !descripcion || !fecha || !lugar || !hora || !aforo) {
            return { error: 'Todos los campos son obligatorios.' };
        }
        if (aforo <= 0) {
            return { error: 'El aforo debe ser mayor a 0.' };
        }
        const evento = new Cl_mEvento(nombre, descripcion, fecha, lugar, hora, aforo);
        this._eventos.push(evento);
        this.guardar();
        return { evento };
    }
    /**
     * Obtiene todos los eventos
     */
    obtenerEventos() {
        return this._eventos;
    }
    /**
     * Obtiene un evento por ID
     */
    obtenerEvento(id) {
        return this._eventos.find(e => e.id === id);
    }
    /**
     * Elimina un evento
     */
    eliminarEvento(id) {
        const index = this._eventos.findIndex(e => e.id === id);
        if (index === -1) {
            return 'Evento no encontrado.';
        }
        this._eventos.splice(index, 1);
        this.guardar();
        return false;
    }
    /**
     * Obtiene estadísticas generales del sistema
     */
    obtenerEstadisticasGenerales() {
        let totalRegistrados = 0;
        let totalConfirmados = 0;
        this._eventos.forEach(evento => {
            const stats = evento.obtenerEstadisticas();
            totalRegistrados += stats.totalRegistrados;
            totalConfirmados += stats.totalConfirmados;
        });
        return {
            totalEventos: this._eventos.length,
            totalRegistrados,
            totalConfirmados
        };
    }
}
Cl_mSistema.STORAGE_KEY = 'gestion_eventos_data_v1';
export default Cl_mSistema;
