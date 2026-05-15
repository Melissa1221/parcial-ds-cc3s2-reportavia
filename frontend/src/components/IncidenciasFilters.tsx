import { CATEGORIAS, ESTADOS } from '../types';
import type { Categoria, Estado } from '../types';

interface Props {
  categoria?: Categoria;
  estado?: Estado;
  onChange: (f: { categoria?: Categoria; estado?: Estado }) => void;
}

export function IncidenciasFilters({ categoria, estado, onChange }: Props) {
  return (
    <div className="filters">
      <label>
        Categoria
        <select
          value={categoria || ''}
          onChange={e => onChange({ estado, categoria: e.target.value ? e.target.value as Categoria : undefined })}>
          <option value="">(todas)</option>
          {CATEGORIAS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label>
        Estado
        <select
          value={estado || ''}
          onChange={e => onChange({ categoria, estado: e.target.value ? e.target.value as Estado : undefined })}>
          <option value="">(todos)</option>
          {ESTADOS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>
      {(categoria || estado) && (
        <button className="secondary" onClick={() => onChange({})}>Limpiar</button>
      )}
    </div>
  );
}
