var titulo=document.getElementById("titulo"); 
var contenido=document.createTextNode("Registro de autos"); 
titulo.appendChild(contenido); 

var auto={
    nombre: '',
    marca: '',
    color: '', 
    foto: ''
}
var ruta = '';

//Jquery para atrapar la ruta de una imagen que llego por el input type=file
$(document).on('change','input[type=file]',function(e){
    var TmpPath=URL.createObjectURL(e.target.files[0]);
    console.log(TmpPath);
    ruta=TmpPath;
});

function asignar() {
    auto.nombre = document.getElementById("nombre").value; 
    auto.marca = document.getElementById("marca").value;
    auto.color = document.getElementById("color").value;  
    auto.foto = ruta; 

    var caja = document.createElement("div");
    caja.className = "tarjeta-auto"; 

    var pNombre = document.createElement("p");
    pNombre.textContent = "Nombre: " + auto.nombre;
    caja.appendChild(pNombre);

    var pMarca = document.createElement("p");
    pMarca.textContent = "Marca: " + auto.marca;
    caja.appendChild(pMarca);

    var pColor = document.createElement("p");
    pColor.textContent = "Color: " + auto.color;
    caja.appendChild(pColor);

    var foto = document.createElement("img"); 
    foto.setAttribute('src', auto.foto); 
    caja.appendChild(foto);

    document.getElementById("auto").appendChild(caja);
}