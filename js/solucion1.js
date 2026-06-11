const btnCalcular = document.getElementById("btn_promedio");
const respuesta = document.getElementById("respuesta_promedio");

btnCalcular.addEventListener("click", () => {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let n3 = parseFloat(document.getElementById("num3").value);
    
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        alert("Por favor, ingrese los tres números.");
        return;
    }
    
    // Calcular el promedio de los 3 datos
    let promedio = (n1 + n2 + n3) / 3;
    
    // .toFixed(2) es para que solo muestre 2 decimales si da un número largo
    respuesta.innerHTML = "El promedio es: " + promedio.toFixed(2);
});