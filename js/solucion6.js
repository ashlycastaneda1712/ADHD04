const btnCalcular = document.getElementById("btn_invertir");
const respuesta = document.getElementById("respuesta_invertir");

btnCalcular.addEventListener("click", () => {
    let texto = document.getElementById("textoInput").value;
    
    if (texto.trim() === "") {
        alert("Por favor, ingrese un texto.");
        return;
    }
    
    let textoInvertido = texto.split("").reverse().join("");
    respuesta.innerHTML = "Texto invertido: " + textoInvertido;
});