var calculadora = {

    Medida: 0,
    resultado: 0,

    milimetros: function(){
        this.resultado = this.operando1 * 1000;
        document.getElementById("resultado").innerText = this.resultado + " mm";
    },

    metros: function(){
        this.resultado = this.operando1;
        document.getElementById("resultado").innerText = this.resultado + " m";
    },

    centimetros: function(){
        this.resultado = this.operando1 * 100;
        document.getElementById("resultado").innerText = this.resultado + " cm";
    }
}

function calcular(){

    calculadora.operando1 = parseFloat(document.getElementById("operando1").value);
    calculadora.operador = document.getElementById("operador").value;

    if(isNaN(calculadora.operando1)){
        alert("Ingresa una cantidad");
    }
    else if(calculadora.operador == "milimetros"){
        calculadora.milimetros();
    }
    else if(calculadora.operador == "metros"){
        calculadora.metros();
    }
    else if(calculadora.operador == "centimetros"){
        calculadora.centimetros();
    }

}