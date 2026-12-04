function selectvillano(){
    var villano = document.formulario.villanos.value;
    var mensaje;
    var info;
    var img = document.getElementById("imgVillano");

    if(villano == "ManBat" || villano == "Clay face"){
        mensaje = "Elegiste un villano de clase media";
    } else {
        mensaje = "Elegiste un villano de clase alta, femenino";
    }

    if(villano == "ManBat"){
        info = "Kirk Langstrom, científico transformado en murciélago humano.";
        img.src = "img/ManBat.png";
    } else if(villano == "Poison Ivy"){
        info = "Pamela Isley, botánica y ecoterrorista con control sobre las plantas.";
        img.src = "img/Poison.png";
    } else {
        info = "Basil Karlo, actor con la habilidad de cambiar de forma y tamaño.";
        img.src = "img/clay.png";
    }

    img.style.display = "block";
    document.getElementById("saludar").innerHTML = mensaje;
    document.getElementById("infoVillano").innerHTML = info;
}

function realizarCalculo() {

    var n1 = parseFloat(document.getElementById("n1").value);
    var n2 = parseFloat(document.getElementById("n2").value);
    var operador = document.getElementById("operador").value;
    var resultado;

    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("resultado").innerHTML = "Ingresa dos números válidos";
        return;
    }

    if (operador == "suma") {
        resultado = n1 + n2;
    }
    else if (operador == "resta") {
        resultado = n1 - n2;
    }
    else if (operador == "division") {
        if (n2 == 0) {
            document.getElementById("resultado").innerHTML = "No se puede dividir entre cero";
            return;
        }
        resultado = n1 / n2;
    }
    else if (operador == "multiplacion") { 
        resultado = n1 * n2;
    }
    else if (operador == "modulo") {
        if (n2 == 0) {
            document.getElementById("resultado").innerHTML = "No se puede calcular módulo entre cero";
            return;
        }
        resultado = n1 % n2;
    }

    document.getElementById("resultado").innerHTML = "El resultado es: " + resultado;
}