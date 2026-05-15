# ReportaVía — Registro de Incidencias en la Vía Pública

Parcial del curso **CC3S2 Desarrollo de Software** — 2026-I — UNI FC.
Autora: **Melissa Iman Noriega** (20224041G).

ReportaVía es un sistema web cliente-servidor que permite a los ciudadanos reportar incidencias en la vía pública (baches, fallas de alumbrado, basura, seguridad ciudadana, emergencias) con evidencia multimedia, y a los operadores municipales gestionarlas hasta su resolución.

---

## Estructura del repositorio

```
parcial/
├── README.md                  ← este archivo
├── enunciado.md               ← enunciado del parcial
├── docs/
│   ├── requisitos.md          ← SRS (ISO/IEC/IEEE 29148-2011)
│   ├── casos-uso.md           ← historias de usuario (Connextra) + 3 casos de uso
│   ├── arquitectura.md        ← capas, patrones, SOLID, REST, diagramas
│   ├── gitflow.md             ← workflow Git aplicado
│   └── casos-prueba.md        ← 25 casos de prueba manuales
├── backend/                   ← Node.js + Express
│   ├── server.js              ← entry point
│   ├── app.js                 ← config Express
│   ├── config/db.js
│   ├── middlewares/
│   ├── patterns/
│   ├── repositories/
│   ├── services/
│   ├── controllers/
│   ├── routes/
│   └── uploads/               ← adjuntos cargados (se crea en runtime)
└── frontend/                  ← React + TypeScript + Vite
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── types/
        ├── services/
        ├── hooks/
        ├── context/
        ├── patterns/
        └── components/
```

---

## Cómo levantar el sistema

### Backend (puerto 3001)

```bash
cd backend
npm install
npm start
```

Salida esperada:

```
db lista (memoria)
backend en http://localhost:3001
```

### Frontend (puerto 5173)

```bash
cd frontend
npm install
npm run dev
```

Abrir `http://localhost:5173`.

### Smoke test rápido

```bash
curl http://localhost:3001/api/health
# {"status":"ok","tiempo":"..."}
```

---

## Endpoints REST

| Método | URL | Acción |
|---|---|---|
| GET | `/api/incidencias` | Listar (filtros opcionales `?categoria=&estado=`) |
| GET | `/api/incidencias/:id` | Obtener una |
| POST | `/api/incidencias` | Crear (201) |
| PATCH | `/api/incidencias/:id/atender` | Cambiar a en_proceso |
| PATCH | `/api/incidencias/:id/resolver` | Cambiar a resuelta |
| POST | `/api/incidencias/:id/adjuntos` | Subir imagen/video/audio (multipart) |
| DELETE | `/api/incidencias/:id` | Eliminar (204) |
| GET | `/api/ciudadanos` | Listar |
| POST | `/api/ciudadanos` | Registrar |
| DELETE | `/api/ciudadanos/:id` | Eliminar |
| GET | `/uploads/:filename` | Servir archivo cargado |
| GET | `/api/health` | Healthcheck |

Detalle completo en `docs/arquitectura.md` y en `docs/casos-prueba.md`.

---

## Patrones de diseño aplicados

### Backend

| # | Patrón | Categoría | Dónde |
|---|---|---|---|
| 1 | Singleton | Creacional | `config/db.js`, `patterns/eventBus.js` |
| 2 | Repository | Estructural | `repositories/*Repository.js` |
| 3 | Factory Method | Creacional | `patterns/notifierFactory.js` |
| 4 | Observer | Comportamiento | `patterns/eventBus.js` + handlers |
| 5 | Decorator (chain) | Estructural | cadena de middlewares Express |
| 6 | Service Layer | Arquitectónico | `services/*Service.js` |
| 7 | MVC | Arquitectónico | routes → controllers → services → repos |
| 8 | Layered Architecture | Arquitectónico | toda la estructura del backend |

### Frontend

| # | Patrón | Dónde |
|---|---|---|
| 1 | Container / Presentational | `IncidenciasPage` + `IncidenciaForm`/`IncidenciaList` |
| 2 | Custom Hook (Controller) | `hooks/useIncidencias.ts`, `hooks/useCiudadanos.ts` |
| 3 | Adapter | `services/apiClient.ts` |
| 4 | Singleton | `apiClient`, `ToastProvider` |
| 5 | Observer | Context API (`ToastContext`) |
| 6 | HOC / Decorator | `patterns/withLoading.tsx` |
| 7 | Provider | `context/AppProviders.tsx` |

---

## SOLID

- **S — SRP:** controllers orquestan HTTP, services tienen reglas, repositories solo BD.
- **O — Open-Closed:** agregar una categoría o un notifier no rompe consumidores.
- **L — Liskov:** `EmailNotifier`, `SmsNotifier`, `ConsoleNotifier` son sustitutos de `Notifier`.
- **I — Interface Segregation:** cada service expone solo lo necesario.
- **D — Dependency Inversion:** los services reciben el repositorio por constructor.

