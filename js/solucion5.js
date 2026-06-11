const btnCalcular = document.getElementById("btn_potencia");
const respuesta = document.getElementById("respuesta_potencia");

btnCalcular.addEventListener("click", () => {
    let base = parseFloat(document.getElementById("base").value);
    let exponente = parseFloat(document.getElementById("exponente").value);
    
    if (isNaN(base) || isNaN(exponente)) {
        alert("Por favor, llene ambos campos.");
        return;
    }
    
    let resultado = Math.pow(base, exponente);
    respuesta.innerHTML = base + " elevado a la " + exponente + " es: " + resultado;
});