function esBisiesto(anio) {
    let resultado = false;
    if (anio % 4 === 0) {
        if (anio % 100 === 0) {
            if (anio % 400 === 0) {
                resultado = true;
            }
            else {
                resultado = false;
            }
        }
        else {
            resultado = true;
        }
    }
    return resultado;
}

function main() {
    let anio = process.argv[2];
    console.log(`El año ${anio} ${esBisiesto(anio) ? " " : " no "} es bisiesto`);
}

main();