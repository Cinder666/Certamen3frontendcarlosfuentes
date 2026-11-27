# SansanSalud BFF — Certamen 3

Backend for Frontend (BFF) en NestJS + TypeScript que consume y transforma la API simulada en Mockoon del sistema hospitalario central SansanSalud.

## Requisitos

- Node.js
- Mockoon (entorno incluido en `sansansalud-mockoon.json`, puerto `3001`, prefijo `/api`)

## Ejecución

1. Cargar e iniciar `sansansalud-mockoon.json` en Mockoon (`http://localhost:3001/api`).
2. Instalar dependencias e iniciar el BFF en el puerto `3000`:

```bash
npm install
npm run start:dev
```

## Endpoints del BFF

- `GET /atenciones` — Listado de atenciones médicas transformadas para el frontend.
- `GET /atenciones/:id` — Detalle de una atención médica por identificador.

## Pruebas

```bash
npm test
npm run test:e2e
```
