# Validación de DTOs

## POST /add

Se validan los campos `mood` y `note` usando `class-validator` con `ValidationPipe` de NestJS.

### Reglas

| Campo | Obligatorio | Máximo |
|-------|-------------|--------|
| `mood` | Sí | 50 caracteres |
| `note` | Sí | 280 caracteres |

### Respuesta de error

- **HTTP 422 Unprocessable Entity**
- Body: `{ statusCode: 422, message: [...errores], error: "Unprocessable Entity" }`

### Alcance

La validación se aplica solo al endpoint `POST /add` (no globalmente).
