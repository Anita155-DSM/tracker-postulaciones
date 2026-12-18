# Registro de fallos de la IA

Cada vez que la IA se equivoque en este proyecto, anotalo acá.

| Fecha | Qué le pedí | Qué hizo mal | Cómo me di cuenta | Cómo lo arreglé |
| --- | --- | --- | --- | --- |
| 2026-12-18 | Armar la base con CI | El chequeo de tipos pasaba en mi máquina pero fallaba en GitHub Actions: `LayoutProps` es un tipo que Next.js genera en `.next/`, y en el CI esa carpeta no existe | El CI del PR #1 quedó en rojo | El script `typecheck` ahora corre `next typegen` antes de `tsc` |
