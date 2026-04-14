# AGENTS.md — Backend

## Stack

- **Framework:** NestJS 11 (sobre Express)
- **Lenguaje:** TypeScript 5.7
- **Runtime:** Node.js v24.11.1 (ver `.nvmrc`)
- **Base de datos:** ninguna — almacenamiento en memoria (array)

## Arquitectura

```
src/
  main.ts                    # Bootstrap, CORS abierto (*), puerto 3000
  app.module.ts              # Módulo raíz → importa MoodsModule
  moods/
    moods.module.ts          # Feature module
    moods.controller.ts      # POST /add, GET /list
    moods.service.ts         # Lógica + array en memoria (db: MoodEntry[])
    dto/
      create-mood.dto.ts           # { mood?: string, note?: string }
      mood-entry.dto.ts            # MoodEntry, MoodEntryWithAge
      add-mood-response.dto.ts     # { status: 'added', entry: MoodEntry }
      list-moods-response.dto.ts   # { moods: MoodEntryWithAge[], count: number }
```

## Scripts

| Comando | Descripción |
|---|---|
| `npm run start:dev` | Servidor de desarrollo con hot reload |
| `npm start` | Servidor de producción |
| `npm run build` | Compilar TypeScript a `dist/` |

## Endpoints

### `POST /add`
Crea una nueva entrada de mood.

- **Body:** `{ mood?: string, note?: string }`
- **Response:** `{ status: 'added', entry: MoodEntry }`

### `GET /list`
Devuelve todos los moods ordenados del más reciente al más antiguo.

- **Response:** `{ moods: MoodEntryWithAge[], count: number }`
- `MoodEntryWithAge` incluye `age_in_seconds` calculado en el momento de la petición

## Requerimientos

- Node.js v24.11.1
- `npm install` en `backend/` antes de ejecutar

## Documentación

Al implementar nuevas funcionalidades en el backend, documenta los cambios en `docs/`. Crea el directorio si no existe. Incluye: endpoints añadidos/modificados, cambios en DTOs, configuración de base de datos, migraciones y decisiones de arquitectura.

## Notas para agentes

- **Sin tests:** no hay archivos `.spec.ts` ni dependencias de testing instaladas
- **Sin linting:** no hay ESLint ni Prettier configurados
- **Validación de DTOs:** `class-validator` + `class-transformer` instaladas; usar `ValidationPipe` de NestJS a nivel de endpoint
- **CORS:** habilitado para todos los orígenes, métodos y cabeceras
- **Datos volátiles:** todo se pierde al reiniciar el servidor
- El servicio tiene comentarios que referencian la lógica de un backend Python original
