import { useState, type FormEvent, type ChangeEvent } from 'react';
import { CATEGORIAS, PRIORIDADES } from '../types';
import type { Categoria, Prioridad, NuevaIncidencia } from '../types';

interface Props {
  onSubmit: (datos: NuevaIncidencia, archivos: File[]) => void;
}

export function IncidenciaForm({ onSubmit }: Props) {
  const [categoria, setCategoria] = useState<Categoria>('bache');
  const [descripcion, setDescripcion] = useState('');
  const [direccion, setDireccion] = useState('');
  const [prioridad, setPrioridad] = useState<Prioridad>('media');
  const [archivos, setArchivos] = useState<File[]>([]);

  const handleFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files;
    setArchivos(list ? Array.from(list).slice(0, 5) : []);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (descripcion.trim().length < 5) return;
    if (!direccion.trim()) return;
    onSubmit({ categoria, descripcion, direccion, prioridad }, archivos);
    setDescripcion('');
    setDireccion('');
    setArchivos([]);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Categoria
        <select value={categoria} onChange={e => setCategoria(e.target.value as Categoria)}>
          {CATEGORIAS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label>
        Prioridad
        <select value={prioridad} onChange={e => setPrioridad(e.target.value as Prioridad)}>
          {PRIORIDADES.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </label>
      <label className="full">
        Direccion
        <input value={direccion} onChange={e => setDireccion(e.target.value)} placeholder="Av. Proceres 1400, SJL" required />
      </label>
      <label className="full">
        Descripcion
        <textarea value={descripcion} onChange={e => setDescripcion(e.target.value)} placeholder="Describa el problema (min 5 caracteres)" required />
      </label>
      <label className="full">
        Adjuntos (foto / video / audio, max 5 archivos, 10 MB c/u)
        <input type="file" accept="image/*,video/*,audio/*" multiple onChange={handleFiles} />
      </label>
      {archivos.length > 0 && (
        <p className="full" style={{ fontSize: 12, color: '#555' }}>
          {archivos.length} archivo(s) seleccionado(s): {archivos.map(a => a.name).join(', ')}
        </p>
      )}
      <button type="submit" className="full">Reportar</button>
    </form>
  );
}
