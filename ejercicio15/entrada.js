const usuario = { nombre: "Juan", correo: "juan@mail.com", rol: "admin" };

        localStorage.setItem("usuario", JSON.stringify(usuario));

        const usuarioRecuperado = JSON.parse(localStorage.getItem("usuario"));
        document.getElementById("mostrar").textContent = "Usuario: " + usuarioRecuperado.nombre;