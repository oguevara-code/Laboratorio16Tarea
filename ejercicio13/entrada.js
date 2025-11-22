const cadenaJSON = '{"nombre":"Omar","edad":18,"ciudad":"Arequipa"}';

const persona = JSON.parse(cadenaJSON);

document.getElementById("resultado").textContent = "Nombre: " + persona.nombre;