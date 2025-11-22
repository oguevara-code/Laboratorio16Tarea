let productoJSON = '{"nombre":"Laptop","precio":3500}';

let producto = JSON.parse(productoJSON);
    producto.precio = 3200;

const productoActualizado = JSON.stringify(producto);
    console.log(productoActualizado);