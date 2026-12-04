
var calculadora= {
    operando1 : 0,
    operando2: 0,
    operador: 0,
    resultado: 0,

    suma: function(){
        this.resultado = this.operando1 + this.operando2;
        document.getElementById("resultado").innerText = this.resultado;
    },

    resta: function(){
        this.resultado = this.operando1 - this.operando2;
        document.getElementById("resultado").innerText = this.resultado;
    },

    multiplicacion: function(){
        this.resultado = this.operando1 * this.operando2;
        document.getElementById("resultado").innerText = this.resultado;
    },

    division: function(){
        this.resultado = this.operando1 / this.operando2;
        document.getElementById("resultado").innerText = this.resultado;
    }
}

function calcular(){
    calculadora.operando1 = parseInt(document.getElementById("operando1").value);
    calculadora.operando2 = parseInt(document.getElementById("operando2").value);
    calculadora.operador = parseInt(document.getElementById("operador").value);

    switch (calculadora.operador) {
        case 1:
            calculadora.suma();
            break;

        case 2:
            calculadora.resta();
            break;

        case 3:
            calculadora.multiplicacion();
            break;

        case 4:
            calculadora.division();
            break;

        default:
            break;
    }
}
