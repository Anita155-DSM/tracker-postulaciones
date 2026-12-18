# Tracker de postulaciones

[English below](#job-application-tracker)

App web para registrar postulaciones laborales y seguir en qué estado está cada una: por postular, postulada, entrevista, oferta o rechazada.

## Tecnologías

Next.js 16 (App Router, server actions), TypeScript, Prisma 7, PostgreSQL, Tailwind CSS 4, Zod y Vitest. GitHub Actions corre lint, tipos, tests y build en cada PR.

## Cómo correrlo

Necesitás Node 22 y una base PostgreSQL.

```bash
npm install
cp .env.example .env   # completá DATABASE_URL
npm run db:migrate
npm run dev
```

Abrí http://localhost:3000.

## Tests

```bash
npm test
```

## Qué aprendí

_(Se completa al terminar el proyecto.)_

---

# Job application tracker

Web app to log job applications and track the status of each one: to apply, applied, interview, offer or rejected.

## Stack

Next.js 16 (App Router, server actions), TypeScript, Prisma 7, PostgreSQL, Tailwind CSS 4, Zod and Vitest. GitHub Actions runs lint, type checks, tests and build on every PR.

## Running it

You need Node 22 and a PostgreSQL database.

```bash
npm install
cp .env.example .env   # fill in DATABASE_URL
npm run db:migrate
npm run dev
```

Open http://localhost:3000.

## Tests

```bash
npm test
```
