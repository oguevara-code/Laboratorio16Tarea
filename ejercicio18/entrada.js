document.getElementById("guardarBtn").onclick = () => {
    const nombre = document.getElementById("nombre").value.trim();

    if (nombre === "") {
        alert("Ingrese su nombre");
        return;
    }

    const usuario = { nombre: nombre };
    console.log(JSON.stringify(usuario));
};