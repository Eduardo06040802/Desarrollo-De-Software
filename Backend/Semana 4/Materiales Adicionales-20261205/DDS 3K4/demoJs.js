/**
 * =====================================================
 *   DEMO DE CLASE — JavaScript ES6: Fundamentos
 *   DDS · UTN FRC · Cátedra Desarrollo de Software
 * =====================================================
 *
 * Ejecutar con Node.js:
 *   node demo_clase06.js
 *
 * Este demo cubre los bloques teóricos de la clase:
 *   1. Variables, tipos y typeof
 *   2. Operadores: === vs == y valores falsy
 *   3. Estructuras de control
 *   4. Las cuatro formas de función
 *   5. Arrays: creación y métodos funcionales
 *   6. Objetos: literal y clase ES6
 *   7. JSON: stringify / parse
 * =====================================================
 */

// ─────────────────────────────────────────────────────
// 1. VARIABLES Y TIPOS
// ─────────────────────────────────────────────────────

console.log("\n══════════════════════════════════");
console.log("  1. VARIABLES Y TIPOS");
console.log("══════════════════════════════════");

// let → mutable, scope de bloque
let contador = 0;
contador++;
contador++;
console.log(`[let]   contador = ${contador}`);

// const → referencia inmutable
const GRAVEDAD = 9.8;
console.log(`[const] GRAVEDAD = ${GRAVEDAD} m/s²`);
// GRAVEDAD = 10; // → TypeError

// Tipado dinámico
let dato = 100;
console.log(`[tipado] dato = ${dato}  typeof → "${typeof dato}"`);
dato = "cien";
console.log(`[tipado] dato = "${dato}"  typeof → "${typeof dato}"`);

// typeof: los casos que sorprenden
console.log("\n--- typeof: casos trampa ---");
console.log(`typeof null       → "${typeof null}"    ⚠ bug de 1995`);
console.log(`typeof []         → "${typeof []}"    ⚠ usar Array.isArray()`);
console.log(`typeof function(){} → "${typeof function(){}}"`);
console.log(`Array.isArray([]) → ${Array.isArray([])}`);
console.log(`Array.isArray({}) → ${Array.isArray({})}`);

// NaN es el único valor no igual a sí mismo
const noEsNumero = NaN;
console.log(`\nNaN === NaN        → ${noEsNumero === noEsNumero}   ← siempre false`);
console.log(`Number.isNaN(NaN) → ${Number.isNaN(noEsNumero)}  ← usar esto`);

// Template literals
const producto = "notebook";
const precio = 1250.5;
console.log(`\n[template] El ${producto} cuesta $${precio.toFixed(2)}`);

// ─────────────────────────────────────────────────────
// 2. OPERADORES: === vs == y FALSY
// ─────────────────────────────────────────────────────

console.log("\n══════════════════════════════════");
console.log("  2. OPERADORES Y FALSY");
console.log("══════════════════════════════════");

// == hace coerción de tipo → evitar siempre
console.log("\n--- == con coerción (evitar!) ---");
console.log(`0 == false        → ${0 == false}   ← trampa`);
console.log(`"" == false       → ${"" == false}   ← trampa`);
console.log(`"0" == false      → ${"0" == false}   ← trampa`);
console.log(`null == undefined → ${null == undefined}   ← trampa`);

// === sin coerción → usar siempre
console.log("\n--- === sin coerción (usar siempre) ---");
console.log(`0 === false       → ${0 === false}`);
console.log(`"3" === 3         → ${"3" === 3}`);
console.log(`null === undefined→ ${null === undefined}`);

// Falsy: los 8 valores que evalúan false
console.log("\n--- Los 8 valores falsy ---");
const falsys = [false, 0, -0, 0n, "", null, undefined, NaN];
const labels = ["false", "0", "-0", "0n", '""', "null", "undefined", "NaN"];
falsys.forEach((v, i) => {
  console.log(`  Boolean(${labels[i].padEnd(10)}) → ${Boolean(v)}`);
});

// Truthy que suelen sorprender
console.log("\n--- Truthy que sorprenden ---");
console.log(`Boolean([])   → ${Boolean([])}   ← array vacío es truthy`);
console.log(`Boolean({})   → ${Boolean({})}   ← objeto vacío es truthy`);
console.log(`Boolean("0")  → ${Boolean("0")}   ← string "0" es truthy`);

// Operador ternario y nullish coalescing
const stock = 0;
const mensaje = stock > 0 ? `Hay ${stock} unidades` : "Sin stock";
console.log(`\n[ternario]  stock=0 → "${mensaje}"`);

const usuarioInput = null;
const alias = usuarioInput ?? "Invitado";
console.log(`[nullish]   input=null → alias="${alias}"`);

// ─────────────────────────────────────────────────────
// 3. ESTRUCTURAS DE CONTROL
// ─────────────────────────────────────────────────────

console.log("\n══════════════════════════════════");
console.log("  3. ESTRUCTURAS DE CONTROL");
console.log("══════════════════════════════════");

