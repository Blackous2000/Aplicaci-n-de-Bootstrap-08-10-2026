var pedido = {
    Cliente: '',
    productos: [],
    PrecioUnitario: 65,
    descuentoPorcentaje: 0,
    subtotal: 0,
    ahorro: 0,
    totalPagar: 0,

    calcularTotal: function() {

        this.subtotal = this.productos.length * this.PrecioUnitario;

        this.ahorro = this.subtotal * this.descuentoPorcentaje;

        this.totalPagar = this.subtotal - this.ahorro;

    }
};

function agregarBebida() {

    var bebidaSeleccionada = document.getElementById("bebida").value;

    pedido.productos.push(bebidaSeleccionada);

    var listaB = document.getElementById("listaBebidas");

    var bebidaLi = document.createElement("li");

    bebidaLi.innerText = bebidaSeleccionada;

    listaB.appendChild(bebidaLi);

}

function procesarEnviar() {

    pedido.Cliente = document.getElementById("cliente").value;

    if (pedido.Cliente == "") {
        alert("Ingresa el nombre del cliente");
        return;
    }

    if (pedido.productos.length == 0) {
        alert("Agrega por lo menos una bebida");
        return;
    }

    pedido.descuentoPorcentaje = parseFloat(document.getElementById("descuento").value);

    pedido.calcularTotal();

    localStorage.setItem("datosPedido", JSON.stringify(pedido));

    window.open("ticket.html", "_blank");

}