var cineasta = {
    nombre: 'Wes',
    apellido: 'Anderson',
    edad: '56',
    imagen: 'img/Wes.jpg'
};
// Creación de nodos del DOM
var lista = document.getElementById("lista");

var nodoli = document.createElement("li");
var contenido = document.createTextNode("Nombre: " + cineasta.nombre);
nodoli.appendChild(contenido);
lista.appendChild(nodoli);

var nodoli = document.createElement("li");
var contenido = document.createTextNode("Apellido: " + cineasta.apellido);
nodoli.appendChild(contenido);
lista.appendChild(nodoli);

var nodoli = document.createElement("li");
var contenido = document.createTextNode("Edad: " + cineasta.edad);
nodoli.appendChild(contenido);
lista.appendChild(nodoli);


var titulo = document.getElementById("titulo");
var contenidoT = document.createTextNode(cineasta.nombre + " " + cineasta.apellido);
titulo.appendChild(contenidoT);

var foto = document.getElementById("foto");
foto.setAttribute('src', cineasta.imagen);