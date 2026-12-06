# Preguntas Modelo Curso 3k3a y 3k4  Parcial Teórico DDS 2026

**Cátedra**: Desarrollo de Software · UTN-FRC · 3° año Ingeniería en Sistemas 

---

## Para el estudiante: leé esto antes de empezar

Este documento contiene **40 preguntas modelo** organizadas en **dos partes** que reflejan el **estilo, los temas y el nivel de exigencia** del parcial. **NO es el parcial textual ni reproduce las preguntas del banco interno de la cátedra.** El parcial real tendrá entre 6 y 8 preguntas con variantes (otros enunciados, otros casos, otro código), pero del mismo tipo que las que ves acá.

### Cómo está organizada esta guía

| Parte | Preguntas | Foco | Cuándo conviene |
|-------|-----------|------|-----------------|
| **Parte 1 — Conceptos básicos** | 1 a 20 | Comprender y aplicar (V/F, asociar columnas, completar, ejecutar mentalmente código corto) | Para asentar dominio del temario antes de pasar al análisis |
| **Parte 2 — Aplicación y análisis crítico** | 21 a 40 | Analizar y evaluar (lectura crítica de código real, correlación entre unidades, justificación técnica) | Para preparar el nivel real del parcial |

**Orden recomendado**: arrancá por la Parte 1 para verificar que tenés el temario básico claro. Una vez que las respondés con fluidez, subí a la Parte 2, que es donde te preparás para el parcial.

### Modalidad del parcial real

- **Presencial, en computadora sin acceso a internet o en papel.**
- **Con o sin computadora, sin celular, sin IA.** El parcial está pensado para evaluar tu comprensión real, no tu capacidad de copiar respuestas. Si es en computadora, es sin acceso a internet ni a otra herramienta que no sea Moodle.
- **Duración**: 90 minutos.
- **Material permitido**: solo lo indicado por la cátedra el día del parcial. Por defecto, ninguno.

### Cómo usar esta guía

1. **No memorices las respuestas.** Si te aprendiste la respuesta de la Pregunta 1 de memoria, en el parcial no te va a servir — la consigna va a tener un caso distinto.
2. **Estudiá los temas detrás de cada pregunta.** Cada pregunta cita el apunte que cubre el contenido.
3. **Practicá redactando.** En papel se evalúa tu redacción técnica, no solo tu intuición. Aunque algunas preguntas sean V/F o de completar, la justificación se evalúa.
4. **Respetá el tiempo estimado.** Si una pregunta de 6 minutos te toma 20 (o una de 10 te toma 30), hay un problema de comprensión que tenés que resolver antes del parcial.

### Qué se evalúa en general

- **Comprensión conceptual**, no memoria mecánica.
- **Vocabulario técnico preciso** (decir "petición HTTP GET al endpoint REST" en lugar de "le pega al servidor").
- **Capacidad de relacionar contenidos** entre unidades (seguridad atraviesa front, back e integración).
- **Lectura crítica de código fuente**: leer un fragmento dado y explicar qué hace, qué patrón aplica, qué riesgo tiene, qué cambiarías.

### Lo que NO se evalúa

- Recitar contenidos de un apunte de memoria.
- Escribir código completo desde cero (esto es teórico, en papel).
- Detalles de sintaxis exacta de comandos largos (sí los conceptos).

---

## Distribución de las 40 preguntas

| Unidad | Parte 1 (básicas) | Parte 2 (aplicación) | Tema general |
|--------|-------------------|----------------------|--------------|
| U1 — Full stack | 1, 2, 3 | 21, 22, 23 | Modelo en capas, Git |
| U2 — JavaScript | 4, 5, 6, 7, 8 | 24, 25, 26, 27, 28 | Tipos, funciones, objetos, arrays, DOM/SPA |
| U3 — Backend | 9, 10, 11, 12, 13, 14 | 29, 30, 31, 32, 33, 34 | Node, asincronía, Sequelize, REST |
| U4 — Frontend | 15, 16, 17, 18 | 35, 36, 37, 38 | HTML, CSS, modelo de cajas, Bootstrap |
| Transversales | 19, 20 | 39, 40 | Seguridad, integración front-back |

**Tiempo total estimado**: ~5 horas (Parte 1 ≈ 2 hs · Parte 2 ≈ 3 hs). Más que un parcial real porque esto es **práctica**, no examen.

**Puntaje total**: ~330 puntos (Parte 1 ≈ 150 pts · Parte 2 ≈ 180 pts).

---

# PARTE 1 — Conceptos básicos

> Preguntas más directas: V/F, completar, asociar columnas, ejecutar mentalmente código corto. **Objetivo**: verificar que tenés el temario asentado antes de pasar a la Parte 2.

---

## Pregunta 1 — Capas del stack frente a una funcionalidad

**Unidad**: U1 · **Apunte**: 01 · **Tiempo estimado**: 6 min · **Puntaje**: 7

### Consigna

Una aplicación web permite que el usuario **suba una foto de perfil** desde el navegador y la guarde asociada a su cuenta.

**a)** Para cada parte del flujo, indicá en qué **capa del stack** se ejecuta:
- (i) El usuario presiona el botón "Seleccionar archivo" y elige la imagen.
- (ii) Se valida que el archivo sea menor a 2 MB antes de enviarlo al server.
- (iii) Se aplican las reglas de negocio: solo usuarios premium pueden subir más de 1 foto.
- (iv) La imagen se persiste de forma duradera para que esté disponible la próxima sesión.

Opciones: cliente (navegador), frontend, backend, database.

**b)** ¿Qué tecnología usa la cátedra en cada capa? Mencioná al menos una por capa.

### Qué se evalúa

- Que sepas asociar **acciones concretas del flujo** con la capa que las ejecuta.
- Que reconozcas que la validación puede vivir en frontend (UX) pero las reglas de negocio van en backend.
- Que conozcas el stack de la cátedra: navegador, React+HTML+CSS, Node+Express, SQLite.

### Sugerencia de estudio

No memorices "cuáles son las capas" como una lista plana — pensá en **qué hace cada una** ante un caso real. Si te dan una funcionalidad cualquiera (login, comprar producto, comentar), tenés que saber qué pasa en cada capa.

---

## Pregunta 2 — Migración de SVN a Git

**Unidad**: U1 · **Apunte**: 02 · **Tiempo estimado**: 6 min · **Puntaje**: 7

### Consigna

Una empresa que venía usando **SVN** (centralizado) decide migrar a **Git** (distribuido).

**a)** Marcá V o F las siguientes afirmaciones que un desarrollador podría hacer luego de la migración:
- (i) "Ahora puedo hacer commits aunque no tenga conexión a internet."
- (ii) "Si se cae el servidor, perdimos todo el historial del proyecto."
- (iii) "Ahora cada uno tiene una copia completa del historial en su máquina."
- (iv) "Los conflictos se resuelven solos automáticamente."

**b)** Mencioná **dos diferencias prácticas** entre el modelo centralizado (SVN) y el distribuido (Git).

**c)** Si la empresa decide tener **un único** servidor central de GitLab (sin réplicas), ¿pierde Git su carácter de distribuido? Justificá.

### Qué se evalúa

- Que entiendas que "distribuido" significa que cada clon es completo, no que esté en muchos servidores.
- Diferencias prácticas: trabajo offline, redundancia, velocidad.
- Distinción entre **modelo de datos** (distribuido) e **infraestructura** (puede haber un solo server).

---

## Pregunta 3 — Trazado de una secuencia de Git

**Unidad**: U1 · **Apunte**: 02 · **Tiempo estimado**: 8 min · **Puntaje**: 8

### Consigna

Un alumno trabaja en un proyecto y realiza la siguiente secuencia (sin errores):

1. Modifica el archivo `formulario.html`.
2. Modifica el archivo `estilos.css`.
3. Ejecuta `git add formulario.html`.
4. Modifica nuevamente `estilos.css`.
5. Ejecuta `git commit -m "ajustes"`.

**a)** Después del paso 5, ¿qué archivos quedaron incluidos en el commit?

