import { useEffect, useState, useCallback } from 'react';
import { ciudadanosService } from '../services/ciudadanosService';
import { useToast } from '../context/ToastContext';
import type { Ciudadano, NuevoCiudadano } from '../types';

export function useCiudadanos() {
  const [ciudadanos, setCiudadanos] = useState<Ciudadano[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast();

  const recargar = useCallback(async () => {
    try {
      setLoading(true);
      setCiudadanos(await ciudadanosService.listar());
      setError(null);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { recargar(); }, [recargar]);

  const crear = async (datos: NuevoCiudadano) => {
    try {
      const c = await ciudadanosService.crear(datos);
      setCiudadanos(prev => [...prev, c]);
      showToast(`${c.nombre} registrado`);
    } catch (e: any) {
      showToast(`Error: ${e.message}`);
    }
  };

  const eliminar = async (id: number) => {
    try {
      await ciudadanosService.eliminar(id);
      setCiudadanos(prev => prev.filter(c => c.id !== id));
      showToast('Ciudadano eliminado');
    } catch (e: any) {
      showToast(`Error: ${e.message}`);
    }
  };

  return { ciudadanos, loading, error, crear, eliminar, recargar };
}
