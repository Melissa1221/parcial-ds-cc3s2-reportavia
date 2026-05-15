import { useEffect, useState, useCallback } from 'react';
import { incidenciasService } from '../services/incidenciasService';
import { useToast } from '../context/ToastContext';
import type { Incidencia, NuevaIncidencia, Categoria, Estado } from '../types';

interface Filtros { categoria?: Categoria; estado?: Estado }

export function useIncidencias() {
  const [incidencias, setIncidencias] = useState<Incidencia[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filtros, setFiltros] = useState<Filtros>({});
  const { showToast } = useToast();

  const recargar = useCallback(async (f: Filtros = filtros) => {
    try {
      setLoading(true);
      setIncidencias(await incidenciasService.listar(f));
      setError(null);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filtros]);

  useEffect(() => { recargar(filtros); }, [filtros, recargar]);

  const crear = async (datos: NuevaIncidencia, archivos: File[] = []) => {
    try {
      let nueva = await incidenciasService.crear(datos);
      if (archivos.length > 0) {
        nueva = await incidenciasService.subirAdjuntos(nueva.id, archivos);
      }
      setIncidencias(prev => [...prev, nueva]);
      showToast(`Incidencia #${nueva.id} reportada`);
    } catch (e: any) {
      showToast(`Error: ${e.message}`);
    }
  };

  const atender = async (id: number) => {
    try {
      const u = await incidenciasService.atender(id);
      setIncidencias(prev => prev.map(i => i.id === id ? u : i));
      showToast(`Incidencia #${id} en proceso`);
    } catch (e: any) {
      showToast(`Error: ${e.message}`);
    }
  };

  const resolver = async (id: number) => {
    try {
      const u = await incidenciasService.resolver(id);
      setIncidencias(prev => prev.map(i => i.id === id ? u : i));
      showToast(`Incidencia #${id} resuelta`);
    } catch (e: any) {
      showToast(`Error: ${e.message}`);
    }
  };

  const eliminar = async (id: number) => {
    try {
      await incidenciasService.eliminar(id);
      setIncidencias(prev => prev.filter(i => i.id !== id));
      showToast(`Incidencia #${id} eliminada`);
    } catch (e: any) {
      showToast(`Error: ${e.message}`);
    }
  };

  return { incidencias, loading, error, filtros, setFiltros, crear, atender, resolver, eliminar, recargar };
}
