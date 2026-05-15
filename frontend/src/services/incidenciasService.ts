import { api } from './apiClient';
import type { Incidencia, NuevaIncidencia, Categoria, Estado } from '../types';

interface Filtros { categoria?: Categoria; estado?: Estado }

function querystring(f: Filtros): string {
  const parts: string[] = [];
  if (f.categoria) parts.push(`categoria=${encodeURIComponent(f.categoria)}`);
  if (f.estado)    parts.push(`estado=${encodeURIComponent(f.estado)}`);
  return parts.length ? `?${parts.join('&')}` : '';
}

export const incidenciasService = {
  listar:   (f: Filtros = {}) => api.get<Incidencia[]>(`/incidencias${querystring(f)}`),
  obtener:  (id: number) => api.get<Incidencia>(`/incidencias/${id}`),
  crear:    (data: NuevaIncidencia) => api.post<Incidencia>('/incidencias', data),
  atender:  (id: number) => api.patch<Incidencia>(`/incidencias/${id}/atender`),
  resolver: (id: number) => api.patch<Incidencia>(`/incidencias/${id}/resolver`),
  eliminar: (id: number) => api.del<void>(`/incidencias/${id}`),
  subirAdjuntos: (id: number, archivos: File[]) => {
    const form = new FormData();
    archivos.forEach(a => form.append('archivos', a));
    return api.postForm<Incidencia>(`/incidencias/${id}/adjuntos`, form);
  },
};
