/**
 * =====================================================
 *   EJERCICIO — JavaScript ES6: Clase Persona
 *   DDS · UTN FRC · Cátedra Desarrollo de Software
 * =====================================================
 *
 * Ejecutar con Node.js:
 *   node ejercicio.js
 *
 * Completá los bloques marcados con TODO.
 * El programa debe ejecutarse sin errores ni excepciones
 * incluso con los casos borde definidos al final.
 * =====================================================
 */

// ─────────────────────────────────────────────────────
// PARTE A: MODELO DE DATOS
// ─────────────────────────────────────────────────────

/**
 * TODO A: Definir la clase Persona con ES6.
 *
 * Propiedades (asignadas en el constructor):
 *   - nombre (string)
 *   - correo (string | null)
 *   - profesion (string)
 *   - fechaNacimiento (Date)
 *
 * Métodos:
 *   - edad(): number   → años cumplidos hasta hoy
 *   - esMayor(): boolean → true si edad >= 18
 *   - toString(): string → formato legible para console.log
 *
 * Pista para edad():
 *   new Date().getFullYear() - this.fechaNacimiento.getFullYear()
 */

// class Persona { ... }


// ─────────────────────────────────────────────────────
// DATOS DE PRUEBA
// Descomentar una vez definida la clase Persona
// ─────────────────────────────────────────────────────

/*
const personas = [
  new Persona("Ana García",    "ana@mail.com",   "Médica",    new Date(1985, 3, 10)),
  new Persona("Luis Herrera",  "luis@mail.com",  "Ingeniero", new Date(2007, 10, 20)),
  new Persona("Marta Ruiz",    "marta@mail.com", "Médica",    new Date(1972, 6, 1)),
  new Persona("Pedro López",   "pedro@mail.com", "Docente",   new Date(1990, 1, 28)),
  new Persona("Carla Soto",    "carla@mail.com", "Médica",    new Date(1998, 8, 15)),
  new Persona("Jorge Díaz",    null,             "Abogado",   new Date(2008, 0, 5)),
  new Persona("Valeria Torres","val@mail.com",   "Docente",   new Date(1965, 5, 22)),
];
*/


// ─────────────────────────────────────────────────────
// PARTE B: CONSULTAS FUNCIONALES
// ─────────────────────────────────────────────────────

/**
 * TODO B.1: mayoresDeEdad(listaPersonas)
 *
 * Retorna un array con las personas cuya edad() >= 18.
 * Método recomendado: filter
 *
 * Ejemplo:
 *   mayoresDeEdad(personas) → [Ana, Marta, Pedro, Carla, Valeria, ...]
 */
function mayoresDeEdad(listaPersonas) {
  // TODO
}


/**
 * TODO B.2: personasPorProfesion(listaPersonas, profesion)
 *
 * Retorna las personas cuya profesion coincide con el argumento
 * (comparación case-insensitive).
 * Método recomendado: filter
 *
 * Ejemplo:
 *   personasPorProfesion(personas, "médica") → [Ana, Marta, Carla]
 */
function personasPorProfesion(listaPersonas, profesion) {
  // TODO
}


/**
 * TODO B.3: obtenerPersonaMasGrande(listaPersonas)
 *
 * Retorna la Persona con mayor edad() del array.
 * Método recomendado: reduce
 *
 * Ejemplo:
 *   obtenerPersonaMasGrande(personas) → Valeria
 */
function obtenerPersonaMasGrande(listaPersonas) {
  // TODO
}


/**
 * TODO B.4: obtenerProfesiones(listaPersonas)
 *
 * Retorna un array de strings con las profesiones únicas,
 * sin duplicados (case-insensitive), en el orden de primera aparición.
 *
 * Ejemplo:
 *   obtenerProfesiones(personas) → ["Médica", "Ingeniero", "Docente", "Abogado"]
 */
function obtenerProfesiones(listaPersonas) {
  // TODO
}


// ─────────────────────────────────────────────────────
// PARTE C: PROGRAMACIÓN DEFENSIVA
// ─────────────────────────────────────────────────────

