let vector = [10, 20, 30, 40, 50];
var cadena = '';
 
vector.forEach(function (numero) {
    cadena += '<div style="background-color: green; color: white; width: 20%; text-align: center; border: #97d7ff 5px solid;">' + numero + '</div>';
    console.log(numero);
});
 
document.getElementById("imprimir").innerHTML = cadena;
function fechas(){
 let dias = new Array(7);
 dias[0]="Domingo";
 dias[1]="Lunes";
 dias[2]="Martes";
 dias[3]="Miercoles";
 dias[4]="Jueves";
 dias[5]="Viernes";
 dias[6]="Sabado";
 var d =  document.getElementById("dia").value;
 document.getElementById("impdias").innerHTML = dias[d-1];
 
let meses = new Array(12);
meses[0]="Enero";
meses[1]="Febrero";
meses[2]="Marzo";
meses[3]="Abril";
meses[4]="Mayo";
meses[5]="Junio";
meses[6]="Julio";
meses[7]="Agosto";
meses[8]="Septiembre";
meses[9]="Octubre";
meses[10]="Noviembre";
meses[11]="Diciembre";
var m = document.getElementById("mes").value;
document.getElementById("impmes").innerHTML = meses[m-1];
}
function cargar(){
    sueldos = new Array(5);
    for(let i= 0; i<sueldos.length; i++){
        let valor = prompt("Captura un numero");
        sueldos[i] = parseFloat(valor);
        console.log(sueldos[i]);
    }
}
function mostrar(){
    let valorS = "Sueldos: " + '<br>';
    for(let j = 0; j<sueldos.length; j++){
        valorS  += sueldos[j] + '<br>';
    }
    document.getElementById("impsueldos").innerHTML = valorS;
}
function recorridoForin(){
    let vector = [20,40,60,80,100];
    var cadena = '';
    for(let indice in vector){
        cadena += '<div style="background-color: green; color: white; width: 20%; text-align: center; border: #97d7ff 5px solid;">  Indice: ' + indice + '= valor: '+vector[indice]+'</div>';
    }
    document.getElementById("impForin").innerHTML = cadena;
}
 
var cortar = function(){
    var cadena = '';
    var numeros = [2,4,6,8,10];
    for(let indice in numeros){
        cadena +='<div style="background-color:#086288; color:#FFeC4; width:20%; text-align:center; border:#97d7ff 5px solid;"> Indice: '+indice+'=Valor: ' +numeros[indice]+ '</div>';
    }
    document.getElementById("impCompleto").innerHTML= cadena;
    numeros.splice(1,3);
    var cadena2 = '';
    for(let indice in numeros){
        cadena2 +='<div style="background-color:#086288; color:#FFeC4; width:20%; text-align:center; border:#97d7ff 5px solid;"> Indice: '+indice+'=Valor: ' +numeros[indice]+ '</div>';
    }
    document.getElementById("impCortado").innerHTML= '<h3>Arreglo cortado</h3>';
    document.getElementById("impCortado").innerHTML+= cadena2;
}
 
var poner = function(){
    const verduras=["Brococoli", "Zanahoria", "Espinaca", "Calabaza", "Chayote"];
    verduras.push("Coliflor");
    var cuenta = verduras.length;
    console.log(cuenta);
    verduras.push("Papas", "Repollo", "Lechuga");
 
    cadena='';
    verduras.pop();
   verduras.forEach(function (verdura) {
    cadena += '<div style="background-color: green; color: white; width: 20%; text-align: center; border: #97d7ff 5px solid;">' + verdura + '</div>';
    console.log(verdura);
});
    document.getElementById("impVerduras").innerHTML = cadena;
}
function arreglo_random(){
    let limite = 10;
    arreglo = new Array(10);
    suma = 0;
    cadenaR = '';
    for(let i=0; i<10 ; i++){
        let numero = parseInt(Math.random()*limite);
        arreglo[i] = numero;
        suma+= numero;
        cadenaR+= '<div style="background-color: green; color: white; width: 20%; text-align: center; border: #97d7ff 5px solid;">'+arreglo[i]+'</div>'
    }
    document.getElementById("impRandom").innerHTML = cadenaR;
    document.getElementById("impSuma").innerText = suma;

    let min = Math.min(...arreglo);
    let max = Math.max(...arreglo);

    alert("Minimo: " + min);
    alert("Maximo: " + max);
    document.getElementById("impSuma").innerText = "La suma es: " + suma;
}

let arregloB;

function bidimensional_definicion() {
    arregloB = new Array(3);

    for (let i = 0; i < 3; i++) {
        arregloB[i] = new Array(4);
    }

    llenado_arregloB();
}

function llenado_arregloB() {
    let limite = 100;

    for (let i = 0; i < arregloB.length; i++) {
        for (let j = 0; j < arregloB[i].length; j++) {
            arregloB[i][j] = parseInt(Math.random() * limite);
        }
    }

    imprimir_arregloB();
}

function imprimir_arregloB() {
    let cadenaB = '';

    for (let i = 0; i < arregloB.length; i++) {
        for (let j = 0; j < arregloB[i].length; j++) {
            cadenaB += '<div>' + arregloB[i][j] + '</div>';
        }
    }

    document.getElementById("impB").innerHTML = cadenaB;
}
