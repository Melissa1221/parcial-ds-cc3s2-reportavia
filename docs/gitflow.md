# Gitflow

Usé el modelo Gitflow. La idea era separar backend y frontend en ramas distintas y que `main` quedara siempre con algo desplegable.

## Las ramas

- `main`: producción. Solo recibe merges desde `release/*` y se etiqueta con un tag.
- `develop`: integración. Acá voy mergeando las features cuando terminan.
- `feature/<nombre>`: cada funcionalidad nueva, salen de `develop` y vuelven a `develop`.
- `release/v1.0.0`: rama de estabilización para preparar la entrega (en mi caso solo agregué README ahí).

Las features que usé en este parcial:

- `feature/backend-incidencias` → repository + service + controller + routes de incidencias.
- `feature/backend-observer-factory` → eventBus y notifierFactory.
- `feature/backend-adjuntos` → endpoint multipart con multer.
- `feature/backend-ciudadanos` → recurso ciudadanos.
- `feature/frontend-incidencias-ui` → la UI principal.
- `feature/frontend-ciudadanos` → página de ciudadanos + filtros.

## Diagrama

![Gitflow](../images/gitflow/gitflow-branches.png)

## Cómo se ve el log real

```
*   Merge branch 'release/v1.0.0' into develop
|\
| | *   Merge branch 'release/v1.0.0' into main   (tag: v1.0.0)
| | |\
| |/|
| * | chore: release v1.0.0
|/ /
* |   Merge branch 'feature/frontend-ciudadanos' into develop
|\ \
| * | feat(frontend): pagina de ciudadanos
|/ /
* |   Merge branch 'feature/frontend-incidencias-ui' into develop
|\ \
| * | feat(frontend): UI de incidencias
|/ /
* |   Merge branch 'feature/backend-ciudadanos' into develop
|\ \
| * | feat(backend): registro de ciudadanos
|/ /
* |   Merge branch 'feature/backend-adjuntos' into develop
|\ \
| * | feat(backend): adjuntos con multer
|/ /
* |   Merge branch 'feature/backend-observer-factory' into develop
|\ \
| * | feat(backend): eventBus y notifierFactory
|/ /
* |   Merge branch 'feature/backend-incidencias' into develop
|\ \
| |/
|/|
| * feat(backend): CRUD de incidencias
|/
* chore: scaffolding inicial
```

Esto sale corriendo `git log --oneline --graph --all` en el repo.

## Commits

Mantuve los mensajes cortos con conventional commits. Los tipos que terminé usando fueron `feat`, `chore` y al final `docs` para subir la documentación. Algunos ejemplos del repo:

```
chore: scaffolding inicial
feat(backend): CRUD de incidencias
feat(backend): eventBus y notifierFactory
feat(backend): adjuntos con multer
feat(backend): registro de ciudadanos
feat(frontend): UI de incidencias
feat(frontend): pagina de ciudadanos
chore: release v1.0.0
```

## Merges

Siempre con `--no-ff` para que se vea el commit de merge en el log y no se aplane el historial. Por ejemplo, cuando terminé el feature de adjuntos:

```bash
git checkout develop
git merge --no-ff feature/backend-adjuntos
```

Y para el release a `main`:

```bash
git checkout main
git merge --no-ff release/v1.0.0
git tag -a v1.0.0 -m "Parcial CC3S2 - entrega"
```

Nunca pusheé directo a `main`, todo pasó por `release/v1.0.0`.
