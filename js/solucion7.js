const btnCalcular = document.getElementById("btn_factorial");
const respuesta = document.getElementById("respuesta_factorial");

btnCalcular.addEventListener("click", () => {
    let numero = parseInt(document.getElementById("numeroFactorial").value);
    
    if (isNaN(numero) || numero < 0) {
        alert("Por favor, ingrese un número entero positivo.");
        return;
    }
    
    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }
    respuesta.innerHTML = "El factorial de " + numero + " es: " + factorial;
});