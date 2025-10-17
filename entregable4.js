//alert("Hola");
let form = document.querySelector(".formularioContacto form");

form.addEventListener("submit",(event)=>{
    event.preventDefault();
    
    let nombre = document.getElementById("nombre").value;
    let celular = document.getElementById("celular").value;
    let correo = document.getElementById("correo").value;
   
     console.log("nombre: ", nombre);
     console.log("celular: ", celular);
     console.log("correo: ", correo);
     
     alert("Hola, "+ nombre + "\nsu celular es: "+celular+"\nsu correo electronico es:"+correo);
     
    });


function contenedor (){ 
    let contenido=document.getElementById("contenido");
    contenido.style.display=(contenido.style.display=="none" || contenido.style.display=="")?"block":"none"; 

}


