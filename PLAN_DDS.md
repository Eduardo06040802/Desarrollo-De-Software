# Plan de preparación – Final DDS (UTN-FRC) · generado 2026-12-06

> Fuente: análisis del repositorio. Lo marcado **[testimonio]** viene de relatos de alumnos, NO de documentos oficiales.
> Lo marcado **[complemento]** no está en el material de la cátedra.

## 1. Modalidad oficial (Reglas de juego 2026, sección g)
- Final regular = (1) **desarrollo de un caso planteado en el momento** + (2) **coloquio teórico oral ante dos profesores**, quienes deciden la nota de forma excluyente.
- Aprobación mínima en final: **nota 6 = 60 %** (escala: 6=60-68, 7=69-77, 8=78-86, 9=87-95, 10=96-100).
- Los criterios de evaluación (Planificación §13): interpretación de consignas, lógica, validaciones, manejo de componentes, actualización de datos en BD, dominio de terminología, expresión técnica, y **defensa en coloquio**.
- **No figura** en documentos oficiales: cuestionario de 20 preguntas [testimonio], uso de IA/Internet en el práctico [testimonio]. Verificar con la cátedra antes de la mesa.
- Tiempo del práctico: **1 h 30 min** (todas las consignas del repo).

## 2. Inventario de finales en el repo (`Consignas de Finales/`)
| Fecha | Tema | Qué había que hacer | Material en repo |
|---|---|---|---|
| 19/12/24 | Autos | Back: modelo, GET con filtros (like), POST, GET categorías, Express Router. Front: menú, listado, filtros, alta, validación | enunciado.md + esqueleto |
| 07/08/25 y 04/12/25 | Envíos | Back: modelo, GET filtros opcionales (Estado, Dirección like), DELETE que cambia estado (no si ya CANCELADO), orden. Front: menú, listado+filtros, botón cancelar | PDF (sin esqueleto) |
| 18/12/25 | ChangeRequests | Back: GET all / filtros / :id, PUT estado. Front: tabla con estilo según estado, filtros, componente actualizar | PDF + solución (routes→services→repositories→models) |
| 19/02/26 | Reservas | Solo front: Menu + Router, Registro (form+validación) con hijo Consulta, Volver, fetch/axios | PDF + esqueleto |
| 05/03/26 | Turnos | Solo front: Menu/Router, Registro (select dinámico de especialidades), Consulta con filtro en memoria, orden y resaltado de futuros | PDF + esqueleto |
| 06/08/26 | Productos | Esqueleto back (memoria) + front (Tabla/Registro/Actualizador, estado `accion`) | **solo código, falta enunciado** |
| 03/12/26 | Flota (service) | Agregar kmActual y kmProximoService: modelo, validación 400 en POST/PUT, seed, columna "Requiere service", form con validación | PDF, **falta esqueleto** |

### Patrones que se repiten (ordenados por frecuencia)
1. Modelo Sequelize (agregar/crear atributos, `allowNull`, `defaultValue`, `validate`) – 7/7
2. GET con filtros opcionales por query (`Op.like`, `where` armado dinámicamente) – 5/7
3. Front: listado en tabla + `useEffect` + estado + filtros – 7/7
4. Formulario de alta/edición con validación cliente – 6/7
5. Actualizar estado de un registro (PUT/DELETE lógico) – 4/7
6. Navegación (Menu, React Router o estado `accion`) – 6/7
7. Comunicación padre↔hijo (props/callbacks) – 5/7
8. Códigos HTTP (400/404/500) y manejo de errores – 4/7
9. Render condicional/estilos según dato calculado – 4/7
10. Seed de datos / `sync()` – 4/7

## 3. Estructura real del código de la cátedra
Backend: `app.js` (middlewares, CORS, rutas, `sync`, seed) → `routes/` (Express.Router) → `services/` (lógica de negocio) → `repositories/` (acceso a datos, opcional) → `models/` (Sequelize) + `data/db.js` (conexión SQLite). **No hay carpeta `controllers`**: en el código de los finales las rutas hacen de punto de entrada y llaman al servicio.
Frontend: `App.js` (Router) → `components/` (Menu, Inicio, Actualizar…) → `services/` (instancia axios con `baseURL` + funciones por recurso).

