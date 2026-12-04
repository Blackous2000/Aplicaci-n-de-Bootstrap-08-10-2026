/*
alert("Mensaje desde un archivo externo");
var n = prompt("Captura tu nombre");
var ed = prompt("Dame tu edad");
var mensaje = ("Tu nombre es " + n + " Tu edad es: " + ed);
//alert(mensaje);
document.getElementById("imprimir").innerHTML = mensaje;
var n1 = prompt("Captura un Numero");
var n1I = parseInt(n1);
var n2 = prompt("Captura otro numero");
var n2I = parseInt(n2);
var mensaje2 = ("El residuo de los numeros es: " + n1I%n2I);
document.getElementById("modulo").innerHTML = mensaje2; 
document.getElementById("texto").innerHTML = "Lorem";
*/
document.getElementById("img").src="img/Baymax.png";
document.getElementById("informacion").innerHTML = "Texto por color en Js";
document.getElementById("informacion").style.color="#287A74"; //Cambiar el color usando atributo style
document.getElementById("pie").style.backgroundColor="#4D8DBA";
document.getElementById("pie").style.border="5px dotted #AEEED3";
document.getElementById("pie").style.fontWeight ="bolder";
document.getElementById("pie").style.fontFamily='"Bitcount Ink", system-ui';

var hora = new Date().getHours();
var saludo;
if(hora>18){
    saludo = "Buenas noches";
}
else{
    saludo= "Buen dia";
}
document.getElementById("saludo").innerHTML = saludo;

var soltero = true;
if(soltero == false){
    document.getElementById("estatus").innerHTML = '<h3 class="text-danger"> No soy soltero </h3>';
}
else{
    document.getElementById("estatus").innerHTML = '<h3 class="text-success">Si soy soltero</h3>';
}

var nombre=prompt("¿Eres Carlos o Maria?");
if(nombre != null){
    var np=nombre.toUpperCase();
    alert(np);
    if(np=="CARLOS" || np=="MARIA"){
        document.getElementById("resultadoN").innerHTML = 'Si te conozco ' + np;
    }else{
        document.getElementById("resultadoN").innerHTML = 'No te conozco ' + np;
    }
}