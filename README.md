# ReportaVia — Registro de Incidencias en la Via Publica

Parcial del curso **CC3S2 Desarrollo de Software** — 2026-I — UNI FC.
Autora: Melissa Iman Noriega (20224041G).

Sistema web cliente-servidor que permite a los ciudadanos reportar incidencias en la via publica (baches, alumbrado, basura, seguridad ciudadana, emergencias) con evidencia multimedia, y al personal municipal gestionarlas hasta su resolucion.

---

## Estructura

```
parcial/
├── README.md
├── enunciado.md
├── docs/                  SRS + casos de uso + arquitectura + gitflow + casos de prueba
├── backend/               Node.js + Express
└── frontend/              React + TypeScript + Vite
```

---

## Como levantar el sistema

Backend (puerto 3001):

```bash
cd backend
npm install
npm start
```

Frontend (puerto 5173):

```bash
cd frontend
npm install
npm run dev
```

Abrir `http://localhost:5173`.

Smoke test:

```bash
curl http://localhost:3001/api/health
```

---

## Endpoints REST

| Metodo | URL | Accion |
|---|---|---|
| GET | `/api/incidencias` | Listar (filtros `?categoria=&estado=`) |
| GET | `/api/incidencias/:id` | Obtener una |
| POST | `/api/incidencias` | Crear (201) |
| PATCH | `/api/incidencias/:id/atender` | Cambiar a en_proceso |
| PATCH | `/api/incidencias/:id/resolver` | Cambiar a resuelta |
| POST | `/api/incidencias/:id/adjuntos` | Subir imagen/video/audio |
| DELETE | `/api/incidencias/:id` | Eliminar (204) |
| GET | `/api/ciudadanos` | Listar |
| POST | `/api/ciudadanos` | Registrar |
| DELETE | `/api/ciudadanos/:id` | Eliminar |
| GET | `/api/health` | Healthcheck |

---

## Patrones aplicados

**Backend:** Singleton (`config/db.js`), Repository (`repositories/`), Service Layer (`services/`), Factory Method (`patterns/notifierFactory.js`), Observer (`patterns/eventBus.js`), Decorator (cadena de middlewares), MVC y Layered Architecture (toda la estructura).

**Frontend:** Container/Presentational (`IncidenciasPage` + `IncidenciaForm`/`List`), Custom Hook (`useIncidencias`), Adapter + Singleton (`apiClient`), Observer (Context API en `ToastContext`), HOC/Decorator (`withLoading`).

Detalle en `docs/arquitectura.md`.

---

## SOLID

- **S** — controllers orquestan HTTP, services tienen reglas, repositories solo BD.
- **O** — agregar una categoria o un notifier no rompe consumidores.
- **L** — `EmailNotifier`, `SmsNotifier`, `ConsoleNotifier` son sustitutos de `Notifier`.
- **I** — cada service expone solo lo necesario.
- **D** — los services reciben el repositorio por constructor.

---

## Subida de archivos (imagen / video / audio)

`POST /api/incidencias/:id/adjuntos` con `multipart/form-data`, campo `archivos`.

```bash
curl -X POST http://localhost:3001/api/incidencias/1/adjuntos \
  -F "archivos=@foto.jpg;type=image/jpeg"
```

MIME permitidos: jpeg, png, webp, mp4, webm, mpeg, wav, ogg. Maximo 10 MB por archivo, hasta 5 archivos por incidencia. Los archivos se guardan con nombre aleatorizado en `backend/uploads/` y se sirven bajo `/uploads/<nombre>`.

---

## Workflow Git

Gitflow con ramas `main`, `develop`, `feature/*` y `release/*`. Commits con Conventional Commits. Merge con `--no-ff` para preservar historial de features. Detalle en `docs/gitflow.md`.

---

## Stack

- Node.js 18+, Express 4, multer.
- React 18, TypeScript 5, Vite 5.
- Persistencia en memoria (Map por entidad). Intercambiable por PostgreSQL/MongoDB segun el DDL del Apendice B del SRS.

---

## Documentos

- `docs/requisitos.md` — SRS bajo ISO/IEC/IEEE 29148-2011.
- `docs/casos-uso.md` — 3 historias de usuario en formato Connextra.
- `docs/arquitectura.md` — capas, patrones, SOLID, REST, diagramas.
- `docs/gitflow.md` — workflow aplicado.
- `docs/casos-prueba.md` — casos de prueba manuales con curl.