**b)** ¿En qué estado queda cada archivo después del paso 5? (Modified, Staged o Committed).

**c)** Si ahora ejecuta `git status`, ¿qué archivos aparecen como pendientes y por qué?

### Qué se evalúa

- Que entiendas que `git add` toma una "foto" del archivo en ese momento.
- Que sepas trazar mentalmente el estado paso a paso.
- Que reconozcas que `estilos.css` nunca pasó por staging.

### Sugerencia de estudio

Probá esta secuencia en una terminal real. Verificá con `git status` después de cada paso. Si entendés por qué `estilos.css` no entra al commit, dominás staging.

---

## Pregunta 4 — `typeof` y tipos primitivos

**Unidad**: U2 · **Apunte**: 06 · **Tiempo estimado**: 5 min · **Puntaje**: 6

### Consigna

**a)** Para cada valor, escribí lo que devuelve `typeof`:
- (i) `3.14`
- (ii) `"JavaScript"`
- (iii) `[1, 2, 3]`
- (iv) `null`
- (v) `function() {}`

**b)** Marcá V o F:
- (i) `null` es un objeto en JavaScript.
- (ii) Un array es un tipo primitivo.
- (iii) `typeof null === "object"` es un bug histórico que se mantiene por compatibilidad.

### Qué se evalúa

- Que sepas que `typeof` con array, objeto y null devuelve `"object"`.
- Que conozcas el bug histórico de `typeof null`.
- Que `null` es un **valor primitivo** aunque `typeof` mienta.

---

## Pregunta 5 — Coerción y comparaciones

**Unidad**: U2 · **Apunte**: 06 · **Tiempo estimado**: 6 min · **Puntaje**: 8

### Consigna

**a)** Para cada expresión, indicá si devuelve `true` o `false`:
- (i) `"10" == 10`
- (ii) `"10" === 10`
- (iii) `[] == false`
- (iv) `1 == true`
- (v) `1 === true`
- (vi) `"" == false`

**b)** ¿En qué contexto el operador `==` puede generar resultados sorpresivos? Mencioná un ejemplo.

**c)** ¿Por qué la cátedra recomienda usar `===` y `!==` por defecto?

### Qué se evalúa

- Que puedas predecir resultados con coerción de tipos.
- Que entiendas que `==` aplica conversión automática (a veces sorprendente) y `===` no.

### Sugerencia de estudio

Aprendete `===` por default y olvidate del `==` salvo casos muy específicos. La regla simple: si los tipos no coinciden, en estricto da false; en no estricto, JS los convierte y compara.

---

## Pregunta 6 — Convertir función tradicional a arrow

**Unidad**: U2 · **Apunte**: 07 · **Tiempo estimado**: 6 min · **Puntaje**: 8

### Consigna

**a)** Reescribí esta función como **arrow function** lo más concisa posible:
```
const esPar = function(numero) {
    return numero % 2 === 0;
};
```

**b)** ¿Cuál de las siguientes formas es **válida** como arrow function?
- (i) `n => n * 2`
- (ii) `(a, b) => a + b`
- (iii) `() => "Hola"`
- (iv) `n => { return n * 2 }`
- (v) Todas las anteriores.

**c)** Mencioná **un caso** donde NO conviene usar arrow function y justificá brevemente.

### Qué se evalúa

- Sintaxis condensada de arrow functions (sin paréntesis para 1 parámetro, sin llaves ni `return` para una expresión).
- Comprensión de que las arrow capturan `this` léxico (no tienen `this` propio).
- Criterio: no usarlas como métodos de objeto si necesitan `this`.

---

## Pregunta 7 — Métodos de array sobre productos

**Unidad**: U2 · **Apunte**: 07 · **Tiempo estimado**: 7 min · **Puntaje**: 8

### Consigna

Tenés un array de productos:
```
const productos = [
    { nombre: "Laptop", precio: 800, stock: 3 },
    { nombre: "Mouse", precio: 20, stock: 50 },
    { nombre: "Teclado", precio: 60, stock: 0 }
];
```

**a)** Para cada tarea, indicá qué método usarías (`map`, `filter` o `forEach`):
- (i) Obtener un array con solo los nombres de los productos.
- (ii) Obtener un array con los productos que tienen stock disponible.
- (iii) Imprimir en consola el precio de cada producto.

**b)** Completá: `const enStock = productos.filter(p => ____________);`

**c)** ¿`filter` modifica el array `productos` original o devuelve uno nuevo? ¿Y `forEach` qué devuelve?

### Qué se evalúa

- Asociación correcta de método a tarea.
- Sintaxis de arrow function como callback.
- Que sepas que `map` y `filter` devuelven nuevos arrays (no mutan); `forEach` devuelve `undefined`.

### Sugerencia de estudio

Si querés **transformar** cada elemento → `map`. Si querés **seleccionar** algunos → `filter`. Si solo querés **iterar sin generar nuevo array** → `forEach`.

---

## Pregunta 8 — SPA vs página tradicional

**Unidad**: U2 (toca U4) · **Apunte**: 08 · **Tiempo estimado**: 7 min · **Puntaje**: 9

### Consigna

**a)** Marcá V o F:
- (i) En una página web tradicional, cada link hace que el navegador descargue un nuevo HTML completo.
- (ii) En una SPA, navegar entre vistas implica recargar el documento HTML.
- (iii) Las SPAs cargan datos del backend de forma asíncrona (sin recargar la página).
- (iv) Las SPAs no tienen URL diferente para cada vista.

**b)** ¿Cómo cambia la URL de la barra del navegador en una SPA si nunca se recarga la página? Mencioná **dos mecanismos** posibles.

**c)** Mencioná **un problema** específico que las SPAs introducen y que las páginas tradicionales no tenían.

### Qué se evalúa

- Que entiendas el modelo SPA: un solo HTML, contenido intercambiable vía JS.
- Que conozcas mecanismos de ruteo: hash URL (`#/ruta`) y History API.
- Que reconozcas tradeoffs (SEO, peso inicial, complejidad).

### Sugerencia de estudio

En una SPA, la "navegación" es una ilusión: nunca recargás. La URL cambia para que el botón "atrás" funcione y se pueda compartir el link.

---

## Pregunta 9 — Categorización: NodeJs, V8, Express, JavaScript

**Unidad**: U3 · **Apunte**: 09 · **Tiempo estimado**: 5 min · **Puntaje**: 7

### Consigna

**a)** Asociá cada tecnología con su categoría:

| Tecnología   | Categoría |
|--------------|-----------|
| JavaScript   | A) Motor de JavaScript |
| V8           | B) Lenguaje de programación |
| NodeJs       | C) Runtime / entorno de ejecución |
| Express      | D) Framework web |

**b)** Marcá V o F:
- (i) Sin V8, NodeJs no podría ejecutar código JavaScript.
- (ii) Express puede usarse sin NodeJs.
- (iii) NodeJs permite a JavaScript leer archivos del sistema operativo.

**c)** Mencioná **una cosa** que se puede hacer con NodeJs y NO con JavaScript en el navegador.

### Qué se evalúa

- Distinción precisa entre lenguaje, motor, runtime y framework.
- Que entiendas la jerarquía: JS (lenguaje) → V8 (motor) → NodeJs (runtime sobre V8) → Express (framework sobre NodeJs).

---

## Pregunta 10 — Promesa con `setTimeout`

**Unidad**: U3 · **Apunte**: 10 · **Tiempo estimado**: 7 min · **Puntaje**: 8

### Consigna

Considerá:
```
const promesa = new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Math.random() > 0.3) resolve("éxito");
        else reject("fallo");
    }, 1000);
});

promesa
    .then(valor => console.log("OK:", valor))
    .catch(error => console.log("Error:", error));
```

**a)** ¿Cuáles son los **cuatro estados** posibles de una promesa? Mencionalos.

**b)** Marcá V o F:
- (i) La promesa empieza inmediatamente en estado "cumplida".
- (ii) Después de un segundo, la promesa pasa a "cumplida" o "rechazada" según el random.
- (iii) Una vez cumplida, la promesa puede pasar de nuevo a pendiente.
- (iv) El `.catch` se ejecuta si la promesa termina rechazada.

