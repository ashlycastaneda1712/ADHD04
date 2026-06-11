const btnCalcular = document.getElementById("btn_vocales");
const respuesta = document.getElementById("respuesta_vocales");

btnCalcular.addEventListener("click", () => {
    let texto = document.getElementById("textoVocales").value.toLowerCase();
    
    if (texto.trim() === "") {
        alert("Por favor, ingrese un texto.");
        return;
    }
    
    let contador = 0;
    let vocales = "aeiouáéíóúü";
    
    for (let i = 0; i < texto.length; i++) {
        if (vocales.includes(texto[i])) {
            contador++;
        }
    }
    
    respuesta.innerHTML = "Total de vocales: " + contador;
});