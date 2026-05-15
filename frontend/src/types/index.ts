/**
 * Tipos compartidos (DTOs que devuelve el backend).
 */

export type Categoria = 'bache' | 'alumbrado' | 'basura' | 'seguridad' | 'emergencia';
export type Prioridad = 'baja' | 'media' | 'alta';
export type Estado = 'pendiente' | 'en_proceso' | 'resuelta' | 'descartada';

export interface Adjunto {
  nombre: string;
  url: string;
  mime: string;
  bytes: number;
}

export interface Incidencia {
  id: number;
  categoria: Categoria;
  descripcion: string;
  direccion: string;
  prioridad: Prioridad;
  ciudadanoId: number | null;
  adjuntos: Adjunto[];
  estado: Estado;
  creado: string;
  resuelto: string | null;
}

export interface NuevaIncidencia {
  categoria: Categoria;
  descripcion: string;
  direccion: string;
  prioridad: Prioridad;
  ciudadanoId?: number;
}

export interface Ciudadano {
  id: number;
  dni: string;
  nombre: string;
  telefono: string;
  registrado: string;
}

export interface NuevoCiudadano {
  dni: string;
  nombre: string;
  telefono?: string;
}

export const CATEGORIAS: Categoria[] = ['bache', 'alumbrado', 'basura', 'seguridad', 'emergencia'];
export const PRIORIDADES: Prioridad[] = ['baja', 'media', 'alta'];
export const ESTADOS: Estado[] = ['pendiente', 'en_proceso', 'resuelta', 'descartada'];