**c)** Si Math.random() devuelve 0.5, ¿qué imprime el código?

### Qué se evalúa

- Conocimiento de los 4 estados (pendiente, cumplida, rechazada, arreglada).
- Inmutabilidad del estado: una promesa settled no vuelve a cambiar.
- Que sepas leer un código asíncrono y predecir qué pasa.

---

## Pregunta 11 — Reescribir con `async`/`await`

**Unidad**: U3 · **Apunte**: 10 · **Tiempo estimado**: 7 min · **Puntaje**: 9

### Consigna

**a)** Reescribí este código usando `async/await` y manejo de error con `try/catch`:
```
fetch("/api/productos")
    .then(r => r.json())
    .then(productos => console.log("Total:", productos.length))
    .catch(err => console.error("Falló:", err));
```

**b)** Marcá V o F:
- (i) `await` solo se puede usar dentro de una función `async`.
- (ii) `await` bloquea el hilo principal de Node mientras espera.
- (iii) Una función marcada como `async` siempre devuelve una promesa.
- (iv) `async/await` reemplaza completamente a las promesas: ya no son necesarias.

**c)** ¿Cuál de las dos formas (`.then` o `async/await`) es más legible cuando hay **muchos pasos secuenciales** que dependen unos de otros?

### Qué se evalúa

- Sintaxis de `async/await` con `try/catch`.
- Que sepas que `await` pausa la **función** async (no el hilo), y que `async` siempre devuelve promesa.
- Criterio para elegir entre `.then` y `await` según contexto.

### Sugerencia de estudio

`async/await` no reemplaza promesas: es una forma más cómoda de **usarlas**. Por debajo todo sigue siendo promesas.

---

## Pregunta 12 — Modelo Sequelize: ¿restricción, validación o ambas?

**Unidad**: U3 · **Apunte**: 11 · **Tiempo estimado**: 7 min · **Puntaje**: 9

### Consigna

Considerá este atributo de un modelo `Producto`:
```
nombre: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
        len: [3, 50],
        notEmpty: true
    }
}
```

**a)** Para cada propiedad, indicá si es **validación** (se ejecuta en JS), **restricción** (se ejecuta en BD) o **ambas**:
- (i) `allowNull: false`
- (ii) `unique: true`
- (iii) `validate: { len: [3, 50] }`
- (iv) `validate: { notEmpty: true }`

**b)** Si una **validación** falla, ¿en qué momento se detecta el error? ¿Antes o después de enviar el dato a la base de datos?

**c)** Si otro programa accede directamente a la BD (sin usar Sequelize) e intenta insertar un nombre vacío: ¿lo bloquea la validación `notEmpty`? ¿O lo bloquea la restricción `allowNull: false`? Justificá.

### Qué se evalúa

- Distinción clara: validación = JS (cliente del ORM); restricción = BD.
- Comprensión de que las validaciones del ORM no aplican si se evita el ORM.
- Reconocimiento de la **defensa en profundidad** (las restricciones de BD son la última línea).

### Sugerencia de estudio

Validación = JavaScript (Sequelize). Restricción = SQL (esquema de BD). Si alguien escribe directo a la BD, las validaciones del ORM no aplican; solo lo hacen las restricciones del esquema.

---

## Pregunta 13 — REST aplicado a una API de tareas

**Unidad**: U3 · **Apunte**: 12 · **Tiempo estimado**: 7 min · **Puntaje**: 9

### Consigna

Estás diseñando una API REST para gestionar tareas (`tasks`).

**a)** Para cada operación, escribí el método HTTP + URL siguiendo buenas prácticas REST:
- (i) Listar todas las tareas: ___________
- (ii) Obtener la tarea con id 7: ___________
- (iii) Crear una nueva tarea: ___________
- (iv) Marcar como completada solo el campo "estado" de la tarea 7: ___________
- (v) Eliminar la tarea 7: ___________

**b)** ¿Qué significa que REST sea **stateless**? Elegí la opción correcta:
- (1) El servidor no usa base de datos.
- (2) El servidor no guarda contexto entre requests del mismo cliente.
- (3) El servidor no responde con datos.

### Qué se evalúa

- Aplicación de buenas prácticas REST: sustantivos en plural, identificación de recurso por ID, método correcto para cada operación.
- Distinción entre PUT (reemplaza completo) y PATCH (actualiza parcial).
- Comprensión de stateless: cada request es independiente.

---

## Pregunta 14 — Status codes HTTP

**Unidad**: U3 · **Apunte**: 12 · **Tiempo estimado**: 6 min · **Puntaje**: 7

### Consigna

Para cada situación, indicá qué status code HTTP corresponde devolver. Elegí entre: 200, 201, 400, 401, 403, 404, 500.

- (a) Un cliente solicita `GET /usuarios/9999` y ese usuario no existe en la BD: ___
- (b) Un cliente envía `POST /productos` con un body bien formado y se crea el recurso: ___
- (c) Un cliente envía un formulario con email mal formado: ___
- (d) Un cliente intenta acceder a un recurso sin enviar el JWT: ___
- (e) Un cliente con sesión válida intenta borrar algo que solo el admin puede borrar: ___
- (f) Un cliente solicita `GET /productos` y todo funciona bien: ___
- (g) El servidor lanza un error inesperado por un bug en el código: ___

### Qué se evalúa

- Conocimiento de los códigos comunes y sus semánticas.
- Distinción crítica entre **401** (no autenticado) y **403** (autenticado pero sin permisos).
- Distinción entre **200** (OK general) y **201** (Created tras POST exitoso).

### Sugerencia de estudio

Truco: 2xx = bien; 4xx = error del cliente (vos hiciste algo mal); 5xx = error del servidor. La distinción 401/403 es la que más se confunde — practicala.

---

## Pregunta 15 — Reescribir un blog con etiquetas semánticas

**Unidad**: U4 · **Apunte**: 03 · **Tiempo estimado**: 7 min · **Puntaje**: 8

### Consigna

Un alumno escribió este HTML para un blog personal:
```
<div id="encabezado">
    <div id="logo">Mi Blog Tech</div>
    <div id="links">
        <a href="/">Inicio</a>
        <a href="/sobre-mi">Sobre mí</a>
    </div>
</div>
<div id="cuerpo">
    <div class="post">
        <div class="titulo-post">Aprendiendo Git</div>
        <div class="contenido-post">Hoy aprendí...</div>
    </div>
</div>
<div id="lateral">Posts populares</div>
<div id="pie">© 2026</div>
```

**a)** Reescribilo usando **etiquetas semánticas HTML5**.

**b)** Marcá V o F:
- (i) Las etiquetas semánticas mejoran la accesibilidad para usuarios con lectores de pantalla.
- (ii) Las etiquetas semánticas no influyen en SEO.
- (iii) `<div>` debe evitarse siempre.

**c)** Mencioná **una etiqueta** que SÍ podría seguir siendo `<div>` en este código si no encuentro una semántica adecuada.

### Qué se evalúa

- Conocimiento de etiquetas HTML5: `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`.
- Beneficios de la semántica: accesibilidad, SEO, claridad estructural.
- Criterio para reconocer cuándo `<div>` sigue siendo válido (cuando no hay etiqueta semántica adecuada).

---

## Pregunta 16 — Calcular qué color gana en CSS

**Unidad**: U4 · **Apunte**: 04 · **Tiempo estimado**: 8 min · **Puntaje**: 9

### Consigna

Dado el HTML:
```
<article class="destacado">
    <h2 id="titulo" class="grande">Bienvenidos</h2>
</article>
```

Y el CSS:
```
h2 { color: black; }
.grande { color: orange; }
.destacado h2 { color: green; }
#titulo { color: blue; }
```

**a)** ¿De qué color se ve el `<h2>`? Justificá.

**b)** Ordená de mayor a menor especificidad estos selectores: id, clase, elemento, descendiente con clase y elemento.

**c)** Si agrego al HTML el atributo `style="color: red"` directamente al `<h2>`, ¿qué color gana ahora? ¿Por qué?

