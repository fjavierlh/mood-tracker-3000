# AGENTS.md — Frontend

## Stack

- **Framework:** Angular 21 (standalone components API, sin NgModules)
- **Lenguaje:** TypeScript 5.9
- **Runtime:** Node.js v24.11.1 (ver `.nvmrc`)
- **HTTP:** `HttpClient` con `provideHttpClient(withFetch())`

## Arquitectura

```
src/
  main.ts              # Bootstrap standalone + provideHttpClient(withFetch())
  index.html           # Shell HTML con <app-root>
  app/
    app.component.ts   # Componente único standalone (template e inline styles incluidos)
```

- **Un solo componente** (`AppComponent`) que contiene toda la UI y lógica
- **Sin servicios separados** — `HttpClient` inyectado directamente en el componente
- **Sin routing** — app de una sola vista
- **Sin módulos, guards, interceptors ni pipes personalizados**
- **API URL hardcodeada** a `http://localhost:3000` en el componente

## Scripts

| Comando | Descripción |
|---|---|
| `npm start` | Servidor de desarrollo (puerto 4200) |
| `npm run build` | Build de producción en `dist/` |
| `npm run watch` | Build en modo watch (desarrollo) |

## Llamadas API

Todas las llamadas están en `src/app/app.component.ts`:

| Método | URL | Cuándo |
|---|---|---|
| `POST http://localhost:3000/add` | `{ mood, note }` | Al pulsar "GUARDAR MOOD!" |
| `GET http://localhost:3000/list` | — | En `ngOnInit()` y al pulsar "ACTUALIZAR LISTA" |

Response esperada de `/list`: `{ moods: [...] }` (accede a `.moods`).

## Requerimientos

- Node.js v24.11.1
- Backend corriendo en `http://localhost:3000`
- `npm install` en `frontend/` antes de ejecutar

## Documentación

Al implementar nuevas funcionalidades en el frontend, documenta los cambios en `docs/`. Crea el directorio si no existe. Incluye: componentes añadidos/modificados, nuevas rutas, servicios, cambios en llamadas API y decisiones de diseño.

## Notas para agentes

- **Sin tests:** no hay archivos `.spec.ts` ni runner configurado
- **Sin linting:** no hay ESLint ni Prettier configurados
- **TypeScript strict deshabilitado:** `strict: false`, `strictTemplates: false`; el código usa `any` extensivamente
- **Sin proxy config:** la URL del backend está hardcodeada, no hay `proxy.conf.json`
- **Sin archivos de entorno:** no existe carpeta `environments/`
- **Bug conocido:** la URL puede estar apuntando a `http://localhost:8000` en lugar de `3000` — verificar `apiUrl` en `app.component.ts`
- El diseño visual es intencionalmente caótico (Comic Sans, colores fluorescentes) — es un punto de partida para el workshop
