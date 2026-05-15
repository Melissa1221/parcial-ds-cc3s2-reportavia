import { useState, type FormEvent } from 'react';
import { useCiudadanos } from '../hooks/useCiudadanos';

export function CiudadanosPage() {
  const { ciudadanos, loading, error, crear, eliminar } = useCiudadanos();
  const [dni, setDni] = useState('');
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{8}$/.test(dni) || !nombre.trim()) return;
    crear({ dni, nombre, telefono });
    setDni(''); setNombre(''); setTelefono('');
  };

  return (
    <section className="card">
      <h2>Ciudadanos</h2>
      {error && <p className="error">Error: {error}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          DNI
          <input value={dni} onChange={e => setDni(e.target.value)} placeholder="8 digitos" maxLength={8} required />
        </label>
        <label>
          Nombre
          <input value={nombre} onChange={e => setNombre(e.target.value)} required />
        </label>
        <label>
          Telefono
          <input value={telefono} onChange={e => setTelefono(e.target.value)} placeholder="opcional" />
        </label>
        <button type="submit">Registrar</button>
      </form>
      {loading ? (
        <p className="empty">Cargando...</p>
      ) : ciudadanos.length === 0 ? (
        <p className="empty">No hay ciudadanos registrados.</p>
      ) : (
        <ul>
          {ciudadanos.map(c => (
            <li key={c.id}>
              <span><strong>{c.nombre}</strong> - DNI {c.dni} {c.telefono && `- tel ${c.telefono}`}</span>
              <button className="danger" onClick={() => eliminar(c.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
