var persona={
    nombre: ['Pablo', 'Muñoz'],
    gustos: ['Gimnasio', 'Natacion'],
    genero: 'Masculino',
    saludo:function(){

        document.getElementById("mostrar").innerText="Hola soy: "+this.nombre[0]+" "+this.nombre[1]+" Me interesa: "+this.gustos[0];

    },
    asignar:function(){}
}