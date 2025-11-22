const librosJSON = `
        [
            { "titulo": "Luna de pluton", "autor": "Dross" },
            { "titulo": "La ciudad y los perros", "autor": "Mario Vargas Llosa" }
        ]`;

        const libros = JSON.parse(librosJSON);
        const tabla = document.getElementById("tabla");

        tabla.innerHTML = "<tr><th>Título</th><th>Autor</th></tr>";

        libros.forEach(libro => {
            tabla.innerHTML += `<tr><td>${libro.titulo}</td><td>${libro.autor}</td></tr>`;
        });