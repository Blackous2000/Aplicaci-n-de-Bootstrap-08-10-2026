var listaEventos = [];

function guardarEvento() {

    var dia = document.getElementById("dia").value;
    var hora = document.getElementById("hora").value;
    var evento = document.getElementById("evento").value;
    var descripcion = document.getElementById("descripcion").value;

    if (dia == "" || hora == "" || evento == "" || descripcion == "") {
        alert("Completa todos los campos");
    } else {

        var nuevoEvento = {
            dia: dia,
            hora: hora,
            evento: evento,
            descripcion: descripcion
        };

        listaEventos.push(nuevoEvento);

        mostrarEventos();

        document.getElementById("dia").value = "";
        document.getElementById("hora").value = "";
        document.getElementById("evento").value = "";
        document.getElementById("descripcion").value = "";

    }

}

function mostrarEventos() {

    var contenido = "";

    for (var i = 0; i < listaEventos.length; i++) {

        contenido += "<tr>";
        contenido += "<td>" + listaEventos[i].dia + "</td>";
        contenido += "<td>" + listaEventos[i].hora + "</td>";
        contenido += "<td>" + listaEventos[i].evento + "</td>";
        contenido += "<td>" + listaEventos[i].descripcion + "</td>";
        contenido += "</tr>";

    }

    document.getElementById("tablaEventos").innerHTML = contenido;

}
