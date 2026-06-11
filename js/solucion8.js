const btnCalcular = document.getElementById("btn_perfecto");
const respuesta = document.getElementById("respuesta_perfecto");

btnCalcular.addEventListener("click", () => {
    let numero = parseInt(document.getElementById("numeroPerfecto").value);
    
    if (isNaN(numero) || numero <= 0) {
        alert("Por favor, ingrese un número positivo.");
        return;
    }
    
    let suma = 0;
    for (let i = 1; i < numero; i++) {
        if (numero % i === 0) {
            suma += i;
        }
    }
    
    if (suma === numero) {
        respuesta.innerHTML = numero + " es un número perfecto. ✨";
    } else {
        respuesta.innerHTML = numero + " NO es un número perfecto.";
    }
});