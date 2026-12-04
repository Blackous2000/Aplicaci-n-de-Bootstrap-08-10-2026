function calcular() {
            let sueldo = (document.getElementById("sueldo").value);
            let categoria = (document.getElementById("categoria").value);

            if (sueldo <= 0) {
                alert("Ingresa un sueldo válido");
                return;
            }

            let nombre = "";
            let porcentaje = 0;

            if (categoria == 1) {
                nombre = "Soporte";
                porcentaje = 0.30;
            } else if (categoria == 2) {
                nombre = "Gestión de proyectos";
                porcentaje = 0.25;
            } else if (categoria == 3) {
                nombre = "Programador Jr";
                porcentaje = 0.20;
            } else {
                nombre = "Programador Sr";
                porcentaje = 0.35;
            }

            let sueldoNuevo = sueldo + (sueldo * porcentaje);

            document.getElementById("tabla").innerHTML +=
                "<tr>" +
                "<td>" + nombre + "</td>" +
                "<td>$" + sueldo.toFixed(2) + "</td>" +
                "<td>$" + sueldoNuevo.toFixed(2) + "</td>" +
                "</tr>";
        }