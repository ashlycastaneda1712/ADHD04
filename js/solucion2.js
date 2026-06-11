const inputBase = document.getElementById("base");
const inputAltura = document.getElementById("altura");
const btnCalcular = document.getElementById("btn_calcular_triangulo");
const respuesta = document.getElementById("respuesta_triangulo");

btnCalcular.addEventListener("click", () => {
    let base = parseFloat(inputBase.value);
    let altura = parseFloat(inputAltura.value);
    
    if (isNaN(base) || isNaN(altura)) {
        alert("Por favor, ingrese ambos valores.");
        return;
    }
    
    let area = (base * altura) / 2;
    respuesta.innerHTML = "El área del triángulo es: " + area;
});