/**
 * TODO C: Agregar validaciones a TODAS las funciones de Parte B.
 *
 * Cada función debe tolerar sin lanzar excepciones:
 *
 *   - listaPersonas es null / undefined / no es Array
 *     → retornar [] con console.warn descriptivo
 *   - listaPersonas es []
 *     → retornar [] sin warnings
 *   - un elemento del array no tiene la propiedad esperada
 *     → saltearlo con console.warn
 *
 * Para B.2 además validar:
 *   - profesion no es string o es string vacío → [] con console.warn
 *
 * Para B.3 además:
 *   - lista válida pero vacía → null con console.warn
 */


// ─────────────────────────────────────────────────────
// BONUS: ENCADENAMIENTO EN UNA SOLA EXPRESIÓN
// ─────────────────────────────────────────────────────

/**
 * TODO BONUS: Resolver en una sola cadena funcional sin variables intermedias:
 *
 * "Obtener los correos de las personas mayores de edad que sean médicas,
 *  ordenados alfabéticamente."
 *
 * Resultado esperado:
 *   ['ana@mail.com', 'carla@mail.com', 'marta@mail.com']
 *
 * Agregar un comentario en cada método encadenado explicando qué hace ese paso.
 */

// const correosMedicas = personas
//   .filter(...)  // paso 1: ...
//   .filter(...)  // paso 2: ...
//   .map(...)     // paso 3: ...
//   .sort();      // paso 4: ...
//
// console.log("Correos médicas mayores:", correosMedicas);


// ─────────────────────────────────────────────────────
// PRUEBAS — Descomentar al finalizar
// ─────────────────────────────────────────────────────

/*
console.log("\n═══════════════════════════════════");
console.log("  PRUEBAS DE FUNCIONALIDAD");
console.log("═══════════════════════════════════");

// Verificar instancias
personas.forEach(p => console.log(p.toString()));

// B.1
const mayores = mayoresDeEdad(personas);
console.log(`\nMayores de edad (${mayores.length}):`,
  mayores.map(p => p.nombre).join(', '));

// B.2
const medicas = personasPorProfesion(personas, "médica");
console.log(`Médicas (${medicas.length}):`,
  medicas.map(p => p.nombre).join(', '));

// B.3
const grande = obtenerPersonaMasGrande(personas);
console.log(`Persona más grande: ${grande?.nombre} (${grande?.edad()} años)`);

// B.4
const profs = obtenerProfesiones(personas);
console.log(`Profesiones únicas: ${profs.join(', ')}`);

console.log("\n═══════════════════════════════════");
console.log("  CASOS BORDE — No debe explotar");
console.log("═══════════════════════════════════");

mayoresDeEdad(null);
mayoresDeEdad(undefined);
mayoresDeEdad([]);
mayoresDeEdad("cadena");
personasPorProfesion(personas, null);
personasPorProfesion(personas, "");
obtenerPersonaMasGrande([]);
*/


// ─────────────────────────────────────────────────────
// CRITERIOS DE EVALUACIÓN
// ─────────────────────────────────────────────────────

/**
 * ┌─────────────────────────────────────────────────┐
 * │  CRITERIOS                                      │
 * ├──────────┬──────────────────────────────────────┤
 * │ Parte A  │ Clase Persona: constructor, edad(),   │
 * │          │ esMayor() y toString()                │
 * ├──────────┼──────────────────────────────────────┤
 * │ Parte B  │ Las 4 funciones con filter/map/reduce │
 * │          │ No se acepta solo for clásico          │
 * ├──────────┼──────────────────────────────────────┤
 * │ Parte C  │ Ningún caso borde lanza excepción     │
 * │          │ Validaciones con console.warn         │
 * ├──────────┼──────────────────────────────────────┤
 * │ Código   │ Nombres claros · === siempre          │
 * │ limpio   │ Comentarios en decisiones no obvias   │
 * ├──────────┼──────────────────────────────────────┤
 * │ BONUS    │ Encadenamiento correcto               │
 * │          │ Comentario explicando cada paso       │
 * └──────────┴──────────────────────────────────────┘
 *
 * Podés usar IA para generar el primer borrador.
 * Debés poder explicar CADA LÍNEA que entregás.
 */
