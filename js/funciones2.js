let auto = {
    nombre: "",
    marca: "",
    color: "",
    foto: ""
};

let ruta = "";

document.getElementById("fotoImg").addEventListener("change", function(e) {
    ruta = URL.createObjectURL(e.target.files[0]);
});

function asignar() {

    auto.nombre = document.getElementById("nombre").value;
    auto.marca = document.getElementById("marca").value;
    auto.color = document.getElementById("color").value;
    auto.foto = ruta;

    let caja = document.createElement("div");

    let texto = document.createTextNode("Nombre: " + auto.nombre);
    caja.appendChild(texto);

    let texto2 = document.createTextNode(" Marca: " + auto.marca);
    caja.appendChild(texto2);

    let texto3 = document.createTextNode(" Color: " + auto.color);
    caja.appendChild(texto3);

    let foto = document.createElement("img");
    foto.src = auto.foto;
    foto.width = 150;

    caja.appendChild(foto);

    document.getElementById("auto").appendChild(caja);
}
