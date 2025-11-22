const nombreInput = document.querySelector("#nombre");
        const edadInput = document.querySelector("#edad");
        const tabla = document.querySelector("#tabla-usuarios");
        let editando = null; 

        document.querySelector("#agregarBtn").addEventListener("click", () => {
            const nombre = nombreInput.value.trim();
            const edad = edadInput.value.trim();

            if (nombre === "" || edad === "") {
                alert("Complete ambos campos.");
                return;
            }

            if (editando) {
                editando.querySelector(".nombre").textContent = nombre;
                editando.querySelector(".edad").textContent = edad;
                editando = null;
            } else {
                const tr = document.createElement("tr");

                tr.innerHTML = `
                    <td class="nombre">${nombre}</td>
                    <td class="edad">${edad}</td>
                    <td>
                        <button data-accion="editar">Editar</button>
                        <button data-accion="eliminar">Eliminar</button>
                    </td>
                `;

                tabla.appendChild(tr);
            }

            nombreInput.value = "";
            edadInput.value = "";
        });

        tabla.addEventListener("click", (event) => {
            if (event.target.tagName === "BUTTON") {
                const accion = event.target.dataset.accion;
                const fila = event.target.parentElement.parentElement;

                if (accion === "eliminar") {
                    fila.remove();
                }

                if (accion === "editar") {
                    nombreInput.value = fila.querySelector(".nombre").textContent;
                    edadInput.value = fila.querySelector(".edad").textContent;
                    editando = fila;
                }
            }
        });