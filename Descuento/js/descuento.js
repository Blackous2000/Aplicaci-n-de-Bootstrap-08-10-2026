function calcular() {

    let cantidad = Number(document.getElementById("cantidad").value);
    let precio = Number(document.getElementById("precio").value);

    if (cantidad <= 0 || precio <= 0) {
        document.getElementById("resultado").innerHTML =
            "Ingresa datos válidos";
        return;
    }

    let total = cantidad * precio;
    let descuento = 0;

    if (cantidad > 10) {
        descuento = total * 0.35;
    }

    let totalPagar = total - descuento;

    document.getElementById("resultado").innerHTML =
        "Subtotal: $" + total.toFixed(2) +
        "<br>Descuento: $" + descuento.toFixed(2) +
        "<br><strong>Total a pagar: $" +
        totalPagar.toFixed(2) + "</strong>";
}
