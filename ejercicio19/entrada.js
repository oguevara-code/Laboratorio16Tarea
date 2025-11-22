const tareasJSON = `
        [
            {"titulo": "Estudiar JavaScript", "completada": true},
            {"titulo": "Hacer ejercicios de HTML", "completada": false},
            {"titulo": "Leer documentación de CSS", "completada": true}
        ]`;

        const tareas = JSON.parse(tareasJSON);

        const lista = document.getElementById("listaTareas");

        tareas.forEach(tarea => {
            const li = document.createElement("li");
            li.textContent = tarea.titulo;
            li.style.color = tarea.completada ? "green" : "red";
            lista.appendChild(li);
        });