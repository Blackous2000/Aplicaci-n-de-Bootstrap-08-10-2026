window.onload = function() {

    var datosGuardados = localStorage.getItem("datosPedido");

    var pedidoRecuperado = JSON.parse(datosGuardados);

    if (!pedidoRecuperado) {
        alert("No se encontraron datos del pedido");
        return;
    }

    document.getElementById("salidaCliente").innerText = pedidoRecuperado.Cliente;

    document.getElementById("salidaSubtotal").innerText =
        "$" + pedidoRecuperado.subtotal.toFixed(2);

    document.getElementById("salidaDescuento").innerText =
        "-$" + pedidoRecuperado.ahorro.toFixed(2);

    document.getElementById("salidaTotal").innerText =
        "$" + pedidoRecuperado.totalPagar.toFixed(2);

    var listaB = document.getElementById("salidaListaProductos");

    listaB.innerHTML = '';

    for (let i = 0; i < pedidoRecuperado.productos.length; i++) {

        var bebidaLi = document.createElement("li");

        bebidaLi.innerText = pedidoRecuperado.productos[i] + " - $65.00";

        listaB.appendChild(bebidaLi);

    }

};