**d)** ¿Para qué sirve `!important` y por qué se considera anti-patrón abusar de él?

### Qué se evalúa

- Cálculo de especificidad y predicción del color final.
- Que el inline siempre gana ante selectores normales (incluso ante un id).
- Criterio sobre `!important`.

### Sugerencia de estudio

Especificidad: id > clase > elemento. Selectores combinados (ej: `.destacado h2`) suman especificidad. Inline gana siempre salvo `!important` (que en lo posible hay que evitar).

---

## Pregunta 17 — Calcular el espacio ocupado por una caja

**Unidad**: U4 · **Apunte**: 05 · **Tiempo estimado**: 7 min · **Puntaje**: 8

### Consigna

**a)** Mencioná las **cuatro capas** del modelo de cajas CSS, de adentro hacia afuera, y qué representa cada una.

**b)** Dado el siguiente CSS:
```
.tarjeta {
    width: 300px;
    height: 200px;
    padding: 15px;
    border: 3px solid gray;
    margin: 8px;
}
```
Calculá el espacio total ocupado en horizontal por la caja (incluido el margen externo). Mostrá la cuenta.

**c)** ¿Qué cambiaría si agrego `box-sizing: border-box`?

### Qué se evalúa

- Conocimiento de las 4 capas (Content, Padding, Border, Margin).
- Capacidad de sumar correctamente todos los lados.
- Comprensión del cambio que introduce `border-box`: el `width` incluye padding y border.

### Sugerencia de estudio

Por defecto, `width` define solo el **content**. La caja real ocupa más por el padding y border. Si querés que `width` incluya todo, usá `box-sizing: border-box`.

---

## Pregunta 18 — Bootstrap: layout de tres columnas

**Unidad**: U4 · **Apunte**: 05 · **Tiempo estimado**: 7 min · **Puntaje**: 8

### Consigna

**a)** En Bootstrap, las columnas suman hasta **12** en total. ¿Por qué 12 y no, por ejemplo, 10?

**b)** Escribí el HTML para una fila con **tres columnas iguales**, usando `col-*` apropiadas.

**c)** ¿Qué hace `class="col-lg-4 col-md-6 col-12"` en términos de comportamiento responsive?

**d)** Mencioná las **tres clases** principales del sistema de grid de Bootstrap y su rol.

### Qué se evalúa

- Razonamiento del por qué 12 (divisibilidad: 1, 2, 3, 4, 6, 12).
- Aplicación del grid: tres columnas iguales = `col-4` cada una.
- Comprensión del responsive: distintos tamaños según breakpoint (lg, md, default).
- Jerarquía: `container > row > col-*`.

### Sugerencia de estudio

Pensá el grid como una grilla de 12 unidades. Si querés N columnas iguales, divides 12 entre N. La parte responsive permite que un mismo componente se reorganice según el tamaño del dispositivo.

---

## Pregunta 19 — Inyección SQL en login

**Unidad**: Transversal U2/U3 · **Apuntes**: 06, 11 · **Tiempo estimado**: 8 min · **Puntaje**: 10

### Consigna

Considerá este código de un endpoint de login:
```
app.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const sql = `SELECT * FROM usuarios WHERE email = '${email}' AND password = '${password}'`;
    const [user] = await sequelize.query(sql, { type: QueryTypes.SELECT });
    if (user) res.json({ ok: true });
    else res.status(401).json({ error: "credenciales inválidas" });
});
```

**a)** ¿Es seguro este código? ¿Qué vulnerabilidad presenta?

**b)** Si el atacante envía como `email`: `cualquiera@x.com' OR '1'='1` y como `password`: `cualquiera`, ¿qué SQL termina ejecutándose? ¿Por qué eso es grave?

**c)** Mencioná **dos formas** de evitar este problema:
- (i) Con bind parameters en RAW.
- (ii) Con el método ORM equivalente (Sequelize).

### Qué se evalúa

- Identificación de inyección SQL en código real.
- Construcción del payload de ataque y comprensión del impacto (login sin password válido).
- Conocimiento de las dos soluciones correctas (parametrización y ORM).

### Sugerencia de estudio

Nunca interpoles input del usuario directamente en SQL. Siempre usá parametrización (`$1`, `?`) o métodos ORM. Las plantillas literales (\`\`) son cómodas pero NO protegen contra inyección.

---

## Pregunta 20 — CORS entre subdominios

**Unidad**: Transversal U1/U3 · **Apuntes**: 01, 12 · **Tiempo estimado**: 7 min · **Puntaje**: 8

### Consigna

Una empresa tiene su frontend en `https://app.miempresa.com` y su API REST en `https://services.miempresa.com`. Cuando el front intenta hacer un `fetch` a la API, el navegador lo bloquea con error CORS.

**a)** ¿Qué es la **Same Origin Policy (SOP)** y por qué existe?

**b)** ¿Las URLs `https://app.miempresa.com` y `https://services.miempresa.com` son del **mismo origen**? Justificá según la definición de origen (protocolo + host + puerto).

**c)** ¿Qué tiene que hacer el **servidor de la API** para permitir explícitamente al front consumirlo? Mencioná el header HTTP específico.

**d)** ¿Por qué este problema **no se puede solucionar en el frontend**? ¿Por qué la solución debe estar en el server?

### Qué se evalúa

- Comprensión de SOP como mecanismo de seguridad del navegador.
- Definición correcta de "origen": protocolo + host + puerto. Subdominios distintos = orígenes distintos.
- Conocimiento del header `Access-Control-Allow-Origin`.
- Que entiendas que CORS es decisión del servidor, no del cliente.

### Sugerencia de estudio

CORS no rompe la SOP: la complementa. El servidor decide explícitamente qué orígenes pueden consumir su API. Por eso la solución siempre va del lado del servidor.

---

# PARTE 2 — Aplicación y análisis crítico

> Preguntas más exigentes: lectura crítica de código, casos aplicados, justificación técnica, correlación entre unidades. **Objetivo**: prepararte para el nivel real del parcial.

---

## Pregunta 21 — Validación de monto en transferencia bancaria

**Unidad**: U1 · **Apunte**: 01 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

En una clase práctica, dos compañeros discuten cómo implementar la validación *"el monto a transferir no puede ser negativo ni superior al saldo disponible"* en una app de home banking.

- **Lautaro** dice: *"Hay que ponerla en JavaScript del frontend para que el usuario vea el error al instante; el backend ya confía en los datos que le manda el front porque viajan por HTTPS."*
- **Camila** dice: *"No, hay que ponerla solo en el backend; lo que muestre o no el frontend es estética, lo único confiable es lo que validemos del lado del servidor."*

**a)** ¿Está bien la postura de alguno de los dos? ¿De ambos? ¿De ninguno? Justificá apelando a la **responsabilidad de cada capa** del modelo en capas que vimos en clase.

**b)** Describí un **escenario concreto** donde la postura de **Lautaro** dejaría al sistema vulnerable, indicando con qué herramienta o mecanismo se rompería la validación.

**c)** Si tu respuesta de (a) implica validar en más de una capa, ¿es duplicación de código? Discutilo desde el punto de vista de la **defensa en profundidad** y de las responsabilidades.

### Qué se evalúa

- Que identifiques que ambos están parcialmente equivocados: el frontend ayuda con UX pero no es autoridad; el backend es la fuente de verdad pero el frontend tampoco es decorativo.
- Que puedas nombrar un mecanismo concreto para saltarse el frontend (curl, Postman, modificar JS desde DevTools, otro cliente que ataque la API directamente).
- Que distingas **duplicación funcional** de **defensa en profundidad** — cada capa cumple un rol distinto en un dominio sensible como un home banking.

### Sugerencia de estudio

En sistemas críticos (banking, salud, control de acceso), nunca confíes en una única capa de validación. Los ataques reales no usan el formulario web — usan herramientas que envían requests directos.

---

## Pregunta 22 — Equipo distribuido geográficamente y modelo de Git

**Unidad**: U1 · **Apunte**: 02 · **Tiempo estimado**: 8 min · **Puntaje**: 8

### Consigna

