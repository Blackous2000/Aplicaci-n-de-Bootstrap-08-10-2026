function calcular() {

    let calculadora = {
        num1: parseFloat(document.getElementById("num1").value),
        num2: parseFloat(document.getElementById("num2").value),

        sumar: function() {
            return this.num1 + this.num2;
        },

        restar: function() {
            return this.num1 - this.num2;
        },

        multiplicar: function() {
            return this.num1 * this.num2;
        },

        dividir: function() {
            return this.num1 / this.num2;
        }
    };

    let resultado = "";

    resultado += "Suma: " + calculadora.sumar() + "<br>";
    resultado += "Resta: " + calculadora.restar() + "<br>";
    resultado += "Multiplicación: " + calculadora.multiplicar() + "<br>";

    if (calculadora.num2 != 0) {
        resultado += "División: " + calculadora.dividir();
    } else {
        resultado += "No se puede dividir entre cero";
    }

    document.getElementById("resultado").innerHTML = resultado;
}
