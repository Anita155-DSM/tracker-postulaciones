# Tracker de postulaciones

App para registrar postulaciones laborales (empresa, puesto, link, estado, notas) y filtrarlas por estado. Proyecto de práctica de Ana.

@AGENTS.md

## Comandos

- `npm run dev`: servidor de desarrollo en http://localhost:3000
- `npm run lint`, `npm run typecheck`, `npm test`: lo mismo que corre el CI
- `npm run db:migrate`: aplica cambios de `prisma/schema.prisma` a la base local

## Estructura

- `prisma/schema.prisma`: modelo de datos. El cliente se genera en `src/generated/prisma` (no se commitea).
- `src/lib/postulaciones.ts`: lógica pura (estados, validación con Zod, filtro). Es lo que se testea.
- `src/lib/prisma.ts`: cliente de Prisma compartido.
- `src/app/actions.ts`: server actions para crear, editar y borrar.
- `src/app/page.tsx`: lista con filtro por estado (`/?estado=ENTREVISTA`).

## Reglas

- Cada cambio va en su rama y su PR. Nada directo a `main`.
- Todo cambio de lógica viene con su test en Vitest.
- No instalar librerías nuevas sin preguntar.
- Next.js 16 y Prisma 7 son nuevos para Ana: explicá cada concepto nuevo en la descripción del PR (server components, server actions, Suspense, migraciones).
- Leé la guía de `node_modules/next/dist/docs/` antes de usar una API de Next.js: esta versión cambió mucho.
- Nada de datos reales ni secretos. La conexión va en `.env`, que no se commitea.
- Si la IA se equivoca, anotarlo en `FALLOS-IA.md`.