Una empresa argentina tiene un equipo distribuido: 4 desarrolladores en Córdoba, 2 en Mendoza, 3 en Madrid. Trabajan sobre el mismo repositorio Git alojado en GitLab.

**a)** ¿Qué significa concretamente que Git sea **distribuido**? Diferencialo de un VCS centralizado (por ejemplo, SVN o Team Foundation antiguo).

**b)** Si la conexión a internet se cae en la oficina de Córdoba durante 3 horas, ¿pueden los desarrolladores cordobeses seguir trabajando? Justificá técnicamente qué operaciones siguen funcionando y cuáles no.

**c)** Un día, el servidor de GitLab corporativo se corrompe y se pierde toda la base de datos. ¿Es posible recuperar el proyecto? ¿De dónde?

### Qué se evalúa

- Que entiendas que "distribuido" describe el **modelo de datos** (cada clon contiene historial completo), no la infraestructura desplegada.
- Que distingas **operaciones locales** (commit, branch, log, diff, restore) de **operaciones remotas** (push, pull, fetch).
- Que reconozcas la **redundancia natural** del modelo distribuido: cualquier clon puede restaurar el repo.

---

## Pregunta 23 — Trazado de una secuencia con conflicto

**Unidad**: U1 · **Apunte**: 02 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

**Marina** y **Tomás** trabajan en el mismo repositorio sobre la rama `main`. La secuencia de eventos es la siguiente:

1. Ambos clonan el repo, que tiene `app.js` con el contenido `console.log("v1");`.
2. **Marina** modifica la línea para que diga `console.log("Marina");`, hace `commit` y `push`.
3. **Tomás** —sin haber hecho `pull`— modifica la misma línea para que diga `console.log("Tomas");` y hace `commit` localmente.
4. **Tomás** intenta hacer `git push` y Git lo rechaza con un error.
5. **Tomás** ejecuta `git pull`.

**a)** ¿Por qué Git rechazó el `push` en el paso 4? Explicalo en términos del estado de la rama remota vs la local.

**b)** ¿Qué hace Git en el paso 5 al hacer `pull`? ¿Resuelve la situación automáticamente o requiere intervención humana?

**c)** Suponiendo que Git no puede auto-fusionar y deja el archivo con marcadores `<<<<<<<`, `=======`, `>>>>>>>`: ¿qué tiene que hacer Tomás concretamente para resolver el conflicto y completar el flujo (volver a tener su trabajo en remoto)?

**d)** ¿Por qué Git **no puede** decidir cuál versión queda en este caso? ¿Qué información le falta?

### Qué se evalúa

- Que entiendas que el push se rechaza cuando la rama remota avanzó respecto de la local.
- Que sepas que `pull` = `fetch` + `merge`, y que en cambios sobre la **misma línea** no hay merge automático.
- Que conozcas el flujo de resolución manual: editar archivo → quitar marcadores → `git add` → `git commit` → `git push`.
- Que reconozcas la limitación de Git: opera sobre **texto**, no sobre semántica del cambio.

### Sugerencia de estudio

Reproducí esta secuencia con dos clones del mismo repo en dos carpetas distintas de tu máquina. Si entendés por qué Git no puede decidir solo, dominás el modelo mental.

---

## Pregunta 24 — Lectura crítica: afirmaciones sobre tipos de datos

**Unidad**: U2 · **Apunte**: 06 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

Un alumno responde en un parcial:

> *"En JavaScript hay 8 tipos primitivos: string, number, boolean, null, undefined, symbol, bigint y object. Como el operador `typeof` devuelve `'object'` para `null`, podemos confirmar que `null` también es un tipo primitivo del grupo objeto. Para detectar si una variable es null hay que usar `typeof variable === 'null'`."*

El párrafo contiene **al menos tres errores conceptuales**. Para cada uno:

**(i)** Citá la frase incorrecta.
**(ii)** Explicá **por qué** está mal.
**(iii)** Reescribí la afirmación correcta.

### Qué se evalúa

- Que sepas que `object` NO es primitivo (los primitivos son 7).
- Que entiendas el bug histórico de `typeof null` y por qué no implica que null sea object.
- Que sepas escribir el chequeo correcto para null: `variable === null` (no `typeof variable === 'null'`).
- Vocabulario técnico preciso al corregir.

### Sugerencia de estudio

Un alumno con IA al lado pero sin entender el tema escribe párrafos así: suenan bien pero tienen errores de fondo. Aprender a detectarlos es la habilidad que la cátedra quiere evaluar.

---

## Pregunta 25 — Arrow function y `this` en un contador

**Unidad**: U2 · **Apunte**: 07 · **Tiempo estimado**: 8 min · **Puntaje**: 9

### Consigna

Considerá los dos códigos:

**Código A**:
```
const contador = {
    valor: 0,
    incrementar: function() {
        this.valor++;
        console.log(this.valor);
    }
};
contador.incrementar();
contador.incrementar();
```

**Código B**:
```
const contador = {
    valor: 0,
    incrementar: () => {
        this.valor++;
        console.log(this.valor);
    }
};
contador.incrementar();
contador.incrementar();
```

**a)** ¿Qué imprime cada código? Si alguno produce un comportamiento inesperado, indicá cuál y qué se imprime.

**b)** Justificá la diferencia explicando cómo se resuelve `this` en una función tradicional vs en una arrow function.

**c)** Si tuvieras que reescribir el Código A como arrow function pero **manteniendo el comportamiento correcto** (que `this.valor` apunte al objeto), ¿cómo harías? Mostrá el código.

### Qué se evalúa

- Que entiendas la diferencia entre `this` léxico (arrow) y `this` dinámico (función tradicional).
- Capacidad de predecir el output exacto en cada caso.
- Solución alternativa: usar arrow dentro de un método tradicional, o referenciar el objeto explícitamente, o usar `class`.

### Sugerencia de estudio

Probá los dos códigos en consola del navegador o en Node. Después modificá: ¿qué pasa si cambias el modo strict? ¿Y si Asignás `const inc = contador.incrementar; inc();`? Esos experimentos te van a fijar cómo funciona `this`.

---

## Pregunta 26 — Métodos de array sobre transacciones

**Unidad**: U2 · **Apunte**: 07 · **Tiempo estimado**: 9 min · **Puntaje**: 10

### Consigna

Considerá:
```
const transacciones = [
    { id: 1, tipo: "ingreso", monto: 5000 },
    { id: 2, tipo: "gasto", monto: 1200 },
    { id: 3, tipo: "ingreso", monto: 3000 },
    { id: 4, tipo: "gasto", monto: 800 }
];

const a = transacciones.map(t => t.monto);
const b = transacciones.filter(t => t.tipo === "ingreso");
transacciones.push({ id: 5, tipo: "gasto", monto: 600 });
const c = transacciones.slice(0, 2);
transacciones.splice(1, 1);
```

**a)** Después de ejecutar todo el código: ¿cómo queda el array `transacciones`? ¿Y los valores de `a`, `b`, `c`?

**b)** Para cada operación usada (`map`, `filter`, `push`, `slice`, `splice`), indicá si **muta** o **NO muta** el array original. ¿Cuál es la regla general que distingue ambos grupos?

**c)** ¿Por qué es importante distinguir métodos que mutan de los que no, especialmente al trabajar con **funciones puras** o **programación defensiva**?

### Qué se evalúa

- Capacidad de simular paso a paso el estado de cada variable.
- Conocimiento preciso de qué métodos mutan: `push`, `splice` mutan; `map`, `filter`, `slice` no.
- Comprensión del impacto: las mutaciones inesperadas son fuente común de bugs difíciles de rastrear.

---

## Pregunta 27 — Programación defensiva sobre cálculo de promedio

**Unidad**: U2 · **Apunte**: 07 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

Considerá esta función "ingenua":
```
function calcularPromedio(notas) {
    const suma = notas.reduce((acc, n) => acc + n, 0);
    return suma / notas.length;
}
```

**a)** Listá **al menos cuatro escenarios concretos** donde esta función puede fallar o devolver un resultado problemático. Para cada uno indicá qué entrada lo provoca y qué pasa.

