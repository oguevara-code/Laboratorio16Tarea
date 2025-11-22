const imagenPrincipal = document.querySelector("#imagen-principal img");
        const miniaturas = document.querySelectorAll(".miniatura");

        miniaturas.forEach(mini => {
            mini.addEventListener("click", () => {
                imagenPrincipal.src = mini.src; 
            });
        });