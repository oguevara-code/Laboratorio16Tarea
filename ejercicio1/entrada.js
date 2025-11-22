const boton = document.getElementById("boton");
const parrafo = document.getElementById("parrafo");

boton.addEventListener("click", function() {
    parrafo.textContent = "Texto cambiado";
});