**b)** Reescribí la función aplicando **programación defensiva**, cubriendo los casos identificados.

**c)** Discutí: ¿siempre hay que validar al máximo todas las entradas? ¿O alcanza con validar en los **bordes del sistema** (entrada de usuario, llamadas externas) y confiar en lo interno? Conectá tu respuesta con el principio de **defensa en profundidad** que vimos en U1.

### Qué se evalúa

- Identificación de bugs concretos: `null`/`undefined`, array vacío (división por 0 → NaN o Infinity), elementos no numéricos, valores `NaN` propagándose.
- Implementación de validación robusta con guards iniciales y normalización.
- Posición técnica matizada sobre dónde validar (no es ideología extrema en ninguno de los dos sentidos).

### Sugerencia de estudio

Una buena función debería preguntarse: ¿qué pasa si me pasan `null`? ¿Y un array vacío? ¿Y elementos del tipo equivocado? Si tu función rompe ante esas entradas, agregá validaciones — pero no caigas en la paranoia de validar todo dos veces internamente.

---

## Pregunta 28 — SPA vs MVC clásico para un dashboard administrativo

**Unidad**: U2 (toca U4 y U5) · **Apunte**: 08 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

Una empresa pidió desarrollar un **dashboard administrativo** con varias secciones (usuarios, productos, ventas, reportes) que los empleados usan durante toda su jornada laboral.

**a)** ¿Qué arquitectura de presentación recomendarías: **MVC clásico con páginas separadas** o **SPA**? Justificá apelando a las características técnicas de cada uno.

**b)** Mencioná **dos ventajas** que tiene la SPA en este caso de uso específico (uso intensivo, varias secciones, sesión larga).

**c)** Mencioná **un problema** específico que las SPAs introducen y que las páginas tradicionales no tienen, y discutí si en este caso es relevante o no.

**d)** Si la SPA nunca recarga la página: ¿cómo logra mantener una **URL distinta para cada sección** del dashboard (`/usuarios`, `/ventas`, etc.)? Explicá los mecanismos posibles.

### Qué se evalúa

- Criterio para elegir arquitectura según el caso de uso (uso intensivo y sesión larga favorece SPA).
- Reconocimiento de tradeoffs: SEO (no relevante en dashboard interno), peso inicial, ruteo manual.
- Conocimiento de mecanismos de ruteo: hash URL + History API.

---

## Pregunta 29 — Event loop con endpoint de procesamiento de archivo

**Unidad**: U3 · **Apuntes**: 09, 10 · **Tiempo estimado**: 12 min · **Puntaje**: 12

### Consigna

Una API tiene dos endpoints:

- `/reporte`: lee un archivo CSV de 100 MB del disco, lo parsea y devuelve un resumen agregado. La operación tarda ~1.5 segundos (la mayor parte esperando I/O del disco).
- `/encriptar`: aplica el algoritmo bcrypt con cost factor 14 sobre una contraseña recibida por POST. La operación tarda ~3 segundos de **CPU pura**.

A las 10:00, **40 usuarios** golpean cada endpoint en paralelo.

**a)** Explicá con tus palabras cómo el event loop de Node permite atender múltiples solicitudes con un solo hilo, mencionando **pila de llamadas**, **cola de eventos** y **hilos auxiliares de libuv**.

**b)** ¿Qué pasa con los 40 usuarios que golpean `/reporte`? ¿Aproximadamente cuánto tarda cada uno en recibir su respuesta? Justificá técnicamente.

**c)** ¿Qué pasa con los 40 usuarios que golpean `/encriptar`? ¿Aproximadamente cuánto tarda el primero, el décimo y el último? Justificá.

**d)** Sugerí **una solución técnica** para mitigar el problema del endpoint `/encriptar` sin tener que cambiar de tecnología.

### Qué se evalúa

- Comprensión profunda del modelo single-thread + event loop (no es solo "asincrónico").
- Distinción I/O-bound (escala bien) vs CPU-bound (bloquea el event loop, no escala).
- Conocimiento de soluciones para CPU-bound: worker threads, child processes, descargar el cálculo a un proceso separado.

### Sugerencia de estudio

Si dudás sobre el comportamiento, dibujá la pila de llamadas y la cola de eventos en papel. Mientras un usuario está esperando bcrypt, ¿qué hay en cada estructura? ¿Por qué ningún otro request avanza?

---

## Pregunta 30 — Lectura de código con promesas

**Unidad**: U3 · **Apunte**: 10 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

Considerá este código:
```
const datos = new Promise((resolve, reject) => {
    console.log("A");
    setTimeout(() => {
        console.log("B");
        resolve("ok");
    }, 1000);
});

console.log("C");
datos.then(v => console.log("D:", v));
console.log("E");
```

**a)** ¿En qué orden se imprimen las letras A, B, C, D, E? Justificá apelando al event loop y a los estados de las promesas.

**b)** En el momento en que se imprime "E", ¿en qué estado está la promesa `datos`?

**c)** Listá los **cuatro estados** posibles de una promesa y explicá cuál corresponde al estado de `datos` después del paso del `resolve`.

**d)** Si reemplazo la línea `resolve("ok")` por `reject("falló")`, ¿qué cambia en la salida del programa? ¿Qué se imprime y qué no?

### Qué se evalúa

- Comprensión de que el constructor de Promise se ejecuta **sincrónicamente** (por eso "A" sale antes que "C").
- Que entiendas que el callback de `then` va a la cola de eventos cuando la promesa se cumple.
- Conocimiento de los 4 estados: pendiente, cumplida, rechazada, arreglada.
- Comprensión de propagación de errores: sin `.catch`, el reject genera unhandled promise rejection.

---

## Pregunta 31 — Reescribir con `async`/`await` un flujo encadenado

**Unidad**: U3 · **Apunte**: 10 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

**a)** Reescribí el siguiente código usando `async/await` y `try/catch`. Mantené el mismo comportamiento:
```
fetch("/api/empleados/42")
    .then(r => r.json())
    .then(empleado => fetch("/api/departamentos/" + empleado.departamentoId))
    .then(r => r.json())
    .then(depto => fetch("/api/gerentes/" + depto.gerenteId))
    .then(r => r.json())
    .then(gerente => console.log("Reporta a:", gerente.nombre))
    .catch(error => console.error("Falló:", error));
```

**b)** ¿`async/await` es **realmente síncrono**? Explicá técnicamente qué hace `await` por debajo.

**c)** Mencioná **una ventaja** y **una desventaja** de `async/await` frente a la cadena de `.then`. ¿En qué casos cada uno es preferible?

**d)** Si una de las tres peticiones (por ejemplo la segunda) falla con 404: ¿qué pasa con las siguientes? ¿Cómo se manifiesta el error en la versión `async/await`?

### Qué se evalúa

- Sintaxis correcta de `async/await` con `try/catch`.
- Que entiendas que `await` pausa la **función** async (no el hilo) y que es azúcar sintáctica sobre promesas.
- Criterio para elegir entre las dos formas según legibilidad y caso de uso.
- Comprensión de propagación de errores (el `try/catch` atrapa cualquier error en la cadena de `await`).

---

## Pregunta 32 — Modelo Empleado: validaciones vs restricciones

**Unidad**: U3 · **Apunte**: 11 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

Un equipo modela una tabla `empleados` con Sequelize:
```
Empleado.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    legajo: { type: DataTypes.STRING, allowNull: false, unique: true,
              validate: { len: [4, 8], isAlphanumeric: true } },
    email: { type: DataTypes.STRING, allowNull: false,
             validate: { isEmail: true } },
    sueldo: { type: DataTypes.DECIMAL, validate: { min: 0 } },
    cargo: { type: DataTypes.STRING, allowNull: false,
             validate: { isIn: [['Junior', 'Senior', 'Lead']] } }
}, { sequelize, modelName: 'Empleado', tableName: 'empleados' });
```

