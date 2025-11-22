const productos = [
            { nombre: "Laptop", precio: 3500 },
            { nombre: "Mouse", precio: 80 },
        ];

        document.getElementById("generar").addEventListener("click", () => {
            const contenedor = document.getElementById("contenedor");
            contenedor.innerHTML = "";

            const tabla = document.createElement("table");
            tabla.border = "1";

            const header = document.createElement("tr");
            const thNombre = document.createElement("th");
            const thPrecio = document.createElement("th");

            thNombre.textContent = "Nombre";
            thPrecio.textContent = "Precio";

            header.appendChild(thNombre);
            header.appendChild(thPrecio);
            tabla.appendChild(header);

            productos.forEach(p => {
                const fila = document.createElement("tr");

                const tdNombre = document.createElement("td");
                const tdPrecio = document.createElement("td");

                tdNombre.textContent = p.nombre;
                tdPrecio.textContent = p.precio;

                fila.appendChild(tdNombre);
                fila.appendChild(tdPrecio);
                tabla.appendChild(fila);
            });

            contenedor.appendChild(tabla);
        });