## 4. Cobertura vs. planificación oficial
| Unidad (Planificación) | Material en repo | Estado |
|---|---|---|
| 1 Full stack, cliente-servidor, Git | Apuntes 01-02 | ✔ |
| 2 JavaScript | Apuntes 06, 07, 10 (async) | ✔ |
| 3 Backend: Node, ORM, REST, CORS, Jest, JWT | Apuntes 09-18 | ✔ (JWT solo introductorio) |
| 4 Frontend: HTML/CSS/Bootstrap, React, Router, forms | Apuntes 03-05, 08, 19-24 | ✔ |
| 5 Integración, logs, despliegue | Sin apunte propio | ⚠ faltante |
| SQL | ENCUENTRO 03, 05, 06, 07 (INSERT/SELECT/UPDATE/DELETE) | ⚠ faltan 01, 02, 04 (video 01 sí) y JOIN/relaciones fuera de Apunte 11 |

**Faltantes / complementos [complemento]:** hash de contraseñas (bcrypt) no aparece en el material; Postman/Swagger solo mencionados; "log de aplicaciones" y "despliegue" sin apunte; consignas 06/08/26 y esqueleto 03/12/26 incompletos.

## 5. Bloques de estudio (adaptados al repo)
1. **Fundamentos web y JS** – Apuntes 01-08, 10 (HTTP, HTML, CSS/Bootstrap, JS, async/await, fetch, Git)
2. **Base de datos y ORM** – ENCUENTROS SQL + Apunte 11 (Sequelize, `sync`, CRUD, transacciones, repositorios)
3. **Backend Express** – Apuntes 12-15 (arquitectura, REST, Router, middlewares, CORS, errores)
4. **Seguridad y testing** – Apuntes 16-18 (Jest, OWASP, JWT)
5. **Frontend React** – Apuntes 19-22 (componentes, hooks, Router, props, Context, forms)
6. **Integración front-back** – Apuntes 23-24 + proyectos de finales (axios, RHF, flujo completo)
7. **Defensa oral** – transversal, todos los días

## 6. Cronograma de 7 días (ajustable según horas diarias y diagnóstico)
| Día | Foco | Entregable / evaluación de cierre | Dominio esperado |
|---|---|---|---|
| 1 | Mapa del proyecto + flujo de una petición completa; BD, Sequelize, `sync`, modelos | Trazar a mano un request en ChangeRequests; crear un modelo con validaciones | Modelo y capas: 🔵 |
| 2 | Express por capas: routes/services/repositories, query/params/body, filtros `Op.like`, códigos HTTP | Hacer GET con filtros opcionales + PUT de estado sin ayuda | Backend base: 🔵 |
| 3 | Middlewares, CORS, errores centralizados, Router, Jest, seguridad/JWT | Preguntas de defensa sobre CORS/middlewares; test de un endpoint | Seg./testing: 🟡-🔵 |
| 4 | React: componentes, props, `useState`, `useEffect`, render condicional, listas con `key` | Construir listado con filtro en memoria | Frontend base: 🔵 |
| 5 | Router, forms (controlados, RHF), axios (service + interceptors), integración completa | Alta + edición contra backend real | Integración: 🔵 |
| 6 | Finales reales (Autos, Envíos, ChangeRequests, Turnos, Flota) cronometrados + defensa oral | 2 prácticos de 90 min + coloquio | Práctico ≥ 6 |
| 7 | Simulacro integral (cuestionario + práctico + oral), refuerzo de puntos débiles | Informe final y nota estimada | Listo para rendir |

## 7. Criterios de "tema dominado" 🟢
Un tema pasa a 🟢 solo si se cumplen **los 4**:
1. Respondí sin pistas preguntas de concepto con nota ≥ 8 (dos veces, en días distintos).
2. Lo expliqué con mis palabras **señalando el archivo y la línea** donde ocurre.
3. Resolví un ejercicio de código sobre el tema sin solución previa (≤ 2 pistas).
4. Aguanté 2 repreguntas del "profesor" sin contradecirme.

Escala: 🔴 sin estudiar · 🟠 nota < 5 · 🟡 5–6,9 · 🔵 7–7,9 con apoyo · 🟢 ≥ 8 con los 4 criterios.
