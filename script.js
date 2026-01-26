function validacion() {
    let nombre = document.getElementById("nombre").value;
    let mensaje = document.getElementById("mensaje");

    /* los 3 === significan que es igual y exactamente como esta hai*/
    if (nombre === "") {
        mensaje.textContent = " El campo no puede estar vacío.";
        mensaje.style.color = "red";
    } else {
        mensaje.textContent = "¡Bienvenido " + nombre + "! come mierda";
        mensaje.style.color = "green";
    }
}

function mostrarMensaje() {
    let carrera = document.getElementById("carrera").value;
    let mensaje2 = document.getElementById("mensaje2");

    if (carrera === "enfermeria") {
        mensaje2.textContent = "eres una mujer o gay (una de las 2).";
        mensaje2.style.color = "green";
    }
     else if (carrera === "gastronomia") {
        mensaje2.textContent = "Eres mujer o te crees el master chef.";
        mensaje2.style.color = "red"
    }
     else if (carrera === "informatica") {
        mensaje2.textContent = "El que ma brega, no hay duda :).";
      mensaje2.style.color = "blue" 
    }   
      else if ( carrera === "contabilidad") {
    mensaje2.textContent = "te gusta la matematica?por que a mi no.";
    mensaje2.style.color = "orange"
    }
      else if (carrera === "electricidad") {
    mensaje2.textContent = "o de verdad te gusta brega con eso o ere haitiano(y eres color carbon)";
    mensaje2.style.color = "yellow"
    }
    else {
        mensaje2.textContent = "Por favor, selecciona una carrera o eres un....";
    }
}