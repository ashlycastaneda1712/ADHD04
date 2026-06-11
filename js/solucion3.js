const inputNumero = document.getElementById("numero");
const btnCalcular = document.getElementById("btn_par_impar");
const respuesta = document.getElementById("respuesta_par_impar");

btnCalcular.addEventListener("click", () => {
    let numero = parseInt(inputNumero.value);
    
    if (isNaN(numero)) {
        alert("Por favor, ingrese un número.");
        return;
    }
    
    if (numero % 2 === 0) {
        respuesta.innerHTML = "El número " + numero + " es PAR.";
    } else {
        respuesta.innerHTML = "El número " + numero + " es IMPAR.";
    }
});