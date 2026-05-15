import { IncidenciasPage } from './components/IncidenciasPage';
import { CiudadanosPage } from './components/CiudadanosPage';

export default function App() {
  return (
    <main className="container">
      <header>
        <h1>ReportaVia</h1>
        <p className="subtitle">
          Registro ciudadano de incidencias en la via pública.
        </p>
      </header>
      <IncidenciasPage />
      <CiudadanosPage />
      <footer>
        <small>CC3S2 Desarrollo de Software - 2026-I - Melissa Iman Noriega</small>
      </footer>
    </main>
  );
}
