# Análisis del repositorio (26/12/2026)

## Modalidad oficial
- Reglas de juego 2026, punto g.1: caso planteado en el momento + coloquio oral ante dos profesores, que deciden de manera excluyente la nota.
- Planificación, punto 15: desarrollo en PC de laboratorio (backend y frontend) + coloquio.
- Nota mínima en examen final: 6 (60% a 68%). Algunas consignas impresas marcan "4 = 55% Aprobado": contradicción; se toma 6 como piso.
- **No figuran** en los documentos oficiales: cuestionario teórico de 20 preguntas ni permiso de usar IA/Internet. Son testimonios de estudiantes: confirmar con la cátedra.
- Tiempo de práctico: 90 minutos (en las consignas que lo indican).

## Finales analizados (7 fechas, 6 enunciados distintos)
| Fecha | Caso | Alcance | Base en el repo |
|---|---|---|---|
| 19/12/2024 | Autos | Modelo, GET con filtros, POST, categorías, listado, alta | Backend incompleto + frontend inicial |
| 07/08/2025 | Envíos | Modelo, GET con filtros, DELETE (cancela), listado, filtros | Falta |
| 04/12/2025 | Envíos (mismo que 07/08) | Igual | Falta |
| 18/12/2025 | ChangeRequests | Modelo, GET all/filtros/id, PUT, listado, actualizar | Esqueleto y versión resuelta |
| 19/02/2026 | Reservas de hotel | Frontend: menú, formulario, consulta; POST/GET | Backend incompleto |
| 05/03/2026 | Turnos médicos | Frontend: router, formulario, select desde API, filtro y orden | Backend incompleto |
| 03/12/2026 | Service de flota | Extender modelo, validar 400, semilla, columna, formulario | Falta |

`examen_final060826` (productos) tiene código pero no enunciado.

## Patrones (sobre 7 fechas)
- React con listado en tabla: 7/7
- Menú / React Router: 6/7
- Modelo Sequelize (crear o extender): 5/7
- Filtros en la interfaz: 5/7
- Filtros por query en backend: 4/7
- POST con formulario: 4/7
- Actualizar estado o registro (PUT/DELETE): 4/7

## Prioridad de temas
- **Crítica:** JavaScript (funciones, arreglos, objetos, async/await), Express (rutas, req/res, códigos HTTP), Sequelize (modelo, validaciones, sync, CRUD, filtros), arquitectura por capas, middlewares y CORS, React (componentes, props, useState, useEffect), formularios, Axios/fetch, React Router.
- **Alta:** HTML, Bootstrap, React Hook Form, manejo de errores, JWT/roles/hash, testing de endpoints, Postman.
- **Media:** SQL, Context, Swagger, logs, principios de arquitectura (cohesión, acoplamiento, SOLID, patrones).
- **Baja (pero obligatoria):** Git, microservicios vs monolito, despliegue, prototipos e iteradores, Keycloak (material adicional).

## Material faltante o incompleto
1. Proyecto base de flota (03/12/2026).
2. Proyecto base y base SQLite de Envíos (2025).
3. Backends de reservas y turnos: falta `src/services` y las rutas (`//completar`).
4. Enunciado del proyecto `examen_final060826`.
5. Cuestionario teórico real de un final (hay preguntas modelo de parciales en Backend/Semana 6 y Frontend/Semana 12).
6. Base de Datos: no aparecen los encuentros 02 y 04.
7. Apunte específico de despliegue (solo menciones).

## Alcance de este análisis
Leídos completos: reglas de juego (texto), planificación y consignas de finales. Código revisado: los proyectos de finales principales.
Los 24 apuntes se relevaron por título y búsqueda de temas; cada uno se lee completo antes de dar su clase.
Sin abrir todavía: `.rar`, `.zip` y el video de Base de Datos.
