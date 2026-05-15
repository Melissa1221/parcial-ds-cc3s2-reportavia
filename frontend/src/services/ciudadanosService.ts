import { api } from './apiClient';
import type { Ciudadano, NuevoCiudadano } from '../types';

export const ciudadanosService = {
  listar:   () => api.get<Ciudadano[]>('/ciudadanos'),
  crear:    (data: NuevoCiudadano) => api.post<Ciudadano>('/ciudadanos', data),
  eliminar: (id: number) => api.del<void>(`/ciudadanos/${id}`),
};
