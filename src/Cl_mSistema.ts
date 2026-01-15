// src/models/Cl_mSistema.ts

import Cl_mEvento from './Cl_mEvento.js';
import type { IEvento } from './IEvento.js';

/**
 * Modelo del Sistema
 * Gestor central de eventos
 */
export default class Cl_mSistema {
    private _eventos: Cl_mEvento[] = [];
    private static readonly STORAGE_KEY = 'gestion_eventos_data_v1';

    constructor() {
        this.cargarDelAlmacenamiento();
    }

    // ========== PERSISTENCIA ==========

    private cargarDelAlmacenamiento(): void {
        try {
            const raw = localStorage.getItem(Cl_mSistema.STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    this._eventos = parsed.map((e: any) => Cl_mEvento.fromJSON(e));
                }
            }
        } catch (e) {
            console.warn('Error cargando eventos:', e);
            this._eventos = [];
        }
    }

    public guardar(): void {
        try {
            const data = this._eventos.map(e => e.toJSON());
            localStorage.setItem(Cl_mSistema.STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.warn('Error guardando eventos:', e);
        }
    }

    // ========== OPERACIONES CRUD ==========

    /**
     * Crea un nuevo evento
     */
    crearEvento(
        nombre: string,
        descripcion: string,
        fecha: string,
        lugar: string,
        hora: string,
        aforo: number
    ): { error?: string; evento?: Cl_mEvento } {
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
    obtenerEventos(): Cl_mEvento[] {
        return this._eventos;
    }

    /**
     * Obtiene un evento por ID
     */
    obtenerEvento(id: number): Cl_mEvento | undefined {
        return this._eventos.find(e => e.id === id);
    }

    /**
     * Elimina un evento
     */
    eliminarEvento(id: number): string | false {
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
    obtenerEstadisticasGenerales(): {
        totalEventos: number;
        totalRegistrados: number;
        totalConfirmados: number;
    } {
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
