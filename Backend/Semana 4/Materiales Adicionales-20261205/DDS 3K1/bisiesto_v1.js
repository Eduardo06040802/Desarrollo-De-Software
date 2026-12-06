const readline = require("readline");

function esBisiesto(anio) {
  return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresá un año: ", function (entrada) {
  if (entrada.trim() === "") {
    console.log("No ingresaste ningún valor");
    rl.close();
    return;
  }

  let anio = Number(entrada);

  if (isNaN(anio)) {
    console.log("La entrada no es un número válido");
  } else {
    console.log(`${anio} ${esBisiesto(anio) ? "es bisiesto" : "no es bisiesto"}`);
  }

  rl.close();
});