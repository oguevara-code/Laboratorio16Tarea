const form = document.getElementById("formulario");

        form.addEventListener("submit", function(event) {
            event.preventDefault();

            document.querySelectorAll("span").forEach(span => span.remove());

            validarCampo("nombre");
            validarCampo("correo");
        });

        function validarCampo(id) {
            const input = document.getElementById(id);
            if (input.value.trim() === "") {
                const mensaje = document.createElement("span");
                mensaje.textContent = "Este campo es obligatorio";
                mensaje.style.color = "red";
                input.insertAdjacentElement("afterend", mensaje);
            }
        }