const form = document.getElementById("formPerfil");
        const perfilDiv = document.getElementById("perfilGuardado");

        // 1. Verificar si ya hay un perfil guardado al cargar la página
        const perfilJSON = localStorage.getItem("perfil");
        if (perfilJSON) {
            mostrarPerfil(JSON.parse(perfilJSON)); // Conversión JSON -> objeto
        }

        // 2. Guardar los datos al enviar el formulario
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const perfil = {
                nombre: document.getElementById("nombre").value,
                edad: document.getElementById("edad").value,
                pais: document.getElementById("pais").value
            };

            // Guardar como JSON
            localStorage.setItem("perfil", JSON.stringify(perfil));

            // Mostrar en pantalla
            mostrarPerfil(perfil);
        });

        // 3. Función para mostrar el perfil en pantalla
        function mostrarPerfil(perfil) {
            perfilDiv.innerHTML = `
                <h3>Perfil Guardado</h3>
                <p><strong>Nombre:</strong> ${perfil.nombre}</p>
                <p><strong>Edad:</strong> ${perfil.edad}</p>
                <p><strong>País:</strong> ${perfil.pais}</p>
            `;
        }