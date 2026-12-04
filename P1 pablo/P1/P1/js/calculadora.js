function calcular() {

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