// switch vs if/else
function clasificarNota(nota) {
  // Se usa `switch (true)` (en lugar de `switch(nota)`) para poder evaluar condiciones de rango
  switch (true) {
    case nota >= 90: return "Sobresaliente";
    case nota >= 70: return "Aprobado";
    case nota >= 50: return "Regular";
    default:         return "Reprobado";
  }
}
[95, 75, 55, 30].forEach(n =>
  console.log(`  nota ${n} → ${clasificarNota(n)}`)
);

// for clásico vs for…of vs forEach
const meses = ["Ene", "Feb", "Mar", "Abr"];
console.log("\n[for clásico]  ");
for (let i = 0; i < meses.length; i++) console.log(meses[i] + " ");

console.log("\n[for...of]     ");
for (const mes of meses) console.log(mes + " ");

console.log("\n[forEach]      ");
meses.forEach(mes => console.log(mes + " "));
console.log();

// do…while
let intentos = 0;
do {
  intentos++;
} while (intentos < 3);
console.log(`\n[do-while]  intentos hasta llegar a 3: ${intentos}`);

// ─────────────────────────────────────────────────────
// 4. LAS CUATRO FORMAS DE FUNCIÓN
// ─────────────────────────────────────────────────────

console.log("\n══════════════════════════════════");
console.log("  4. FORMAS DE FUNCIÓN");
console.log("══════════════════════════════════");

// ── A. Declarada (hoisting: usable antes de definirse)
console.log("\n--- A. Declarada ---");
console.log(potencia(2, 8)); // Funciona por hoisting

function potencia(base, exp) {
  return base ** exp;
}

// Con parámetro default
function formatearPrecio(valor, moneda = "ARS") {
  return `${moneda} ${valor.toFixed(2)}`;
}
console.log(formatearPrecio(1500));
console.log(formatearPrecio(29.99, "USD"));

// Variadic con rest operator
function sumarTodo(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log(`sumarTodo(1,2,3,4,5) = ${sumarTodo(1, 2, 3, 4, 5)}`);

// ── B. Expresión anónima
console.log("\n--- B. Expresión anónima ---");
const calcularDescuento = function(precio, pct) {
  return precio * (1 - pct / 100);
};
console.log(`Descuento 20% sobre $1000 = $${calcularDescuento(1000, 20)}`);

// Las funciones son objetos: se asignan a variables
let operacion = calcularDescuento;
console.log(`Reasignada → $${operacion(500, 15).toFixed(2)}`);

// ── C. Arrow function
console.log("\n--- C. Arrow function ---");
// Return implícito con 1 expresión
const doblar = n => n * 2;
const esPar  = n => n % 2 === 0;
const clampar = (v, min, max) => Math.min(Math.max(v, min), max);

console.log(`doblar(7)          = ${doblar(7)}`);
console.log(`esPar(14)          = ${esPar(14)}`);

// limitarlo para que no se salga de ciertos límites
console.log(`clampar(150,0,100) = ${clampar(150, 0, 100)}`);

// Arrow con cuerpo completo
const dividirSeguro = (a, b) => {
  if (b === 0) { console.warn("División por cero"); return null; }
  return a / b;
};
console.log(`dividirSeguro(10,3) = ${dividirSeguro(10, 3).toFixed(4)}`);
dividirSeguro(5, 0);

// ── D. IIFE
console.log("\n--- D. IIFE ---");
const configApp = (function() {
  // Variables privadas al scope de esta función
  const VERSION = "1.0.0";
  const ENTORNO = "desarrollo";
  return { VERSION, ENTORNO };
})();
console.log(`App v${configApp.VERSION} · entorno: ${configApp.ENTORNO}`);

// ─────────────────────────────────────────────────────
// 5. ARRAYS: CREACIÓN Y MÉTODOS FUNCIONALES
// ─────────────────────────────────────────────────────

console.log("\n══════════════════════════════════");
console.log("  5. ARRAYS");
console.log("══════════════════════════════════");

// Creación
const temperaturas = [18, 22, 15, 30, 27, 19, 25];
const vacio = [];
vacio.push("a"); vacio.push("b"); vacio.push("c");


console.log("\n--- Creación ---");
console.log("temperaturas:", temperaturas);
console.log("vacio:",        vacio);

// Métodos de consulta básicos
console.log("\n--- Métodos de consulta ---");
console.log(`length:         ${temperaturas.length}`);
console.log(`includes(30):   ${temperaturas.includes(30)}`);
console.log(`indexOf(19):    ${temperaturas.indexOf(19)}`);
console.log(`join(" | "):    "${temperaturas.join(" | ")}"`);
console.log(`slice(2,5):     [${temperaturas.slice(2, 5)}]`);

// map → transforma
console.log("\n--- map: transformar ---");
const enFahrenheit = temperaturas.map(t => +(t * 9/5 + 32).toFixed(1));
console.log("°C:", temperaturas);
console.log("°F:", enFahrenheit);

// filter → seleccionar
console.log("\n--- filter: seleccionar ---");
const calurosos = temperaturas.filter(t => t >= 25);
console.log("Días calurosos (≥25°C):", calurosos);

// reduce → acumular
console.log("\n--- reduce: acumular ---");
const sumaTemp = temperaturas.reduce((acc, t) => acc + t, 0);
const promTemp = (sumaTemp / temperaturas.length).toFixed(1);
console.log(`Suma: ${sumaTemp}  Promedio: ${promTemp}°C`);



// find / findIndex 
console.log("\n--- find ---");
console.log(`Primer día >25°C:       ${temperaturas.find(t => t > 25)}°C`);
console.log(`Posición primer >25°C:  ${temperaturas.findIndex(t => t > 25)}`);


// Encadenamiento: días calurosos en °F, ordenados
console.log("\n--- Encadenamiento ---");
const calurososEnF = temperaturas
  .filter(t => t >= 25)                     // solo los calurosos
  .map(t => +(t * 9/5 + 32).toFixed(1))     // a Fahrenheit
  .sort((a, b) => a - b);                   // ordenados
console.log("Calurosos en °F (ordenados):", calurososEnF);

// ─────────────────────────────────────────────────────
// 6. OBJETOS: LITERAL Y CLASE ES6
// ─────────────────────────────────────────────────────

console.log("\n══════════════════════════════════");
console.log("  6. OBJETOS Y CLASES");
console.log("══════════════════════════════════");

// ── Objeto literal
console.log("\n--- Objeto literal ---");
const libro = {
  titulo: "Clean Code",
  autor: "Robert C. Martin",
  año: 2008,
  disponible: true,
  resumen() {
    return `"${this.titulo}" de ${this.autor} (${this.año})`;
  }
};
console.log(libro.resumen());
console.log(`Disponible: ${libro.disponible}`);
libro.paginas = 431; // agregar propiedad en runtime
console.log(`Páginas (agregado runtime): ${libro.paginas}`);
console.log(`Propiedad inexistente: ${libro.editorial}`); // undefined, no error

// Desestructuración de objeto
const { titulo, autor, año } = libro;
console.log(`Desestructurado: "${titulo}" — ${autor} — ${año}`);

// ── Clase ES6
console.log("\n--- Clase ES6 ---");
class Producto {
  constructor(nombre, precio, stock = 0) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock  = stock;
  }

  aplicarDescuento(pct) {
    this.precio = +(this.precio * (1 - pct / 100)).toFixed(2);
    return this; // permite encadenamiento de métodos
  }

  agregarStock(cantidad) {
    if (cantidad <= 0) { console.warn("Cantidad debe ser positiva"); return this; }
    this.stock += cantidad;
    return this;
  }

  estaDisponible() {
    return this.stock > 0;
  }

  toString() {
    return `${this.nombre} | $${this.precio} | stock: ${this.stock}`;
  }
}

