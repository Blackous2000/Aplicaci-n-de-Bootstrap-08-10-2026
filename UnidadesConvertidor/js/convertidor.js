function convertir() {

    let cantidad = parseFloat(document.getElementById("cantidad").value);
    let unidad = document.getElementById("unidad").value;
    let resultado;

    if (isNaN(cantidad)) {
        resultado = "Ingresa un número";
    }
    else if (unidad == "metros") {
        resultado = cantidad + " metros";
    }
    else if (unidad == "centimetros") {
        resultado = (cantidad * 100) + " centímetros";
    }
    else if (unidad == "millas") {
        resultado = (cantidad / 1609.344).toFixed(4) + " millas";
    }

    document.getElementById("resultado").innerHTML = resultado;
}

