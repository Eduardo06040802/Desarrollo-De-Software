let recuadro = function(frase) {
    let arrayFrase = frase.split(" ");
    let maxLongitud = 0;
    for (let i = 0; i < arrayFrase.length; i++) {
        if (arrayFrase[i].length > maxLongitud) {
            maxLongitud = arrayFrase[i].length;
        }
    }

    console.log("*".repeat(maxLongitud + 4));
    for (let i = 0; i < arrayFrase.length; i++) {
        console.log(`* ${arrayFrase[i].padEnd(maxLongitud, ' ')} *`);
    }
    console.log("*".repeat(maxLongitud + 4));
}


let main = function() {
    let frase = process.argv[2];
    if (frase){
        recuadro(frase);
    }
}

main();
