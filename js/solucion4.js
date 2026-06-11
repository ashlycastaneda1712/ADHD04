const btnCalcular = document.getElementById("btn_mayor_menor");
const respuesta = document.getElementById("respuesta_mayor_menor");

btnCalcular.addEventListener("click", () => {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let n3 = parseFloat(document.getElementById("num3").value);
    
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        alert("Por favor, llene los tres campos.");
        return;
    }
    
    let mayor = Math.max(n1, n2, n3);
    let menor = Math.min(n1, n2, n3);
    
    respuesta.innerHTML = "El mayor es: " + mayor + " <br> El menor es: " + menor;
});