function esBisiesto(anio) {
  if ((anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0) {
    return true;
  } else {
    return false;
  }
}

let entrada = "2026";
let anio = Number(entrada);

if (isNaN(anio)) {
  console.log("La entrada no es un número válido");
} else {
  console.log(
    `${anio} ${esBisiesto(anio) ? "es un año bisiesto" : "no es un año bisiesto"}`
  );
}