**a)** Para cada propiedad del modelo, indicá si es **validación** (JS), **restricción** (BD), o **ambas**:
- (i) `allowNull: false` en `legajo`
- (ii) `unique: true` en `legajo`
- (iii) `validate: { len: [4, 8] }` en `legajo`
- (iv) `validate: { isEmail: true }` en `email`
- (v) `validate: { isIn: [['Junior', 'Senior', 'Lead']] }` en `cargo`

**b)** Si una **validación** falla, ¿qué hace Sequelize? ¿Y si una **restricción** de BD falla?

**c)** Otro servicio (escrito en Python) accede directamente a la BD e inserta una fila con `cargo = "Director"`. ¿Lo bloquea la BD? ¿Lo bloquea Sequelize si después intentamos leer ese registro? Justificá.

**d)** Si quisieras que el cargo "Director" sea **rechazado a nivel BD** y no solo a nivel ORM, ¿qué tendrías que agregar al esquema?

### Qué se evalúa

- Distinción precisa entre validación (JS, cliente del ORM) y restricción (BD, schema).
- Comprensión de **defensa en profundidad**: las restricciones de BD son la última línea cuando otros procesos evitan el ORM.
- Conocimiento de cómo llevar una validación a restricción real: `CHECK constraint` en SQL.

---

## Pregunta 33 — Problema N+1: órdenes y sus ítems

**Unidad**: U3 · **Apunte**: 11 · **Tiempo estimado**: 9 min · **Puntaje**: 10

### Consigna

Una API REST tiene dos modelos relacionados: una `Orden` tiene muchos `ItemOrden` (cada item tiene producto, cantidad y precio). La asociación está definida así:
```
Orden.hasMany(ItemOrden, { as: 'items', foreignKey: 'ordenId' });
ItemOrden.belongsTo(Orden, { foreignKey: 'ordenId' });
```

Un endpoint `GET /ordenes` debe devolver las últimas 200 órdenes con todos sus ítems.

**a)** Considerá esta implementación ingenua:
```
const ordenes = await Orden.findAll({ limit: 200 });
for (const orden of ordenes) {
    orden.items = await ItemOrden.findAll({ where: { ordenId: orden.id } });
}
return ordenes;
```
¿Cuántas consultas SQL termina ejecutando? Si una orden tiene 200 ítems en promedio, ¿qué problema concreto introduce?

**b)** ¿Qué nombre recibe este problema clásico de ORMs?

**c)** Reescribí la consulta usando `include` para resolverla en **una sola query con JOIN**.

**d)** ¿Qué hace el atributo `required: true` dentro del `include`? ¿En qué se diferencia del comportamiento por defecto?

### Qué se evalúa

- Identificación del **problema N+1**: 1 query inicial + N queries derivadas.
- Comprensión de cómo `include` resuelve el problema con una sola query (JOIN).
- Distinción INNER JOIN (`required: true`) vs LEFT JOIN (default `false`).

### Sugerencia de estudio

Activá los logs de Sequelize en desarrollo para ver el SQL real que genera tu código. La primera vez que veas un N+1 lo vas a entender mucho más.

---

## Pregunta 34 — REST aplicado a un sistema de inscripciones

**Unidad**: U3 · **Apunte**: 12 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

Estás diseñando una API REST para un sistema universitario de inscripción a materias. Las entidades son `alumnos`, `materias` e `inscripciones` (relaciona alumnos con materias).

**a)** Para cada operación, escribí el método HTTP y la URL siguiendo buenas prácticas REST:
- (i) Listar todas las materias disponibles.
- (ii) Inscribir al alumno 42 en la materia 7.
- (iii) Listar las inscripciones del alumno 42.
- (iv) Dar de baja la inscripción con id 1234.
- (v) Cambiar el estado de la inscripción 1234 a "confirmada" (sin tocar otros campos).

**b)** ¿Qué status code HTTP debería devolver el server en cada caso?
- (i) Inscripción exitosa: ___
- (ii) El alumno no existe: ___
- (iii) El alumno está autenticado pero no tiene permitido inscribirse a esa materia: ___
- (iv) Falló por bug del servidor: ___

**c)** ¿Qué significa que REST sea **stateless**? ¿Cómo hace entonces el server para saber **quién está inscribiendo** si no guarda contexto entre requests?

### Qué se evalúa

- Aplicación de buenas prácticas REST: sustantivos en plural, identificación por id, anidación de recursos cuando aplica, método correcto.
- Distinción PUT (reemplaza completo) vs PATCH (actualiza parcial).
- Distinción crítica entre 401 (no autenticado) y 403 (autenticado sin permisos).
- Comprensión de stateless: cada request lleva su token (JWT, sesión token), el server lo verifica.

---

## Pregunta 35 — Refactor semántico de un e-commerce

**Unidad**: U4 · **Apunte**: 03 · **Tiempo estimado**: 9 min · **Puntaje**: 10

### Consigna

Un alumno escribió este HTML para un e-commerce:
```
<div id="encabezado">
    <div id="logo">TiendaUTN</div>
    <div id="busqueda">
        <input type="text" placeholder="Buscar...">
    </div>
    <div id="navegacion">
        <a href="/">Inicio</a>
        <a href="/productos">Productos</a>
        <a href="/carrito">Carrito</a>
    </div>
</div>
<div id="contenido">
    <div id="categorias">
        <h2>Categorías</h2>
        <ul><li>Electrónica</li><li>Hogar</li></ul>
    </div>
    <div id="productos">
        <div class="producto">
            <h3>Notebook</h3>
            <div class="descripcion">Laptop última generación...</div>
            <div class="precio">$800.000</div>
        </div>
    </div>
</div>
<div id="pie">
    <div>© 2026 TiendaUTN</div>
    <div><a href="/contacto">Contacto</a></div>
</div>
```

**a)** Reescribí el código usando **etiquetas semánticas HTML5** apropiadas. Justificá cada cambio importante.

**b)** Mencioná **cuatro razones** por las que la versión semántica es preferible.

**c)** ¿Hay algún `<div>` que en tu refactor decidiste **mantener**? Justificá por qué seguía siendo apropiado allí.

### Qué se evalúa

- Conocimiento de etiquetas semánticas HTML5: `<header>`, `<nav>`, `<main>`, `<aside>`, `<article>`, `<section>`, `<footer>`.
- Articulación de razones: legibilidad, accesibilidad (lectores de pantalla), SEO, mantenibilidad.
- Criterio para reconocer cuándo `<div>` sigue siendo válido (agrupar visualmente sin matiz semántico).

---

## Pregunta 36 — Especificidad y conflicto de estilos

**Unidad**: U4 · **Apunte**: 04 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

Dado el HTML:
```
<section id="seccion-destacada" class="dark-theme">
    <article class="post">
        <h2 id="titulo-post" class="grande importante">Última hora</h2>
    </article>
</section>
```

Y el CSS:
```
h2 { color: black; }
.grande { color: red; }
.importante { color: orange; }
.dark-theme h2 { color: white; }
.post .importante { color: green; }
section.dark-theme article h2 { color: yellow; }
#titulo-post { color: blue; }
```

**a)** ¿De qué color se ve el `<h2>`? Justificá apelando a la especificidad.

**b)** Ordená de **mayor a menor especificidad** estos selectores: `#titulo-post`, `.dark-theme h2`, `section.dark-theme article h2`, `.grande`, `h2`.

**c)** Si agrego al `<h2>` el atributo `style="color: purple"`, ¿qué color gana ahora? ¿Por qué?

**d)** Si encima de eso agrego `!important` a alguna regla externa: ¿gana sobre el inline? Discutí cuándo está justificado usar `!important` y cuándo es anti-patrón.

### Qué se evalúa

- Cálculo correcto de especificidad: id (100) > clase (10) > elemento (1), sumando combinaciones.
- Predicción del color final con justificación técnica.
- Conocimiento de la jerarquía: `!important` > inline > id > clase > elemento.
- Criterio matizado sobre `!important` (no es "siempre malo" pero su abuso rompe la cascada).

### Sugerencia de estudio

Practicá calculando especificidad de selectores combinados. La regla mental: contá ids, clases (incluyendo pseudo-clases y atributos) y elementos por separado y compará.

---

## Pregunta 37 — Modelo de cajas con varios escenarios

