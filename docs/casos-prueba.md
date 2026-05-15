# Casos de Prueba — ReportaVía

Pruebas manuales con curl y la UI que cubren los flujos críticos del SRS.

---

## Setup

```bash
# Backend
cd backend && npm install && npm start    # :3001

# Frontend (otra terminal)
cd frontend && npm install && npm run dev # :5173
```

---

## CP-01 · Crear incidencia válida (RF-01)

```bash
curl -i -X POST http://localhost:3001/api/incidencias \
  -H "Content-Type: application/json" \
  -d '{"categoria":"bache","descripcion":"Bache de 1m en Av. Proceres","direccion":"Av. Proceres 1400, SJL","prioridad":"alta"}'
```

Esperado: `HTTP/1.1 201 Created`, body con `id`, `estado: "pendiente"`, `creado`.

![](../images/casos-prueba/cp-01-crear-incidencia.png)

---

## CP-02 · Categoría inválida (RF-02)

```bash
curl -i -X POST http://localhost:3001/api/incidencias \
  -H "Content-Type: application/json" \
  -d '{"categoria":"graffiti","descripcion":"pintaron","direccion":"x"}'
```

Esperado: `HTTP/1.1 400` con `categoria debe ser una de: bache, alumbrado, basura, seguridad, emergencia`.

![](../images/casos-prueba/cp-02-categoria-invalida.png)

---

## CP-03 · Listar y filtrar (RF-04)

Listar todas:

```bash
curl http://localhost:3001/api/incidencias
```

![](../images/casos-prueba/cp-03a-listar-todas.png)

Filtrar por categoría:

```bash
curl "http://localhost:3001/api/incidencias?categoria=bache"
```

![](../images/casos-prueba/cp-03b-filtrar-categoria.png)

Filtrar por estado:

```bash
curl "http://localhost:3001/api/incidencias?estado=pendiente"
```

![](../images/casos-prueba/cp-03c-filtrar-estado.png)

---

## CP-04 · Atender incidencia (RF-05)

```bash
curl -i -X PATCH http://localhost:3001/api/incidencias/1/atender
```

Esperado: `HTTP/1.1 200`, body con `estado: "en_proceso"`. En el backend aparece `[evt] atendida #1`.

![](../images/casos-prueba/cp-04a-atender-ok.png)

Intentar atender de nuevo (ya no está pendiente):

```bash
curl -i -X PATCH http://localhost:3001/api/incidencias/1/atender
```

Esperado: `HTTP/1.1 409 Conflict`.

![](../images/casos-prueba/cp-04b-atender-409.png)

---

## CP-05 · Resolver incidencia (RF-06, RF-08)

```bash
curl -i -X PATCH http://localhost:3001/api/incidencias/1/resolver
```

Esperado: `HTTP/1.1 200`, body con `estado: "resuelta"` y `resuelto` con timestamp ISO. En los logs del backend: `[evt] resuelta #1` y `[notif] su reporte #1 fue resuelto`.

![](../images/casos-prueba/cp-05-resolver.png)

---

## CP-06 · Subir adjunto (RF-03)

Imagen válida:

```bash
echo "fake jpg" > /tmp/foto.jpg
curl -i -X POST http://localhost:3001/api/incidencias/2/adjuntos \
  -F "archivos=@/tmp/foto.jpg;type=image/jpeg"
```

Esperado: `HTTP/1.1 201` con la incidencia actualizada incluyendo `adjuntos: [{nombre, url, mime, bytes}]`. La URL queda accesible bajo `/uploads/`.

![](../images/casos-prueba/cp-06a-adjunto-ok.png)

Tipo no permitido:

```bash
echo "soy texto" > /tmp/test.txt
curl -i -X POST http://localhost:3001/api/incidencias/2/adjuntos \
  -F "archivos=@/tmp/test.txt;type=text/plain"
```

Esperado: `HTTP/1.1 400` con `tipo no permitido: text/plain`.

![](../images/casos-prueba/cp-06b-adjunto-mime-invalido.png)

---

## CP-07 · Eliminar incidencia (RF-07)

```bash
curl -i -X DELETE http://localhost:3001/api/incidencias/2
```

Esperado: `HTTP/1.1 204 No Content`, sin body.

![](../images/casos-prueba/cp-07a-delete-204.png)

Confirmar que ya no existe:

```bash
curl -i http://localhost:3001/api/incidencias/2
```

Esperado: `HTTP/1.1 404`.

![](../images/casos-prueba/cp-07b-get-404.png)

---

## CP-08 · Registrar ciudadano y DNI duplicado (RF-09)

```bash
curl -i -X POST http://localhost:3001/api/ciudadanos \
  -H "Content-Type: application/json" \
  -d '{"dni":"12345678","nombre":"Juan Perez","telefono":"999111222"}'
```

Esperado: `HTTP/1.1 201` con el id auto-asignado.

![](../images/casos-prueba/cp-08a-ciudadano-ok.png)

Intentar con el mismo DNI:

```bash
curl -i -X POST http://localhost:3001/api/ciudadanos \
  -H "Content-Type: application/json" \
  -d '{"dni":"12345678","nombre":"Otra persona"}'
```

Esperado: `HTTP/1.1 409` con `dni ya registrado`.

![](../images/casos-prueba/cp-08b-dni-duplicado.png)

---

## CP-09 · Flujo completo por la UI

Pruebas end-to-end desde `http://localhost:5173`.

Formulario vacío al cargar la página:

![](../images/casos-prueba/cp-09a-form-vacio.png)

Llenando el formulario con categoría, prioridad, dirección, descripción y un archivo adjunto:

![](../images/casos-prueba/cp-09b-form-lleno.png)

Listado con varias incidencias creadas (badges de categoría, prioridad y estado):

![](../images/casos-prueba/cp-09c-listado.png)

Tras pulsar **Atender** la incidencia pasa a `en_proceso` y aparece el toast:

![](../images/casos-prueba/cp-09d-atendida.png)

Tras pulsar **Resolver** queda en `resuelta` con el toast confirmando:

![](../images/casos-prueba/cp-09e-resuelta.png)

Listado actualizado con el cambio de estado persistido:

![](../images/casos-prueba/cp-09f-listado-final.png)

Filtros por categoría y estado funcionando, la lista cambia según selección:

![](../images/casos-prueba/cp-09g-filtros.png)

Al hacer click en el enlace "foto" se abre el archivo desde `/uploads/<nombre>`:

![](../images/casos-prueba/cp-09h-adjunto-abierto.png)

---

## Cobertura

| RF | Caso de prueba |
|---|---|
| RF-01 | CP-01 |
| RF-02 | CP-02 |
| RF-03 | CP-06 |
| RF-04 | CP-03, CP-09g |
| RF-05 | CP-04, CP-09d |
| RF-06 | CP-05, CP-09e |
| RF-07 | CP-07 |
| RF-08 | CP-05 (logs) |
| RF-09 | CP-08 |