---

## REST — 6 principios y dónde se cumplen

1. **Uniform Interface** — URLs orientadas a recurso (`/api/incidencias`, no `/getIncidencias`).
2. **Client-Server** — frontend (5173) y backend (3001) independientes.
3. **Stateless** — cada request es autocontenida.
4. **Cacheable** — los GET son idempotentes.
5. **Layered System** — el cliente no sabe si hay un proxy delante.
6. **Code on Demand** — opcional; no se usa.

Decisiones explícitas:

- **POST → 201 Created** al crear (no 200).
- **DELETE → 204 No Content** al eliminar.
- **PATCH** para transiciones de estado (`atender`, `resolver`) porque son modificaciones parciales, no reemplazos completos (PUT).

---

## Subida de archivos (imagen / video / audio)

El endpoint `POST /api/incidencias/:id/adjuntos` acepta hasta 5 archivos vía `multipart/form-data` en el campo `archivos`.

```bash
curl -X POST http://localhost:3001/api/incidencias/1/adjuntos \
  -F "archivos=@/ruta/foto1.jpg;type=image/jpeg" \
  -F "archivos=@/ruta/audio.mp3;type=audio/mpeg"
```

- **MIME permitidos:** `image/jpeg`, `image/png`, `image/webp`, `video/mp4`, `video/webm`, `audio/mpeg`, `audio/wav`, `audio/ogg`.
- **Tamaño máximo:** 10 MB por archivo.
- **Nombres:** aleatorizados (`<timestamp>-<hex>.<ext>`) para evitar colisiones y enumeración.
- **Acceso:** los archivos se sirven públicamente bajo `/uploads/<nombre>`.

---

## Trazabilidad negocio ↔ código

Cadena que conecta los requisitos con la implementación y la verificación:

```
SRS (requisitos.md, RF-NN)
    ↓ cubre
Historia de usuario (casos-uso.md, DSW-NNN)
    ↓ implementa
Endpoint REST (routes/*.routes.js)
    ↓ delega a
Service (services/*Service.js)
    ↓ usa
Repository (repositories/*Repository.js)
    ↓ verificado por
Caso de prueba (casos-prueba.md, CP-NN)
```

Cada historia indica los RF que cubre y cada CP indica el RF/DSW que verifica.

---

## Workflow Git (Gitflow)

| Rama | Para qué |
|---|---|
| `main` | Producción. Solo recibe merges de `release/*` y `hotfix/*`. Etiquetada con `vX.Y.Z`. |
| `develop` | Integración. Aquí caen las features ya terminadas. |
| `feature/<nombre>` | Cada nueva funcionalidad. |
| `release/<vX.Y.Z>` | Estabilización pre-deploy. |
| `hotfix/<nombre>` | Bug crítico en producción. |

Convenciones: commits estilo Conventional Commits (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`). Merge con `--no-ff` desde feature a develop y desde release a main (con tag). Detalle completo en `docs/gitflow.md`.

---

## Stack técnico

| Capa | Tecnología |
|---|---|
| Frontend | React 18, TypeScript 5, Vite 5 |
| Backend | Node.js 18+, Express 4, multer (uploads) |
| Persistencia | Map en memoria (MVP); intercambiable por PostgreSQL/MongoDB (Apéndice B del SRS) |
| Comunicación | HTTP/JSON + multipart/form-data |
| Versionado | Git + Gitflow |

---

## Entregables

Repositorio público en GitHub que contiene:

- Código fuente del backend y del frontend (este árbol completo).
- `docs/requisitos.md` — SRS bajo ISO/IEC/IEEE 29148-2011.
- `docs/casos-uso.md` — 8 historias de usuario en formato Connextra agrupadas en 3 epics + 3 casos de uso destacados.
- `docs/arquitectura.md` — capas, patrones, SOLID, REST, diagrama de secuencia, escenario de demo.
- `docs/gitflow.md` — workflow Gitflow aplicado.
- `docs/casos-prueba.md` — 25 casos de prueba manuales con verificación cruzada.

---

## Escenario de demo

Un vecino de SJL reporta un bache grande en Av. Próceres 1400:

1. Abre la web, llena el formulario, adjunta una foto.
2. El sistema crea la incidencia con id `#1`, estado `pendiente`, y emite el evento `incidencia:creada`. El notifier (en el MVP, consola) avisa al operador.
3. El operador entra al mismo portal, ve `#1` en `pendiente` y pulsa **Atender** → estado `en_proceso`.
4. La cuadrilla parcha el bache. El operador pulsa **Resolver** → estado `resuelta`, se registra la fecha, y el notifier avisa al ciudadano "su reporte #1 fue resuelto".

Flujo verificable con los casos de prueba CP-01, CP-14, CP-08, CP-10 y CP-25.
