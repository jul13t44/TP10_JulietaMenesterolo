function registrarProducto() {

    let nombre = document.getElementById("nombre").value;
    let precio = document.getElementById("precio").value;

    if (nombre.trim() === "") {
        alert("Debe ingresar el nombre del producto.");
        return;
    }

    console.log("Producto: " + nombre);
    console.log("Precio: $" + precio);

    document.getElementById("resultado").style.display = "block";

    document.getElementById("textoNombre").innerHTML =
        "<strong>Producto:</strong> " + nombre;

    document.getElementById("textoPrecio").innerHTML =
        "<strong>Precio:</strong> $" + precio;
}

function limpiar() {

    document.getElementById("textoNombre").innerHTML = "";
    document.getElementById("textoPrecio").innerHTML = "";

    document.getElementById("resultado").style.display = "none";
}

function cambiarPagina(pagina) {
    window.location.href = pagina;
}