const notebook = new Producto("Notebook X1", 1500, 5);
console.log(notebook.toString());

// Encadenamiento de métodos
notebook.aplicarDescuento(10).agregarStock(3);
console.log(`Después de descuento y restock: ${notebook.toString()}`);
console.log(`¿Disponible? ${notebook.estaDisponible()}`);

// Array de instancias y métodos funcionales
const catalogo = [
  new Producto("Mouse",    25,   100),
  new Producto("Teclado",  45,   50),
  new Producto("Monitor",  320,  0),
  new Producto("Webcam",   80,   30),
  new Producto("Auriculares", 60, 0),
];

const disponibles = catalogo.filter(p => p.estaDisponible());
console.log(`\nDisponibles (${disponibles.length}):`,
  disponibles.map(p => p.nombre).join(", "));

const masBarato = catalogo
  .filter(p => p.estaDisponible())
  .reduce((min, p) => p.precio < min.precio ? p : min);
console.log(`Más barato disponible: ${masBarato.nombre} $${masBarato.precio}`);

// ─────────────────────────────────────────────────────
// 7. JSON: STRINGIFY Y PARSE
// ─────────────────────────────────────────────────────

console.log("\n══════════════════════════════════");
console.log("  7. JSON");
console.log("══════════════════════════════════");

const config = {
  app: "DDS Demo",
  version: "1.0.0",
  debug: true,
  puertos: [3000, 3001],
  db: { host: "localhost", puerto: 5432 }
};

// objeto → string JSON
const jsonStr = JSON.stringify(config, null, 2);
console.log("\nJSON.stringify:");
console.log(jsonStr);

// string JSON → objeto
const recuperado = JSON.parse(jsonStr);
console.log(`\nJSON.parse → app: "${recuperado.app}"`);
console.log(`puertos:`, recuperado.db);

// Lo que JSON no puede serializar
const conFuncion = {
  nombre: "Test",
  fn: function() { return 42; },  // se pierde
  valor: undefined,               // se pierde
  simbolo: Symbol(),           // se pierde
};
console.log("\nJSON.stringify con función/undefined/symbol:");
console.log(JSON.stringify(conFuncion)); // → {"nombre":"Test"}

console.log("\n══════════════════════════════════");
console.log("  Demo completado ✓");
console.log("══════════════════════════════════\n");
