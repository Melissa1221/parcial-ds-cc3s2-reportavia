import { withLoading } from '../patterns/withLoading';
import { FILES_BASE } from '../services/apiClient';
import type { Incidencia } from '../types';

interface Props {
  incidencias: Incidencia[];
  onAtender: (id: number) => void;
  onResolver: (id: number) => void;
  onEliminar: (id: number) => void;
}

function IncidenciaListBase({ incidencias, onAtender, onResolver, onEliminar }: Props) {
  if (incidencias.length === 0) {
    return <p className="empty">No hay incidencias para mostrar.</p>;
  }
  return (
    <ul>
      {incidencias.map(i => (
        <li key={i.id} className="incidencia">
          <div>
            <strong>#{i.id} - {i.descripcion}</strong>
            <div style={{ fontSize: 13, color: '#555', marginTop: 2 }}>{i.direccion}</div>
            <div className="meta">
              <span className="badge cat">{i.categoria}</span>
              <span className={`badge prio-${i.prioridad}`}>{i.prioridad}</span>
              <span className={`badge estado-${i.estado}`}>{i.estado}</span>
            </div>
            {i.adjuntos && i.adjuntos.length > 0 && (
              <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {i.adjuntos.map((a, idx) => (
                  <a key={idx} href={`${FILES_BASE}${a.url}`} target="_blank" rel="noreferrer"
                     style={{ fontSize: 11, color: '#1d3557', textDecoration: 'underline' }}>
                    {a.mime.startsWith('image/') ? 'foto' :
                      a.mime.startsWith('video/') ? 'video' : 'audio'}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="actions">
            {i.estado === 'pendiente' && (
              <button className="warning" onClick={() => onAtender(i.id)}>Atender</button>
            )}
            {i.estado !== 'resuelta' && i.estado !== 'descartada' && (
              <button className="success" onClick={() => onResolver(i.id)}>Resolver</button>
            )}
            <button className="danger" onClick={() => onEliminar(i.id)}>Eliminar</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export const IncidenciaList = withLoading(IncidenciaListBase);
