# Plan de 14 días (provisorio: base 6 h por día)

Cada día: 30 min repaso acumulativo, teoría guiada, práctica y cierre evaluado.
Ejercicios siempre en tres pasos: guiado, juntos, solo.
Nivel esperado: "adecuado" = 6-7 en el cierre; "dominado" = 8 o más.

## Día 1 · Desde cero: programa, herramientas y la web
- **Objetivo:** entender qué es un programa, archivo, terminal, cliente, servidor y una petición.
- **Obligatorio:** carpetas, extensiones, terminal, VS Code, cliente-servidor, HTTP/HTTPS, URL, métodos, códigos, JSON, API REST, monolito vs microservicios. **Prioritario:** petición y respuesta.
- **Práctica:** primer archivo JS con Node; leer una URL y un JSON del repo.
- **Teóricas:** ¿qué es una API?; ¿GET vs POST?; ¿qué significa 404?
- **Orales:** si pulso un botón, ¿quién pide y quién responde?
- **Cierre:** 10 preguntas. **Nivel:** adecuado.

## Día 2 · JavaScript I (y HTML mínimo)
- **Obligatorio:** variables, tipos, operadores, `===`, conversiones, if, ciclos, funciones, parámetros, return. HTML: etiquetas, atributos, formulario. **Prioritario:** funciones.
- **Práctica:** funciones de filtro y validación.
- **Teóricas:** `==` vs `===`; `let` vs `const`.
- **Orales:** ¿dónde se declara y dónde se invoca? ¿qué devuelve?
- **Cierre:** predecir salidas. **Nivel:** adecuado.

## Día 3 · JavaScript II
- **Obligatorio:** objetos, arreglos, `map`/`filter`/`find`/`sort`, flechas, desestructuración, spread, módulos, errores, promesas, async/await, iteradores y prototipos (básico).
- **Prioritario:** `map`, `filter`, async/await.
- **Práctica:** filtrar y ordenar turnos en memoria.
- **Teóricas:** ¿qué es una promesa?; `export default` vs nombrado.
- **Orales:** ¿qué pasa si quito `await`?
- **Cierre:** ejercicio autónomo. **Nivel:** adecuado.

## Día 4 · Base de datos y Sequelize
- **Obligatorio:** tablas, PK/FK, relaciones, SELECT/INSERT/UPDATE/DELETE, ORM, modelo, tipos, validaciones, `sync`, `force`, semilla, CRUD, `where`, `Op.like`, `order`, transacciones, memoria vs persistencia.
- **Práctica:** modelos `ChangeRequest` y `Turno`.
- **Teóricas:** ¿qué hace `sequelize.sync()`?; validación vs restricción.
- **Orales:** ¿cómo creaste el modelo?
- **Cierre:** escribir un modelo sin ayuda. **Nivel:** dominado en modelos.

## Día 5 · Node y Express
- **Obligatorio:** Node, npm, `package.json`, servidor, rutas, `req.params`, `req.query`, `req.body`, `res.status().json()`, orden de rutas, Router, Postman, curl.
- **Práctica:** API mínima con GET y POST.
- **Teóricas:** params vs query vs body.
- **Orales:** ¿qué ruta recibe esta petición?
- **Cierre:** endpoint autónomo. **Nivel:** adecuado.

## Día 6 · Capas, CRUD y errores
- **Obligatorio:** routes, controllers, services, repositories, models; DTO y contrato de API; cohesión, acoplamiento, modularidad, patrones; filtros opcionales; validaciones; 400/404/409/500.
- **Práctica:** backend completo del final ChangeRequests.
- **Teóricas:** ¿por qué no validar reglas de negocio en el repository?
- **Orales:** responsabilidad de cada capa, mostrando el archivo.
- **Cierre:** recorrido de un PUT. **Nivel:** dominado.

## Día 7 · Middlewares, CORS, seguridad y testing
- **Obligatorio:** middlewares, orden, `next`, CORS, errores centralizados, logs, Jest/Supertest, Swagger, hash, autenticación, autorización, JWT, roles, inicio de sesión.
- **Práctica:** logger, middleware de error y un test.
- **Teóricas:** ¿qué es CORS?; 401 vs 403.
- **Orales:** ¿cómo implementarías un login?
- **Cierre:** simulacro corto de backend. **Nivel:** adecuado.

## Día 8 · React I
- **Obligatorio:** DOM, SPA, CSS y Bootstrap (grilla, breakpoints), Vite y Create React App, JSX, componentes, props, listas, `key`, renderizado condicional, Virtual DOM.
- **Práctica:** tabla con datos fijos.
- **Teóricas:** ¿qué es un componente?; renderizado declarativo.
- **Orales:** ¿dónde se renderizan los datos?
- **Cierre:** tabla autónoma. **Nivel:** adecuado.

## Día 9 · React II
- **Obligatorio:** eventos, `useState`, `useEffect` y dependencias, reglas de hooks, callbacks, comunicación hijo-padre, Context.
- **Práctica:** filtros y actualización de estado.
- **Teóricas:** ¿qué hace `useEffect`?
- **Orales:** ¿cómo se comunican estos componentes?
- **Cierre:** ejercicio autónomo. **Nivel:** dominado en estado y efectos.

## Día 10 · Router, formularios y HTTP
- **Obligatorio:** React Router, `useParams`, `useNavigate`, formularios controlados, `preventDefault`, React Hook Form, `fetch`, `response.ok`, Axios (`baseURL`, `params`, headers, interceptors).
- **Práctica:** formulario de alta y edición.
- **Teóricas:** `fetch` vs Axios ante un 400.
- **Orales:** ¿dónde se conecta el front con el back?
- **Cierre:** formulario validado solo. **Nivel:** adecuado.

## Día 11 · Integración
- **Obligatorio:** flujo completo de 14 pasos, relaciones y `include`, especialidad que filtra médicos, login con JWT en el front, despliegue, Git (commit, ramas, conflictos).
- **Práctica:** caso médicos por especialidad.
- **Teóricas:** pendientes del tablero.
- **Orales:** explicar de la base a la pantalla.
- **Cierre:** recorrido sin apuntes. **Nivel:** dominado.

## Día 12 · Finales guiados e IA
- **Obligatorio:** flota y envíos cronometrados; leer código ajeno; prompts, revisión de cambios (diff) y detección de errores de la IA.
- **Práctica:** dos finales. **Teóricas:** 20 de repaso. **Orales:** original vs modificado.
- **Cierre:** defensa de 10 preguntas. **Nivel:** adecuado en 90 min.

## Día 13 · Simulacro 1
- 20 preguntas + práctico de 90 min + oral (una pregunta por vez).
- **Cierre:** informe y plan de refuerzo. **Nivel:** 7 o más.

## Día 14 · Simulacro 2 y repaso
- Caso nuevo, con y sin IA; repaso de errores.
- **Cierre:** diagnóstico final. **Nivel:** 8 o más.

## Ajuste por horas
- **8 h:** se agrega un final práctico extra los días 6, 9 y 11.
- **4 h:** no entra todo con profundidad. Quedan en versión breve: Git, microservicios, despliegue, Swagger, prototipos, Context; hay que sumar días antes de la mesa.
