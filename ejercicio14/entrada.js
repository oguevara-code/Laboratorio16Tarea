const productos = [
            { nombre: "Laptop", precio: 3500 },
            { nombre: "Mouse", precio: 80 },
            { nombre: "Teclado", precio: 150 }
        ];

        const productosJSON = JSON.stringify(productos);

        const productosObjeto = JSON.parse(productosJSON);

        const lista = document.getElementById("lista");

        productosObjeto.forEach(p => {
            const li = document.createElement("li");
            li.textContent = p.nombre;
            lista.appendChild(li);
        });