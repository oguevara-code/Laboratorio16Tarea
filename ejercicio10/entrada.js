const box = document.getElementById("box");

        document.getElementById("moverBtn").addEventListener("click", () => {
            box.classList.add("mover");
        });

        document.getElementById("reiniciarBtn").addEventListener("click", () => {
            box.classList.remove("mover");
        });