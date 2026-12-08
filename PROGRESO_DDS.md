# Registro de progreso – Final DDS (reutilizable en otra conversación)

**Inicio:** 2026-12-06 · **Fecha de examen:** día 8 (a confirmar fecha exacta) · **Horas diarias:** 4-5 · **Stack del práctico:** Node + Express + Sequelize + SQLite + React
**Instrucción para retomar:** pegar este archivo y decir "continuá como profesor de DDS desde el último registro". El plan está en `PLAN_DDS.md`.

## Tablero (se actualiza solo con evidencia de desempeño)
| Bloque | Contenido estudiado | Dominio demostrado | Estado |
|---|---:|---:|---|
| Fundamentos web y JS | 10 % | 5 % | 🟠 |
| Base de datos y ORM | 30 % | 22 % | 🟡 |
| Backend Express | 30 % | 22 % | 🟡 |
| Seguridad y testing | 0 % | 0 % | 🔴 |
| Frontend React | 0 % | 0 % | 🔴 |
| Integración | 0 % | 0 % | 🔴 |
| Defensa oral | 0 % | 0 % | 🔴 |

Progreso general: 21 % · Preparación cuestionario: 0 % · práctico: 0 % · defensa oral: 0 %
Preguntas correctas: 5/10 (+4 parciales, 1 sin responder) · Ejercicios resueltos: 0 · Promedio: 6,2

## Registro de evaluaciones
| Fecha | Tema | Tipo | Nota | Errores / refuerzo |
|---|---|---|---|---|
| 2026-12-06 | Diagnóstico inicial (Q1-Q9) | Diagnóstico | 0/9 ("no sé" en todas) | Partir de cero: sync, params/query/body, middlewares, CORS, useEffect, props, axios |
| 2026-12-06 | Clase 0: cliente-servidor, HTTP, REST | Teórica (4 preguntas) | 8 / 6 / 8 / 5 = 6,75 | Q2: cancelar en finales reales = DELETE (cambia estado); Q4: Express enruta peticiones, no solo "crea servidor" |
| 2026-12-06 | Clase 1: tablas, modelo, sync, allowNull | Teórica (3 preguntas) | 7 / 8 / 6 = 7,0 | Respuesta 1 casi textual del apunte (explicar con palabras propias); allowNull lanza error de Sequelize, el 400 lo decide la ruta; allowNull no frena cadenas vacías (notEmpty) |
| 2026-12-07 | Clase 2: CRUD Sequelize, async/await, where opcional | Teórica+código (3) | 5 / 8 / 0 = 4,3 | Q1: no vio que findByPk=null obliga a devolver 404 antes de .save(); Q3 (where con filtros opcionales) sin resolver -> REFORZAR |
| 2026-12-07 | Refuerzo Clase 2: where opcional + cancelar envío | Código (2) | 6 / 5 = 5,5 | Op.like en minúscula; template string con backticks y ${}; no hizo await findAll ni order; olvidó caso ya CANCELADO; valor 'CANCELADO' como string |
| 2026-12-07 | Clase 3: params/query/body, rutas Express | Teórica+código (4) | 8 / 2 / 9 / 3 = 5,5 | Q2: confunde req.params con "req.Envio.8", cancelar no es GET; Q4: sigue copiando nombres (cr/ChangeRequest) y no describe la respuesta HTTP de la ruta (404/400) -> patrón: repite plantillas sin adaptarlas |
| 2026-12-07 | Ejercicio ruta cancelar (huecos) | Código (8 huecos + 2 preg.) | 4,7 | Códigos HTTP como número en res.status(); save(); sin return la función sigue |
| 2026-12-08 | Clase 4: capas Routes/Services/Repository/Model | Teórica (4) | 8 / 8 / 8 / 7 = 7,75 | Respuestas correctas pero parecidas a la clase; Q4 no contestó si se toca la ruta |

## Dificultades detectadas
- Nivel de partida: bajo en todos los bloques. Plan de 7 días reordenado: D1 BD+Sequelize+sync, D2 Express por capas/filtros/CRUD, D3 middlewares/CORS/errores + React base, D4 hooks/props/forms, D5 Router/axios/integración, D6 finales cronometrados + oral, D7 simulacro, D8 examen. Testing/JWT: solo teoría, al final.