**Unidad**: U4 · **Apunte**: 05 · **Tiempo estimado**: 8 min · **Puntaje**: 9

### Consigna

**a)** Listá las **cuatro capas** del modelo de cajas CSS de adentro hacia afuera, explicando qué representa cada una.

**b)** Dado el siguiente CSS:
```
.tarjeta {
    width: 240px;
    height: 320px;
    padding: 16px;
    border: 4px solid navy;
    margin: 12px;
    box-sizing: content-box;
}
```
Calculá el **espacio total ocupado en horizontal** por la tarjeta (incluyendo márgenes externos). Mostrá la cuenta paso a paso.

**c)** Si cambio `box-sizing: content-box` por `box-sizing: border-box`, ¿cuánto ocupa ahora el contenido real del elemento? ¿Y cuánto ocupa la caja en horizontal incluyendo márgenes? Recalculá.

**d)** ¿Por qué muchos proyectos profesionales aplican `* { box-sizing: border-box; }` como **reset global** al inicio de su CSS?

### Qué se evalúa

- Conocimiento de las 4 capas (Content, Padding, Border, Margin).
- Capacidad de calcular correctamente el espacio total (suma de todos los lados).
- Comprensión clara del cambio que introduce `border-box`: el width INCLUYE padding y border, el contenido se reduce.
- Razonamiento sobre el beneficio práctico de usar border-box por default (layouts predecibles).

---

## Pregunta 38 — Bootstrap responsive: dashboard de 4 paneles

**Unidad**: U4 · **Apunte**: 05 · **Tiempo estimado**: 9 min · **Puntaje**: 10

### Consigna

Estás armando un dashboard con **4 paneles** que muestran KPIs (ventas, usuarios activos, ingresos, conversión). El requerimiento es:

- En **pantallas grandes** (lg+): los 4 paneles en **una sola fila** (4 columnas iguales).
- En **pantallas medianas** (md): se muestran en **2 filas de 2 paneles**.
- En **pantallas chicas** (xs y sm): se apilan en **una columna** (uno arriba del otro).

**a)** Escribí el HTML usando Bootstrap 5 (clases `container`, `row`, `col-*`) que cumpla este requisito.

**b)** Explicá la jerarquía `container > row > col-*`: ¿qué responsabilidad tiene cada nivel?

**c)** En Bootstrap, las columnas suman hasta **12**. ¿Por qué 12 y no, por ejemplo, 8 o 16? Justificá.

**d)** ¿Qué hace Bootstrap **internamente** para que un `col-md-6` ocupe la mitad solo cuando el ancho es ≥768px? Mencioná el mecanismo CSS subyacente.

### Qué se evalúa

- Aplicación correcta del grid: `col-lg-3 col-md-6 col-12` (mantiene 3+3+3+3=12 en lg, 6+6=12 dos veces en md, 12 cada uno en xs).
- Conocimiento de la jerarquía y responsabilidades de container, row, col.
- Razonamiento sobre la elección de 12 (divisibilidad con 1, 2, 3, 4, 6, 12).
- Conocimiento de **media queries** como mecanismo subyacente de los breakpoints responsive de Bootstrap.

---

## Pregunta 39 — Inyección SQL en búsqueda multi-criterio

**Unidad**: Transversal U2/U3 · **Apuntes**: 06, 11 · **Tiempo estimado**: 12 min · **Puntaje**: 12

### Consigna

Considerá este endpoint de búsqueda de productos:
```
async function buscarProductos(categoria, precioMax) {
    const sql = `
        SELECT * FROM productos
        WHERE categoria = '${categoria}'
        AND precio <= ${precioMax}
        AND activo = 1
    `;
    return await sequelize.query(sql, { type: QueryTypes.SELECT });
}

app.get("/productos/buscar", async (req, res) => {
    const productos = await buscarProductos(
        req.query.categoria,
        req.query.precioMax
    );
    res.json(productos);
});
```

**a)** ¿Es seguro este código? Identificá la vulnerabilidad concreta y mostrá las **dos** zonas del SQL que son inyectables.

**b)** Construí una **URL maliciosa** que aproveche la inyección en el parámetro `categoria` para devolver **todos los productos**, incluso los inactivos (`activo = 0`).

**c)** Construí una **URL maliciosa** que aproveche la inyección en el parámetro `precioMax` (que es numérico, no string) para hacer lo mismo. Mostrá qué SQL se forma.

**d)** Reescribí la función de las **dos formas seguras**:
- (i) Usando RAW con bind parameters.
- (ii) Usando el método ORM equivalente (`Producto.findAll`).

**e)** ¿Las **plantillas literales** (template strings) son una forma de protegerse contra inyección SQL? Justificá.

### Qué se evalúa

- Identificación de inyección SQL en código real (string Y numérica son inyectables).
- Construcción de payloads concretos que demuestren la vulnerabilidad.
- Conocimiento de las dos soluciones correctas: parametrización RAW y métodos ORM.
- Comprensión de que las plantillas literales NO son protección: la protección está en el **parsing parametrizado**, no en cómo se construyó el string.

### Sugerencia de estudio

Probá esto en una BD local con datos de prueba: vas a ver el horror con tus propios ojos. Después implementá las versiones seguras y verificá que los mismos payloads ya no funcionan.

---

## Pregunta 40 — CORS entre dominios distintos

**Unidad**: Transversal U1/U3 · **Apuntes**: 01, 12 · **Tiempo estimado**: 10 min · **Puntaje**: 10

### Consigna

Una empresa tiene su frontend desplegado en `https://comercio.utn.edu.ar` y su API REST desplegada en `https://api.servicios-utn.edu.ar:8443`. Cuando el front intenta hacer un `fetch` a la API, el navegador lo bloquea con error CORS.

**a)** ¿Por qué el navegador bloquea la petición? Vinculá con la **Same Origin Policy** vista en U1.

**b)** ¿`https://comercio.utn.edu.ar` y `https://api.servicios-utn.edu.ar:8443` son del mismo origen? Justificá cuántos componentes (protocolo, host, puerto) coinciden y cuántos no, según la definición técnica de origen.

**c)** ¿Qué tiene que hacer el **servidor de la API** para permitir explícitamente al front consumirlo? Mencioná los headers HTTP específicos que debe enviar.

**d)** ¿Por qué la solución debe implementarse en el **servidor** y no en el cliente? ¿Podría el frontend "saltar" el CORS desde su lado?

**e)** Si el equipo decide usar `Access-Control-Allow-Origin: *` (cualquier origen) en una API que requiere autenticación con cookies: ¿es una decisión segura? Justificá.

### Qué se evalúa

- Comprensión de la Same Origin Policy y su rol de seguridad.
- Definición correcta de "origen": protocolo + host + puerto. Hosts distintos = orígenes distintos, sin importar el dominio raíz.
- Conocimiento de los headers CORS: `Access-Control-Allow-Origin`, `Access-Control-Allow-Credentials`, etc.
- Razonamiento sobre por qué CORS NO se puede saltar desde el cliente (es protección del navegador para el usuario).
- Criterio de seguridad: `*` con credenciales es problemático.

---

# Cierre: cómo prepararte para el parcial real

1. **Resolvé estas 40 preguntas redactando en papel.** No respondas mentalmente "ah, ya sé esto" y sigas. Escribí la respuesta. Empezá por las 20 de la **Parte 1** y, cuando estés cómodo con esas, subí a las 20 de la **Parte 2**.
2. **Compará tu respuesta con el apunte que cita cada pregunta.** Si no aparece el vocabulario técnico que el apunte usa, ahí tenés un punto a mejorar.
3. **Estudiá los temas, no las preguntas.** El parcial real va a cambiar el caso, los nombres, el código de muestra. Si entendiste el tema, podés responder cualquier variante.
4. **Buscá las correlaciones.** Las cuatro transversales (19, 20, 39 y 40) son las más exigentes porque integran varias unidades. Esas son las que más diferencian al alumno que entendió de los que recitan.
5. **Cronometrá.** Si una pregunta te toma muchísimo más tiempo que el estimado, el problema no es de velocidad — es de comprensión.
