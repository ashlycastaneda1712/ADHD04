const btnCalcular = document.getElementById("btn_primo");
const respuesta = document.getElementById("respuesta_primo");

btnCalcular.addEventListener("click", () => {
    let numero = parseInt(document.getElementById("numeroPrimo").value);
    
    if (isNaN(numero) || numero <= 1) {
        respuesta.innerHTML = "No es primo (debe ser mayor a 1).";
        return;
    }
    
    let esPrimo = true;
    for (let i = 2; i <= Math.sqrt(numero); i++) {
        if (numero % i === 0) {
            esPrimo = false;
            break;
        }
    }
    
    if (esPrimo) {
        respuesta.innerHTML = numero + " es un número primo.";
    } else {
        respuesta.innerHTML = numero + " NO es un número primo.";
    }
});