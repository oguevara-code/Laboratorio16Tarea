const input = document.getElementById("texto");
        const lista = document.getElementById("lista");

        document.getElementById("agregar").addEventListener("click", () => {
            const texto = input.value.trim();

            if (texto !== "") {
                const li = document.createElement("li");
                li.textContent = texto;
                lista.appendChild(li);
                input.value = ""; 
                input.focus();    
            } else {
                alert("Por favor, ingresa un texto.");
            }
        });

        document.getElementById("eliminar").addEventListener("click", () => {
            if (lista.lastChild) {
                lista.removeChild(lista.lastChild);
            } else {
                alert("La lista está vacía.");
            }
        });