let contador = 0;

function aumentar() {
    contador++;
    document.getElementById("valor").textContent = contador;
}
function disminuir() {
    if (contador > 0) {
        contador--;
        document.getElementById("valor").textContent = contador;
    } else {
        document.getElementById("mensaje").textContent = "No puede bajar de 0";
    }
}