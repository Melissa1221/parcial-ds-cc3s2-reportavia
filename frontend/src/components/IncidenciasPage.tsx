import { useIncidencias } from '../hooks/useIncidencias';
import { IncidenciaForm } from './IncidenciaForm';
import { IncidenciaList } from './IncidenciaList';
import { IncidenciasFilters } from './IncidenciasFilters';

export function IncidenciasPage() {
  const { incidencias, loading, error, filtros, setFiltros,
          crear, atender, resolver, eliminar } = useIncidencias();

  return (
    <section className="card">
      <h2>Incidencias</h2>
      {error && <p className="error">Error: {error}</p>}
      <IncidenciaForm onSubmit={crear} />
      <hr style={{ border: 0, borderTop: '1px solid #eef0f4', margin: '16px 0' }} />
      <IncidenciasFilters
        categoria={filtros.categoria}
        estado={filtros.estado}
        onChange={setFiltros}
      />
      <IncidenciaList
        incidencias={incidencias}
        loading={loading}
        onAtender={atender}
        onResolver={resolver}
        onEliminar={eliminar}
      />
    </section>
  );
}
